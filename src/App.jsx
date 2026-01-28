import React, { useState } from 'react';

function App() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you! A royal invite will be sent to ${email}`);
    setEmail('');
  };

  return (
    <div className="bg-royal-cream min-h-screen flex flex-col items-center px-6 py-12 text-center" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      
      {/* 1. CUSTOM TEXT LOGO */}
      <div className="mb-12 group cursor-default">
        <div className="border-t-2 border-b-2 border-royal-gold py-2 px-6">
          <h2 className="text-3xl md:text-4xl font-bold tracking-[0.3em] text-royal-brown" style={{ fontFamily: "'Playfair Display', serif" }}>
            CHAI CULTURE
          </h2>
          <p className="text-[10px] tracking-[0.5em] text-royal-gold uppercase mt-1">Authentic & Royal</p>
        </div>
      </div>

      {/* 2. HERO SECTION */}
      <div className="max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-bold text-royal-brown mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
          Brew the <span className="italic text-royal-gold">Royal</span> Tradition
        </h1>
        
        <p className="text-lg md:text-xl text-royal-brown/80 mb-10 max-w-xl mx-auto italic leading-relaxed">
          Bringing the heritage of Indian royal households to your cup. Our premium instant chai premix is crafted for those who appreciate the finer things in life.
        </p>
      </div>

      {/* 3. STATUS BADGE */}
      <div className="mb-10">
        <div className="inline-block border border-royal-gold p-1 rounded-full">
          <div className="bg-royal-brown text-royal-gold px-8 py-2 rounded-full font-bold uppercase tracking-widest text-xs">
            Launching Soon • Jan 2026
          </div>
        </div>
      </div>

      {/* 4. EMAIL SIGNUP BOX */}
      <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col md:flex-row gap-0 shadow-2xl rounded-lg overflow-hidden border border-royal-gold/30">
        <input 
          type="email" 
          required
          placeholder="Enter your email address" 
          className="flex-1 px-6 py-4 focus:outline-none bg-white text-royal-brown"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button 
          type="submit"
          className="bg-royal-brown text-royal-gold px-8 py-4 font-bold hover:bg-[#2D1B18] transition-all active:scale-95"
        >
          GET INVITE
        </button>
      </form>

      {/* 5. SOCIAL & FOOTER */}
      <div className="mt-auto pt-16">
        <div className="flex justify-center gap-10 text-royal-brown/70 font-semibold tracking-widest text-xs uppercase">
          <a href="#" className="hover:text-royal-gold transition-colors">Instagram</a>
          <a href="#" className="hover:text-royal-gold transition-colors">Twitter</a>
          <a href="#" className="hover:text-royal-gold transition-colors">Facebook</a>
        </div>
        <p className="mt-8 text-[11px] text-royal-brown/40 tracking-widest uppercase">
          © 2026 Chai Culture. Inspired by Royalty.
        </p>
      </div>
    </div>
  );
}

export default App;