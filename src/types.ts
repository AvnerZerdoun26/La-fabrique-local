import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Product {
  id: string;
  name: string;
  creator: string;
  price: number;
  image: string;
  category: string;
  rating?: number;
  description?: string;
  colors?: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface StockItem extends Product {
  stockCount: number;
  lowStockThreshold: number;
}

export const STOCK_ITEMS: StockItem[] = [
  {
    id: '1',
    name: 'Trench en coton bio',
    creator: 'L\'Atelier du Manteau',
    price: 150,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800',
    category: 'Manteaux',
    stockCount: 12,
    lowStockThreshold: 5
  },
  {
    id: '2',
    name: 'Hoodie Oversize Coton',
    creator: 'Coton Urbain',
    price: 40,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    category: 'Streetwear',
    stockCount: 45,
    lowStockThreshold: 10
  },
  {
    id: '3',
    name: 'Casquette Signature',
    creator: 'La Chapellerie Locale',
    price: 20,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800',
    category: 'Chapeaux',
    stockCount: 20,
    lowStockThreshold: 5
  },
  {
    id: '4',
    name: 'Collier Perles d\'Eau',
    creator: 'Éclat Artisanal',
    price: 120,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
    category: 'Bijoux',
    stockCount: 5,
    lowStockThreshold: 2
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'L\'Atelier du Manteau',
    creator: 'L\'Atelier du Manteau',
    price: 150,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800',
    category: 'Manteaux',
    description: 'Manteaux et trenchs confectionnés avec soin dans notre atelier local.'
  },
  {
    id: '2',
    name: 'Hoodie Oversize Coton',
    creator: 'Coton Urbain',
    price: 40,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    category: 'Streetwear',
    description: 'Coton Urbain vend du streetwear en coton 100%. Nos sweats sont durables et confortables.',
    colors: ['#1E293B', '#10B981', '#F1F5F9']
  },
  {
    id: '2-jogging',
    name: 'Jogging Relax Coton',
    creator: 'Coton Urbain',
    price: 40,
    image: 'https://images.unsplash.com/photo-1552664199-fd31f7431a55?auto=format&fit=crop&q=80&w=800',
    category: 'Streetwear',
    description: 'Coton Urbain vend du streetwear en coton 100%. Ce jogging est parfait pour un look décontracté.',
    colors: ['#1E293B', '#94A3B8']
  },
  {
    id: '2-tshirt',
    name: 'T-shirt Essentiel',
    creator: 'Coton Urbain',
    price: 35,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800',
    category: 'Streetwear',
    description: 'Coton Urbain vend du streetwear en coton 100%. Un t-shirt basique mais de haute qualité.',
    colors: ['#FFFFFF', '#000000', '#10B981', '#3B82F6']
  },
  {
    id: '3',
    name: 'La Chapellerie Locale',
    creator: 'La Chapellerie Locale',
    price: 20,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800',
    category: 'Chapeaux',
    description: 'Chapeaux, bobs et casquettes pour toutes les saisons.'
  },
  {
    id: '4',
    name: 'Éclat Artisanal',
    creator: 'Éclat Artisanal',
    price: 120,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
    category: 'Bijoux',
    description: 'Bijoux uniques faits à la main avec des matériaux éco-responsables.'
  }
];
