import React from 'react';
import { PRODUCTS } from '../constants';
import { Bot, Brain, Zap, Wand2, Check, X } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  bot: <Bot className="w-8 h-8 text-blue-400" />,
  brain: <Brain className="w-8 h-8 text-purple-400" />,
  lightning: <Zap className="w-8 h-8 text-pink-400" />,
  wand: <Wand2 className="w-8 h-8 text-emerald-400" />
};

const Products: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-slate-950 relative scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nuestros Productos</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Desde soluciones básicas hasta agentes cognitivos autónomos. Escala tu inteligencia paso a paso.
          </p>
        </div>

        {/* Updated grid to force 4 columns on medium screens and up (md:grid-cols-4) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              className="bg-slate-900 rounded-2xl p-6 border border-slate-800 relative flex flex-col transition-all duration-300 group hover:-translate-y-2 hover:border-emerald-500/50 hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.2)]"
            >
              {/* Number Badge */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sm font-bold text-slate-300 transition-colors duration-300 group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-400">
                {product.id}
              </div>

              {/* Icon Container */}
              <div className="mt-4 mb-6 mx-auto w-20 h-20 bg-slate-950 rounded-full flex items-center justify-center border border-slate-800 shadow-inner transition-all duration-300 group-hover:border-emerald-500/30 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                {iconMap[product.iconType]}
              </div>

              {/* Title & Desc */}
              <h3 className="text-xl font-bold text-white text-center mb-2 min-h-[56px] flex items-center justify-center group-hover:text-emerald-400 transition-colors">
                {product.name}
              </h3>
              <p className="text-slate-400 text-sm text-center mb-8 h-16">
                {product.description}
              </p>

              {/* Features List - Auto-mt to push bottom */}
              <div className="mt-auto space-y-3 pb-4">
                {product.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    )}
                    <span className={`text-sm ${feature.included ? 'text-slate-300' : 'text-slate-500'}`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;