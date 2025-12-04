import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Products from './components/Products';
import Knowledge from './components/Knowledge';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <Products />
        <Knowledge />
        <Contact />
      </main>
    </div>
  );
}

export default App;