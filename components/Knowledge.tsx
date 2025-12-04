import React, { useState } from 'react';
import { ARTICLES } from '../constants';
import { Article } from '../types';
import { ArrowRight, BookOpen, X, ArrowLeft, Calendar, Clock } from 'lucide-react';

const Knowledge: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Determine which articles to show based on state
  const displayedArticles = showAll ? ARTICLES : ARTICLES.slice(0, 4);

  const handleCloseArticle = () => {
    setSelectedArticle(null);
  };

  return (
    <section id="knowledge" className="py-24 bg-slate-900 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-5 h-5 text-emerald-400" />
              <span className="text-emerald-400 font-medium tracking-wider text-sm uppercase">Divulgación</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Knowledge Hub</h2>
            <p className="text-slate-400 mt-2">Artículos técnicos y estratégicos para líderes en IA.</p>
          </div>
          
          {!showAll && (
            <button 
              onClick={() => setShowAll(true)}
              className="group flex items-center gap-2 text-white hover:text-emerald-400 font-medium transition-colors"
            >
              Ver todos los artículos 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedArticles.map((article) => (
            <article key={article.id} className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 hover:border-slate-600 transition-all hover:-translate-y-1 flex flex-col h-full">
              <div 
                className="h-40 overflow-hidden relative cursor-pointer group"
                onClick={() => setSelectedArticle(article)}
              >
                <img 
                  src={article.imageUrl} 
                  alt={article.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-xs text-white font-medium">
                  {article.category}
                </div>
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-center text-xs text-slate-500 mb-3">
                  <span>{article.date}</span>
                  <span>{article.readTime} lectura</span>
                </div>
                <h3 
                  onClick={() => setSelectedArticle(article)}
                  className="text-lg font-bold text-white mb-2 line-clamp-2 hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  {article.title}
                </h3>
                <p className="text-slate-400 text-sm line-clamp-3 mb-4 flex-grow">
                  {article.excerpt}
                </p>
                <button 
                  onClick={() => setSelectedArticle(article)}
                  className="text-sm font-medium text-emerald-500 hover:text-emerald-400 flex items-center gap-1 mt-auto"
                >
                  Leer artículo <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Overlay Modal for Article List */}
      {showAll && !selectedArticle && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-white">Archivo de Conocimiento</h2>
              <button 
                onClick={() => setShowAll(false)}
                className="p-2 rounded-full bg-slate-800 text-white hover:bg-slate-700 transition-colors border border-slate-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ARTICLES.map((article) => (
                <article key={`modal-${article.id}`} className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 flex flex-col h-full">
                   <div className="h-40 overflow-hidden relative">
                    <img 
                      src={article.imageUrl} 
                      alt={article.title} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-xs text-white font-medium">
                      {article.category}
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">{article.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-3 flex-grow">{article.excerpt}</p>
                    <button 
                      onClick={() => setSelectedArticle(article)}
                      className="text-sm font-bold text-emerald-500 hover:text-emerald-400 mt-auto text-left"
                    >
                      Leer completo
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Full Article Reader Overlay */}
      {selectedArticle && (
        <div className="fixed inset-0 z-[60] bg-slate-950 overflow-y-auto animate-in slide-in-from-bottom-10 duration-300">
          
          {/* Progress Bar (Static full for demo) */}
          <div className="fixed top-0 left-0 w-full h-1 bg-slate-800 z-[70]">
             <div className="h-full bg-emerald-500 w-full origin-left"></div>
          </div>

          <div className="max-w-4xl mx-auto bg-slate-900 min-h-screen shadow-2xl relative">
            
            {/* Header Image */}
            <div className="relative h-[40vh] w-full">
               <img 
                  src={selectedArticle.imageUrl} 
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                
                {/* Close / Back Buttons */}
                <button 
                  onClick={handleCloseArticle}
                  className="absolute top-6 left-6 p-2 rounded-full bg-black/50 backdrop-blur text-white hover:bg-black/70 transition-colors border border-white/10 flex items-center gap-2 pr-4 z-20"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span className="text-sm font-medium">Volver</span>
                </button>
            </div>

            {/* Content Container */}
            <div className="px-6 md:px-12 py-10 -mt-20 relative z-10">
              
              {/* Meta Header */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-sm font-medium">
                  {selectedArticle.category}
                </span>
                <div className="flex items-center text-slate-400 text-sm gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{selectedArticle.date}</span>
                </div>
                <div className="flex items-center text-slate-400 text-sm gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{selectedArticle.readTime} de lectura</span>
                </div>
              </div>

              <h1 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
                {selectedArticle.title}
              </h1>

              {/* Mock Article Body */}
              <div className="prose prose-invert prose-lg max-w-none text-slate-300">
                <p className="lead text-xl text-slate-200 mb-8 border-l-4 border-emerald-500 pl-4 italic">
                  {selectedArticle.excerpt} En un mundo donde la inmediatez es la norma, la inteligencia artificial conversacional se posiciona como el pilar fundamental para la escalabilidad empresarial sostenible.
                </p>

                <p className="mb-6">
                  La transformación digital ha dejado de ser una opción para convertirse en una necesidad imperativa. Las empresas que hoy lideran sus sectores no solo han adoptado tecnologías de automatización, sino que han redefinido sus procesos en torno a capacidades cognitivas avanzadas.
                </p>

                <h3 className="text-2xl font-bold text-white mt-10 mb-4">El Desafío de la Escala Humana</h3>
                <p className="mb-6">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>

                <div className="my-10 p-6 bg-slate-800/50 rounded-xl border border-slate-700">
                  <h4 className="font-bold text-emerald-400 mb-2">Dato Clave</h4>
                  <p className="text-sm">El 85% de las interacciones con clientes serán gestionadas sin agentes humanos para el año 2025, según estimaciones de Gartner. La clave no es eliminar al humano, sino potenciarlo.</p>
                </div>

                <h3 className="text-2xl font-bold text-white mt-10 mb-4">Arquitectura Cognitiva</h3>
                <p className="mb-6">
                  Al implementar sistemas RAG (Retrieval-Augmented Generation), no solo estamos conectando un chatbot a una base de datos; estamos creando un cerebro corporativo capaz de razonar sobre la información propietaria de la empresa.
                </p>
                <p className="mb-6">
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
                </p>

                <h3 className="text-2xl font-bold text-white mt-10 mb-4">Conclusión</h3>
                <p className="mb-12">
                  La tecnología es el vehículo, pero la estrategia es el conductor. En RATO ChatBots, entendemos que cada implementación es única y requiere un análisis profundo de los objetivos de negocio antes de escribir una sola línea de código.
                </p>
              </div>

              {/* Footer CTA */}
              <div className="border-t border-slate-800 pt-10 mt-10">
                <div className="bg-slate-800 rounded-2xl p-8 text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">¿Te interesa implementar esto en tu empresa?</h3>
                  <p className="text-slate-400 mb-6">Agenda una consultoría gratuita con nuestros expertos.</p>
                  <a 
                    href="#contact" 
                    onClick={(e) => {
                      e.preventDefault();
                      handleCloseArticle();
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-lg font-bold transition-colors"
                  >
                    Contactar Ahora <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Knowledge;