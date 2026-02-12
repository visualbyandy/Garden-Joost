
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-olive text-white pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <h2 className="text-3xl font-serif italic mb-4">Garden Joost</h2>
          <p className="text-sm opacity-70 leading-relaxed mb-6">
            Crafting the purest cold-pressed juices and nutrient-dense snacks to elevate your daily ritual. Based in the USA, sourced from local organic farms.
          </p>
          <div className="flex space-x-4">
            {['Instagram', 'Pinterest', 'Facebook'].map(social => (
              <a key={social} href="#" className="text-xs uppercase tracking-widest border-b border-transparent hover:border-white transition-all pb-1">{social}</a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest mb-6 font-bold">Quick Links</h4>
          <ul className="space-y-3 text-sm opacity-80">
            <li><Link to="/shop" className="hover:opacity-100 transition-opacity">Our Shop</Link></li>
            <li><Link to="/menu" className="hover:opacity-100 transition-opacity">The Menu</Link></li>
            <li><Link to="/bundles" className="hover:opacity-100 transition-opacity">Bundles</Link></li>
            <li><Link to="/subscription" className="hover:opacity-100 transition-opacity">Subcription</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest mb-6 font-bold">Support</h4>
          <ul className="space-y-3 text-sm opacity-80">
            <li><Link to="/about" className="hover:opacity-100 transition-opacity">Our Story</Link></li>
            <li><Link to="/faq" className="hover:opacity-100 transition-opacity">FAQs</Link></li>
            <li><Link to="/order" className="hover:opacity-100 transition-opacity">Wholesale</Link></li>
            <li><Link to="/contact" className="hover:opacity-100 transition-opacity">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest mb-6 font-bold">Newsletter</h4>
          <p className="text-sm opacity-80 mb-6 italic">Join the ritual and get 15% off your first order.</p>
          <form className="relative">
            <input 
              type="email" 
              placeholder="Email address" 
              className="w-full bg-transparent border-b border-white border-opacity-30 py-2 focus:outline-none focus:border-opacity-100 transition-all text-sm"
            />
            <button className="absolute right-0 bottom-2 text-xs uppercase tracking-widest font-bold">Join</button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white border-opacity-10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] opacity-50">
        <p>&copy; 2024 Garden Joost. All Rights Reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
