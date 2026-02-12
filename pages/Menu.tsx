import React from 'react';
import { PRODUCTS } from '../constants';

const Menu: React.FC = () => {
  const categories = ['Juices', 'Smoothies', 'Bowls', 'Healthy Noodles', 'Wellness'];

  return (
    <div className="pt-24 md:pt-32 pb-24 bg-cream text-olive">
      <div className="max-w-4xl mx-auto px-6">
        <header className="text-center mb-16 md:mb-24">
          <span className="text-[10px] uppercase tracking-[0.3em] text-olive/50 mb-4 block font-bold">House Menu</span>
          <h1 className="text-4xl md:text-7xl font-serif italic mb-6">Seasonal Curation</h1>
          <p className="text-sm md:text-base text-olive/70 italic max-w-xl mx-auto leading-relaxed">
            Our offerings evolve with the seasons. Hand-crafted daily in small batches for peak nutritional value.
          </p>
        </header>

        {categories.map(category => {
          const items = PRODUCTS.filter(p => p.category === category);
          if (items.length === 0) return null;

          return (
            <div key={category} className="mb-20 md:mb-28">
              <div className="flex items-center mb-10 md:mb-14">
                <h2 className="text-2xl md:text-4xl font-serif italic pr-6 whitespace-nowrap text-olive">{category}</h2>
                <div className="h-px w-full bg-olive opacity-20"></div>
              </div>
              
              <div className="space-y-12 md:space-y-16">
                {items.map(product => (
                  <div key={product.id} className="group">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2 gap-2">
                      <h3 className="text-lg md:text-xl font-serif group-hover:italic transition-all duration-300 text-olive">{product.name}</h3>
                      <div className="hidden sm:flex flex-1 border-b border-dotted border-olive/20 mx-4 opacity-40 mb-1"></div>
                      <span className="text-base md:text-xl font-bold text-olive">${product.price.toFixed(2)}</span>
                    </div>
                    <p className="text-xs md:text-sm text-olive/70 mb-3 italic leading-relaxed">{product.description}</p>
                    <p className="text-[9px] md:text-[10px] uppercase tracking-[0.15em] text-olive/50 font-bold">
                      <span className="text-olive/80">Main Focus:</span> {product.ingredients.slice(0, 4).join(' / ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <div className="bg-olive text-cream p-8 md:p-16 rounded-sm text-center shadow-2xl mt-12">
          <h3 className="text-xl md:text-2xl font-serif italic mb-8">Market Add-Ons</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4 text-[9px] md:text-[10px] uppercase tracking-widest font-bold">
            {['Collagen Peptides +$2.00', 'Organic MCT Oil +$1.50', 'Raw Hemp Seeds +$1.00', 'Blue Spirulina +$2.00', 'Adaptogens +$1.50', 'Local Bee Pollen +$1.00'].map(add => (
              <div key={add} className="opacity-70 hover:opacity-100 transition-opacity leading-tight">{add}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;