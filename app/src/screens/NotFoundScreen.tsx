import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { AssetMap } from '../data/assetMap';
import { useCart } from '../context/CartContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface NotFoundScreenProps {
  onGoHome: () => void;
  onGoMenu: () => void;
}

export default function NotFoundScreen({ onGoHome, onGoMenu }: NotFoundScreenProps) {
  const { showPushNotification } = useCart();

  const handleTestPush = () => {
    showPushNotification('Your Raspberry Raf is ready at the pickup bar! ☕');
  };

  return (
    <View style={styles.container}>
      {/* Background Watermark 404 */}
      <Text style={styles.watermarkText} pointerEvents="none">
        404
      </Text>

      {/* Mascot Stage */}
      <View style={styles.mascotStage}>
        {/* Ambient Warm Radial Circle */}
        <View style={styles.ambientGlow} />

        {/* Speech Bubble */}
        <View style={styles.speechBubble}>
          <Text style={styles.speechText}>"You're lost, there's no coffee here! 🐝"</Text>
          <Text style={styles.speechSub}>Head back to the espresso counter</Text>
        </View>

        {/* Walking/Lost Mascot Fleurie */}
        <Image
          source={AssetMap.mascotWalking}
          style={styles.mascotImg}
          resizeMode="contain"
        />
      </View>

      {/* 404 Status Chip */}
      <View style={styles.badgeChip}>
        <Ionicons name="compass-outline" size={14} color={Colors.goldDark} />
        <Text style={styles.badgeChipText}>404 • PAGE NOT FOUND</Text>
      </View>

      {/* Main Headline in English */}
      <Text style={styles.mainHeading}>You are lost,{'\n'}there's no coffee here</Text>

      <Text style={styles.subline}>
        Looks like this table doesn't exist or your cup was already enjoyed.
        Head back to the menu for a fresh artisanal brew!
      </Text>

      {/* Minimalist Action Buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity activeOpacity={0.85} onPress={onGoMenu} style={styles.primaryBtn}>
          <Ionicons name="cafe" size={15} color="#ffffff" />
          <Text style={styles.primaryBtnText}>See the menu</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.85} onPress={onGoHome} style={styles.secondaryBtn}>
          <Ionicons name="home-outline" size={15} color={Colors.espresso} />
          <Text style={styles.secondaryBtnText}>Back to Home</Text>
        </TouchableOpacity>
      </View>

      {/* Bonus Pickup Alert Demo Button */}
      <TouchableOpacity activeOpacity={0.8} onPress={handleTestPush} style={styles.pushDemoBtn}>
        <Ionicons name="notifications-outline" size={14} color={Colors.goldDark} />
        <Text style={styles.pushDemoText}>Test Pickup Push Alert 🔔</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  watermarkText: {
    position: 'absolute',
    top: '12%',
    fontSize: 160,
    fontWeight: '900',
    color: 'rgba(65, 48, 22, 0.04)',
    letterSpacing: -6,
  },
  mascotStage: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 20,
    marginTop: -20,
  },
  ambientGlow: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(184, 134, 59, 0.12)',
  },
  speechBubble: {
    backgroundColor: '#ffffff',
    borderWidth: 1.5,
    borderColor: 'rgba(184, 134, 59, 0.35)',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 12,
    shadowColor: '#2a1e0d',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    alignItems: 'center',
  },
  speechText: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.espresso,
  },
  speechSub: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.goldDark,
    marginTop: 2,
  },
  mascotImg: {
    width: 140,
    height: 140,
  },
  badgeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(184, 134, 59, 0.12)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.25)',
    marginBottom: 12,
  },
  badgeChipText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.goldDark,
    letterSpacing: 1,
  },
  mainHeading: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.espresso,
    textAlign: 'center',
    lineHeight: 34,
    letterSpacing: -0.5,
    marginBottom: 12,
  },
  subline: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
    maxWidth: 320,
    marginBottom: 24,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  primaryBtn: {
    backgroundColor: Colors.gold,
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 2,
  },
  primaryBtnText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#ffffff',
  },
  secondaryBtn: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.35)',
    paddingVertical: 11,
    paddingHorizontal: 20,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  secondaryBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.espresso,
  },
  pushDemoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 100,
    backgroundColor: 'rgba(184, 134, 59, 0.08)',
  },
  pushDemoText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.goldDark,
  },
});
