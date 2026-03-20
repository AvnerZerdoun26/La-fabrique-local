import React, { useState } from 'react';
import { ChevronLeft, Trash2, Plus, Minus, ShoppingBag, MapPin, CreditCard, CheckCircle2 } from 'lucide-react';
import { CartItem, cn } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface CartViewProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onBack: () => void;
  onClearCart?: () => void;
}

type CheckoutStep = 'cart' | 'delivery' | 'payment' | 'success';

export const CartView: React.FC<CartViewProps> = ({ items, onUpdateQuantity, onRemove, onBack, onClearCart }) => {
  const [step, setStep] = useState<CheckoutStep>('cart');
  const [address, setAddress] = useState({
    name: '',
    street: '',
    city: '',
    zip: ''
  });
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple'>('card');
  const [cardInfo, setCardInfo] = useState({
    number: '',
    expiry: '',
    cvv: ''
  });

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleNext = () => {
    if (step === 'cart') setStep('delivery');
    else if (step === 'delivery') setStep('payment');
    else if (step === 'payment') {
      // Simulate order processing
      setTimeout(() => {
        setStep('success');
        onClearCart?.();
      }, 1500);
    }
  };

  const handleBack = () => {
    if (step === 'delivery') setStep('cart');
    else if (step === 'payment') setStep('delivery');
    else if (step === 'success') onBack();
    else onBack();
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        <h2 className="text-3xl font-bold mb-4 text-brand-ink">Commande validée !</h2>
        <p className="text-gray-500 mb-8 leading-relaxed">
          Merci pour votre achat. Votre commande est en cours de préparation par nos créateurs locaux.
        </p>
        <button 
          onClick={onBack}
          className="w-full bg-brand-primary text-brand-ink py-4 rounded-full font-bold text-lg shadow-md"
        >
          Retour à l'accueil
        </button>
      </div>
    );
  }

  return (
    <div className="pb-32 min-h-screen bg-gray-50">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-gray-100">
        <button onClick={handleBack} className="p-2 -ml-2">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">
          {step === 'cart' && 'Mon Panier'}
          {step === 'delivery' && 'Livraison'}
          {step === 'payment' && 'Paiement'}
        </h1>
        <div className="w-10" />
      </header>

      <div className="p-6">
        {step === 'cart' && (
          <>
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
                  <ShoppingBag size={40} />
                </div>
                <h2 className="text-xl font-bold mb-2">Votre panier est vide</h2>
                <p className="text-gray-500 mb-8">Découvrez nos créations locales et ajoutez vos coups de cœur !</p>
                <button 
                  onClick={onBack}
                  className="px-8 py-3 bg-brand-primary rounded-full font-bold"
                >
                  Continuer mes achats
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-white p-4 rounded-2xl flex gap-4 shadow-sm"
                    >
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-bold truncate">{item.name}</h3>
                          <button onClick={() => onRemove(item.id)} className="text-gray-400 hover:text-red-500">
                            <Trash2 size={18} />
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">{item.creator}</p>
                        <div className="flex justify-between items-center">
                          <p className="font-bold text-brand-secondary">{item.price.toFixed(2)} €</p>
                          <div className="flex items-center gap-3 bg-gray-50 rounded-full px-2 py-1">
                            <button 
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              disabled={item.quantity <= 1}
                              className="w-6 h-6 flex items-center justify-center rounded-full bg-white shadow-sm disabled:opacity-50"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="w-6 h-6 flex items-center justify-center rounded-full bg-white shadow-sm"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </>
        )}

        {step === 'delivery' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-brand-primary mb-2">
                <MapPin size={20} />
                <span className="font-bold uppercase text-xs tracking-widest">Adresse de livraison</span>
              </div>
              <div className="space-y-3">
                <input 
                  type="text" 
                  placeholder="Nom complet"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-primary"
                  value={address.name}
                  onChange={e => setAddress({...address, name: e.target.value})}
                />
                <input 
                  type="text" 
                  placeholder="Adresse"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-primary"
                  value={address.street}
                  onChange={e => setAddress({...address, street: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-3">
                  <input 
                    type="text" 
                    placeholder="Ville"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-primary"
                    value={address.city}
                    onChange={e => setAddress({...address, city: e.target.value})}
                  />
                  <input 
                    type="text" 
                    placeholder="Code Postal"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-primary"
                    value={address.zip}
                    onChange={e => setAddress({...address, zip: e.target.value})}
                  />
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-400 px-2 italic">
              Vos informations sont utilisées uniquement pour l'expédition de votre commande.
            </p>
          </div>
        )}

        {step === 'payment' && (
          <div className="space-y-6">
            <div className="space-y-3">
              <button 
                onClick={() => setPaymentMethod('card')}
                className={cn(
                  "w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all",
                  paymentMethod === 'card' ? "border-brand-primary bg-brand-primary/5" : "border-transparent bg-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <CreditCard size={24} className={paymentMethod === 'card' ? "text-brand-primary" : "text-gray-400"} />
                  <span className="font-bold">Carte Bancaire</span>
                </div>
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center",
                  paymentMethod === 'card' ? "border-brand-primary bg-brand-primary" : "border-gray-200"
                )}>
                  {paymentMethod === 'card' && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </button>

              <button 
                onClick={() => setPaymentMethod('apple')}
                className={cn(
                  "w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all",
                  paymentMethod === 'apple' ? "border-black bg-black text-white" : "border-transparent bg-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="font-bold text-xl"> Pay</span>
                </div>
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center",
                  paymentMethod === 'apple' ? "border-white bg-white" : "border-gray-200"
                )}>
                  {paymentMethod === 'apple' && <div className="w-2 h-2 rounded-full bg-black" />}
                </div>
              </button>
            </div>

            {paymentMethod === 'card' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-white p-6 rounded-3xl shadow-sm space-y-4 overflow-hidden"
              >
                <div className="space-y-3">
                  <input 
                    type="text" 
                    placeholder="Numéro de carte"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-primary"
                    value={cardInfo.number}
                    onChange={e => setCardInfo({...cardInfo, number: e.target.value})}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input 
                      type="text" 
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-primary"
                      value={cardInfo.expiry}
                      onChange={e => setCardInfo({...cardInfo, expiry: e.target.value})}
                    />
                    <input 
                      type="text" 
                      placeholder="CVV"
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-brand-primary"
                      value={cardInfo.cvv}
                      onChange={e => setCardInfo({...cardInfo, cvv: e.target.value})}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="fixed bottom-20 left-0 right-0 p-6 bg-white border-t border-gray-100 shadow-lg z-40">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-500">Total</span>
            <span className="text-2xl font-bold">{total.toFixed(2)} €</span>
          </div>
          <button 
            onClick={handleNext}
            disabled={step === 'delivery' && (!address.name || !address.street || !address.city)}
            className="w-full bg-brand-primary text-brand-ink py-4 rounded-full font-bold text-lg shadow-md active:scale-95 transition-transform disabled:opacity-50"
          >
            {step === 'cart' && 'Passer la commande'}
            {step === 'delivery' && 'Continuer vers le paiement'}
            {step === 'payment' && (paymentMethod === 'apple' ? 'Payer avec Apple Pay' : 'Confirmer le paiement')}
          </button>
        </div>
      )}
    </div>
  );
};
