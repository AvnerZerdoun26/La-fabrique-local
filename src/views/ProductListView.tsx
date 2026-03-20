import React from 'react';
import { ChevronLeft, ShoppingCart, Search, SlidersHorizontal } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS, cn } from '../types';
import { motion } from 'motion/react';

interface ProductListViewProps {
  category: string;
  onBack: () => void;
  onProductClick: (p: any) => void;
  favorites: string[];
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
}

export const ProductListView: React.FC<ProductListViewProps> = ({ 
  category, 
  onBack, 
  onProductClick,
  favorites,
  onToggleFavorite
}) => {
  const brands = Array.from(new Set(PRODUCTS.map(p => p.creator)));
  const [selectedBrand, setSelectedBrand] = React.useState<string | null>(null);

  const filters = category === 'Chapeaux' 
    ? ['Style', 'Matière', 'Couleur']
    : ['Saison', 'Type de coupe', 'Taille'];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = category === 'Toutes les marques' || p.category === category || category === 'Manteaux';
    const matchesBrand = selectedBrand ? p.creator === selectedBrand : true;
    return matchesCategory && matchesBrand;
  });

  return (
    <div className="pb-24 min-h-screen bg-brand-bg">
      <header className="sticky top-0 z-40 bg-brand-bg/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <button onClick={onBack} className="p-2 -ml-2">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">{category}</h1>
        <button className="p-2 -mr-2">
          <ShoppingCart size={24} />
        </button>
      </header>

      <div className="px-6 pt-2">
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">Nos Marques</h2>
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setSelectedBrand(null)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-all",
                !selectedBrand ? "bg-brand-ink text-white" : "bg-white text-gray-500 border border-gray-100"
              )}
            >
              Tout voir
            </button>
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={cn(
                  "whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all",
                  selectedBrand === brand ? "bg-brand-ink text-white" : "bg-white text-gray-500 border border-gray-100"
                )}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6">
          {filters.map((f) => (
            <button
              key={f}
              className="flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full bg-white border border-gray-100 text-sm font-medium"
            >
              {f}
              <ChevronLeft size={14} className="-rotate-90" />
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="list"
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
              onClick={() => onProductClick(product)}
            />
          ))}
        </div>
      </div>

      <button className="fixed bottom-28 right-6 bg-brand-primary text-brand-ink px-6 py-3 rounded-full shadow-lg flex items-center gap-2 font-bold transition-transform active:scale-95">
        <SlidersHorizontal size={20} className="rotate-90" />
        Trier
      </button>
    </div>
  );
};
