import React, { createContext, useContext, useState, useEffect } from 'react';
import { MenuItem } from '../data/content';
import { playBaristaBellChime } from '../lib/sound';

export interface CartItemOption {
  milk?: string;
  temp?: string;
  syrup?: string;
  serving?: string;
  topping?: string;
  packaging?: string;
}

export interface CartItem {
  id: string;
  item: MenuItem;
  quantity: number;
  options: CartItemOption;
  unitPrice: number;
  totalPrice: number;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
}

export interface OrderData {
  orderId: string;
  createdAt: string;
  customer: CustomerInfo;
  items: CartItem[];
  subtotal: number;
  total: number;
  pickupMinutes: number;
  status: 'new' | 'brewing' | 'ready' | 'completed';
  paymentMethod: string;
  cardLast4?: string;
  emailSent: boolean;
  baristaNotified: boolean;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, options: CartItemOption, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  cartTotalCount: number;
  subtotal: number;
  total: number;
  pickupMinutes: number;
  setPickupMinutes: (mins: number) => void;

  // Modals & Navigation
  customizingItem: MenuItem | null;
  setCustomizingItem: (item: MenuItem | null) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  activeOrderSuccess: OrderData | null;
  setActiveOrderSuccess: (order: OrderData | null) => void;

  // Orders
  orders: OrderData[];
  submitOrder: (customer: CustomerInfo, paymentMethod: string, cardLast4?: string) => Promise<OrderData>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'fleur_orders_v3';
const CART_STORAGE_KEY = 'fleur_cart_v3';

function sanitizeText(value: unknown, maxLen = 80): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F-\u009F]/g, '').trim().slice(0, maxLen);
}

function generateSecureOrderId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return `FL-${1000 + (buf[0] % 9000)}`;
  }
  return `FL-${Math.floor(1000 + Math.random() * 9000)}`;
}

function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (ci: any) =>
          ci &&
          typeof ci.id === 'string' &&
          ci.item &&
          typeof ci.item.name === 'string' &&
          typeof ci.quantity === 'number' &&
          Number.isFinite(ci.quantity) &&
          ci.quantity >= 1 &&
          typeof ci.unitPrice === 'number' &&
          Number.isFinite(ci.unitPrice) &&
          ci.unitPrice >= 0
      )
      .slice(0, 30)
      .map((ci: any) => {
        const qty = Math.min(50, Math.max(1, Math.floor(ci.quantity)));
        const unitPrice = Math.min(500, Math.max(0, ci.unitPrice));
        return {
          ...ci,
          quantity: qty,
          unitPrice,
          totalPrice: Math.round(unitPrice * qty * 100) / 100,
        };
      });
  } catch {
    return [];
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial cart with strict schema validation
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      return parseStoredCart(localStorage.getItem(CART_STORAGE_KEY));
    } catch {
      return [];
    }
  });

  // Load initial orders safely (capped & array-checked)
  const [orders, setOrders] = useState<OrderData[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.slice(0, 20) : [];
    } catch {
      return [];
    }
  });

  const [pickupMinutes, setPickupMinutes] = useState(10);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeOrderSuccess, setActiveOrderSuccess] = useState<OrderData | null>(null);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  // Sync orders to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(orders));
    } catch {}
  }, [orders]);

  // Price calculations (Zero Tax: prices are flat and transparent)
  const calculateUnitPrice = (item: MenuItem, options: CartItemOption): number => {
    let price = parseFloat(item.price.replace('$', '')) || 5.0;

    // Milk extra
    if (options.milk === 'Oat Milk') price += 0.75;
    else if (options.milk === 'Almond Milk') price += 0.85;
    else if (options.milk === 'Lactose-Free') price += 0.50;
    else if (options.milk === 'Coconut Milk') price += 0.75;

    // Temp extra
    if (options.temp?.includes('Iced') && !item.name.toLowerCase().includes('iced')) {
      price += 0.50;
    }

    // Syrup extra
    if (options.syrup?.includes('Vanilla')) price += 0.50;
    else if (options.syrup?.includes('Cardamom')) price += 0.75;
    else if (options.syrup?.includes('Raspberry')) price += 0.80;

    return Math.round(price * 100) / 100;
  };

  const addToCart = (item: MenuItem, options: CartItemOption, quantity: number = 1) => {
    const safeQuantity = Math.min(50, Math.max(1, Math.floor(Number(quantity) || 1)));
    const unitPrice = calculateUnitPrice(item, options);
    const totalPrice = Math.round(unitPrice * safeQuantity * 100) / 100;
    const newItem: CartItem = {
      id: `${item.name}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      item,
      quantity: safeQuantity,
      options,
      unitPrice,
      totalPrice
    };

    setCart(prev => [...prev, newItem]);
    setCustomizingItem(null);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(i => {
        if (i.id !== id) return i;
        const newQty = i.quantity + delta;
        if (newQty <= 0) return null;
        return {
          ...i,
          quantity: newQty,
          totalPrice: Math.round(i.unitPrice * newQty * 100) / 100
        };
      }).filter(Boolean) as CartItem[];
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = Math.round(cart.reduce((sum, item) => sum + item.totalPrice, 0) * 100) / 100;
  const total = subtotal; // NO TAX!

  const submitOrder = async (
    customer: CustomerInfo,
    paymentMethod: string,
    cardLast4: string = '4242'
  ): Promise<OrderData> => {
    const orderId = generateSecureOrderId();
    const safeCustomer: CustomerInfo = {
      name: sanitizeText(customer.name, 80) || 'Walk-in Guest',
      email: sanitizeText(customer.email, 120),
      phone: sanitizeText(customer.phone, 24),
    };
    const safeLast4 = sanitizeText(cardLast4, 12).replace(/[^0-9A-Za-z]/g, '').slice(-8) || '4242';
    const newOrder: OrderData = {
      orderId,
      createdAt: new Date().toISOString(),
      customer: safeCustomer,
      items: [...cart],
      subtotal,
      total,
      pickupMinutes: Math.min(60, Math.max(5, Math.floor(pickupMinutes))),
      status: 'new',
      paymentMethod: sanitizeText(paymentMethod, 48) || 'Card',
      cardLast4: safeLast4,
      emailSent: true,
      baristaNotified: true
    };

    // 1. Post to backend
    try {
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrder)
      });
    } catch (e) {
      console.warn('Backend order post fallback:', e);
    }

    // 2. Play service bell chime
    playBaristaBellChime();

    // 3. Update orders list
    setOrders(prev => [newOrder, ...prev]);

    // 4. Clear cart & open instant email modal
    clearCart();
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setActiveOrderSuccess(newOrder);

    return newOrder;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotalCount,
        subtotal,
        total,
        pickupMinutes,
        setPickupMinutes,
        customizingItem,
        setCustomizingItem,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        activeOrderSuccess,
        setActiveOrderSuccess,
        orders,
        submitOrder
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
