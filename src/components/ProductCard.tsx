import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { Product, cn } from '../types';

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
  variant?: 'home' | 'list';
  isFavorite?: boolean;
  onToggleFavorite?: (id: string, e: React.MouseEvent) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onClick, 
  variant = 'home',
  isFavorite = false,
  onToggleFavorite
}) => {
  if (variant === 'home') {
    return (
      <motion.div
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className="relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer group"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        <button 
          onClick={(e) => onToggleFavorite?.(product.id, e)}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 transition-colors hover:bg-white/40"
        >
          <Heart 
            size={18} 
            className={cn("transition-colors", isFavorite ? "fill-red-500 text-red-500" : "text-white")} 
          />
        </button>

        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h3 className="text-lg font-bold leading-tight">{product.name}</h3>
          <p className="text-sm opacity-90">{product.price} €</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="flex flex-col gap-2 cursor-pointer group"
    >
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <button 
          onClick={(e) => onToggleFavorite?.(product.id, e)}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white transition-colors"
        >
          <Heart 
            size={18} 
            className={cn("transition-colors", isFavorite ? "fill-red-500 text-red-500" : "text-brand-ink")} 
          />
        </button>
      </div>
      <div className="px-1">
        <h3 className="font-medium text-brand-ink leading-tight">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.creator}</p>
        <p className="font-bold mt-0.5">{product.price.toFixed(2)} €</p>
      </div>
    </motion.div>
  );
};
