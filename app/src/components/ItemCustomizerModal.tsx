import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Image,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { useCart } from '../context/CartContext';
import { AssetMap } from '../data/assetMap';

export default function ItemCustomizerModal() {
  const insets = useSafeAreaInsets();
  const { customizingItem, setCustomizingItem, addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState<'regular' | 'large'>('regular');
  const [selectedMilk, setSelectedMilk] = useState<string>('whole');
  const [selectedIce, setSelectedIce] = useState<string>('regular');
  const [selectedSweetness, setSelectedSweetness] = useState<string>('100');

  useEffect(() => {
    if (customizingItem) {
      setSelectedSize('regular');
      setSelectedMilk('whole');
      setSelectedIce('regular');
      setSelectedSweetness('100');
    }
  }, [customizingItem]);

  if (!customizingItem) return null;

  const isDrink = customizingItem.category !== 'Pastries';

  const sizeOptions = [
    { id: 'regular', label: 'Regular (250 ml)', extra: 0 },
    { id: 'large', label: 'Large (350 ml)', extra: 0.80 },
  ];

  const milkOptions = [
    { id: 'whole', label: 'Pasture Whole Milk', extra: 0, tag: 'Standard' },
    { id: 'oat', label: 'Oatly Barista Oat Milk', extra: 0.60, tag: 'Vegan' },
    { id: 'almond', label: 'Almond Milk', extra: 0.60, tag: 'Nut' },
    { id: 'pistachio', label: 'Pistachio Cream', extra: 0.90, tag: 'Signature' },
  ];

  const iceOptions = [
    { id: 'regular', label: 'Standard Ice' },
    { id: 'light', label: 'Light Ice' },
    { id: 'none', label: 'No Ice' },
  ];

  const sweetnessOptions = [
    { id: '100', label: '100% Signature' },
    { id: '50', label: '50% Half Sweet' },
    { id: '0', label: 'Zero Sugar' },
  ];

  const sizeExtra = selectedSize === 'large' ? 0.80 : 0;
  const milkExtra =
    selectedMilk === 'oat' || selectedMilk === 'almond'
      ? 0.60
      : selectedMilk === 'pistachio'
      ? 0.90
      : 0;

  const currentUnitPrice = customizingItem.price + (isDrink ? sizeExtra + milkExtra : 0);

  const handleAdd = () => {
    addToCart(customizingItem, {
      size: isDrink ? (selectedSize === 'large' ? 'Large (350ml)' : 'Regular (250ml)') : 'Standard',
      sizePrice: isDrink ? sizeExtra : 0,
      milk: isDrink ? milkOptions.find((m) => m.id === selectedMilk)?.label || 'Pasture Milk' : 'N/A',
      milkPrice: isDrink ? milkExtra : 0,
      ice: isDrink ? iceOptions.find((i) => i.id === selectedIce)?.label || 'Standard Ice' : 'N/A',
      sweetness: isDrink ? sweetnessOptions.find((s) => s.id === selectedSweetness)?.label || '100%' : 'N/A',
    });
    setCustomizingItem(null);
  };

  const imageSource = AssetMap[customizingItem.imageKey] || AssetMap.flatWhiteFaceted;

  return (
    <Modal
      visible={!!customizingItem}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setCustomizingItem(null)}
    >
      <View style={styles.backdrop}>
        <Pressable style={styles.dismissOverlay} onPress={() => setCustomizingItem(null)} />

        <View style={[styles.modalSheet, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          {/* Header Bar */}
          <View style={styles.sheetHeader}>
            <View style={styles.dragHandle} />
            <TouchableOpacity
              onPress={() => setCustomizingItem(null)}
              style={styles.closeBtn}
              accessibilityLabel="Close customization"
            >
              <Ionicons name="close" size={20} color={Colors.espresso} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
            {/* Item Hero Overview */}
            <View style={styles.heroRow}>
              <View style={styles.imageBox}>
                <Image source={imageSource} style={styles.drinkImage} resizeMode="contain" />
              </View>
              <View style={styles.heroInfo}>
                <View style={styles.categoryPill}>
                  <Text style={styles.categoryText}>{customizingItem.category.toUpperCase()}</Text>
                </View>
                <Text style={styles.itemName}>{customizingItem.name}</Text>
                <Text style={styles.itemDetail}>{customizingItem.detail}</Text>
                <Text style={styles.basePriceTag}>From {customizingItem.priceFormatted}</Text>
              </View>
            </View>

            {isDrink && (
              <>
                {/* Size Options */}
                <View style={styles.sectionBlock}>
                  <Text style={styles.sectionTitle}>CHOOSE SIZE</Text>
                  <View style={styles.optionRow}>
                    {sizeOptions.map((opt) => {
                      const active = selectedSize === opt.id;
                      return (
                        <TouchableOpacity
                          key={opt.id}
                          activeOpacity={0.7}
                          onPress={() => setSelectedSize(opt.id as any)}
                          style={[styles.pillCard, active && styles.pillCardActive]}
                        >
                          <Text style={[styles.pillCardText, active && styles.pillCardTextActive]}>
                            {opt.label}
                          </Text>
                          {opt.extra > 0 && (
                            <Text style={[styles.extraTag, active && styles.extraTagActive]}>
                              +${opt.extra.toFixed(2)}
                            </Text>
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>

                {/* Milk Options */}
                <View style={styles.sectionBlock}>
                  <Text style={styles.sectionTitle}>SELECT MILK & BASE</Text>
                  <View style={styles.verticalList}>
                    {milkOptions.map((opt) => {
                      const active = selectedMilk === opt.id;
                      return (
                        <TouchableOpacity
                          key={opt.id}
                          activeOpacity={0.7}
                          onPress={() => setSelectedMilk(opt.id)}
                          style={[styles.listRow, active && styles.listRowActive]}
                        >
                          <View style={styles.listRowLeft}>
                            <View style={[styles.radioCircle, active && styles.radioCircleActive]}>
                              {active && <View style={styles.radioInner} />}
                            </View>
                            <Text style={[styles.listRowTitle, active && styles.listRowTitleActive]}>
                              {opt.label}
                            </Text>
                          </View>
                          <Text style={[styles.priceNote, active && styles.priceNoteActive]}>
                            {opt.extra > 0 ? `+$${opt.extra.toFixed(2)}` : 'Free'}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>

                {/* Ice Level */}
                <View style={styles.sectionBlock}>
                  <Text style={styles.sectionTitle}>ICE LEVEL</Text>
                  <View style={styles.optionRow}>
                    {iceOptions.map((opt) => {
                      const active = selectedIce === opt.id;
                      return (
                        <TouchableOpacity
                          key={opt.id}
                          activeOpacity={0.7}
                          onPress={() => setSelectedIce(opt.id)}
                          style={[styles.pillCardSmall, active && styles.pillCardActive]}
                        >
                          <Text style={[styles.pillCardText, active && styles.pillCardTextActive]}>
                            {opt.label}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>

                {/* Sweetness */}
                <View style={styles.sectionBlock}>
                  <Text style={styles.sectionTitle}>SWEETNESS</Text>
                  <View style={styles.optionRow}>
                    {sweetnessOptions.map((opt) => {
                      const active = selectedSweetness === opt.id;
                      return (
                        <TouchableOpacity
                          key={opt.id}
                          activeOpacity={0.7}
                          onPress={() => setSelectedSweetness(opt.id)}
                          style={[styles.pillCardSmall, active && styles.pillCardActive]}
                        >
                          <Text style={[styles.pillCardText, active && styles.pillCardTextActive]}>
                            {opt.label}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              </>
            )}

            <View style={{ height: 24 }} />
          </ScrollView>

          {/* Action Bar */}
          <View style={styles.bottomBar}>
            <View>
              <Text style={styles.totalLabel}>Total Price</Text>
              <Text style={styles.totalValue}>${currentUnitPrice.toFixed(2)}</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleAdd}
              style={styles.addBtn}
            >
              <Text style={styles.addBtnText}>Add to Bag • ${currentUnitPrice.toFixed(2)}</Text>
              <Ionicons name="arrow-forward" size={16} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(30, 20, 10, 0.6)',
    justifyContent: 'flex-end',
  },
  dismissOverlay: {
    flex: 1,
  },
  modalSheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '85%',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 20,
  },
  sheetHeader: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 4,
    position: 'relative',
  },
  dragHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(65, 48, 22, 0.2)',
  },
  closeBtn: {
    position: 'absolute',
    right: 20,
    top: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.backgroundSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollArea: {
    paddingHorizontal: 22,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(65, 48, 22, 0.08)',
  },
  imageBox: {
    width: 90,
    height: 90,
    borderRadius: 18,
    backgroundColor: Colors.backgroundSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6,
  },
  drinkImage: {
    width: '100%',
    height: '100%',
  },
  heroInfo: {
    flex: 1,
  },
  categoryPill: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.goldLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 4,
  },
  categoryText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: Colors.gold,
    letterSpacing: 0.6,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.espresso,
    marginBottom: 4,
  },
  itemDetail: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    lineHeight: 16,
    marginBottom: 4,
  },
  basePriceTag: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.gold,
  },
  sectionBlock: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    color: Colors.textSecondary,
    marginBottom: 10,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  pillCard: {
    flex: 1,
    minWidth: 130,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: Colors.backgroundSubtle,
    borderWidth: 1.5,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillCardSmall: {
    flex: 1,
    minWidth: 90,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: Colors.backgroundSubtle,
    borderWidth: 1.5,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillCardActive: {
    backgroundColor: '#ffffff',
    borderColor: Colors.espresso,
    shadowColor: Colors.espresso,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  pillCardText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  pillCardTextActive: {
    color: Colors.espresso,
    fontWeight: '800',
  },
  extraTag: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  extraTagActive: {
    color: Colors.gold,
    fontWeight: '700',
  },
  verticalList: {
    gap: 8,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: Colors.backgroundSubtle,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  listRowActive: {
    backgroundColor: '#ffffff',
    borderColor: Colors.espresso,
    shadowColor: Colors.espresso,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  listRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: Colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleActive: {
    borderColor: Colors.espresso,
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.espresso,
  },
  listRowTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  listRowTitleActive: {
    color: Colors.espresso,
    fontWeight: '700',
  },
  priceNote: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  priceNoteActive: {
    color: Colors.gold,
    fontWeight: '700',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(65, 48, 22, 0.08)',
  },
  totalLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '900',
    color: Colors.espresso,
  },
  addBtn: {
    backgroundColor: Colors.espresso,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: Colors.espresso,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
  addBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },
});
