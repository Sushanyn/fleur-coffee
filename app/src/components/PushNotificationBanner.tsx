import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { AssetMap } from '../data/assetMap';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface PushNotificationBannerProps {
  visible: boolean;
  title?: string;
  message: string;
  onDismiss: () => void;
  onPress?: () => void;
}

export default function PushNotificationBanner({
  visible,
  title = 'FLEUR COFFEE ATELIER',
  message,
  onDismiss,
  onPress,
}: PushNotificationBannerProps) {
  const insets = useSafeAreaInsets();
  const translateY = useRef(new Animated.Value(-150)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const [shouldRender, setShouldRender] = React.useState(visible);

  useEffect(() => {
    if (visible) {
      setShouldRender(true);
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: insets.top + 6,
          useNativeDriver: true,
          tension: 80,
          friction: 9,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();

      // Auto dismiss after 7 seconds
      const timer = setTimeout(() => {
        handleDismiss();
      }, 7000);

      return () => clearTimeout(timer);
    } else {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -150,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShouldRender(false);
      });
    }
  }, [visible, insets.top]);

  const handleDismiss = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -150,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShouldRender(false);
      onDismiss();
    });
  };

  if (!shouldRender) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY }],
          opacity,
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => {
          onPress?.();
          handleDismiss();
        }}
        style={styles.innerCard}
      >
        {/* Top iOS Header Row */}
        <View style={styles.topRow}>
          <View style={styles.appIdentity}>
            <View style={styles.logoBadge}>
              <Image source={AssetMap.logoIris} style={styles.logoImg} resizeMode="contain" />
            </View>
            <Text style={styles.appName}>{title}</Text>
          </View>
          <View style={styles.timeBadge}>
            <Text style={styles.timeText}>now</Text>
            <TouchableOpacity onPress={handleDismiss} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Ionicons name="close" size={16} color="rgba(65, 48, 22, 0.4)" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Notification Body with Coffee Badge */}
        <View style={styles.bodyRow}>
          <View style={styles.coffeeIconBox}>
            <Text style={styles.coffeeIcon}>☕</Text>
          </View>
          <View style={styles.textWrap}>
            <Text style={styles.notificationHeading}>Order Ready for Pickup! 🔔</Text>
            <Text style={styles.notificationMessage}>{message}</Text>
          </View>
        </View>

        {/* Bottom subtle bar */}
        <View style={styles.footerRow}>
          <Text style={styles.footerHint}>Pickup Counter • 482 Bergen St, Brooklyn</Text>
          <Ionicons name="chevron-forward" size={12} color={Colors.gold} />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 12,
    right: 12,
    zIndex: 9999,
    shadowColor: '#2a1e0d',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 10,
  },
  innerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(184, 134, 59, 0.35)',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  appIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBadge: {
    width: 22,
    height: 22,
    borderRadius: 7,
    backgroundColor: 'rgba(184, 134, 59, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 2,
  },
  logoImg: {
    width: '100%',
    height: '100%',
  },
  appName: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.goldDark,
    letterSpacing: 0.8,
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timeText: {
    fontSize: 11,
    color: 'rgba(65, 48, 22, 0.45)',
    fontWeight: '600',
  },
  bodyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  coffeeIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(184, 134, 59, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.25)',
  },
  coffeeIcon: {
    fontSize: 18,
  },
  textWrap: {
    flex: 1,
  },
  notificationHeading: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.espresso,
    marginBottom: 2,
  },
  notificationMessage: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.espresso,
    lineHeight: 18,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(65, 48, 22, 0.06)',
  },
  footerHint: {
    fontSize: 10.5,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
});
