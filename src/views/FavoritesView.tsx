import React from 'react';
import { ChevronLeft, Heart } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../types';
import { motion } from 'motion/react';

interface FavoritesViewProps {
  onProductClick: (p: any) => void;
  favorites: string[];
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onBack: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({ 
  onProductClick, 
  favorites, 
  onToggleFavorite,
  onBack
}) => {
  const favoriteProducts = PRODUCTS.filter(p => favorites.includes(p.id));

  return (
    <div className="pb-24 min-h-screen bg-brand-bg">
      <header className="sticky top-0 z-40 bg-brand-bg/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <button onClick={onBack} className="p-2 -ml-2">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Mes Favoris</h1>
        <div className="w-10" />
      </header>

      <div className="px-6 pt-4">
        {favoriteProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8">
            {favoriteProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="list"
                isFavorite={true}
                onToggleFavorite={onToggleFavorite}
                onClick={() => onProductClick(product)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-gray-300 mb-6">
              <Heart size={40} />
            </div>
            <h2 className="text-xl font-bold mb-2">Aucun favori pour le moment</h2>
            <p className="text-gray-500 text-sm max-w-[200px]">
              Parcourez nos collections et cliquez sur le cœur pour ajouter des articles à vos favoris.
            </p>
            <button 
              onClick={onBack}
              className="mt-8 px-8 py-3 bg-brand-ink text-white rounded-full font-bold"
            >
              Découvrir les produits
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
