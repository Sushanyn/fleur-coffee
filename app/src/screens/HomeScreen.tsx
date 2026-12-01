import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { AppContent, HeroDrink, FeaturedSliderDrink } from '../data/content';
import { AssetMap } from '../data/assetMap';
import { useCart } from '../context/CartContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface HomeScreenProps {
  onGoToMenu: () => void;
  onGoToLoyalty: () => void;
}

export default function HomeScreen({ onGoToMenu, onGoToLoyalty }: HomeScreenProps) {
  const { heroDrinks, studentPerk, featuredSliderDrinks, loyaltyRef } = AppContent;

  // Hero rotation state
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  // Featured slider state
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);

  const { addToCart, setCustomizingItem } = useCart();

  // Auto-rotate hero signature drink every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroIndex((prev) => (prev + 1) % heroDrinks.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroDrinks.length]);

  const activeHero: HeroDrink = heroDrinks[activeHeroIndex];
  const activeHeroImage = AssetMap[activeHero.imageKey] || AssetMap.raspberryRaf;
  const leftBotanical = AssetMap[activeHero.botanicals.leftKey] || AssetMap.raspberry1;
  const rightBotanical = AssetMap[activeHero.botanicals.rightKey] || AssetMap.raspberry2;
  const accentBotanical = AssetMap[activeHero.botanicals.accentKey] || AssetMap.vanillaOrchid;

  // Active featured drink
  const currentFeatured: FeaturedSliderDrink = featuredSliderDrinks[featuredIndex];
  const currentSize = currentFeatured.sizes[selectedSizeIndex] || currentFeatured.sizes[0];
  const currentPrice = currentFeatured.basePrice + (currentSize?.extra || 0);

  const handlePrevFeatured = () => {
    setFeaturedIndex((prev) => (prev === 0 ? featuredSliderDrinks.length - 1 : prev - 1));
    setSelectedSizeIndex(0);
  };

  const handleNextFeatured = () => {
    setFeaturedIndex((prev) => (prev + 1) % featuredSliderDrinks.length);
    setSelectedSizeIndex(0);
  };

  const handleAddFeatured = () => {
    const matchedMenuItem = AppContent.menuItems.find((m) => m.id === currentFeatured.id) || {
      id: currentFeatured.id,
      name: currentFeatured.name,
      detail: currentFeatured.subtitle,
      price: currentFeatured.basePrice,
      priceFormatted: `$${currentFeatured.basePrice.toFixed(2)}`,
      imageKey: currentFeatured.imageKey,
      category: 'Signatures',
    };

    addToCart(matchedMenuItem, {
      size: currentSize.label,
      sizePrice: currentSize.extra,
      milk: 'Pasture Whole Milk',
      milkPrice: 0,
      ice: 'Normal Ice',
      sweetness: '100% Standard',
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ─────────────────────────────────────────────────────────────
          1. APPLE-STYLE HERO STAGE: "Coffee, slowly."
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.heroCard}>
        {/* Top Atelier Crest Header */}
        <View style={styles.heroHeaderRow}>
          <View style={styles.brandCrest}>
            <Image source={AssetMap.logoIris} style={styles.brandLogo} resizeMode="contain" />
          </View>
          <View style={styles.brandTitleWrap}>
            <Text style={styles.brandTitle}>FLEUR</Text>
            <Text style={styles.brandSub}>FLAGSHIP ATELIER • BROOKLYN</Text>
          </View>
          <View style={styles.heroBadgeChip}>
            <Text style={styles.heroBadgeChipText}>{activeHero.badge}</Text>
          </View>
        </View>

        {/* Central Stage: Signature Glass + Floating Botanicals */}
        <View style={styles.heroCenterStage}>
          {/* Left Botanical */}
          <Image source={leftBotanical} style={styles.heroBotLeft} resizeMode="contain" />
          {/* Right Botanical */}
          <Image source={rightBotanical} style={styles.heroBotRight} resizeMode="contain" />
          {/* Vanilla Orchid Accent */}
          <Image source={accentBotanical} style={styles.heroBotAccent} resizeMode="contain" />

          {/* Flying Mascot with Order Receipt */}
          <View style={styles.heroFlyingMascotWrap}>
            <Image source={AssetMap.mascotFlyingOrder} style={styles.heroFlyingMascot} resizeMode="contain" />
          </View>

          {/* Main Glass */}
          <Image source={activeHeroImage} style={styles.heroDrinkImage} resizeMode="contain" />
        </View>

        {/* Bottom Hero Typography: Haute-Couture Title */}
        <View style={styles.heroTypographyWrap}>
          <Text style={styles.heroWordCoffee}>Coffee,</Text>
          <Text style={styles.heroWordSlowly}>slowly.</Text>
        </View>

        <Text style={styles.heroTagline}>{activeHero.tagline}</Text>

        {/* Carousel Indicator Dots */}
        <View style={styles.carouselDotsRow}>
          {heroDrinks.map((d, i) => (
            <TouchableOpacity
              key={d.id}
              onPress={() => setActiveHeroIndex(i)}
              style={[styles.carouselDot, activeHeroIndex === i && styles.carouselDotActive]}
            />
          ))}
        </View>

        {/* Hero CTA Actions */}
        <View style={styles.heroCtaRow}>
          <TouchableOpacity activeOpacity={0.85} onPress={onGoToMenu} style={styles.heroPrimaryBtn}>
            <Text style={styles.heroPrimaryBtnText}>See the menu</Text>
            <Ionicons name="arrow-forward" size={16} color="#ffffff" />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.85} onPress={onGoToLoyalty} style={styles.heroSecondaryBtn}>
            <Text style={styles.heroSecondaryBtnText}>8th Free 🎁</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          2. ISIC STUDENT PERK BANNER (New Clean Web Section)
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.studentBanner}>
        {/* Background Watermark Fleur */}
        <Text style={styles.studentWatermark} pointerEvents="none">
          Fleur
        </Text>

        <View style={styles.studentTopRow}>
          <View style={styles.studentBadge}>
            <Text style={styles.studentBadgeText}>✦ {studentPerk.badge}</Text>
          </View>
        </View>

        {/* Punchy Title */}
        <Text style={styles.studentTitle}>
          Show your ISIC{'\n'}
          <Text style={styles.studentHighlight}>& get 25% OFF</Text>
        </Text>

        <Text style={styles.studentDesc}>{studentPerk.description}</Text>

        {/* Checklist */}
        <View style={styles.perksList}>
          {studentPerk.perks.map((p, i) => (
            <View key={i} style={styles.perkItem}>
              <Text style={styles.perkCheck}>✓</Text>
              <Text style={styles.perkText}>{p}</Text>
            </View>
          ))}
        </View>

        {/* Mascot with Speech Bubble + Button */}
        <View style={styles.studentFooterRow}>
          <TouchableOpacity activeOpacity={0.85} onPress={onGoToMenu} style={styles.studentCtaBtn}>
            <Text style={styles.studentCtaBtnText}>See the menu</Text>
            <Ionicons name="arrow-forward" size={14} color="#ffffff" />
          </TouchableOpacity>

          <View style={styles.studentMascotWrap}>
            <View style={styles.speechBubble}>
              <Text style={styles.speechHeading}>{studentPerk.speech}</Text>
              <Text style={styles.speechSub}>{studentPerk.speechSub}</Text>
            </View>
            <Image source={AssetMap.mascotLaptop} style={styles.studentMascotImg} resizeMode="contain" />
          </View>
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          3. FEATURED PROFILES SLIDER (Interactive with sizes)
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionEyebrow}>SPECIALTY SELECTION</Text>
        <Text style={styles.sectionTitle}>FEATURED PROFILES</Text>
      </View>

      <View style={styles.featuredCard}>
        {/* Top Card Bar: Category & Slider Arrows */}
        <View style={styles.featuredTopBar}>
          <View style={styles.featuredCategoryChip}>
            <Text style={styles.featuredCategoryText}>{currentFeatured.category}</Text>
          </View>
          <View style={styles.sliderArrows}>
            <TouchableOpacity onPress={handlePrevFeatured} style={styles.arrowBtn}>
              <Ionicons name="chevron-back" size={18} color={Colors.espresso} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleNextFeatured} style={styles.arrowBtn}>
              <Ionicons name="chevron-forward" size={18} color={Colors.espresso} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Drink Image with Floating Botanical Accent */}
        <View style={styles.featuredVisual}>
          <Image
            source={AssetMap[currentFeatured.imageKey] || AssetMap.raspberryRaf}
            style={styles.featuredImage}
            resizeMode="contain"
          />
          {AssetMap[currentFeatured.botanicalKey] && (
            <Image
              source={AssetMap[currentFeatured.botanicalKey]}
              style={styles.featuredBotanical}
              resizeMode="contain"
            />
          )}
        </View>

        <Text style={styles.featuredName}>{currentFeatured.name}</Text>
        <Text style={styles.featuredSubtitle}>{currentFeatured.subtitle}</Text>

        {/* Size Switcher */}
        <View style={styles.sizeSwitcher}>
          {currentFeatured.sizes.map((s, idx) => (
            <TouchableOpacity
              key={s.label}
              activeOpacity={0.7}
              onPress={() => setSelectedSizeIndex(idx)}
              style={[styles.sizePill, selectedSizeIndex === idx && styles.sizePillActive]}
            >
              <Text style={[styles.sizePillText, selectedSizeIndex === idx && styles.sizePillTextActive]}>
                {s.label} {s.extra > 0 ? `(+$${s.extra.toFixed(2)})` : ''}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Add Action Bar */}
        <View style={styles.featuredPriceRow}>
          <View>
            <Text style={styles.priceLabel}>PRICE</Text>
            <Text style={styles.featuredPriceText}>${currentPrice.toFixed(2)}</Text>
          </View>

          <TouchableOpacity activeOpacity={0.85} onPress={handleAddFeatured} style={styles.addFeaturedBtn}>
            <Text style={styles.addFeaturedBtnText}>Add to Bag</Text>
            <Ionicons name="bag-add" size={16} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          4. LOYALTY PROGRAM (Reference Card from LoyaltyClub.tsx)
         ───────────────────────────────────────────────────────────── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionEyebrow}>SLOW REWARD</Text>
        <Text style={styles.sectionTitle}>LOYALTY PROGRAM</Text>
      </View>

      <View style={styles.loyaltyRefCard}>
        {/* Yellow Circular Sticker in Left Corner */}
        <View style={styles.loyaltySticker}>
          <Text style={styles.stickerCenterText}>{loyaltyRef.stickerCenter}</Text>
          <Text style={styles.stickerSubText}>{loyaltyRef.stickerSub}</Text>
        </View>

        {/* Mascot in Top Right Corner of Container */}
        <Image
          source={AssetMap.mascotBarista}
          style={styles.loyaltyBaristaTopRight}
          resizeMode="contain"
        />

        {/* Visual: Fluted Crystal Glass */}
        <View style={styles.loyaltyVisualWrap}>
          <Image source={AssetMap.flatWhiteFaceted} style={styles.loyaltyGlassImg} resizeMode="contain" />
        </View>

        {/* Massive Bold Headline */}
        <Text style={styles.loyaltyHeadline}>
          EVERY 8TH COFFEE IS CREDITED{'\n'}
          <Text style={styles.loyaltyHighlight}>100% FREE ON FLEUR</Text>
        </Text>

        {/* 3 Clean Numbered Steps: 01, 02, 03 */}
        <View style={styles.loyaltyStepsList}>
          {loyaltyRef.steps.map((step) => (
            <View key={step.num} style={styles.loyaltyStepRow}>
              <View style={styles.stepNumCircle}>
                <Text style={styles.stepNumText}>{step.num}</Text>
              </View>
              <Text style={styles.stepDescText}>{step.text}</Text>
            </View>
          ))}
        </View>

        {/* CTA & Subtext */}
        <View style={styles.loyaltyBottomRow}>
          <TouchableOpacity activeOpacity={0.85} onPress={onGoToLoyalty} style={styles.loyaltyCtaBtn}>
            <Text style={styles.loyaltyCtaBtnText}>Open Loyalty Pass</Text>
            <Ionicons name="arrow-forward" size={15} color="#ffffff" />
          </TouchableOpacity>
          <Text style={styles.loyaltySubtext}>{loyaltyRef.subtext}</Text>
        </View>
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

  // 1. Apple Hero Card
  heroCard: {
    marginHorizontal: 16,
    marginTop: 14,
    backgroundColor: '#faf7f2',
    borderRadius: 32,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.22)',
    shadowColor: '#2a1e0d',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
    overflow: 'hidden',
  },
  heroHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  brandCrest: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(184, 134, 59, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },
  brandLogo: {
    width: '100%',
    height: '100%',
  },
  brandTitleWrap: {
    flex: 1,
    marginLeft: 10,
  },
  brandTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.espresso,
    letterSpacing: 1.5,
  },
  brandSub: {
    fontSize: 9,
    fontWeight: '700',
    color: Colors.gold,
    letterSpacing: 0.8,
  },
  heroBadgeChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: 'rgba(184, 134, 59, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.3)',
  },
  heroBadgeChipText: {
    fontSize: 9,
    fontWeight: '800',
    color: Colors.goldDark,
    letterSpacing: 0.6,
  },
  heroCenterStage: {
    height: 250,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginVertical: 4,
  },
  heroDrinkImage: {
    width: '80%',
    height: '90%',
    zIndex: 2,
  },
  heroBotLeft: {
    position: 'absolute',
    left: 8,
    top: 25,
    width: 60,
    height: 60,
    zIndex: 3,
  },
  heroBotRight: {
    position: 'absolute',
    right: 12,
    top: 45,
    width: 55,
    height: 55,
    zIndex: 3,
  },
  heroBotAccent: {
    position: 'absolute',
    right: 28,
    bottom: 15,
    width: 68,
    height: 68,
    zIndex: 3,
  },
  heroFlyingMascotWrap: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 75,
    height: 75,
    zIndex: 4,
  },
  heroFlyingMascot: {
    width: '100%',
    height: '100%',
  },
  heroTypographyWrap: {
    marginTop: 6,
    marginBottom: 4,
  },
  heroWordCoffee: {
    fontSize: 42,
    fontWeight: '900',
    color: Colors.espresso,
    lineHeight: 44,
    letterSpacing: -0.8,
  },
  heroWordSlowly: {
    fontSize: 42,
    fontWeight: '900',
    color: Colors.gold,
    lineHeight: 44,
    letterSpacing: -0.8,
  },
  heroTagline: {
    fontSize: 13,
    color: Colors.textMuted,
    lineHeight: 18,
    marginTop: 4,
    marginBottom: 14,
  },
  carouselDotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
  },
  carouselDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(65, 48, 22, 0.18)',
  },
  carouselDotActive: {
    width: 22,
    backgroundColor: Colors.gold,
  },
  heroCtaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 2,
  },
  heroPrimaryBtn: {
    backgroundColor: Colors.gold,
    paddingVertical: 11,
    paddingHorizontal: 22,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 2,
  },
  heroPrimaryBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#ffffff',
  },
  heroSecondaryBtn: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.35)',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroSecondaryBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.espresso,
  },

  // 2. ISIC Student Perk Banner
  studentBanner: {
    marginHorizontal: 16,
    marginTop: 24,
    backgroundColor: '#241a10',
    borderRadius: 28,
    padding: 22,
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.32)',
  },
  studentWatermark: {
    position: 'absolute',
    right: -20,
    top: -20,
    fontSize: 110,
    fontWeight: '900',
    color: 'rgba(255, 255, 255, 0.04)',
    fontFamily: 'serif',
  },
  studentTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  studentBadge: {
    backgroundColor: 'rgba(184, 134, 59, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.35)',
  },
  studentBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.goldBright,
    letterSpacing: 0.6,
  },
  studentTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#ffffff',
    lineHeight: 30,
    letterSpacing: -0.4,
    marginBottom: 8,
  },
  studentHighlight: {
    color: Colors.goldBright,
  },
  studentDesc: {
    fontSize: 13,
    color: '#d1cbc5',
    lineHeight: 18,
    marginBottom: 14,
  },
  perksList: {
    gap: 8,
    marginBottom: 16,
  },
  perkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  perkCheck: {
    fontSize: 14,
    fontWeight: '900',
    color: Colors.goldBright,
  },
  perkText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#f0ece8',
  },
  studentFooterRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  studentCtaBtn: {
    backgroundColor: Colors.gold,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  studentCtaBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#ffffff',
  },
  studentMascotWrap: {
    alignItems: 'flex-end',
  },
  speechBubble: {
    backgroundColor: '#352516',
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.4)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    marginBottom: 4,
  },
  speechHeading: {
    fontSize: 11,
    fontWeight: '800',
    color: '#ffffff',
  },
  speechSub: {
    fontSize: 9,
    color: '#bfae9c',
  },
  studentMascotImg: {
    width: 65,
    height: 65,
  },

  // 3. Featured Profiles Slider
  sectionHeader: {
    marginTop: 32,
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  sectionEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.gold,
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.espresso,
    letterSpacing: -0.5,
  },
  featuredCard: {
    marginHorizontal: 16,
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.2)',
    shadowColor: '#2a1e0d',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 18,
    elevation: 3,
  },
  featuredTopBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  featuredCategoryChip: {
    backgroundColor: 'rgba(184, 134, 59, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.25)',
  },
  featuredCategoryText: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.goldDark,
    letterSpacing: 0.5,
  },
  sliderArrows: {
    flexDirection: 'row',
    gap: 8,
  },
  arrowBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(65, 48, 22, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredVisual: {
    height: 190,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginVertical: 4,
  },
  featuredImage: {
    width: '75%',
    height: '100%',
  },
  featuredBotanical: {
    position: 'absolute',
    right: 25,
    top: 15,
    width: 50,
    height: 50,
  },
  featuredName: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.espresso,
    marginBottom: 4,
  },
  featuredSubtitle: {
    fontSize: 13,
    color: Colors.textMuted,
    lineHeight: 18,
    marginBottom: 14,
  },
  sizeSwitcher: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  sizePill: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: 'rgba(184, 134, 59, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.2)',
  },
  sizePillActive: {
    backgroundColor: Colors.espresso,
    borderColor: Colors.espresso,
  },
  sizePillText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.espresso,
  },
  sizePillTextActive: {
    color: '#ffffff',
  },
  featuredPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(65, 48, 22, 0.08)',
    paddingTop: 14,
  },
  priceLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: Colors.textMuted,
    letterSpacing: 0.8,
  },
  featuredPriceText: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.espresso,
  },
  addFeaturedBtn: {
    backgroundColor: Colors.gold,
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addFeaturedBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#ffffff',
  },

  // 4. Loyalty Reference Card
  loyaltyRefCard: {
    marginHorizontal: 16,
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: 'rgba(184, 134, 59, 0.25)',
    shadowColor: '#2a1e0d',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.07,
    shadowRadius: 20,
    elevation: 3,
    position: 'relative',
    overflow: 'hidden',
  },
  loyaltySticker: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#ffd15c',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  stickerCenterText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#2a1e0d',
    lineHeight: 20,
  },
  stickerSubText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#2a1e0d',
    letterSpacing: 0.6,
  },
  loyaltyVisualWrap: {
    height: 180,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginTop: 10,
    marginBottom: 6,
  },
  loyaltyGlassImg: {
    width: '65%',
    height: '100%',
  },
  loyaltyBaristaTopRight: {
    position: 'absolute',
    top: 14,
    right: 16,
    width: 68,
    height: 68,
    zIndex: 5,
  },
  loyaltyHeadline: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.espresso,
    lineHeight: 26,
    letterSpacing: -0.4,
    marginBottom: 16,
  },
  loyaltyHighlight: {
    color: Colors.gold,
  },
  loyaltyStepsList: {
    gap: 12,
    marginBottom: 18,
  },
  loyaltyStepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepNumCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(184, 134, 59, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumText: {
    fontSize: 13,
    fontWeight: '900',
    color: Colors.goldDark,
  },
  stepDescText: {
    flex: 1,
    fontSize: 13,
    color: Colors.espresso,
    fontWeight: '600',
    lineHeight: 18,
  },
  loyaltyBottomRow: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(65, 48, 22, 0.08)',
    paddingTop: 14,
    gap: 8,
  },
  loyaltyCtaBtn: {
    backgroundColor: Colors.gold,
    paddingVertical: 12,
    paddingHorizontal: 26,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    gap: 6,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 2,
  },
  loyaltyCtaBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#ffffff',
  },
  loyaltySubtext: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    fontWeight: '600',
  },
});
