
import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, TESTIMONIALS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

interface HomeProps {
  onAddToCart: (product: Product) => void;
}

const Home: React.FC<HomeProps> = ({ onAddToCart }) => {
  const bestSellers = PRODUCTS.filter(p => p.isBestSeller).slice(0, 4);
  const newArrivals = PRODUCTS.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      <section className="relative min-h-[85vh] md:h-screen w-full overflow-hidden flex items-center">
        <img 
          src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=1920&auto=format&fit=crop" 
          alt="Elevated Earthly Nutrition" 
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-olive/40"></div>
        <div className="relative w-full flex flex-col items-center justify-center text-center px-6 text-white pt-20">
          <h1 className="text-4xl sm:text-5xl md:text-8xl font-serif italic mb-6 animate-fade-in drop-shadow-lg leading-[1.1]">
            Elevated Earthly <br className="hidden sm:block" /> Nutrition.
          </h1>
          <p className="text-[10px] sm:text-sm md:text-lg uppercase tracking-[0.3em] mb-10 max-w-lg font-medium opacity-90">
            Minimalist Shop • Freshly Pressed
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 sm:px-0">
            <Link to="/shop" className="bg-white text-olive px-8 sm:px-12 py-4 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest hover:bg-cream transition-all text-center">
              Shop The Selection
            </Link>
            <Link to="/menu" className="bg-transparent border border-white text-white px-8 sm:px-12 py-4 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-olive transition-all text-center">
              View House Menu
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-32 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-[10px] uppercase tracking-[0.3em] text-olive/40 mb-8 block font-bold">Our Philosophy</span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif leading-snug text-olive">
            We believe that wellness is a ritual, <br className="hidden md:block" /> not a chore. Garden Joost brings the garden's best directly to your door.
          </h2>
          <div className="mt-12 h-px w-20 bg-olive mx-auto opacity-20"></div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.3em] text-olive/40 mb-2 block font-bold">New Rituals</span>
            <h2 className="text-3xl md:text-4xl font-serif italic text-olive">Freshly Pressed Arrivals</h2>
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 md:gap-x-10 md:gap-y-20">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>
      
      {/* ... keeping other sections standard ... */}
    </div>
  );
};

export default Home;
