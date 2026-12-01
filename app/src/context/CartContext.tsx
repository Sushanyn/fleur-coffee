import React, { createContext, useContext, useState, useMemo } from 'react';
import { MenuItem } from '../data/content';

export interface CartItemOption {
  size: string;
  sizePrice: number;
  milk: string;
  milkPrice: number;
  ice: string;
  sweetness: string;
  notes?: string;
}

export interface CartItem {
  id: string; // unique item id including options
  menuItem: MenuItem;
  quantity: number;
  options: CartItemOption;
  unitPrice: number;
  lineTotal: number;
}

export interface PlacedOrder {
  orderNumber: string;
  timestamp: string;
  items: CartItem[];
  subtotal: number;
  tax: number; // 0.00
  total: number;
  paymentMethod: 'apple_pay' | 'google_pay' | 'card';
  status: 'confirmed' | 'preparing' | 'ready';
  customerName: string;
  pickupTime: string;
}

interface CartContextType {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  tax: number;
  total: number;
  addToCart: (item: MenuItem, options: CartItemOption) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  customizingItem: MenuItem | null;
  setCustomizingItem: (item: MenuItem | null) => void;
  lastPlacedOrder: PlacedOrder | null;
  placeOrder: (paymentMethod: 'apple_pay' | 'google_pay' | 'card', customerName?: string) => PlacedOrder;
  clearPlacedOrder: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  pushNotification: { visible: boolean; message: string; title?: string } | null;
  showPushNotification: (message?: string, title?: string) => void;
  hidePushNotification: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<PlacedOrder | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [pushNotification, setPushNotification] = useState<{
    visible: boolean;
    message: string;
    title?: string;
  } | null>(null);

  const showPushNotification = (
    message: string = 'Your Raspberry Raf is ready at the pickup bar! ☕',
    title: string = 'FLEUR COFFEE ATELIER'
  ) => {
    setPushNotification({
      visible: true,
      message,
      title,
    });
  };

  const hidePushNotification = () => {
    setPushNotification((prev) => (prev ? { ...prev, visible: false } : null));
  };

  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.lineTotal, 0);
  }, [cart]);

  // Tax is strictly 0.00 as requested across the entire Fleur ecosystem
  const tax = 0;
  const total = subtotal;

  const addToCart = (item: MenuItem, options: CartItemOption) => {
    const safeBasePrice = Math.max(0, Number(item.price) || 0);
    const safeSizePrice = Math.max(0, Number(options.sizePrice) || 0);
    const safeMilkPrice = Math.max(0, Number(options.milkPrice) || 0);
    const unitPrice = Math.round((safeBasePrice + safeSizePrice + safeMilkPrice) * 100) / 100;
    const uniqueId = `${item.id}-${options.size}-${options.milk}-${options.ice}-${options.sweetness}`;

    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.id === uniqueId);
      if (existing) {
        const nextQty = Math.min(50, existing.quantity + 1);
        return prevCart.map((ci) =>
          ci.id === uniqueId
            ? {
                ...ci,
                quantity: nextQty,
                lineTotal: Math.round(nextQty * unitPrice * 100) / 100,
              }
            : ci
        );
      } else {
        if (prevCart.length >= 30) return prevCart;
        return [
          ...prevCart,
          {
            id: uniqueId,
            menuItem: item,
            quantity: 1,
            options,
            unitPrice,
            lineTotal: unitPrice,
          },
        ];
      }
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === id) {
            const newQty = Math.min(50, item.quantity + delta);
            return {
              ...item,
              quantity: newQty,
              lineTotal: Math.round(newQty * item.unitPrice * 100) / 100,
            };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const placeOrder = (
    paymentMethod: 'apple_pay' | 'google_pay' | 'card',
    customerName: string = 'Guest Explorer'
  ): PlacedOrder => {
    const randomPart =
      typeof globalThis.crypto?.getRandomValues === 'function'
        ? 1000 + (globalThis.crypto.getRandomValues(new Uint32Array(1))[0] % 9000)
        : Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `FL-${randomPart}`;
    const safeName = customerName.replace(/[\u0000-\u001F\u007F-\u009F]/g, '').trim().slice(0, 80) || 'Guest Explorer';
    const now = new Date();
    const pickupMinutes = 7;
    const pickupDate = new Date(now.getTime() + pickupMinutes * 60000);

    const placed: PlacedOrder = {
      orderNumber,
      timestamp: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      items: [...cart],
      subtotal,
      tax: 0,
      total,
      paymentMethod,
      status: 'confirmed',
      customerName: safeName,
      pickupTime: pickupDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setLastPlacedOrder(placed);
    clearCart();

    // Automatically trigger push notification when barista completes the order
    const firstItemName = placed.items[0]?.menuItem?.name || 'Raspberry Raf';
    setTimeout(() => {
      showPushNotification(`Your ${firstItemName} is ready at the pickup bar! ☕`);
    }, 3500);

    return placed;
  };

  const clearPlacedOrder = () => {
    setLastPlacedOrder(null);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        subtotal,
        tax,
        total,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        customizingItem,
        setCustomizingItem,
        lastPlacedOrder,
        placeOrder,
        clearPlacedOrder,
        isCartOpen,
        setIsCartOpen,
        pushNotification,
        showPushNotification,
        hidePushNotification,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
