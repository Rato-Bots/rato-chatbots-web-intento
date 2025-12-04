import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#home' },
    { name: 'Soluciones', href: '#solutions' },
    { name: 'Productos', href: '#products' },
    { name: 'Knowledge', href: '#knowledge' },
    { name: 'Contáctanos', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const navHeight = 80; // Approximate height of the fixed navbar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center space-x-3 group cursor-pointer"
        >
          {/* Custom RATO Logo SVG Replica */}
          <svg viewBox="0 0 100 100" className="w-10 h-10 text-white transition-transform group-hover:scale-105" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            {/* Bubble */}
            <path d="M30 15 H70 A15 15 0 0 1 85 30 V70 A15 15 0 0 1 70 85 H55 L45 95 L40 85 H30 A15 15 0 0 1 15 70 V30 A15 15 0 0 1 30 15 Z" />
            
            {/* Nodes Left */}
            <line x1="18" y1="35" x2="8" y2="35" />
            <circle cx="5" cy="35" r="3" />
            <line x1="18" y1="65" x2="8" y2="65" />
            <circle cx="5" cy="65" r="3" />
            
            {/* Nodes Right */}
            <line x1="82" y1="35" x2="92" y2="35" />
            <circle cx="95" cy="35" r="3" />
            <line x1="82" y1="65" x2="92" y2="65" />
            <circle cx="95" cy="65" r="3" />

            {/* Letter R */}
            <text x="50" y="62" textAnchor="middle" fontSize="42" fontFamily="sans-serif" fontWeight="bold" stroke="none" fill="currentColor">R</text>
          </svg>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
            RATO ChatBots
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            link.name === 'Contáctanos' ? (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold tracking-wide uppercase rounded-lg transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
              >
                {link.name}
              </a>
            ) : (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-slate-300 hover:text-emerald-400 transition-colors text-sm font-medium tracking-wide uppercase cursor-pointer"
              >
                {link.name}
              </a>
            )
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-300 hover:text-white">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 absolute top-full w-full border-b border-slate-800 shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block px-3 py-4 text-base font-medium rounded-md border-b border-slate-800 last:border-0 ${
                    link.name === 'Contáctanos'
                    ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;