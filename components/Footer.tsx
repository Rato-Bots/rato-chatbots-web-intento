import React from 'react';
import { Linkedin, Twitter, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              {/* Custom RATO Logo SVG Replica - Footer size */}
              <svg viewBox="0 0 100 100" className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M30 15 H70 A15 15 0 0 1 85 30 V70 A15 15 0 0 1 70 85 H55 L45 95 L40 85 H30 A15 15 0 0 1 15 70 V30 A15 15 0 0 1 30 15 Z" />
                <line x1="18" y1="35" x2="8" y2="35" />
                <circle cx="5" cy="35" r="3" />
                <line x1="18" y1="65" x2="8" y2="65" />
                <circle cx="5" cy="65" r="3" />
                <line x1="82" y1="35" x2="92" y2="35" />
                <circle cx="95" cy="35" r="3" />
                <line x1="82" y1="65" x2="92" y2="65" />
                <circle cx="95" cy="65" r="3" />
                <text x="50" y="62" textAnchor="middle" fontSize="42" fontFamily="sans-serif" fontWeight="bold" stroke="none" fill="currentColor">R</text>
              </svg>
              <span className="text-xl font-bold text-white">RATO ChatBots</span>
            </div>
            <p className="text-slate-400 max-w-sm">
              Liderando la revolución de la IA conversacional con soluciones éticas, escalables y orientadas a resultados de negocio.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Empresa</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#home" className="hover:text-emerald-400 transition-colors">Inicio</a></li>
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#careers" className="hover:text-emerald-400 transition-colors">Carreras</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Contacto</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacidad</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Términos</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Seguridad</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">© 2024 RATO ChatBots AI. Todos los derechos reservados.</p>
          <div className="flex space-x-4">
            <a href="#" className="text-slate-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;