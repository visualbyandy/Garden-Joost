
import React, { useState } from 'react';
import { CartItem } from '../types';
import { Link } from 'react-router-dom';

interface OrderProps {
  cart: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

const Order: React.FC<OrderProps> = ({ cart, updateQuantity, removeFromCart, clearCart }) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    type: 'One-time Purchase'
  });

  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (cart.length === 0) {
      alert("Your selection is empty. Please add items to your ritual first.");
      return;
    }

    // Compose Email Body
    const itemsList = cart.map(item => `- ${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`).join('\n');
    const emailBody = `
Order Detail - Garden Joost Ritual
---------------------------------
Experience: ${formState.type}
Customer: ${formState.name}
Email: ${formState.email}
Address: ${formState.address}, ${formState.city}, ${formState.zip}

Selection:
${itemsList}

---------------------------------
Total Order: $${totalPrice.toFixed(2)}
    `.trim();

    const subject = encodeURIComponent(`New Garden Ritual Order - ${formState.name}`);
    const body = encodeURIComponent(emailBody);
    
    // Directing to Email
    window.location.href = `mailto:hello@gardenjoost.com?subject=${subject}&body=${body}`;
    
    alert('Directing you to your email client to complete your ritual order.');
  };

  return (
    <div className="pt-24 md:pt-40 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
        <div className="w-full lg:w-1/2">
          <span className="text-[10px] uppercase tracking-[0.4em] text-olive/50 font-bold mb-6 block">Finish Your Selection</span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif italic mb-8 text-olive leading-[1.1]">Complete Your <br className="hidden md:block" /> Ritual.</h1>
          
          {/* Cart Summary Section */}
          <div className="mt-12 space-y-6">
            <h3 className="text-xs uppercase tracking-widest font-bold text-olive">Your Selection</h3>
            {cart.length === 0 ? (
              <div className="py-12 border-y border-olive/10">
                <p className="text-olive/50 italic">Your garden basket is currently empty.</p>
                <Link to="/shop" className="text-xs uppercase tracking-widest font-bold text-olive underline mt-4 inline-block">Explore The Market</Link>
              </div>
            ) : (
              <div className="space-y-4 border-y border-olive/10 py-8">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-cream rounded-sm overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="text-sm font-serif italic text-olive">{item.name}</h4>
                        <p className="text-[10px] text-olive/40 uppercase tracking-widest">$${item.price.toFixed(2)} each</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="flex items-center border border-olive/10 rounded-full px-3 py-1">
                        <button onClick={() => updateQuantity(item.id, -1)} className="text-olive/50 hover:text-olive transition-colors">-</button>
                        <span className="mx-3 text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="text-olive/50 hover:text-olive transition-colors">+</button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-olive/20 hover:text-red-400 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
                
                <div className="pt-6 flex justify-between items-center">
                   <p className="text-xs uppercase tracking-[0.2em] font-bold text-olive/40">Total Value</p>
                   <p className="text-2xl font-serif italic text-olive">$${totalPrice.toFixed(2)}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="w-full lg:w-1/2 bg-white p-8 md:p-14 shadow-2xl rounded-sm border border-olive/5 relative">
          <div className="absolute top-0 right-8 -translate-y-1/2 bg-olive text-cream text-[9px] uppercase tracking-widest px-4 py-2 font-bold rounded-sm shadow-lg">
            Delivery: 24-48 Hours
          </div>
          <form onSubmit={handleSubmit} className="space-y-8 md:space-y-10">
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold mb-5 text-olive/40">Select Experience</label>
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                <button 
                  type="button"
                  onClick={() => setFormState({...formState, type: 'One-time Purchase'})}
                  className={`py-4 px-2 border text-[9px] md:text-[10px] uppercase tracking-widest rounded-full transition-all font-bold ${formState.type === 'One-time Purchase' ? 'bg-olive text-cream border-olive shadow-md' : 'border-olive/10 text-olive/40 hover:border-olive hover:text-olive'}`}
                >
                  One-time
                </button>
                <button 
                  type="button"
                  onClick={() => setFormState({...formState, type: 'Subscribe'})}
                  className={`py-4 px-2 border text-[9px] md:text-[10px] uppercase tracking-widest rounded-full transition-all font-bold ${formState.type !== 'One-time Purchase' ? 'bg-olive text-cream border-olive shadow-md' : 'border-olive/10 text-olive/40 hover:border-olive hover:text-olive'}`}
                >
                  Subscribe
                </button>
              </div>
            </div>

            <div className="space-y-8">
              {[
                { id: 'name', label: 'Full Name', type: 'text', val: formState.name },
                { id: 'email', label: 'Email Address', type: 'email', val: formState.email },
                { id: 'address', label: 'Shipping Address', type: 'text', val: formState.address },
              ].map(field => (
                <div key={field.id} className="relative group">
                  <input 
                    required type={field.type} id={field.id} placeholder=" "
                    value={field.val}
                    onChange={e => setFormState({...formState, [field.id]: e.target.value})}
                    className="peer w-full bg-transparent border-b border-olive/10 py-3 focus:outline-none focus:border-olive transition-all text-sm text-olive placeholder-transparent"
                  />
                  <label htmlFor={field.id} className="absolute left-0 -top-3.5 text-olive/30 text-[9px] uppercase tracking-widest font-bold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-olive/40 peer-focus:-top-3.5 peer-focus:text-[9px] peer-focus:text-olive">
                    {field.label}
                  </label>
                </div>
              ))}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="relative">
                  <input 
                    required type="text" id="city" placeholder=" "
                    value={formState.city}
                    onChange={e => setFormState({...formState, city: e.target.value})}
                    className="peer w-full bg-transparent border-b border-olive/10 py-3 focus:outline-none focus:border-olive transition-all text-sm text-olive placeholder-transparent"
                  />
                  <label htmlFor="city" className="absolute left-0 -top-3.5 text-olive/30 text-[9px] uppercase tracking-widest font-bold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-olive/40 peer-focus:-top-3.5 peer-focus:text-[9px] peer-focus:text-olive">City</label>
                </div>
                <div className="relative">
                  <input 
                    required type="text" id="zip" placeholder=" "
                    value={formState.zip}
                    onChange={e => setFormState({...formState, zip: e.target.value})}
                    className="peer w-full bg-transparent border-b border-olive/10 py-3 focus:outline-none focus:border-olive transition-all text-sm text-olive placeholder-transparent"
                  />
                  <label htmlFor="zip" className="absolute left-0 -top-3.5 text-olive/30 text-[9px] uppercase tracking-widest font-bold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-olive/40 peer-focus:-top-3.5 peer-focus:text-[9px] peer-focus:text-olive">Zip Code</label>
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-olive text-cream py-6 mt-4 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-black transition-all shadow-xl active:scale-[0.98]">
              Send Order via Email
            </button>
            <p className="text-[9px] text-center text-olive/30 italic">Clicking will open your email client to send the order details.</p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Order;
