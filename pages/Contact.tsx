import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
        <div className="md:w-1/2">
          <span className="text-xs uppercase tracking-[0.4em] text-olive/50 font-bold mb-4 block">Get In Touch</span>
          <h1 className="text-5xl md:text-7xl font-serif italic text-olive mb-10">We'd love to <br /> hear from you.</h1>
          
          <div className="space-y-10">
            <div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-olive/50 mb-2">Our Studio</h4>
              <p className="text-olive italic">120 Garden Lane, Ojai <br /> California, 93023</p>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-olive/50 mb-2">General Inquiries</h4>
              <p className="text-olive italic">hello@gardenjoost.com</p>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-olive/50 mb-2">Social</h4>
              <p className="text-olive italic">@gardenjoost_ritual</p>
            </div>
          </div>
        </div>

        <div className="md:w-1/2">
          <form className="space-y-8 bg-white p-10 md:p-14 shadow-xl rounded-sm border border-olive/5">
            <div className="relative">
              <input required type="text" placeholder=" " className="peer w-full border-b border-olive/10 py-4 focus:outline-none focus:border-olive transition-colors text-sm bg-transparent placeholder-transparent text-olive" />
              <label className="absolute left-0 -top-3 text-[10px] uppercase tracking-widest font-bold text-olive/40 peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 transition-all peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-olive">Your Name</label>
            </div>
            <div className="relative">
              <input required type="email" placeholder=" " className="peer w-full border-b border-olive/10 py-4 focus:outline-none focus:border-olive transition-colors text-sm bg-transparent placeholder-transparent text-olive" />
              <label className="absolute left-0 -top-3 text-[10px] uppercase tracking-widest font-bold text-olive/40 peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 transition-all peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-olive">Email Address</label>
            </div>
            <div className="relative">
              <textarea required rows={4} placeholder=" " className="peer w-full border-b border-olive/10 py-4 focus:outline-none focus:border-olive transition-colors text-sm bg-transparent placeholder-transparent resize-none text-olive"></textarea>
              <label className="absolute left-0 -top-3 text-[10px] uppercase tracking-widest font-bold text-olive/40 peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 transition-all peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-olive">Message</label>
            </div>
            <button className="w-full bg-olive text-cream py-5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-black transition-all">
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;