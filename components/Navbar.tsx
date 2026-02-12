
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    document.body.style.overflow = 'auto';
  }, [location]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      document.documentElement.style.overflow = 'auto';
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  const isDarkBgPage = location.pathname === '/';
  const textIsWhite = isDarkBgPage && !scrolled && !isOpen;

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-[150] transition-all duration-300 py-5 md:py-7 px-6 md:px-12 flex items-center justify-between
          ${(scrolled || isOpen) ? 'bg-cream py-4 shadow-sm border-b border-olive/5' : 'bg-transparent'}`}
      >
        <button 
          className="md:hidden relative z-[160] p-2 -ml-2 focus:outline-none" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <div className={`w-6 h-[1.5px] mb-1.5 transition-all duration-300 ${textIsWhite ? 'bg-white' : 'bg-olive'} ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
          <div className={`w-6 h-[1.5px] transition-all duration-300 ${textIsWhite ? 'bg-white' : 'bg-olive'} ${isOpen ? '-rotate-45 -translate-y-[1px]' : ''}`}></div>
        </button>

        <Link 
          to="/" 
          className={`text-xl md:text-2xl font-serif italic font-bold tracking-tight transition-colors duration-300 relative z-[160] ${textIsWhite ? 'text-white' : 'text-olive'}`}
        >
          Garden Joost
        </Link>

        <div className={`hidden md:flex items-center space-x-10 text-[10px] uppercase tracking-[0.2em] font-bold transition-colors duration-300 ${textIsWhite ? 'text-white' : 'text-olive'}`}>
          {navLinks.map((link) => (
            <Link key={link.path} to={link.path} className="hover:opacity-50 transition-opacity">
              {link.name}
            </Link>
          ))}
          <Link to="/order" className="relative group">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.112 16.835a2.25 2.25 0 0 1-2.247 2.398H5.03a2.25 2.25 0 0 1-2.247-2.398L3.894 8.507a2.25 2.25 0 0 1 2.247-2.108h12.192a2.25 2.25 0 0 1 2.246 2.108Z" />
            </svg>
            {cartCount > 0 && (
              <span className={`absolute -top-2 -right-2 w-4 h-4 rounded-full flex items-center justify-center text-[8px] animate-fade-in ${textIsWhite ? 'bg-white text-olive' : 'bg-olive text-cream'}`}>
                {cartCount}
              </span>
            )}
          </Link>
          <Link to="/order" className={`px-7 py-2.5 rounded-full transition-all shadow-md ${textIsWhite ? 'bg-white text-olive hover:bg-cream' : 'bg-olive text-cream hover:bg-black'}`}>
            Order Now
          </Link>
        </div>

        <div className="md:hidden flex items-center space-x-4">
           <Link to="/order" className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-5 h-5 ${textIsWhite ? 'text-white' : 'text-olive'}`}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.112 16.835a2.25 2.25 0 0 1-2.247 2.398H5.03a2.25 2.25 0 0 1-2.247-2.398L3.894 8.507a2.25 2.25 0 0 1 2.247-2.108h12.192a2.25 2.25 0 0 1 2.246 2.108Z" />
            </svg>
            {cartCount > 0 && (
              <span className={`absolute -top-2 -right-2 w-4 h-4 rounded-full flex items-center justify-center text-[8px] ${textIsWhite ? 'bg-white text-olive' : 'bg-olive text-cream'}`}>
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </nav>

      <div 
        className={`fixed inset-0 bg-cream z-[140] transition-all duration-500 ease-[cubic-bezier(0.16, 1, 0.3, 1)] transform 
          ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'} md:hidden`}
        style={{ height: '100dvh' }}
      >
        <div className="flex flex-col h-full pt-32 px-10 pb-12 overflow-y-auto overflow-x-hidden">
          <div className="flex flex-col space-y-8 text-4xl sm:text-5xl font-serif text-olive italic">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path}>{link.name}</Link>
            ))}
            <Link to="/order">Order Now</Link>
          </div>
          <div className="mt-auto pt-12 border-t border-olive/10">
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-olive/40 mb-6">Our Ritual</p>
            <div className="flex flex-col space-y-3 text-sm italic text-olive">
              <Link to="/about">Our Story</Link>
              <Link to="/bundles">Bundles</Link>
              <Link to="/subscription">Subscription</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
