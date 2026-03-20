import React from 'react';
import { Home, LayoutGrid, Heart, User, ShoppingBag, PlusCircle, Package, BarChart3 } from 'lucide-react';
import { cn } from '../types';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  mode?: 'buyer' | 'seller';
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, mode = 'buyer' }) => {
  const buyerTabs = [
    { id: 'home', label: 'Accueil', icon: Home },
    { id: 'categories', label: 'Catégories', icon: LayoutGrid },
    { id: 'favorites', label: 'Favoris', icon: Heart },
    { id: 'cart', label: 'Panier', icon: ShoppingBag },
    { id: 'profile', label: 'Profil', icon: User },
  ];

  const sellerTabs = [
    { id: 'dashboard', label: 'Accueil', icon: BarChart3 },
    { id: 'inventory', label: 'Stocks', icon: Package },
    { id: 'sales', label: 'Ventes', icon: ShoppingBag },
    { id: 'profile', label: 'Profil', icon: User },
  ];

  const tabs = mode === 'buyer' ? buyerTabs : sellerTabs;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50 safe-area-bottom">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "flex flex-col items-center gap-1 transition-colors",
              isActive ? "text-brand-secondary" : "text-gray-400"
            )}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        );
      })}
      
      {mode === 'seller' && (
        <button className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-brand-secondary text-white rounded-full shadow-lg flex items-center justify-center border-4 border-brand-bg">
          <PlusCircle size={32} />
        </button>
      )}
    </div>
  );
};
