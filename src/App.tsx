import React, { useState } from 'react';
import { CATEGORIES, PRODUCTS, INITIAL_ADDRESSES, MOCK_ORDERS } from './data/mockData';
import { Category, Product, CartItem, Address, UserProfile, Order } from './types';
import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { BottomNav, TabType } from './components/BottomNav';
import { AndroidFrame } from './components/AndroidFrame';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';

import { HomeScreen } from './components/screens/HomeScreen';
import { CategoriesScreen } from './components/screens/CategoriesScreen';
import { SearchScreen } from './components/screens/SearchScreen';
import { CartScreen } from './components/screens/CartScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  
  // Cart state: productId -> quantity
  const [cartMap, setCartMap] = useState<{ [productId: string]: number }>({
    'p1': 1,
    'p2': 2,
  });

  const [addresses, setAddresses] = useState<Address[]>(INITIAL_ADDRESSES);
  const [currentAddress, setCurrentAddress] = useState<Address>(INITIAL_ADDRESSES[0]);
  
  const [user, setUser] = useState<UserProfile>({
    name: 'Rahul Sharma',
    phone: '+91 98765 43210',
    email: 'rahul.sharma@gmail.com',
    isLoggedIn: true,
    avatar: '',
  });

  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isFrameMode, setIsFrameMode] = useState(true);

  // Cart helper items array
  const cartItems: CartItem[] = Object.entries(cartMap)
    .filter(([_, qty]) => qty > 0)
    .map(([id, qty]) => {
      const product = PRODUCTS.find((p) => p.id === id)!;
      return { product, quantity: qty };
    })
    .filter((item) => item.product !== undefined);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discount = Math.round(subtotal * 0.1);
  const deliveryFee = subtotal > 299 || subtotal === 0 ? 0 : 25;
  const totalAmount = Math.max(0, subtotal - discount + deliveryFee);

  const handleAddToCart = (product: Product) => {
    setCartMap((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1,
    }));
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartMap((prev) => {
      const current = prev[productId] || 0;
      const updated = Math.max(0, current + delta);
      return {
        ...prev,
        [productId]: updated,
      };
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCartMap((prev) => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setActiveTab('categories');
  };

  const handlePlaceOrder = (selectedAddr: Address, paymentMethod: string) => {
    const newOrder: Order = {
      id: `DN-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      items: [...cartItems],
      totalAmount: subtotal,
      discount,
      deliveryFee,
      finalAmount: totalAmount,
      status: 'Placed',
      deliveryAddress: selectedAddr,
      paymentMethod,
    };

    setOrders([newOrder, ...orders]);
    setCartMap({});
    setIsCheckoutOpen(false);
    setCompletedOrder(newOrder);
  };

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <AndroidFrame isFrameMode={isFrameMode} onToggleFrame={() => setIsFrameMode(!isFrameMode)}>
      {/* Header */}
      <Header
        currentAddress={currentAddress}
        addresses={addresses}
        onSelectAddress={setCurrentAddress}
        cartCount={totalCartCount}
        onOpenCart={() => setActiveTab('cart')}
        onGoToSearch={() => setActiveTab('search')}
      />

      {/* Main Tab Content */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeScreen
            categories={CATEGORIES}
            products={PRODUCTS}
            cartItemsMap={cartMap}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateQuantity}
            onSelectProduct={setSelectedProduct}
            onSelectCategory={handleSelectCategory}
            onGoToSearch={() => setActiveTab('search')}
          />
        )}

        {activeTab === 'categories' && (
          <CategoriesScreen
            categories={CATEGORIES}
            products={PRODUCTS}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={setSelectedCategoryId}
            cartItemsMap={cartMap}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateQuantity}
            onSelectProduct={setSelectedProduct}
          />
        )}

        {activeTab === 'search' && (
          <SearchScreen
            products={PRODUCTS}
            cartItemsMap={cartMap}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateQuantity}
            onSelectProduct={setSelectedProduct}
          />
        )}

        {activeTab === 'cart' && (
          <CartScreen
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onOpenCheckout={() => setIsCheckoutOpen(true)}
            onGoHome={() => setActiveTab('home')}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileScreen
            user={user}
            onUpdateUser={(up) => setUser({ ...user, ...up })}
            orders={orders}
            addresses={addresses}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        cartCount={totalCartCount}
      />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          quantityInCart={cartMap[selectedProduct.id] || 0}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
        />
      )}

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal
          cartItems={cartItems}
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          discount={discount}
          totalAmount={totalAmount}
          addresses={addresses}
          currentAddress={currentAddress}
          onClose={() => setIsCheckoutOpen(false)}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {/* Order Success Modal */}
      {completedOrder && (
        <OrderSuccessModal
          order={completedOrder}
          onViewOrders={() => {
            setCompletedOrder(null);
            setActiveTab('profile');
          }}
          onGoHome={() => {
            setCompletedOrder(null);
            setActiveTab('home');
          }}
        />
      )}
    </AndroidFrame>
  );
}
