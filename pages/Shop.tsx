
import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { Category, Product } from '../types';
import ProductCard from '../components/ProductCard';

const CATEGORIES: Category[] = ['Juices', 'Smoothies', 'Wellness', 'Healthy Noodles', 'Bowls'];

interface ShopProps {
  onAddToCart: (product: Product) => void;
}

const Shop: React.FC<ShopProps> = ({ onAddToCart }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') as Category | null;
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>(initialCat || 'All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="pt-24 md:pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto min-h-screen">
      <header className="mb-12 md:mb-20">
        <h1 className="text-4xl md:text-6xl font-serif italic mb-8 text-olive">The Market</h1>
        
        <div className="flex overflow-x-auto pb-6 -mx-6 px-6 sm:mx-0 sm:px-0 scrollbar-hide no-scrollbar gap-3 md:gap-4 md:flex-wrap">
          <button 
            onClick={() => {setActiveCategory('All'); setSearchParams({})}}
            className={`whitespace-nowrap text-[10px] uppercase tracking-widest px-6 py-3 rounded-full border transition-all font-bold flex-shrink-0 ${activeCategory === 'All' ? 'bg-olive text-cream border-olive' : 'border-olive/10 hover:border-olive text-olive/40 hover:text-olive'}`}
          >
            All Items
          </button>
          {CATEGORIES.map(cat => (
            <button 
              key={cat}
              onClick={() => {setActiveCategory(cat); setSearchParams({ cat })}}
              className={`whitespace-nowrap text-[10px] uppercase tracking-widest px-6 py-3 rounded-full border transition-all font-bold flex-shrink-0 ${activeCategory === cat ? 'bg-olive text-cream border-olive' : 'border-olive/10 hover:border-olive text-olive/40 hover:text-olive'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 md:gap-x-10 gap-y-12 md:gap-y-20">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
};

export default Shop;
