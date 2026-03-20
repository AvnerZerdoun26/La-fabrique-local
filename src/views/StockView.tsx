import React, { useState } from 'react';
import { Search, Filter, AlertTriangle, CheckCircle2, XCircle, Plus, Minus, Package, Home } from 'lucide-react';
import { STOCK_ITEMS, cn } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface StockProps {
  onGoHome?: () => void;
}

export const StockView: React.FC<StockProps> = ({ onGoHome }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'low' | 'out'>('all');

  const filteredItems = STOCK_ITEMS.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (filter === 'low') return matchesSearch && item.stockCount > 0 && item.stockCount <= item.lowStockThreshold;
    if (filter === 'out') return matchesSearch && item.stockCount === 0;
    return matchesSearch;
  });

  const stats = {
    total: STOCK_ITEMS.length,
    low: STOCK_ITEMS.filter(i => i.stockCount > 0 && i.stockCount <= i.lowStockThreshold).length,
    out: STOCK_ITEMS.filter(i => i.stockCount === 0).length,
  };

  return (
    <div className="pb-32 min-h-screen bg-gray-50">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-6 pt-8 pb-4 border-b border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            {onGoHome && (
              <button 
                onClick={onGoHome}
                className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                title="Retour à l'accueil"
              >
                <Home size={20} className="text-brand-ink" />
              </button>
            )}
            <h1 className="text-2xl font-bold">Gestion des Stocks</h1>
          </div>
          <div className="w-10 h-10 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary">
            <Package size={20} />
          </div>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Rechercher un article..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-100 rounded-xl py-3 pl-11 pr-4 border-none outline-none text-sm"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: 'Tous', count: stats.total },
            { id: 'low', label: 'À recommander', count: stats.low, color: 'text-yellow-600', bg: 'bg-yellow-50' },
            { id: 'out', label: 'Épuisés', count: stats.out, color: 'text-red-600', bg: 'bg-red-50' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as any)}
              className={cn(
                "flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-all",
                filter === f.id 
                  ? "bg-brand-ink text-white shadow-md" 
                  : "bg-white text-gray-500 border border-gray-100"
              )}
            >
              {f.label}
              <span className={cn(
                "px-1.5 py-0.5 rounded-md text-[10px]",
                filter === f.id ? "bg-white/20 text-white" : (f.bg || "bg-gray-100")
              )}>
                {f.count}
              </span>
            </button>
          ))}
        </div>
      </header>

      <div className="p-6 space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => {
            const isOut = item.stockCount === 0;
            const isLow = item.stockCount > 0 && item.stockCount <= item.lowStockThreshold;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white p-4 rounded-3xl shadow-sm border border-gray-50 flex gap-4"
              >
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0 relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  {isOut && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <XCircle className="text-white" size={24} />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold truncate text-sm">{item.name}</h3>
                    <div className={cn(
                      "flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider",
                      isOut ? "bg-red-50 text-red-600" : isLow ? "bg-yellow-50 text-yellow-600" : "bg-green-50 text-green-600"
                    )}>
                      {isOut ? <XCircle size={10} /> : isLow ? <AlertTriangle size={10} /> : <CheckCircle2 size={10} />}
                      {isOut ? "Épuisé" : isLow ? "Faible" : "En stock"}
                    </div>
                  </div>
                  
                  <p className="text-[10px] text-gray-400 mb-3">{item.creator}</p>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold">Quantité</p>
                      <p className={cn("text-lg font-bold", isOut ? "text-red-600" : isLow ? "text-yellow-600" : "text-brand-ink")}>
                        {item.stockCount} <span className="text-[10px] font-normal text-gray-400">unités</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-gray-100">
                        <Minus size={16} />
                      </button>
                      <button className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary hover:bg-brand-primary/20">
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredItems.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-gray-400">Aucun produit ne correspond à votre recherche.</p>
          </div>
        )}
      </div>

      <div className="fixed bottom-24 left-6 right-6">
        <button className="w-full bg-brand-ink text-white py-4 rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-transform">
          <Plus size={20} />
          Ajouter un nouveau produit
        </button>
      </div>
    </div>
  );
};
