import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../types';
import { motion } from 'motion/react';

export const HomeView: React.FC<{ 
  onProductClick: (p: any) => void;
  favorites: string[];
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
}> = ({ onProductClick, favorites, onToggleFavorite }) => {
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const brands = Array.from(new Set(PRODUCTS.map(p => p.creator)));

  const filteredProducts = selectedBrand 
    ? PRODUCTS.filter(p => p.creator === selectedBrand)
    : PRODUCTS;

  return (
    <div className="pb-24">
      <header className="px-6 pt-10 pb-4">
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-16 h-16 mb-3">
            {/* Logo Icon representation */}
            <div className="absolute inset-0 flex">
              <div className="w-1/2 h-full border-t-8 border-l-8 border-emerald-600 rounded-tl-lg"></div>
              <div className="w-1/2 h-full flex flex-col justify-end items-end">
                <div className="w-full h-2/3 border-b-8 border-r-8 border-slate-800 rounded-br-lg"></div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-1">
              <div className="w-4 h-1.5 bg-emerald-600 rounded-full"></div>
              <div className="w-4 h-1.5 bg-emerald-600 rounded-full"></div>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-brand-ink tracking-tight lowercase">fabriqlocal</h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mt-1 font-medium">Crée ici, pour ici.</p>
        </div>
        
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher des créateurs ou des tissus"
            className="w-full bg-white rounded-2xl py-4 pl-12 pr-4 shadow-sm border-none focus:ring-2 focus:ring-brand-primary/20 outline-none placeholder:text-gray-400"
          />
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400">Nos Marques</h2>
            {selectedBrand && (
              <button 
                onClick={() => setSelectedBrand(null)}
                className="text-xs text-emerald-600 font-medium flex items-center gap-1"
              >
                Tout voir <X size={12} />
              </button>
            )}
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(selectedBrand === brand ? null : brand)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-sm border ${
                  selectedBrand === brand 
                    ? 'bg-emerald-600 text-white border-emerald-600' 
                    : 'bg-white text-brand-ink border-gray-100 hover:bg-brand-primary/10'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
              onClick={() => onProductClick(product)}
            />
          ))}
        </div>
      </header>
    </div>
  );
};
