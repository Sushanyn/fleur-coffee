import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { AppContent, MenuItem } from '../data/content';
import { AssetMap } from '../data/assetMap';
import { useCart } from '../context/CartContext';

export default function MenuScreen() {
  const { menuCategories, menuItems } = AppContent;
  const [selectedCategory, setSelectedCategory] = useState<string>('Signatures');
  const { setCustomizingItem, addToCart } = useCart();

  const filteredItems = menuItems.filter((item) => item.category === selectedCategory);

  const handleQuickAdd = (item: MenuItem) => {
    // For drinks, open customizer modal; for pastries, add directly
    if (item.category === 'Pastries') {
      addToCart(item, {
        size: 'Standard',
        sizePrice: 0,
        milk: 'N/A',
        milkPrice: 0,
        ice: 'N/A',
        sweetness: 'N/A',
      });
    } else {
      setCustomizingItem(item);
    }
  };

  return (
    <View style={styles.container}>
      {/* Category Horizontal Pill Switcher */}
      <View style={styles.categoryBar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {menuCategories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                activeOpacity={0.7}
                onPress={() => setSelectedCategory(cat)}
                style={[styles.categoryPill, isActive && styles.categoryPillActive]}
              >
                <Text
                  style={[styles.categoryPillText, isActive && styles.categoryPillTextActive]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Menu Items List */}
      <ScrollView
        style={styles.listContainer}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerInfo}>
          <Text style={styles.categoryHeading}>{selectedCategory.toUpperCase()}</Text>
          <Text style={styles.categorySub}>
            {filteredItems.length} handcrafted {selectedCategory.toLowerCase()}
          </Text>
        </View>

        {filteredItems.map((item) => {
          const imageSrc = AssetMap[item.imageKey] || AssetMap.flatWhiteFaceted;

          return (
            <View key={item.id} style={styles.menuCard}>
              <View style={styles.cardImageWrap}>
                <Image source={imageSrc} style={styles.cardImage} resizeMode="contain" />
                {item.popular && (
                  <View style={styles.popularBadge}>
                    <Text style={styles.popularText}>POPULAR</Text>
                  </View>
                )}
              </View>

              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.cardDetail} numberOfLines={2}>
                  {item.detail}
                </Text>

                <View style={styles.cardFooter}>
                  <Text style={styles.cardPrice}>{item.priceFormatted}</Text>

                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => handleQuickAdd(item)}
                    style={styles.addBtn}
                  >
                    <Ionicons name="add" size={16} color="#ffffff" />
                    <Text style={styles.addBtnText}>
                      {item.category === 'Pastries' ? 'Add' : 'Customize'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        })}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  categoryBar: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(65, 48, 22, 0.08)',
    paddingVertical: 10,
  },
  categoryScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
    backgroundColor: Colors.backgroundSubtle,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  categoryPillActive: {
    backgroundColor: Colors.espresso,
  },
  categoryPillText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  categoryPillTextActive: {
    color: '#ffffff',
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    gap: 14,
  },
  headerInfo: {
    marginBottom: 6,
  },
  categoryHeading: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.espresso,
    letterSpacing: -0.2,
  },
  categorySub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  menuCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: 'rgba(65, 48, 22, 0.08)',
    shadowColor: Colors.espresso,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  cardImageWrap: {
    width: 82,
    height: 82,
    borderRadius: 16,
    backgroundColor: Colors.backgroundSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6,
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  popularBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: Colors.goldBright,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  popularText: {
    fontSize: 8,
    fontWeight: '900',
    color: Colors.espresso,
  },
  cardBody: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: Colors.espresso,
    marginBottom: 3,
  },
  cardDetail: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 16,
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardPrice: {
    fontSize: 15,
    fontWeight: '900',
    color: Colors.gold,
  },
  addBtn: {
    backgroundColor: Colors.espresso,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addBtnText: {
    color: '#ffffff',
    fontSize: 11.5,
    fontWeight: '700',
  },
});
