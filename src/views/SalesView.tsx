import React, { useState } from 'react';
import { ShoppingBag, User, MapPin, CreditCard, Banknote, Smartphone, Menu, Bell, MoreHorizontal, Calendar, Home } from 'lucide-react';
import { cn } from '../types';

const salesByDay = {
  'Aujourd\'hui': {
    total: '116.30 €',
    items: 6,
    average: '19.38 €',
    ventes: [
      { id: 1, product: 'T-shirt Coton Bio', buyer: 'Jean D.', location: 'Le Perreux, Rue de la Paix', qty: 2, total: '59.80 €', method: 'Carte', time: '14:20', icon: CreditCard },
      { id: 2, product: 'Sac en Toile', buyer: 'Marie L.', location: 'Bry-sur-Marne, Av. de Rigny', qty: 1, total: '19.00 €', method: 'Espèces', time: '12:45', icon: Banknote },
      { id: 3, product: 'Porte-clés Cuir', buyer: 'Pierre A.', location: 'Le Perreux, Av. Ledru Rollin', qty: 3, total: '37.50 €', method: 'Mobile', time: '10:15', icon: Smartphone },
    ]
  },
  'Hier': {
    total: '245.50 €',
    items: 12,
    average: '20.45 €',
    ventes: [
      { id: 4, product: 'Sweat à Capuche', buyer: 'Luc B.', location: 'Nogent, Rue Charles VII', qty: 1, total: '45.00 €', method: 'Carte', time: '16:30', icon: CreditCard },
      { id: 5, product: 'Pack Chaussettes', buyer: 'Sophie M.', location: 'Le Perreux, Bd d\'Alsace', qty: 4, total: '32.00 €', method: 'Mobile', time: '15:10', icon: Smartphone },
      { id: 6, product: 'Gourde Inox', buyer: 'Thomas R.', location: 'Joinville, Quai de la Marne', qty: 2, total: '48.00 €', method: 'Carte', time: '11:20', icon: CreditCard },
    ]
  },
  'Mercredi': {
    total: '189.20 €',
    items: 9,
    average: '21.02 €',
    ventes: [
      { id: 7, product: 'Casquette Brodée', buyer: 'Julie V.', location: 'Le Perreux, Rue de la Paix', qty: 1, total: '25.00 €', method: 'Espèces', time: '17:45', icon: Banknote },
      { id: 8, product: 'T-shirt Coton Bio', buyer: 'Marc O.', location: 'Bry-sur-Marne, Grande Rue', qty: 2, total: '59.80 €', method: 'Carte', time: '14:15', icon: CreditCard },
    ]
  }
};

type DayKey = keyof typeof salesByDay;

interface SalesProps {
  onGoHome?: () => void;
}

export const SalesView: React.FC<SalesProps> = ({ onGoHome }) => {
  const [selectedDay, setSelectedDay] = useState<DayKey>('Aujourd\'hui');
  const currentData = salesByDay[selectedDay];

  return (
    <div className="pb-24 min-h-screen bg-gray-50">
      <header className="px-6 pt-8 pb-4 flex items-center justify-between bg-white">
        <div className="flex items-center gap-2">
          <button className="p-2 -ml-2">
            <Menu size={24} />
          </button>
          {onGoHome && (
            <button 
              onClick={onGoHome}
              className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              title="Retour à l'accueil"
            >
              <Home size={20} className="text-brand-ink" />
            </button>
          )}
        </div>
        <h1 className="text-xl font-bold">Ventes</h1>
        <button className="p-2 -mr-2 relative">
          <Bell size={24} />
          <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>
      </header>

      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-1">Historique</h2>
            <p className="text-gray-500">Consultez vos ventes passées.</p>
          </div>
          <div className="relative">
            <select 
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value as DayKey)}
              className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 font-bold text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-secondary/20"
            >
              {Object.keys(salesByDay).map(day => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
            <Calendar size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <section>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50">
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Total</p>
              <p className="text-sm font-bold text-emerald-600">{currentData.total}</p>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50">
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Articles</p>
              <p className="text-sm font-bold">{currentData.items}</p>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50">
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Panier</p>
              <p className="text-sm font-bold">{currentData.average}</p>
            </div>
          </div>
        </section>

        <div className="space-y-3">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <ShoppingBag size={20} className="text-brand-secondary" />
            Détail des ventes
          </h3>
          {currentData.ventes.map((vente) => (
            <div key={vente.id} className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm border border-gray-50">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <vente.icon size={24} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold">{vente.product}</h4>
                  <span className="text-[10px] font-bold text-gray-400">{vente.time}</span>
                </div>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <User size={12} /> {vente.buyer} • {vente.qty} unité{vente.qty > 1 ? 's' : ''}
                </p>
                <p className="text-[10px] text-gray-400 flex items-center gap-1 mt-1">
                  <MapPin size={10} /> {vente.location}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-brand-ink">{vente.total}</p>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">{vente.method}</p>
              </div>
            </div>
          ))}
        </div>

        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">Résumé de la semaine</h3>
            <button className="p-2">
              <MoreHorizontal size={20} className="text-gray-400" />
            </button>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Total Hebdomadaire</span>
              <span className="font-bold text-emerald-600">1 245.30 €</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Articles vendus</span>
              <span className="font-bold">42</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Panier moyen</span>
              <span className="font-bold">29.65 €</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
