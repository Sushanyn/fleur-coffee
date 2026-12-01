import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { AppContent } from '../data/content';
import { AssetMap } from '../data/assetMap';

export default function VisitScreen() {
  const { visit } = AppContent;

  const openStatus = useMemo(() => {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();

    const isWeekend = day === 0 || day === 6;
    const schedule = isWeekend ? visit.hours[1] : visit.hours[0];

    const isOpen = hour >= schedule.openHour && hour < schedule.closeHour;
    return {
      isOpen,
      text: isOpen ? 'Open now' : 'Closed now',
      closesAt: schedule.closeHour > 12 ? `${schedule.closeHour - 12}:00 PM` : `${schedule.closeHour}:00 AM`,
    };
  }, [visit.hours]);

  const safeOpenUrl = async (url: string, fallbackUrl?: string) => {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'tel:') return;
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
        return;
      }
      if (fallbackUrl) {
        const fbParsed = new URL(fallbackUrl);
        if (fbParsed.protocol === 'https:') {
          await Linking.openURL(fallbackUrl);
        }
      }
    } catch {
      // Ignore invalid or unsupported URLs safely
    }
  };

  const handleOpenMaps = () => {
    const query = encodeURIComponent(`${visit.address}, ${visit.city}`);
    safeOpenUrl(`https://maps.apple.com/?q=${query}`, `https://maps.google.com/?q=${query}`);
  };

  const handleCall = () => {
    safeOpenUrl('tel:+17185550192');
  };

  const handleInstagram = () => {
    safeOpenUrl('https://instagram.com');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ─────────────────────────────────────────────────────────────
          1. HEADER: Clean & Clear Title + Status
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.headerBlock}>
        <Text style={styles.eyebrow}>FLAGSHIP COUNTER</Text>
        <Text style={styles.headingTitle}>Slow coffee in Brooklyn.</Text>

        {/* Live Status Indicator Pill */}
        <View style={styles.statusPill}>
          <View
            style={[
              styles.statusDot,
              { backgroundColor: openStatus.isOpen ? Colors.success : Colors.error },
            ]}
          />
          <Text
            style={[
              styles.statusText,
              { color: openStatus.isOpen ? Colors.success : Colors.error },
            ]}
          >
            {openStatus.text} {openStatus.isOpen && `• Closes at ${openStatus.closesAt}`}
          </Text>
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          2. LOCATION & MAP CARD: Sleek, Clear & Visual
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.locationCard}>
        {/* Address & Neighborhood */}
        <View style={styles.locationHeader}>
          <Text style={styles.addressMain}>{visit.address}</Text>
          <Text style={styles.citySub}>{visit.city}</Text>
          <Text style={styles.crossStreet}>Between 5th & Flatbush Ave</Text>
        </View>

        {/* Aesthetic Map Preview Stage with Custom Fleur Marker */}
        <TouchableOpacity activeOpacity={0.9} onPress={handleOpenMaps} style={styles.mapStage}>
          {/* Subtle Map Grid lines */}
          <View style={styles.mapGridLineH1} />
          <View style={styles.mapGridLineH2} />
          <View style={styles.mapGridLineV1} />
          <View style={styles.mapGridLineV2} />

          {/* Central Fleur Custom Pin Marker */}
          <View style={styles.pinWrapper}>
            <View style={styles.pinPulse} />
            <View style={styles.pinBadge}>
              <Text style={styles.pinIcon}>☕</Text>
              <Text style={styles.pinText}>FLEUR</Text>
            </View>
          </View>

          {/* Map Tap Hint */}
          <View style={styles.mapTapHint}>
            <Ionicons name="map-outline" size={13} color="#413016" />
            <Text style={styles.mapTapHintText}>Tap to open Apple / Google Maps</Text>
          </View>
        </TouchableOpacity>

        {/* Minimalist Action Buttons (Compact Auto-width Pills) */}
        <View style={styles.minimalActionRow}>
          <TouchableOpacity activeOpacity={0.8} onPress={handleOpenMaps} style={styles.minBtnPrimary}>
            <Ionicons name="navigate-outline" size={14} color="#ffffff" />
            <Text style={styles.minBtnPrimaryText}>Directions</Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.8} onPress={handleCall} style={styles.minBtnSecondary}>
            <Ionicons name="call-outline" size={14} color={Colors.espresso} />
            <Text style={styles.minBtnSecondaryText}>Call</Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.8} onPress={handleInstagram} style={styles.minBtnSecondary}>
            <Ionicons name="logo-instagram" size={14} color={Colors.espresso} />
            <Text style={styles.minBtnSecondaryText}>@fleur</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          3. OPENING HOURS (Clear Minimalist Table)
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.hoursCard}>
        <View style={styles.cardHeaderRow}>
          <Ionicons name="time-outline" size={16} color={Colors.gold} />
          <Text style={styles.cardHeaderText}>OPENING HOURS</Text>
        </View>

        <View style={styles.hoursList}>
          {visit.hours.map((h, i) => (
            <View key={i} style={styles.hourRow}>
              <Text style={styles.hourDays}>{h.days}</Text>
              <Text style={styles.hourTime}>{h.time}</Text>
            </View>
          ))}
        </View>

        <View style={styles.hoursNote}>
          <Text style={styles.hoursNoteText}>
            ✓ Fresh batch roasts Tuesday & Thursday mornings.
          </Text>
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          4. ATELIER HOST: Fleurie Welcome Card
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.hostCard}>
        <Image
          source={AssetMap.mascotWalking}
          style={styles.hostMascot}
          resizeMode="contain"
        />
        <View style={styles.hostContent}>
          <Text style={styles.hostBadge}>🐝 ATELIER HOST • FLEURIE</Text>
          <Text style={styles.hostQuote}>
            "Stop by for slow pour-overs & warm pastries. See you at the bar!"
          </Text>
          <Text style={styles.hostAddress}>482 Bergen St • Brooklyn, NY</Text>
        </View>
      </View>

      <View style={{ height: 40 }} />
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
    paddingTop: 18,
    paddingBottom: 14,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.gold,
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  headingTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.espresso,
    letterSpacing: -0.6,
    marginBottom: 10,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.22)',
    shadowColor: '#2a1e0d',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '800',
  },

  // Location Card
  locationCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.2)',
    shadowColor: '#2a1e0d',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 2,
  },
  locationHeader: {
    marginBottom: 14,
  },
  addressMain: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.espresso,
    letterSpacing: -0.3,
  },
  citySub: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginTop: 2,
  },
  crossStreet: {
    fontSize: 12,
    color: Colors.goldDark,
    fontWeight: '600',
    marginTop: 3,
  },

  // Map Stage Preview
  mapStage: {
    height: 150,
    borderRadius: 18,
    backgroundColor: '#f5efe6',
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.2)',
    position: 'relative',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  mapGridLineH1: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 40,
    height: 1,
    backgroundColor: 'rgba(184, 134, 59, 0.15)',
  },
  mapGridLineH2: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 45,
    height: 1,
    backgroundColor: 'rgba(184, 134, 59, 0.15)',
  },
  mapGridLineV1: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 80,
    width: 1,
    backgroundColor: 'rgba(184, 134, 59, 0.15)',
  },
  mapGridLineV2: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 90,
    width: 1,
    backgroundColor: 'rgba(184, 134, 59, 0.15)',
  },
  pinWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinPulse: {
    position: 'absolute',
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: 'rgba(184, 134, 59, 0.2)',
  },
  pinBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.espresso,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 5,
    borderWidth: 1.5,
    borderColor: '#ffffff',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  pinIcon: {
    fontSize: 12,
  },
  pinText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 0.8,
  },
  mapTapHint: {
    position: 'absolute',
    bottom: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  mapTapHintText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.espresso,
  },

  // Minimalist Action Buttons
  minimalActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  minBtnPrimary: {
    backgroundColor: Colors.gold,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 2,
  },
  minBtnPrimaryText: {
    color: '#ffffff',
    fontSize: 12.5,
    fontWeight: '800',
  },
  minBtnSecondary: {
    backgroundColor: '#ffffff',
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.35)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  minBtnSecondaryText: {
    color: Colors.espresso,
    fontSize: 12.5,
    fontWeight: '700',
  },

  // Opening Hours Card
  hoursCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.18)',
    shadowColor: '#2a1e0d',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 14,
  },
  cardHeaderText: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.gold,
    letterSpacing: 1,
  },
  hoursList: {
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(65, 48, 22, 0.06)',
    paddingBottom: 14,
  },
  hourRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hourDays: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.espresso,
  },
  hourTime: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  hoursNote: {
    marginTop: 10,
  },
  hoursNoteText: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    fontWeight: '600',
  },

  // Host Card
  hostCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(184, 134, 59, 0.3)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    shadowColor: '#2a1e0d',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  hostMascot: {
    width: 74,
    height: 74,
  },
  hostContent: {
    flex: 1,
  },
  hostBadge: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.gold,
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  hostQuote: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.espresso,
    lineHeight: 17,
    marginBottom: 4,
  },
  hostAddress: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
});
