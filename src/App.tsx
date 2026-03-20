import React, { useState } from 'react';
import { HomeView } from './views/HomeView';
import { ProductListView } from './views/ProductListView';
import { ProductDetailView } from './views/ProductDetailView';
import { ProfileView } from './views/ProfileView';
import { DashboardView } from './views/DashboardView';
import { CartView } from './views/CartView';
import { StockView } from './views/StockView';
import { SalesView } from './views/SalesView';
import { FavoritesView } from './views/FavoritesView';
import { BottomNav } from './components/BottomNav';
import { Product, CartItem } from './types';
import { AnimatePresence, motion } from 'motion/react';

type View = 'home' | 'categories' | 'favorites' | 'cart' | 'profile' | 'product-detail' | 'dashboard' | 'inventory' | 'sales';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [appMode, setAppMode] = useState<'buyer' | 'seller'>('buyer');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
  };

  const toggleFavorite = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') setCurrentView('home');
    else if (tab === 'categories') setCurrentView('categories');
    else if (tab === 'profile') setCurrentView('profile');
    else if (tab === 'dashboard') setCurrentView('dashboard');
    else if (tab === 'cart') setCurrentView('cart');
    else if (tab === 'inventory') setCurrentView('inventory');
    else if (tab === 'sales') setCurrentView('sales');
    else setCurrentView(tab as View);
  };

  const toggleMode = () => {
    const newMode = appMode === 'buyer' ? 'seller' : 'buyer';
    setAppMode(newMode);
    handleTabChange(newMode === 'buyer' ? 'home' : 'dashboard');
  };

  const handleGoHome = () => {
    setAppMode('buyer');
    handleTabChange('home');
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-brand-bg relative overflow-x-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {currentView === 'home' && (
            <HomeView 
              onProductClick={handleProductClick} 
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          )}
          
          {currentView === 'categories' && (
            <ProductListView 
              category="Toutes les marques" 
              onBack={() => setCurrentView('home')} 
              onProductClick={handleProductClick}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          )}

          {currentView === 'product-detail' && selectedProduct && (
            <ProductDetailView 
              product={selectedProduct} 
              onBack={() => setCurrentView('home')} 
              onAddToCart={handleAddToCart}
            />
          )}

          {currentView === 'cart' && (
            <CartView 
              items={cartItems} 
              onUpdateQuantity={updateCartQuantity}
              onRemove={removeFromCart}
              onBack={() => setCurrentView('home')}
              onClearCart={() => setCartItems([])}
            />
          )}

          {currentView === 'profile' && (
            <ProfileView onToggleMode={toggleMode} isSeller={appMode === 'seller'} />
          )}

          {currentView === 'dashboard' && <DashboardView onGoHome={handleGoHome} />}

          {currentView === 'inventory' && <StockView onGoHome={handleGoHome} />}

          {currentView === 'sales' && <SalesView onGoHome={handleGoHome} />}

          {currentView === 'favorites' && (
            <FavoritesView 
              onProductClick={handleProductClick}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onBack={() => setCurrentView('home')}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {currentView !== 'product-detail' && currentView !== 'cart' && (
        <BottomNav 
          activeTab={activeTab} 
          onTabChange={handleTabChange} 
          mode={appMode}
        />
      )}
    </div>
  );
}
