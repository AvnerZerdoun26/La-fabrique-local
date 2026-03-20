import React, { useState } from 'react';
import { Settings, Edit3, Wallet, Plus, ArrowUpRight, ChevronRight, CheckCircle2, ShoppingBag, Store, User, Briefcase, LogOut } from 'lucide-react';
import { cn } from '../types';

interface ProfileViewProps {
  onToggleMode: () => void;
  isSeller: boolean;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onToggleMode, isSeller }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'buyer' | 'artisan' | null>(null);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });

  const handleLoginClick = (role: 'buyer' | 'artisan') => {
    setUserRole(role);
    setShowLoginForm(true);
  };

  const handleFinalLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, we would validate credentials here
    setIsLoggedIn(true);
    setShowLoginForm(false);
    
    // Ensure the app mode matches the logged-in role
    if (userRole === 'buyer' && isSeller) {
      onToggleMode();
    } else if (userRole === 'artisan' && !isSeller) {
      onToggleMode();
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setShowLoginForm(false);
  };

  if (!isLoggedIn && showLoginForm) {
    return (
      <div className="min-h-screen bg-white px-6 pt-20 pb-24 flex flex-col items-center">
        <button 
          onClick={() => setShowLoginForm(false)}
          className="absolute top-8 left-6 p-2 text-gray-400"
        >
          <ChevronRight className="rotate-180" size={24} />
        </button>
        
        <div className={cn(
          "w-20 h-20 rounded-3xl flex items-center justify-center mb-8",
          userRole === 'buyer' ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-600"
        )}>
          {userRole === 'buyer' ? <ShoppingBag size={40} /> : <Briefcase size={40} />}
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-2">
          Connexion {userRole === 'buyer' ? 'Acheteur' : 'Artisan'}
        </h1>
        <p className="text-gray-500 text-center mb-12">Entrez vos identifiants pour accéder à votre compte</p>

        <form onSubmit={handleFinalLogin} className="w-full space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Email ou Identifiant</label>
            <input 
              type="text" 
              required
              className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder={userRole === 'buyer' ? "votre@email.com" : "identifiant-artisan"}
              value={loginData.email}
              onChange={(e) => setLoginData({...loginData, email: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Mot de passe</label>
            <input 
              type="password" 
              required
              className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="••••••••"
              value={loginData.password}
              onChange={(e) => setLoginData({...loginData, password: e.target.value})}
            />
          </div>
          <button 
            type="submit"
            className={cn(
              "w-full py-4 text-white rounded-2xl font-bold shadow-lg active:scale-95 transition-all mt-4",
              userRole === 'buyer' ? "bg-emerald-600" : "bg-slate-800"
            )}
          >
            Se connecter
          </button>
        </form>
        
        <button className="mt-8 text-sm text-emerald-600 font-medium">Mot de passe oublié ?</button>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-white px-6 pt-20 pb-24 flex flex-col items-center">
        <div className="w-20 h-20 bg-emerald-100 rounded-3xl flex items-center justify-center text-emerald-600 mb-8">
          <User size={40} />
        </div>
        <h1 className="text-3xl font-bold text-center mb-2">Bienvenue sur Fabriqlocal</h1>
        <p className="text-gray-500 text-center mb-12">Choisissez votre mode de connexion pour continuer</p>

        <div className="w-full space-y-4">
          <button 
            onClick={() => handleLoginClick('buyer')}
            className="w-full p-6 bg-white border-2 border-gray-100 rounded-3xl flex items-center gap-4 hover:border-emerald-500 transition-all group"
          >
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <ShoppingBag size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-lg">Je suis un acheteur</h3>
              <p className="text-sm text-gray-500">Voir mes achats et ma cagnotte</p>
            </div>
            <ChevronRight className="ml-auto text-gray-300" />
          </button>

          <button 
            onClick={() => handleLoginClick('artisan')}
            className="w-full p-6 bg-white border-2 border-gray-100 rounded-3xl flex items-center gap-4 hover:border-emerald-500 transition-all group"
          >
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-600 group-hover:bg-slate-800 group-hover:text-white transition-colors">
              <Briefcase size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-lg">Je suis un artisan</h3>
              <p className="text-sm text-gray-500">Accéder au mode vendeur</p>
            </div>
            <ChevronRight className="ml-auto text-gray-300" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 min-h-screen bg-gray-50">
      <header className="px-6 pt-8 pb-4 flex items-center justify-between bg-white">
        <h1 className="text-2xl font-bold">Mon Profil {userRole === 'artisan' ? 'Artisan' : 'Acheteur'}</h1>
        <div className="flex gap-2">
          <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-500">
            <LogOut size={20} />
          </button>
          <button className="p-2">
            <Settings size={24} />
          </button>
        </div>
      </header>

      <div className="bg-white px-6 pb-8 flex flex-col items-center">
        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md">
            <img
              src={userRole === 'artisan' 
                ? "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
                : "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
              }
              alt="Profile"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full" />
        </div>
        
        <h2 className="text-2xl font-bold mb-1">{userRole === 'artisan' ? 'Atelier Jean-Marc' : 'Sophie Martin'}</h2>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <span className="text-yellow-500 font-bold">★ 4.9</span>
          <span>•</span>
          <span>Membre depuis {userRole === 'artisan' ? '2019' : '2021'}</span>
        </div>

        <div className="flex gap-3 w-full max-w-xs">
          <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-full font-medium hover:bg-gray-50 transition-colors">
            <Edit3 size={18} />
            Éditer
          </button>
          {userRole === 'artisan' && (
            <button 
              onClick={onToggleMode}
              className={cn(
                "flex-[1.5] flex items-center justify-center gap-2 py-3 rounded-full font-bold transition-all shadow-sm",
                isSeller ? "bg-brand-ink text-white" : "bg-brand-primary text-brand-ink"
              )}
            >
              {isSeller ? "Mode Acheteur" : "Mode Vendeur"}
            </button>
          )}
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Wallet Section - Important for Buyer */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
              <Wallet size={20} />
            </div>
            <h3 className="text-lg font-bold">Ma Cagnotte</h3>
          </div>

          <div className="mb-8">
            <p className="text-sm text-gray-500 mb-1">Solde disponible</p>
            <p className="text-4xl font-bold">{userRole === 'artisan' ? '1 450,00 €' : '125,00 €'}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-md active:scale-95 transition-transform">
              <Plus size={20} />
              {userRole === 'artisan' ? 'Facturer' : 'Recharger'}
            </button>
            <button className="flex items-center justify-center gap-2 py-4 bg-gray-100 text-brand-ink rounded-2xl font-bold active:scale-95 transition-transform">
              <ArrowUpRight size={20} />
              Virement
            </button>
          </div>
        </div>

        {/* Conditional Sections */}
        {userRole === 'artisan' ? (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Mes Ventes Récentes</h3>
              <button className="text-emerald-600 font-medium">Voir tout</button>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Veste en Jean Rec...', price: '45,00 €', date: '14 Oct', status: 'En attente', statusColor: 'bg-yellow-50 text-yellow-700' },
                { name: 'Chemise en Lin', price: '28,00 €', date: '10 Oct', status: 'Vendu', statusColor: 'bg-green-50 text-green-700' },
              ].map((item, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm">
                  <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden">
                    <img src={`https://images.unsplash.com/photo-${i === 0 ? '1551028719-00167b16eac5' : '1596755094514-f87e34085b2c'}?auto=format&fit=crop&q=80&w=100`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold">{item.name}</h4>
                    <p className="text-emerald-600 font-medium">{item.price}</p>
                  </div>
                  <div className="text-right">
                    <span className={cn("text-[10px] px-2 py-1 rounded-md font-bold uppercase tracking-wider", item.statusColor)}>
                      {item.status}
                    </span>
                    <p className="text-[10px] text-gray-400 mt-1">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Mes Achats</h3>
              <button className="text-emerald-600 font-medium">Voir tout</button>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Lot T-shirts Coton Bio', date: 'Livré le 05 Oct', img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=100' },
                { name: 'Bonnet en Laine', date: 'Livré le 28 Sept', img: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&q=80&w=100' },
              ].map((item, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm">
                  <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden">
                    <img src={item.img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold">{item.name}</h4>
                    <p className="text-sm text-gray-400">{item.date}</p>
                  </div>
                  <CheckCircle2 className="text-green-500" size={24} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
