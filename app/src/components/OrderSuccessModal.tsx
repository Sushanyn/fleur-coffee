import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { useCart } from '../context/CartContext';
import { AssetMap } from '../data/assetMap';

export default function OrderSuccessModal() {
  const insets = useSafeAreaInsets();
  const { lastPlacedOrder, clearPlacedOrder, showPushNotification } = useCart();
  const [activeTab, setActiveTab] = useState<'receipt' | 'kds'>('receipt');

  if (!lastPlacedOrder) return null;

  return (
    <Modal
      visible={!!lastPlacedOrder}
      animationType="fade"
      transparent={true}
      onRequestClose={clearPlacedOrder}
    >
      <View style={styles.backdrop}>
        <View style={[styles.cardContainer, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          {/* Top Mascot Banner */}
          <View style={styles.mascotBanner}>
            <Image
              source={AssetMap.mascotFlyingOrder}
              style={styles.mascotImage}
              resizeMode="contain"
            />
            <Text style={styles.successTitle}>Order Pre-Paid & Confirmed!</Text>
            <Text style={styles.successSub}>
              100% pre-payment authorized. Your craft pour is queued at the bar.
            </Text>
          </View>

          {/* Tab Selector: Receipt vs Barista Alert */}
          <View style={styles.tabToggle}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setActiveTab('receipt')}
              style={[styles.toggleBtn, activeTab === 'receipt' && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleText, activeTab === 'receipt' && styles.toggleTextActive]}>
                Customer Receipt
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setActiveTab('kds')}
              style={[styles.toggleBtn, activeTab === 'kds' && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleText, activeTab === 'kds' && styles.toggleTextActive]}>
                Barista Live Alert ☕
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.detailsScroll} showsVerticalScrollIndicator={false}>
            {activeTab === 'receipt' ? (
              <View style={styles.receiptBox}>
                {/* Order Meta Header */}
                <View style={styles.orderMetaRow}>
                  <View>
                    <Text style={styles.metaLabel}>ORDER NUMBER</Text>
                    <Text style={styles.orderNumberText}>{lastPlacedOrder.orderNumber}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.metaLabel}>ESTIMATED PICKUP</Text>
                    <Text style={styles.pickupTimeText}>~ {lastPlacedOrder.pickupTime}</Text>
                  </View>
                </View>

                {/* Items List */}
                <View style={styles.itemsBlock}>
                  {lastPlacedOrder.items.map((item, idx) => (
                    <View key={idx} style={styles.receiptItemRow}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.receiptItemName}>
                          {item.quantity}x {item.menuItem.name}
                        </Text>
                        <Text style={styles.receiptItemCustoms}>
                          {item.options.size} • {item.options.milk} • {item.options.ice}
                        </Text>
                      </View>
                      <Text style={styles.receiptItemPrice}>
                        ${item.lineTotal.toFixed(2)}
                      </Text>
                    </View>
                  ))}
                </View>

                {/* Pricing Breakdown with ZERO TAX */}
                <View style={styles.pricingBlock}>
                  <View style={styles.priceLine}>
                    <Text style={styles.priceLineLabel}>Subtotal</Text>
                    <Text style={styles.priceLineValue}>${lastPlacedOrder.subtotal.toFixed(2)}</Text>
                  </View>
                  <View style={styles.priceLine}>
                    <Text style={styles.priceLineLabel}>Tax (0% No Hidden Fees)</Text>
                    <Text style={styles.taxFreeTag}>$0.00</Text>
                  </View>
                  <View style={styles.priceLine}>
                    <Text style={styles.priceLineLabel}>Pre-Payment Verified</Text>
                    <Text style={styles.paidMethod}>
                      ✓ {lastPlacedOrder.paymentMethod === 'apple_pay' ? 'Apple Pay' : 'Card'}
                    </Text>
                  </View>
                  <View style={[styles.priceLine, styles.totalLine]}>
                    <Text style={styles.totalLineLabel}>Total Paid</Text>
                    <Text style={styles.totalLineValue}>${lastPlacedOrder.total.toFixed(2)}</Text>
                  </View>
                </View>

                {/* Location Note */}
                <View style={styles.pickupNotice}>
                  <Ionicons name="location" size={16} color={Colors.gold} />
                  <Text style={styles.pickupNoticeText}>
                    Ready at Counter: 482 Bergen St, Brooklyn, NY
                  </Text>
                </View>

                {/* Instant Push Alert Demo Action */}
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => {
                    const firstItem = lastPlacedOrder.items[0]?.menuItem?.name || 'Raspberry Raf';
                    showPushNotification(`Your ${firstItem} is ready at the pickup bar! ☕`);
                  }}
                  style={styles.pushTestBtn}
                >
                  <Ionicons name="notifications" size={15} color="#ffffff" />
                  <Text style={styles.pushTestBtnText}>Send Pickup Push Alert 🔔</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.kdsBox}>
                <View style={styles.kdsHeader}>
                  <Text style={styles.kdsBadge}>BARISTA TICKET • LIVE</Text>
                  <Text style={styles.kdsTime}>Order {lastPlacedOrder.orderNumber}</Text>
                </View>

                <View style={styles.kdsWarning}>
                  <Text style={styles.kdsWarningText}>
                    🔒 100% Pre-paid order. Verified before brewing.
                  </Text>
                </View>

                <View style={styles.kdsList}>
                  {lastPlacedOrder.items.map((item, idx) => (
                    <View key={idx} style={styles.kdsRow}>
                      <Text style={styles.kdsQty}>{item.quantity}x</Text>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.kdsItemTitle}>{item.menuItem.name}</Text>
                        <Text style={styles.kdsItemDetails}>
                          ▸ Size: {item.options.size}
                        </Text>
                        <Text style={styles.kdsItemDetails}>
                          ▸ Milk: {item.options.milk}
                        </Text>
                        <Text style={styles.kdsItemDetails}>
                          ▸ Ice: {item.options.ice} • Sweetness: {item.options.sweetness}
                        </Text>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </ScrollView>

          {/* Dismiss Action */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={clearPlacedOrder}
            style={styles.doneBtn}
          >
            <Text style={styles.doneBtnText}>Back to Atelier Menu</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(20, 13, 5, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  cardContainer: {
    width: '100%',
    maxHeight: '90%',
    backgroundColor: '#ffffff',
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 20,
  },
  mascotBanner: {
    backgroundColor: Colors.espresso,
    paddingTop: 24,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  mascotImage: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 4,
  },
  successSub: {
    fontSize: 12.5,
    color: '#d6cfc5',
    textAlign: 'center',
    lineHeight: 16,
    maxWidth: 300,
  },
  tabToggle: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 12,
    backgroundColor: Colors.backgroundSubtle,
    borderRadius: 14,
    padding: 4,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: 10,
  },
  toggleBtnActive: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  toggleTextActive: {
    color: Colors.espresso,
    fontWeight: '800',
  },
  detailsScroll: {
    paddingHorizontal: 20,
    maxHeight: 340,
  },
  receiptBox: {
    backgroundColor: '#faf7f2',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.2)',
  },
  orderMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(65, 48, 22, 0.08)',
  },
  metaLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.textMuted,
    letterSpacing: 0.6,
  },
  orderNumberText: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.espresso,
    marginTop: 2,
  },
  pickupTimeText: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.gold,
    marginTop: 2,
  },
  itemsBlock: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(65, 48, 22, 0.08)',
    gap: 10,
  },
  receiptItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  receiptItemName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.espresso,
  },
  receiptItemCustoms: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  receiptItemPrice: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.espresso,
    marginLeft: 8,
  },
  pricingBlock: {
    paddingTop: 12,
    gap: 6,
  },
  priceLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priceLineLabel: {
    fontSize: 12.5,
    color: Colors.textSecondary,
  },
  priceLineValue: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.espresso,
  },
  taxFreeTag: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.success,
  },
  paidMethod: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.gold,
  },
  totalLine: {
    marginTop: 6,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(65, 48, 22, 0.1)',
  },
  totalLineLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.espresso,
  },
  totalLineValue: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.espresso,
  },
  pickupNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 14,
    backgroundColor: '#ffffff',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.2)',
  },
  pickupNoticeText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: Colors.espresso,
  },
  pushTestBtn: {
    backgroundColor: Colors.gold,
    marginTop: 12,
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 2,
  },
  pushTestBtnText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#ffffff',
  },
  kdsBox: {
    backgroundColor: '#261b0d',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.gold,
  },
  kdsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  kdsBadge: {
    fontSize: 11,
    fontWeight: '900',
    color: Colors.goldBright,
    letterSpacing: 0.8,
  },
  kdsTime: {
    fontSize: 13,
    fontWeight: '800',
    color: '#ffffff',
  },
  kdsWarning: {
    backgroundColor: 'rgba(255, 209, 92, 0.12)',
    padding: 8,
    borderRadius: 8,
    marginBottom: 12,
  },
  kdsWarningText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.goldBright,
    textAlign: 'center',
  },
  kdsList: {
    gap: 12,
  },
  kdsRow: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 10,
    borderRadius: 10,
  },
  kdsQty: {
    fontSize: 16,
    fontWeight: '900',
    color: Colors.goldBright,
  },
  kdsItemTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#ffffff',
  },
  kdsItemDetails: {
    fontSize: 12,
    color: '#c2b6a9',
    marginTop: 2,
  },
  doneBtn: {
    marginHorizontal: 20,
    marginTop: 16,
    backgroundColor: Colors.espresso,
    paddingVertical: 14,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },
});
