import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { useCart } from '../context/CartContext';
import { AssetMap } from '../data/assetMap';

interface CartScreenProps {
  onGoToMenu: () => void;
}

export default function CartScreen({ onGoToMenu }: CartScreenProps) {
  const { cart, cartCount, subtotal, tax, total, updateQuantity, removeFromCart, placeOrder } =
    useCart();

  const [paymentMethod, setPaymentMethod] = useState<'apple_pay' | 'google_pay' | 'card'>('apple_pay');
  const [customerName, setCustomerName] = useState<string>('');

  if (cartCount === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Image
          source={AssetMap.mascotBean}
          style={styles.emptyMascot}
          resizeMode="contain"
        />
        <Text style={styles.emptyTitle}>Your Bag is Empty</Text>
        <Text style={styles.emptySubtitle}>
          Slow-roasted single origins, botanicals, and warm pastries are waiting at the bar.
        </Text>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onGoToMenu}
          style={styles.exploreBtn}
        >
          <Text style={styles.exploreBtnText}>Explore The Menu</Text>
          <Ionicons name="arrow-forward" size={16} color="#ffffff" />
        </TouchableOpacity>
      </View>
    );
  }

  const handleCheckout = () => {
    placeOrder(paymentMethod, customerName.trim() || 'Guest Explorer');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 1. Header Summary */}
      <View style={styles.headerBlock}>
        <Text style={styles.screenHeading}>YOUR COFFEE BAG</Text>
        <Text style={styles.screenSub}>
          {cartCount} {cartCount === 1 ? 'item' : 'items'} ready for craft preparation
        </Text>
      </View>

      {/* 2. Cart Items List */}
      <View style={styles.itemsCard}>
        {cart.map((item) => {
          const imageSrc = AssetMap[item.menuItem.imageKey] || AssetMap.flatWhiteFaceted;

          return (
            <View key={item.id} style={styles.cartItemRow}>
              <View style={styles.itemImageWrap}>
                <Image source={imageSrc} style={styles.itemImage} resizeMode="contain" />
              </View>

              <View style={styles.itemDetails}>
                <View style={styles.titleRow}>
                  <Text style={styles.itemName}>{item.menuItem.name}</Text>
                  <TouchableOpacity
                    onPress={() => removeFromCart(item.id)}
                    style={styles.trashBtn}
                  >
                    <Ionicons name="trash-outline" size={16} color={Colors.textMuted} />
                  </TouchableOpacity>
                </View>

                {item.menuItem.category !== 'Pastries' && (
                  <Text style={styles.itemOptionsText}>
                    {item.options.size} • {item.options.milk}
                  </Text>
                )}

                <View style={styles.itemBottomRow}>
                  {/* Quantity Stepper */}
                  <View style={styles.stepper}>
                    <TouchableOpacity
                      onPress={() => updateQuantity(item.id, -1)}
                      style={styles.stepBtn}
                    >
                      <Ionicons name="remove" size={14} color={Colors.espresso} />
                    </TouchableOpacity>
                    <Text style={styles.stepQty}>{item.quantity}</Text>
                    <TouchableOpacity
                      onPress={() => updateQuantity(item.id, 1)}
                      style={styles.stepBtn}
                    >
                      <Ionicons name="add" size={14} color={Colors.espresso} />
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.itemTotal}>${item.lineTotal.toFixed(2)}</Text>
                </View>
              </View>
            </View>
          );
        })}
      </View>

      {/* 3. 100% Pre-Payment Protection Selector */}
      <View style={styles.paymentCard}>
        <View style={styles.paymentHeader}>
          <Ionicons name="shield-checkmark" size={18} color={Colors.gold} />
          <Text style={styles.paymentTitle}>100% PRE-PAYMENT REQUIRED</Text>
        </View>
        <Text style={styles.paymentSubtitle}>
          Every drink is dialed per order. Pre-payment guarantees your queue at the bar.
        </Text>

        <View style={styles.paymentMethodsRow}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setPaymentMethod('apple_pay')}
            style={[
              styles.methodBtn,
              paymentMethod === 'apple_pay' && styles.methodBtnActive,
            ]}
          >
            <Ionicons
              name="logo-apple"
              size={18}
              color={paymentMethod === 'apple_pay' ? Colors.espresso : Colors.textSecondary}
            />
            <Text
              style={[
                styles.methodBtnText,
                paymentMethod === 'apple_pay' && styles.methodBtnTextActive,
              ]}
            >
              Apple Pay
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setPaymentMethod('card')}
            style={[
              styles.methodBtn,
              paymentMethod === 'card' && styles.methodBtnActive,
            ]}
          >
            <Ionicons
              name="card-outline"
              size={18}
              color={paymentMethod === 'card' ? Colors.espresso : Colors.textSecondary}
            />
            <Text
              style={[
                styles.methodBtnText,
                paymentMethod === 'card' && styles.methodBtnTextActive,
              ]}
            >
              Card
            </Text>
          </TouchableOpacity>
        </View>

        {/* Customer Pickup Name */}
        <View style={styles.nameInputBlock}>
          <Text style={styles.inputLabel}>NAME FOR PICKUP CALLOUT</Text>
          <TextInput
            placeholder="e.g. Alex"
            placeholderTextColor={Colors.textMuted}
            value={customerName}
            maxLength={80}
            autoCapitalize="words"
            onChangeText={(val) =>
              setCustomerName(val.replace(/[\u0000-\u001F\u007F-\u009F]/g, '').slice(0, 80))
            }
            style={styles.textInput}
          />
        </View>
      </View>

      {/* 4. Pricing Breakdown with ZERO TAX */}
      <View style={styles.summaryCard}>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Subtotal</Text>
          <Text style={styles.priceVal}>${subtotal.toFixed(2)}</Text>
        </View>

        <View style={styles.priceRow}>
          <View style={styles.taxLabelWrap}>
            <Text style={styles.priceLabel}>Tax (0% No Hidden Fees)</Text>
            <View style={styles.zeroTaxBadge}>
              <Text style={styles.zeroTaxText}>ZERO TAX</Text>
            </View>
          </View>
          <Text style={styles.zeroTaxPrice}>$0.00</Text>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Pickup at Counter</Text>
          <Text style={styles.freeTag}>Free</Text>
        </View>

        <View style={[styles.priceRow, styles.totalRow]}>
          <View>
            <Text style={styles.totalLabel}>Total Due</Text>
            <Text style={styles.totalSub}>100% pre-authorized</Text>
          </View>
          <Text style={styles.totalVal}>${total.toFixed(2)}</Text>
        </View>

        {/* Checkout Button */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleCheckout}
          style={styles.checkoutBtn}
        >
          <Text style={styles.checkoutBtnText}>
            Pre-Pay ${total.toFixed(2)} • Submit Order
          </Text>
          <Ionicons name="arrow-forward" size={18} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyMascot: {
    width: 130,
    height: 130,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.espresso,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 24,
    maxWidth: 280,
  },
  exploreBtn: {
    backgroundColor: Colors.espresso,
    paddingHorizontal: 26,
    paddingVertical: 14,
    borderRadius: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: Colors.espresso,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  exploreBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },
  headerBlock: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },
  screenHeading: {
    fontSize: 20,
    fontWeight: '900',
    color: Colors.espresso,
    letterSpacing: -0.3,
  },
  screenSub: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  itemsCard: {
    marginHorizontal: 16,
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(65, 48, 22, 0.08)',
    shadowColor: Colors.espresso,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    gap: 16,
  },
  cartItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(65, 48, 22, 0.06)',
    paddingBottom: 14,
  },
  itemImageWrap: {
    width: 64,
    height: 64,
    borderRadius: 14,
    backgroundColor: Colors.backgroundSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  itemImage: {
    width: '100%',
    height: '100%',
  },
  itemDetails: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.espresso,
  },
  trashBtn: {
    padding: 4,
  },
  itemOptionsText: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    marginTop: 2,
    marginBottom: 6,
  },
  itemBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundSubtle,
    borderRadius: 9999,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  stepBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepQty: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.espresso,
    paddingHorizontal: 10,
  },
  itemTotal: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.espresso,
  },
  paymentCard: {
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 18,
    borderWidth: 1.5,
    borderColor: 'rgba(184, 134, 59, 0.25)',
  },
  paymentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  paymentTitle: {
    fontSize: 11.5,
    fontWeight: '900',
    color: Colors.espresso,
    letterSpacing: 0.6,
  },
  paymentSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 16,
    marginBottom: 14,
  },
  paymentMethodsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  methodBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: Colors.backgroundSubtle,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  methodBtnActive: {
    backgroundColor: '#ffffff',
    borderColor: Colors.espresso,
    shadowColor: Colors.espresso,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  methodBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  methodBtnTextActive: {
    color: Colors.espresso,
    fontWeight: '800',
  },
  nameInputBlock: {
    marginTop: 4,
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.textMuted,
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: Colors.backgroundSubtle,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    fontWeight: '600',
    color: Colors.espresso,
  },
  summaryCard: {
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(65, 48, 22, 0.08)',
    gap: 10,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  priceVal: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.espresso,
  },
  taxLabelWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  zeroTaxBadge: {
    backgroundColor: Colors.successSoft,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
  },
  zeroTaxText: {
    fontSize: 9,
    fontWeight: '900',
    color: Colors.success,
  },
  zeroTaxPrice: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.success,
  },
  freeTag: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.gold,
  },
  totalRow: {
    paddingTop: 12,
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: 'rgba(65, 48, 22, 0.1)',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '900',
    color: Colors.espresso,
  },
  totalSub: {
    fontSize: 10.5,
    color: Colors.textMuted,
  },
  totalVal: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.espresso,
  },
  checkoutBtn: {
    backgroundColor: Colors.espresso,
    paddingVertical: 15,
    borderRadius: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
    shadowColor: Colors.espresso,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  checkoutBtnText: {
    color: '#ffffff',
    fontSize: 14.5,
    fontWeight: '800',
  },
});
