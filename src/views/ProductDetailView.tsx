import React from 'react';
import { ChevronLeft, Heart, Plus, Minus, ChevronRight } from 'lucide-react';
import { Product, cn } from '../types';
import { motion } from 'motion/react';

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (p: Product) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({ product, onBack, onAddToCart }) => {
  const [isAdded, setIsAdded] = React.useState(false);
  const sections = [
    { title: 'Description', content: product.description || 'Un article élégant et durable, fabriqué localement avec des matériaux de haute qualité.' },
    { title: 'Détails du produit', content: 'Matière: 100% Coton (pour Coton Urbain) ou Lin recyclé. Origine: France.' },
    { title: 'Informations sur le créateur', content: `${product.creator} est un créateur engagé dans la mode éthique et locale.` },
    { title: 'Avis des clients', content: '4.8/5 basé sur 24 avis.' },
  ];

  const handleAddToCart = () => {
    onAddToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="pb-32 min-h-screen bg-white">
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm">
          <ChevronLeft size={24} />
        </button>
        <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm">
          <Heart size={24} />
        </button>
      </header>

      <div className="relative aspect-[4/5] w-full">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={cn(
                "w-2 h-2 rounded-full transition-colors",
                i === 0 ? "bg-brand-primary" : "bg-gray-300"
              )}
            />
          ))}
        </div>
      </div>

      <div className="px-6 pt-8">
        <h1 className="text-3xl font-bold text-brand-ink mb-2">
          {product.name === 'Atelier Vertuose' ? 'Manteau long en lin recyclé' : product.name}
        </h1>
        <p className="text-brand-primary font-medium mb-6">Par {product.creator}</p>
        
        <p className="text-3xl font-bold mb-6">{product.price.toFixed(2)} €</p>

        {product.colors && product.colors.length > 0 && (
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">Couleurs disponibles</p>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color}
                  className="w-8 h-8 rounded-full border border-gray-200 shadow-sm active:scale-90 transition-transform"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        )}

        <div className="space-y-4 border-t border-gray-100">
          {sections.map((section) => (
            <details key={section.title} className="group border-b border-gray-100 py-4">
              <summary className="flex items-center justify-between cursor-pointer list-none font-bold text-lg">
                {section.title}
                <Plus size={20} className="group-open:hidden" />
                <Minus size={20} className="hidden group-open:block" />
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">
                {section.content}
              </p>
            </details>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-md border-t border-gray-100">
        <button 
          onClick={handleAddToCart}
          className={cn(
            "w-full py-4 rounded-full font-bold text-lg shadow-lg active:scale-[0.98] transition-all duration-300",
            isAdded ? "bg-green-500 text-white" : "bg-brand-primary text-brand-ink"
          )}
        >
          {isAdded ? "Ajouté !" : "Ajouter au panier"}
        </button>
      </div>
    </div>
  );
};
