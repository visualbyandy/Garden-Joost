import React from 'react';
import { BUNDLES } from '../constants';

const Bundles: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto text-olive">
      <header className="mb-20 text-center max-w-2xl mx-auto">
        <h1 className="text-5xl font-serif italic mb-6">Curated Bundles</h1>
        <p className="text-olive/60 italic">Simplify your routine with our hand-picked selections. Bundled for convenience and better value.</p>
      </header>

      <div className="space-y-24">
        {BUNDLES.map((bundle, index) => (
          <div key={bundle.id} className={`flex flex-col md:flex-row items-center gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            <div className="md:w-1/2 overflow-hidden rounded-sm shadow-xl">
              <img src={bundle.image} alt={bundle.name} className="w-full aspect-square object-cover hover:scale-105 transition-custom" />
            </div>
            <div className="md:w-1/2 space-y-6">
              <h2 className="text-4xl font-serif italic">{bundle.name}</h2>
              <p className="text-lg text-olive/70 leading-relaxed italic">{bundle.description}</p>
              
              <div className="bg-white/50 backdrop-blur-sm p-8 rounded-sm border border-olive/10">
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4 text-olive/50">What's Inside:</h4>
                <ul className="space-y-2 text-sm italic text-olive/80">
                  {bundle.items.map((item, i) => (
                    <li key={i}>— {item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <span className="text-2xl font-bold text-olive">${bundle.price.toFixed(2)}</span>
                <button className="bg-olive text-cream px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all shadow-lg">
                  Add Bundle to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-32 p-16 bg-olive text-cream rounded-sm text-center shadow-2xl">
        <h3 className="text-3xl font-serif italic mb-6">Build Your Own Pack?</h3>
        <p className="max-w-xl mx-auto opacity-70 mb-10 italic">Select any 6 juices and save 10% automatically at checkout. Perfect for stocking your fridge for the week ahead.</p>
        <button className="border border-cream px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-cream hover:text-olive transition-all">
          Select Custom Pack
        </button>
      </div>
    </div>
  );
};

export default Bundles;