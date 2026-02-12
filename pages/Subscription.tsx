import React from 'react';

const Subscription: React.FC = () => {
  const plans = [
    {
      name: 'The Ritual',
      freq: 'Weekly',
      price: 55,
      items: '5 Cold-Pressed Juices',
      perk: 'Free Shipping + 10% Discount'
    },
    {
      name: 'The Immersion',
      freq: 'Bi-Weekly',
      price: 105,
      items: '12 Items Mixed Selection',
      perk: 'Free Shipping + 15% Discount'
    },
    {
      name: 'The Lifestyle',
      freq: 'Monthly',
      price: 195,
      items: '24 Items Full Market Bag',
      perk: 'Free Shipping + 20% Discount'
    }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="relative h-[60vh] flex items-center justify-center text-white text-center px-6 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1920&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#1a2214] bg-opacity-40"></div>
        <div className="relative max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-serif italic mb-6 text-cream">Pure Routine.</h1>
          <p className="text-sm uppercase tracking-[0.3em] font-medium italic text-cream opacity-90">Subscribe & Save with Garden Joost Rituals</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map(plan => (
            <div key={plan.name} className="bg-white p-12 shadow-2xl rounded-sm flex flex-col items-center text-center border border-olive/5">
              <span className="text-xs uppercase tracking-widest text-olive/50 mb-2 font-bold">{plan.freq}</span>
              <h2 className="text-3xl font-serif italic mb-6 text-olive">{plan.name}</h2>
              <div className="text-4xl font-bold mb-8 text-olive">
                <span className="text-lg align-top">$</span>{plan.price}<span className="text-sm text-olive/40 font-normal">/delivery</span>
              </div>
              <ul className="space-y-4 text-olive/70 mb-10 italic">
                <li>{plan.items}</li>
                <li className="text-olive font-bold opacity-100">{plan.perk}</li>
                <li>Pause or cancel anytime</li>
              </ul>
              <button className="w-full bg-olive text-cream py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black transition-all shadow-lg">
                Select Plan
              </button>
            </div>
          ))}
        </div>

        <div className="mt-24 max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-serif italic mb-12 text-olive">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="w-12 h-12 bg-white border border-olive/10 rounded-full flex items-center justify-center mx-auto mb-6 text-olive font-serif text-2xl font-bold shadow-sm">1</div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4 text-olive">Select Your Plan</h4>
              <p className="text-sm text-olive/60 leading-relaxed italic">Choose the frequency and volume that fits your health goals.</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-white border border-olive/10 rounded-full flex items-center justify-center mx-auto mb-6 text-olive font-serif text-2xl font-bold shadow-sm">2</div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4 text-olive">Curate Your Mix</h4>
              <p className="text-sm text-olive/60 leading-relaxed italic">Each delivery is customizable. Pick your favorites or let us surprise you.</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-white border border-olive/10 rounded-full flex items-center justify-center mx-auto mb-6 text-olive font-serif text-2xl font-bold shadow-sm">3</div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4 text-olive">Enjoy Freshness</h4>
              <p className="text-sm text-olive/60 leading-relaxed italic">Direct from the garden to your door. No prep, no mess, just pure health.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;