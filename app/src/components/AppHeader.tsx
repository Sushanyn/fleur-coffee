import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { AssetMap } from '../data/assetMap';
import { useCart } from '../context/CartContext';

interface AppHeaderProps {
  onOpenCart: () => void;
  onOpenVisit?: () => void;
  onOpenNotFound?: () => void;
}

export default function AppHeader({ onOpenCart, onOpenVisit, onOpenNotFound }: AppHeaderProps) {
  const insets = useSafeAreaInsets();
  const { cartCount, showPushNotification } = useCart();

  return (
    <View style={[styles.headerContainer, { paddingTop: Math.max(insets.top, 12) + 6 }]}>
      <View style={styles.leftRow}>
        <View style={styles.logoBadge}>
          <Image 
            source={AssetMap.logoIris} 
            style={styles.logoImage} 
            resizeMode="contain" 
          />
        </View>

        <TouchableOpacity 
          activeOpacity={0.7} 
          onPress={onOpenVisit}
          style={styles.titleColumn}
        >
          <View style={styles.brandRow}>
            <Text style={styles.brandName}>FLEUR</Text>
            <View style={styles.liveDot} />
          </View>
          <Text style={styles.locationSubtitle} numberOfLines={1}>
            Flagship • 482 Bergen St, Brooklyn
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.rightActionsRow}>
        {/* Push Notification Test Trigger */}
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => showPushNotification('Your Raspberry Raf is ready at the pickup bar! ☕')}
          style={styles.headerIconBtn}
          accessibilityLabel="Test Pickup Push Alert"
        >
          <Ionicons name="notifications-outline" size={19} color={Colors.espresso} />
        </TouchableOpacity>

        {/* 404 Test Page Trigger */}
        {onOpenNotFound && (
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={onOpenNotFound}
            style={styles.notFoundPill}
            accessibilityLabel="Preview 404 Screen"
          >
            <Text style={styles.notFoundPillText}>404</Text>
          </TouchableOpacity>
        )}

        {/* Bag Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onOpenCart}
          style={styles.cartButton}
          accessibilityLabel={`View bag with ${cartCount} items`}
        >
          <Ionicons name="bag-handle-outline" size={20} color={Colors.espresso} />
          {cartCount > 0 ? (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </View>
          ) : null}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(65, 48, 22, 0.08)',
    shadowColor: '#413016',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    zIndex: 100,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  logoBadge: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: Colors.goldLight,
    borderWidth: 1,
    borderColor: Colors.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  titleColumn: {
    flex: 1,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brandName: {
    fontFamily: 'System',
    fontSize: 17,
    fontWeight: '900',
    color: Colors.espresso,
    letterSpacing: 0.5,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Colors.success,
  },
  locationSubtitle: {
    fontSize: 11.5,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginTop: 1,
  },
  cartButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.goldLight,
    borderWidth: 1,
    borderColor: Colors.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  rightActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(65, 48, 22, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(184, 134, 59, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.3)',
  },
  notFoundPillText: {
    fontSize: 10,
    fontWeight: '900',
    color: Colors.goldDark,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: Colors.espresso,
    borderRadius: 10,
    minWidth: 19,
    height: 19,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: '#ffffff',
  },
  cartBadgeText: {
    color: Colors.goldBright,
    fontSize: 10,
    fontWeight: '900',
  },
});
