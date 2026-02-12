
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="flex flex-col">
      <section className="bg-olive h-[80vh] flex items-center justify-center text-cream px-6">
        <div className="max-w-4xl text-center">
          <span className="text-xs uppercase tracking-[0.4em] opacity-60 mb-6 block font-bold">Our Story</span>
          <h1 className="text-5xl md:text-8xl font-serif italic leading-tight mb-8">
            Grown in the Sun, <br /> Pressed with Love.
          </h1>
          <p className="text-lg md:text-2xl font-light opacity-80 max-w-2xl mx-auto leading-relaxed italic">
            Garden Joost was founded in 2018 with a simple mission: to make premium, high-vitality nutrition accessible to everyone.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-cream">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop" className="w-full aspect-[4/5] object-cover rounded-sm shadow-2xl" />
          </div>
          <div className="md:w-1/2 space-y-8">
            <h2 className="text-4xl font-serif italic text-olive">Beyond The Bottle</h2>
            <p className="text-olive opacity-70 leading-relaxed text-lg italic">
              We source our ingredients from local, regenerative farms that prioritize soil health. By using cold-press technology, we ensure that every enzyme, vitamin, and mineral stays intact, giving you the closest experience to eating fresh from the garden.
            </p>
            <p className="text-olive opacity-70 leading-relaxed text-lg italic">
              Our packaging is 100% recyclable, and our waste pulp is returned to our partner farms to be used as high-quality compost. It's a full circle of life, just as nature intended.
            </p>
            <div className="pt-6 border-t border-olive border-opacity-10">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 border border-olive rounded-full flex items-center justify-center font-serif italic text-olive text-xl font-bold">GJ</div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-olive">Mark & Joost</h4>
                  <p className="text-xs text-gray-500 italic">Founders of Garden Joost</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-serif italic text-olive">Our Core Values</h2>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: 'Transparency', desc: 'Know exactly where every leaf and fruit in your bottle comes from.' },
            { title: 'Vitality', desc: 'Maximum nutrient density through cold-press and raw processing.' },
            { title: 'Sustainability', desc: 'Zero-waste production and ethically sourced organic ingredients.' }
          ].map(val => (
            <div key={val.title} className="text-center p-8 border border-cream hover:bg-cream transition-all border-opacity-50">
              <h3 className="text-xl font-serif italic mb-4 text-olive">{val.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed italic">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
