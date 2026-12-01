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
import { AppContent } from '../data/content';
import { AssetMap } from '../data/assetMap';

export default function LoyaltyScreen() {
  const { loyaltyRef } = AppContent;
  const [phoneNumber, setPhoneNumber] = useState('4892');
  const [stamps, setStamps] = useState(7);

  const isRewardReady = stamps >= 8;

  const handleSimulateCoffee = () => {
    setStamps((prev) => (prev >= 8 ? 1 : prev + 1));
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ─────────────────────────────────────────────────────────────
          1. HEADER: "LOYALTY PROGRAM"
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.headerBlock}>
        <Text style={styles.eyebrow}>ATELIER REWARDS</Text>
        <Text style={styles.mainHeading}>LOYALTY PROGRAM</Text>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          2. REFERENCE-STYLE LOYALTY CARD (Exact match with website)
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.loyaltyCard}>
        {/* Yellow Circular Sticker in Left Top Corner */}
        <View style={styles.cornerSticker}>
          <Text style={styles.stickerNumber}>8th</Text>
          <Text style={styles.stickerLabel}>FREE</Text>
        </View>

        {/* Mascot in Top Right of Container */}
        <Image
          source={AssetMap.mascotBarista}
          style={styles.baristaMascotTopRight}
          resizeMode="contain"
        />

        {/* Fluted Crystal Glass */}
        <View style={styles.visualContainer}>
          <Image
            source={AssetMap.flatWhiteFaceted}
            style={styles.crystalGlassImg}
            resizeMode="contain"
          />
        </View>

        {/* Massive Bold Headline */}
        <Text style={styles.headline}>
          EVERY 8TH COFFEE IS CREDITED{'\n'}
          <Text style={styles.headlineHighlight}>100% FREE ON FLEUR</Text>
        </Text>

        {/* Large Numbered Steps: 01, 02, 03 */}
        <View style={styles.stepsContainer}>
          {loyaltyRef.steps.map((step) => (
            <View key={step.num} style={styles.stepItem}>
              <View style={styles.stepNumberBadge}>
                <Text style={styles.stepNumberText}>{step.num}</Text>
              </View>
              <Text style={styles.stepDescription}>{step.text}</Text>
            </View>
          ))}
        </View>

        {/* Subtext */}
        <Text style={styles.cardSubtext}>{loyaltyRef.subtext}</Text>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          3. PHONE NUMBER CHECK-IN (Digital Barista Counter Sync)
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.phoneCheckCard}>
        <View style={styles.phoneCheckHeader}>
          <View>
            <Text style={styles.phoneCheckEyebrow}>INSTANT COUNTER CHECK-IN</Text>
            <Text style={styles.phoneCheckTitle}>Your Last 4 Digits</Text>
          </View>
          <View style={styles.phoneStampBadge}>
            <Text style={styles.phoneStampCount}>{stamps}</Text>
            <Text style={styles.phoneStampTotal}>/ 8 STAMPS</Text>
          </View>
        </View>

        <View style={styles.phoneInputRow}>
          <View style={styles.phonePrefix}>
            <Text style={styles.phonePrefixText}>••• - ••• -</Text>
          </View>
          <TextInput
            style={styles.phoneInput}
            value={phoneNumber}
            onChangeText={(val) => setPhoneNumber(val.replace(/[^0-9]/g, '').slice(0, 4))}
            keyboardType="number-pad"
            maxLength={4}
            placeholder="4892"
            placeholderTextColor="rgba(65, 48, 22, 0.4)"
          />
        </View>

        {/* Live Status Banner */}
        <View style={[styles.statusBanner, isRewardReady && styles.statusBannerReward]}>
          <Text style={styles.statusBannerIcon}>{isRewardReady ? '🎉' : '☕'}</Text>
          <View style={{ flex: 1 }}>
            <Text style={[styles.statusBannerText, isRewardReady && styles.statusBannerTextReward]}>
              {isRewardReady
                ? 'Your 8th cup is 100% on the house!'
                : `Only ${8 - stamps} more ${8 - stamps === 1 ? 'cup' : 'cups'} until your free coffee.`}
            </Text>
          </View>
        </View>

        {/* Simulate Order Action */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleSimulateCoffee}
          style={styles.simulateBtn}
        >
          <Ionicons name="cafe" size={16} color="#ffffff" />
          <Text style={styles.simulateBtnText}>
            {isRewardReady ? 'Reset Pass Cycle' : '+ Log Coffee at Atelier Bar'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 48 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  headerBlock: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 10,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.gold,
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  mainHeading: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.espresso,
    letterSpacing: -0.6,
  },

  // Reference Loyalty Card
  loyaltyCard: {
    marginHorizontal: 16,
    marginTop: 10,
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.25)',
    shadowColor: '#2a1e0d',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
    position: 'relative',
    overflow: 'hidden',
  },
  cornerSticker: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#ffd15c',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 4,
  },
  stickerNumber: {
    fontSize: 18,
    fontWeight: '900',
    color: '#2a1e0d',
    lineHeight: 20,
  },
  stickerLabel: {
    fontSize: 9,
    fontWeight: '900',
    color: '#2a1e0d',
    letterSpacing: 0.6,
  },
  visualContainer: {
    height: 190,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginTop: 8,
    marginBottom: 6,
  },
  crystalGlassImg: {
    width: '65%',
    height: '100%',
  },
  baristaMascotTopRight: {
    position: 'absolute',
    top: 14,
    right: 16,
    width: 68,
    height: 68,
    zIndex: 5,
  },
  headline: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.espresso,
    lineHeight: 26,
    letterSpacing: -0.4,
    marginBottom: 16,
  },
  headlineHighlight: {
    color: Colors.gold,
  },
  stepsContainer: {
    gap: 12,
    marginBottom: 16,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepNumberBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(184, 134, 59, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    fontSize: 13,
    fontWeight: '900',
    color: Colors.goldDark,
  },
  stepDescription: {
    flex: 1,
    fontSize: 13,
    color: Colors.espresso,
    fontWeight: '600',
    lineHeight: 18,
  },
  cardSubtext: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    fontWeight: '600',
    borderTopWidth: 1,
    borderTopColor: 'rgba(65, 48, 22, 0.08)',
    paddingTop: 12,
  },

  // Phone check-in card
  phoneCheckCard: {
    marginHorizontal: 16,
    marginTop: 20,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.2)',
    shadowColor: '#2a1e0d',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  phoneCheckHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  phoneCheckEyebrow: {
    fontSize: 9,
    fontWeight: '800',
    color: Colors.gold,
    letterSpacing: 1,
    marginBottom: 2,
  },
  phoneCheckTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.espresso,
  },
  phoneStampBadge: {
    flexDirection: 'row',
    alignItems: 'baseline',
    backgroundColor: 'rgba(184, 134, 59, 0.12)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 3,
  },
  phoneStampCount: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.goldDark,
  },
  phoneStampTotal: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.goldDark,
  },
  phoneInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(65, 48, 22, 0.05)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.25)',
    marginBottom: 14,
  },
  phonePrefix: {
    marginRight: 6,
  },
  phonePrefixText: {
    fontSize: 18,
    fontWeight: '700',
    color: 'rgba(65, 48, 22, 0.5)',
    letterSpacing: 2,
  },
  phoneInput: {
    flex: 1,
    fontSize: 20,
    fontWeight: '900',
    color: Colors.espresso,
    letterSpacing: 4,
    padding: 0,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(184, 134, 59, 0.08)',
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
  },
  statusBannerReward: {
    backgroundColor: '#fff7db',
    borderWidth: 1,
    borderColor: '#ffd15c',
  },
  statusBannerIcon: {
    fontSize: 20,
  },
  statusBannerText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.espresso,
  },
  statusBannerTextReward: {
    color: '#855800',
  },
  simulateBtn: {
    backgroundColor: Colors.gold,
    paddingVertical: 12,
    paddingHorizontal: 26,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    gap: 8,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 2,
  },
  simulateBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#ffffff',
  },
});
