import React, { useState } from 'react';
import { Menu, Bell, TrendingUp, Package, ShoppingBag, User, MoreHorizontal, Trophy, Award, Medal, X, MapPin, Palette, Layers, Home } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../types';

const monthlyData = [
  { name: 'Oct', value: 3200 },
  { name: 'Nov', value: 3800 },
  { name: 'Déc', value: 4500 },
  { name: 'Jan', value: 3900 },
  { name: 'Fév', value: 4100 },
  { name: 'Mar', value: 4250 },
];

const yearlyData = [
  { name: '2026', value: 72000 },
  { name: '2025', value: 65000 },
  { name: '2024', value: 61000 },
  { name: '2023', value: 58000 },
  { name: '2022', value: 45000 },
  { name: '2021', value: 32000 },
];

type TimePeriod = 'Ce mois' | 'Année';

interface Product {
  name: string;
  sales: number;
  icon: any;
  color: string;
  bg: string;
  price: string;
  stock: number;
  colors: string[];
  location: string;
}

interface DashboardProps {
  onGoHome?: () => void;
}

export const DashboardView: React.FC<DashboardProps> = ({ onGoHome }) => {
  const [activeTab, setActiveTab] = useState<TimePeriod>('Ce mois');
  const [selectedYear, setSelectedYear] = useState<string>('2026');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const getComparisons = () => {
    switch (activeTab) {
      case 'Année':
        const yearData = yearlyData.find(y => y.name === selectedYear) || yearlyData[0];
        const prevYearData = yearlyData.find(y => y.name === (parseInt(selectedYear) - 1).toString());
        const diff = prevYearData ? ((yearData.value - prevYearData.value) / prevYearData.value * 100).toFixed(1) : '0';
        
        return [
          { label: `Bénéfices Année ${selectedYear}`, current: `${yearData.value.toLocaleString()} €`, prev: prevYearData ? `${prevYearData.value.toLocaleString()} €` : 'N/A', diff: `${parseFloat(diff) >= 0 ? '+' : ''}${diff}%`, positive: parseFloat(diff) >= 0 },
          { label: 'Volume de ventes', current: Math.floor(yearData.value / 33).toString(), prev: prevYearData ? Math.floor(prevYearData.value / 33).toString() : 'N/A', diff: '+11.5%', positive: true },
          { label: 'Panier moyen', current: '45.50 €', prev: '42.10 €', diff: '+8.1%', positive: true },
        ];
      default:
        return [
          { label: 'Chiffre d\'affaires', current: '4 250 €', prev: '3 800 €', diff: '+11.8%', positive: true },
          { label: 'Volume de ventes', current: '142', prev: '128', diff: '+10.9%', positive: true },
          { label: 'Panier moyen', current: '36.50 €', prev: '34.20 €', diff: '+6.7%', positive: true },
        ];
    }
  };

  const getChartData = () => {
    // For the chart, we keep ascending order for better visualization
    if (activeTab === 'Année') return [...yearlyData].reverse();
    return monthlyData;
  };

  const comparisons = getComparisons();
  const chartData = getChartData();

  const getTopProducts = (): Product[] => {
    if (activeTab === 'Ce mois') {
      return [
        { name: 'T-shirt Coton Bio', sales: 42, icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-50', price: '29.90 €', stock: 15, colors: ['Blanc', 'Noir', 'Vert'], location: 'Centre ville du Perreux, Avenue Général de Gaulle' },
        { name: 'Sac en Toile', sales: 35, icon: Award, color: 'text-slate-400', bg: 'bg-slate-50', price: '19.00 €', stock: 8, colors: ['Beige', 'Gris'], location: 'Centre ville du Perreux, Avenue Général de Gaulle' },
        { name: 'Porte-clés Cuir', sales: 28, icon: Medal, color: 'text-orange-500', bg: 'bg-orange-50', price: '12.50 €', stock: 45, colors: ['Marron', 'Noir'], location: 'Centre ville du Perreux, Avenue Général de Gaulle' },
      ];
    }
    
    // Année - Varier les produits selon l'année
    const year = parseInt(selectedYear);
    const yearFactor = year / 2026;
    
    if (year % 2 === 0) {
      return [
        { 
          name: `Veste en Jean Recyclée`, 
          sales: Math.floor(245 * yearFactor), 
          icon: Trophy, 
          color: 'text-yellow-500', 
          bg: 'bg-yellow-50',
          price: '89.00 €',
          stock: 5,
          colors: ['Bleu Clair', 'Bleu Brut'],
          location: 'Centre ville du Perreux, Avenue Général de Gaulle'
        },
        { 
          name: `Chemise en Lin`, 
          sales: Math.floor(198 * yearFactor), 
          icon: Award, 
          color: 'text-slate-400', 
          bg: 'bg-slate-50',
          price: '55.00 €',
          stock: 12,
          colors: ['Blanc', 'Bleu Ciel', 'Rose'],
          location: 'Centre ville du Perreux, Avenue Général de Gaulle'
        },
        { 
          name: `Lot T-shirts Coton Bio`, 
          sales: Math.floor(165 * yearFactor), 
          icon: Medal, 
          color: 'text-orange-500', 
          bg: 'bg-orange-50',
          price: '45.00 €',
          stock: 24,
          colors: ['Mixte'],
          location: 'Centre ville du Perreux, Avenue Général de Gaulle'
        },
      ];
    } else {
      return [
        { 
          name: `Pull en Laine Mérinos`, 
          sales: Math.floor(210 * yearFactor), 
          icon: Trophy, 
          color: 'text-yellow-500', 
          bg: 'bg-yellow-50',
          price: '75.00 €',
          stock: 7,
          colors: ['Gris', 'Marine'],
          location: 'Centre ville du Perreux, Avenue Général de Gaulle'
        },
        { 
          name: `Jean Selvedge`, 
          sales: Math.floor(185 * yearFactor), 
          icon: Award, 
          color: 'text-slate-400', 
          bg: 'bg-slate-50',
          price: '110.00 €',
          stock: 10,
          colors: ['Indigo'],
          location: 'Centre ville du Perreux, Avenue Général de Gaulle'
        },
        { 
          name: `Écharpe Cachemire`, 
          sales: Math.floor(140 * yearFactor), 
          icon: Medal, 
          color: 'text-orange-500', 
          bg: 'bg-orange-50',
          price: '65.00 €',
          stock: 18,
          colors: ['Beige', 'Noir'],
          location: 'Centre ville du Perreux, Avenue Général de Gaulle'
        },
      ];
    }
  };

  const topProducts = getTopProducts();

  const getHistoryData = () => {
    if (activeTab === 'Année') {
      return yearlyData.map(y => ({
        label: y.name,
        value: `${y.value.toLocaleString()} €`,
        count: `${Math.floor(y.value / 40)} articles`,
        trend: y.name === '2021' ? 'N/A' : '+15%',
        color: 'text-green-600'
      }));
    }
    return [
      { label: 'Février', value: '4 100 €', count: '138 articles', trend: '+5%', color: 'text-green-600' },
      { label: 'Janvier', value: '3 900 €', count: '130 articles', trend: '+12%', color: 'text-green-600' },
      { label: 'Décembre', value: '4 500 €', count: '155 articles', trend: '+15%', color: 'text-green-600' },
    ];
  };

  const historyData = getHistoryData();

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
        <h1 className="text-xl font-bold">Tableau de Bord</h1>
        <button className="p-2 -mr-2 relative">
          <Bell size={24} />
          <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>
      </header>

      <div className="p-6 space-y-6">
        <div>
          <h2 className="text-3xl font-bold mb-1">Bonjour, Atelier!</h2>
          <p className="text-gray-500">Voici vos performances pour {activeTab.toLowerCase()}.</p>
        </div>

        <div className="bg-gray-200/50 p-1 rounded-2xl flex gap-1">
          {(['Ce mois', 'Année'] as TimePeriod[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                activeTab === tab ? "bg-white shadow-sm text-brand-ink" : "text-gray-500 hover:text-gray-700"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4">
          {comparisons.map((comp, i) => (
            <div key={i} className="bg-white p-5 rounded-3xl shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">{comp.label}</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold">{comp.current}</p>
                  <span className={cn("text-xs font-bold", comp.positive ? "text-green-600" : "text-red-500")}>
                    {comp.diff}
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 mt-1">vs période précédente ({comp.prev})</p>
              </div>
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", i === 0 ? "bg-blue-50 text-blue-600" : i === 1 ? "bg-green-50 text-green-600" : "bg-purple-50 text-purple-600")}>
                {i === 0 ? <ShoppingBag size={24} /> : i === 1 ? <TrendingUp size={24} /> : <Package size={24} />}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-[40px] shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold">Évolution des Bénéfices</h3>
              <p className="text-xs text-gray-400">Vue {activeTab.toLowerCase()}</p>
            </div>
            <button className="p-2">
              <MoreHorizontal size={20} className="text-gray-400" />
            </button>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area 
                   type="monotone" 
                   dataKey="value" 
                   stroke="#10B981" 
                   strokeWidth={3}
                   fillOpacity={1} 
                   fill="url(#colorValue)" 
                   animationDuration={1000}
                />
                <XAxis 
                   dataKey="name" 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{fontSize: 10, fill: '#9ca3af'}} 
                   dy={10}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {(activeTab === 'Année' || activeTab === 'Ce mois') && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">
                Top 3 Produits {activeTab === 'Année' ? `de l'Année ${selectedYear}` : 'du Mois'}
              </h3>
              <TrendingUp className="text-emerald-600" size={20} />
            </div>
            <div className="space-y-3">
              {topProducts.map((product, i) => {
                const Icon = product.icon;
                return (
                  <div 
                    key={i} 
                    onClick={() => setSelectedProduct(product)}
                    className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm border border-gray-50 cursor-pointer hover:border-emerald-200 transition-all active:scale-95"
                  >
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", product.bg, product.color)}>
                      <Icon size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold">{product.name}</h4>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Rang #{i+1}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-600">{product.sales}</p>
                      <p className="text-[10px] text-gray-400">ventes</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-md rounded-[40px] p-8 shadow-2xl animate-in slide-in-from-bottom-10 duration-500">
              <div className="flex items-center justify-between mb-8">
                <div className={cn("w-16 h-16 rounded-3xl flex items-center justify-center", selectedProduct.bg, selectedProduct.color)}>
                  <selectedProduct.icon size={32} />
                </div>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{selectedProduct.name}</h3>
                  <p className="text-emerald-600 font-bold text-xl">{selectedProduct.price}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-2xl">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                      <Layers size={14} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Stock</span>
                    </div>
                    <p className={cn("font-bold", selectedProduct.stock < 10 ? "text-red-500" : "text-gray-900")}>
                      {selectedProduct.stock} unités
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                      <Palette size={14} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Couleurs</span>
                    </div>
                    <p className="font-bold text-gray-900 truncate">
                      {selectedProduct.colors.join(', ')}
                    </p>
                  </div>
                </div>

                <div className="bg-emerald-50 p-4 rounded-2xl flex items-start gap-3">
                  <div className="mt-1 text-emerald-600">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600/60">Où l'acheter</span>
                    <p className="font-bold text-emerald-900">{selectedProduct.location}</p>
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="w-full py-4 bg-brand-ink text-white rounded-2xl font-bold hover:opacity-90 transition-opacity"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        )}

        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">Historique des Ventes</h3>
            <button className="text-emerald-600 font-medium">Voir tout</button>
          </div>
          <div className="space-y-3">
            {historyData.map((item, i) => (
              <div 
                key={i} 
                onClick={() => activeTab === 'Année' && setSelectedYear(item.label)}
                className={cn(
                  "bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm border transition-all duration-200",
                  activeTab === 'Année' ? "cursor-pointer hover:border-emerald-200 active:scale-95" : "border-gray-50",
                  activeTab === 'Année' && selectedYear === item.label ? "border-emerald-500 ring-1 ring-emerald-500" : "border-gray-50"
                )}
              >
                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center font-bold text-xs uppercase text-gray-400">
                  {item.label.slice(0, 4)}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold">{item.label}</h4>
                  <p className={cn("text-[10px] font-bold", item.color)}>↗ {item.trend}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">{item.value}</p>
                  <p className="text-[10px] text-gray-400">{item.count}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
