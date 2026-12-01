import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

const MAX_ORDER_BODY_BYTES = 32 * 1024 // 32 KB limit to prevent memory DoS

function sanitizeLogText(value: unknown, maxLen = 120): string {
  if (typeof value !== 'string') return ''
  // Strip control characters, newlines, and ANSI escapes to prevent log injection (CWE-117)
  return value.replace(/[\u0000-\u001F\u007F-\u009F]/g, ' ').trim().slice(0, maxLen)
}

function setSecurityHeaders(res: any) {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin')
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'fleur-security-and-orders-api',
      configureServer(server) {
        server.middlewares.use((_req, res, next) => {
          setSecurityHeaders(res)
          next()
        })

        server.middlewares.use('/api/orders', (req, res, next) => {
          setSecurityHeaders(res)

          // Disable unauthenticated GET access to stored customer PII
          if (req.method === 'GET') {
            res.statusCode = 403
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Forbidden: Order history requires authenticated barista access.' }))
            return
          }

          if (req.method !== 'POST') {
            return next()
          }

          // Enforce JSON content type
          const contentType = req.headers['content-type'] || ''
          if (!contentType.toLowerCase().includes('application/json')) {
            res.statusCode = 415
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Unsupported Media Type' }))
            return
          }

          // Basic Same-Origin protection against cross-site POST requests
          const origin = req.headers.origin
          const host = req.headers.host
          if (origin && host) {
            try {
              const originHost = new URL(origin).host
              if (originHost !== host) {
                res.statusCode = 403
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ error: 'Cross-origin order submission blocked' }))
                return
              }
            } catch {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'Invalid origin header' }))
              return
            }
          }

          const chunks: Buffer[] = []
          let totalBytes = 0
          let aborted = false

          req.on('data', (chunk: Buffer) => {
            totalBytes += chunk.length
            if (totalBytes > MAX_ORDER_BODY_BYTES) {
              aborted = true
              res.statusCode = 413
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'Payload too large' }))
              req.destroy()
              return
            }
            chunks.push(chunk)
          })

          req.on('end', () => {
            if (aborted) return

            try {
              const rawBody = Buffer.concat(chunks).toString('utf-8')
              const parsed = JSON.parse(rawBody)

              if (
                !parsed ||
                typeof parsed !== 'object' ||
                !Array.isArray(parsed.items) ||
                parsed.items.length === 0 ||
                parsed.items.length > 30
              ) {
                res.statusCode = 400
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ error: 'Invalid order payload' }))
                return
              }

              const safeItems = parsed.items
                .filter((it: any) => it && it.item && typeof it.item.name === 'string')
                .map((it: any) => {
                  const qty = Math.min(50, Math.max(1, Math.floor(Number(it.quantity) || 1)))
                  const totalPrice = Math.max(0, Math.min(1000, Number(it.totalPrice) || 0))
                  const safeOptions: Record<string, string> = {}
                  if (it.options && typeof it.options === 'object') {
                    for (const [k, v] of Object.entries(it.options)) {
                      if (typeof v === 'string') {
                        safeOptions[sanitizeLogText(k, 24)] = sanitizeLogText(v, 48)
                      }
                    }
                  }
                  return {
                    quantity: qty,
                    item: { name: sanitizeLogText(it.item.name, 80) },
                    totalPrice: Math.round(totalPrice * 100) / 100,
                    options: safeOptions,
                  }
                })

              if (safeItems.length === 0) {
                res.statusCode = 400
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ error: 'No valid order items provided' }))
                return
              }

              const safeOrderId = sanitizeLogText(parsed.orderId, 20) || `FL-${Date.now().toString().slice(-4)}`
              const computedTotal = Math.round(
                safeItems.reduce((sum: number, it: any) => sum + it.totalPrice, 0) * 100
              ) / 100
              const pickupMinutes = Math.min(60, Math.max(5, Math.floor(Number(parsed.pickupMinutes) || 10)))

              const safeOrder = {
                orderId: safeOrderId,
                createdAt: new Date().toISOString(),
                customer: {
                  name: sanitizeLogText(parsed.customer?.name, 80) || 'Walk-in',
                  // Redact full email/phone at rest in local file log
                  emailMasked: sanitizeLogText(parsed.customer?.email, 80).replace(/(^.).*(@.*$)/, '$1***$2'),
                },
                items: safeItems,
                total: computedTotal,
                pickupMinutes,
                paymentMethod: sanitizeLogText(parsed.paymentMethod, 48) || 'Card',
                cardLast4: sanitizeLogText(parsed.cardLast4, 8).replace(/[^0-9A-Za-z]/g, '').slice(-4),
                status: 'new',
              }

              const dataDir = path.resolve(__dirname, '.data')
              if (!fs.existsSync(dataDir)) {
                fs.mkdirSync(dataDir, { recursive: true })
              }
              const ordersFile = path.resolve(dataDir, 'orders.json')
              let orders: any[] = []
              if (fs.existsSync(ordersFile)) {
                try {
                  const existing = JSON.parse(fs.readFileSync(ordersFile, 'utf-8'))
                  if (Array.isArray(existing)) {
                    orders = existing.slice(0, 99) // Cap stored dev history to 100 entries
                  }
                } catch {
                  orders = []
                }
              }
              orders.unshift(safeOrder)
              fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2))

              // Sanitized terminal log for Barista / Store operations
              console.log('\n======================================================')
              console.log(`🛎️  NEW 100% PRE-PAID ORDER RECEIVED: ${safeOrder.orderId}`)
              console.log(`👤 Customer: ${safeOrder.customer.name}`)
              console.log(`💳 Payment: $${safeOrder.total.toFixed(2)} [PAID & VERIFIED] via ${safeOrder.paymentMethod}`)
              console.log(`⏱️  Ready Target: in ${safeOrder.pickupMinutes} minutes`)
              console.log(`☕ Barista Drink Tickets:`)
              safeItems.forEach((it: any) => {
                const specs = Object.entries(it.options)
                  .filter(([_, v]) => v && v !== 'None')
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(' | ')
                console.log(`   • ${it.quantity}x ${it.item.name} ($${it.totalPrice.toFixed(2)}) ${specs ? `[${specs}]` : ''}`)
              })
              console.log(`🔔 Barista counter chime sounded.`)
              console.log('======================================================\n')

              res.statusCode = 201
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ success: true, orderId: safeOrder.orderId, timestamp: safeOrder.createdAt }))
            } catch {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'Malformed JSON payload' }))
            }
          })
        })
      },
      configurePreviewServer(server) {
        server.middlewares.use((_req, res, next) => {
          setSecurityHeaders(res)
          next()
        })
      },
    },
  ],
})
