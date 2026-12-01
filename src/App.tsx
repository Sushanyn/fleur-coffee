import { useState, useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import PrecisionTech from './components/PrecisionTech'
import FeaturedDrinks from './components/FeaturedDrinks'
import Menu from './components/Menu'
import LoyaltyClub from './components/LoyaltyClub'
import EditorialGallery from './components/EditorialGallery'
import Story from './components/Story'
import Visit from './components/Visit'
import Footer from './components/Footer'
import NotFound from './components/NotFound'
import ItemCustomizerModal from './components/ItemCustomizerModal'
import CartDrawer from './components/CartDrawer'
import CheckoutModal from './components/CheckoutModal'
import OrderSuccessModal from './components/OrderSuccessModal'
import CartFloatingPill from './components/CartFloatingPill'
import CookieConsent from './components/CookieConsent'
import { CartProvider } from './context/CartContext'
import { initAnimations } from './lib/animations'

export default function App() {
  const [is404, setIs404] = useState(
    window.location.pathname === '/404' || window.location.hash === '#404'
  );

  useEffect(() => {
    const handleHash = () => {
      setIs404(window.location.pathname === '/404' || window.location.hash === '#404');
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  useEffect(() => {
    const cleanup = initAnimations()
    return () => { cleanup?.() }
  }, [is404])

  if (is404) {
    return (
      <CartProvider>
        <Nav />
        <main>
          <NotFound onGoHome={() => setIs404(false)} />
        </main>
        <Footer />
        <CookieConsent />
      </CartProvider>
    );
  }

  return (
    <CartProvider>
      <Nav />
      <main>
        <Hero />
        <PrecisionTech />
        <FeaturedDrinks />
        <Menu />
        <LoyaltyClub />
        <EditorialGallery />
        <Story />
        <Visit />
      </main>
      <Footer />

      {/* Global E-Commerce Overlays */}
      <ItemCustomizerModal />
      <CartDrawer />
      <CheckoutModal />
      <OrderSuccessModal />
      <CartFloatingPill />
      <CookieConsent />
    </CartProvider>
  )
}
