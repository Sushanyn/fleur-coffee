import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { CartProvider, useCart } from './src/context/CartContext';
import { Colors } from './src/theme/colors';

import AppHeader from './src/components/AppHeader';
import BottomTabBar, { TabKey } from './src/components/BottomTabBar';
import ItemCustomizerModal from './src/components/ItemCustomizerModal';
import OrderSuccessModal from './src/components/OrderSuccessModal';
import PushNotificationBanner from './src/components/PushNotificationBanner';

import HomeScreen from './src/screens/HomeScreen';
import MenuScreen from './src/screens/MenuScreen';
import LoyaltyScreen from './src/screens/LoyaltyScreen';
import CartScreen from './src/screens/CartScreen';
import VisitScreen from './src/screens/VisitScreen';
import NotFoundScreen from './src/screens/NotFoundScreen';

function MainAppShell() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const { pushNotification, hidePushNotification } = useCart();

  return (
    <View style={styles.appContainer}>
      {/* Top Atelier App Header with Bag and 404/Notification Buttons */}
      <AppHeader 
        onOpenCart={() => setActiveTab('cart')}
        onOpenVisit={() => setActiveTab('visit')}
        onOpenNotFound={() => setActiveTab('not_found')}
      />

      {/* Active Screen View */}
      <View style={styles.screenWrapper}>
        {activeTab === 'home' && (
          <HomeScreen
            onGoToMenu={() => setActiveTab('menu')}
            onGoToLoyalty={() => setActiveTab('loyalty')}
          />
        )}
        {activeTab === 'menu' && <MenuScreen />}
        {activeTab === 'loyalty' && <LoyaltyScreen />}
        {activeTab === 'cart' && (
          <CartScreen onGoToMenu={() => setActiveTab('menu')} />
        )}
        {activeTab === 'visit' && <VisitScreen />}
        {activeTab === 'not_found' && (
          <NotFoundScreen
            onGoHome={() => setActiveTab('home')}
            onGoMenu={() => setActiveTab('menu')}
          />
        )}
      </View>

      {/* Bottom Luxury Tab Navigation */}
      <BottomTabBar
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
      />

      {/* Dynamic Push Notification Banner */}
      {pushNotification && (
        <PushNotificationBanner
          visible={pushNotification.visible}
          title={pushNotification.title}
          message={pushNotification.message}
          onDismiss={hidePushNotification}
          onPress={() => setActiveTab('visit')}
        />
      )}

      {/* Global Mobile Overlays */}
      <ItemCustomizerModal />
      <OrderSuccessModal />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <CartProvider>
        <StatusBar style="dark" />
        <MainAppShell />
      </CartProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  screenWrapper: {
    flex: 1,
  },
});
