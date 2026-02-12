import React, { useState } from 'react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-olive/5 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none group"
      >
        <h3 className={`text-lg font-serif transition-all ${isOpen ? 'italic text-olive' : 'text-olive group-hover:opacity-60'}`}>{question}</h3>
        <span className={`transform transition-all duration-300 text-2xl text-olive ${isOpen ? 'rotate-45' : 'opacity-30 group-hover:opacity-100'}`}>+</span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="text-sm text-olive/70 leading-relaxed italic">{answer}</p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    { question: "How long do the juices last?", answer: "Our raw, cold-pressed juices have a 3-5 day shelf life as they are unpasteurized and contain no preservatives. Keep them refrigerated at all times." },
    { question: "Is your packaging recyclable?", answer: "Yes! All our bottles are made from BPA-free PET plastic, which is the most widely recyclable plastic. Our shipping boxes and insulation are also 100% biodegradable or recyclable." },
    { question: "Do you offer wholesale?", answer: "We do! If you're a cafe, gym, or workspace interested in stocking Garden Joost, please reach out via our contact form." },
    { question: "Can I customize my subscription?", answer: "Absolutely. You can change your flavor selection, frequency, or pause your subscription at any time through your account dashboard." },
    { question: "Where do you ship?", answer: "Currently, we ship to all 48 contiguous states in the USA. We use overnight or 2-day cold shipping to ensure maximum freshness." }
  ];

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-3xl mx-auto min-h-screen">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-serif italic mb-6 text-olive">Frequently Asked</h1>
        <p className="text-olive/60 italic">Everything you need to know about our ritual.</p>
      </header>
      
      <div className="space-y-2">
        {faqs.map((faq, i) => (
          <FAQItem key={i} question={faq.question} answer={faq.answer} />
        ))}
      </div>

      <div className="mt-20 bg-white p-12 text-center rounded-sm shadow-xl border border-olive/5">
        <h3 className="text-xl font-serif mb-4 text-olive">Still have questions?</h3>
        <p className="text-sm text-olive/60 mb-8 italic">We're here to help you on your wellness journey.</p>
        <button className="bg-olive text-white px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-black transition-all shadow-md">
          Contact Support
        </button>
      </div>
    </div>
  );
};

export default FAQ;