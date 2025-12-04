import React from 'react';
import { SOLUTIONS } from '../constants';
import { Clock, TrendingUp, Users, ShieldCheck } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Clock: <Clock className="w-8 h-8 text-emerald-400" />,
  TrendingUp: <TrendingUp className="w-8 h-8 text-emerald-400" />,
  Users: <Users className="w-8 h-8 text-emerald-400" />,
  ShieldCheck: <ShieldCheck className="w-8 h-8 text-emerald-400" />
};

const Solutions: React.FC = () => {
  return (
    <section id="solutions" className="py-24 bg-slate-900 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">¿Por qué integrar IA Conversacional?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            La automatización inteligente no es el futuro, es el estándar presente para empresas escalables.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {SOLUTIONS.map((sol, index) => (
            <div key={index} className="bg-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-emerald-500/50 transition-colors group">
              <div className="mb-6 bg-slate-900 w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                {iconMap[sol.iconName]}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{sol.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {sol.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;