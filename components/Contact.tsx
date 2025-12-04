import React, { useState } from 'react';
import { Send, ChevronDown, Bot } from 'lucide-react';
import { submitContactForm } from '../services/api';
import { ContactFormData } from '../types';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');

    const formData = new FormData(e.currentTarget);
    
    // Extraer datos del formulario de forma tipada usando los atributos 'name'
    const data: ContactFormData = {
      name: formData.get('name') as string,
      company: formData.get('company') as string,
      email: formData.get('email') as string,
      botType: formData.get('botType') as string,
      message: formData.get('message') as string,
    };

    try {
      // Llamada al servicio separado
      await submitContactForm(data);
      
      setFormStatus('success');
      
      // Reset visual del estado después de 3 segundos
      setTimeout(() => {
        setFormStatus('idle');
        // Opcional: limpiar el formulario
        // (e.target as HTMLFormElement).reset(); 
      }, 3000);
    } catch (error) {
      console.error("Error al enviar formulario", error);
      setFormStatus('idle');
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden scroll-mt-28">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-900/10 skew-x-12 blur-3xl pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Hablemos de tu Proyecto</h2>
          <p className="text-slate-400">
            Rellena el formulario y nos pondremos en contacto contigo.
          </p>
        </div>

        {/* Form */}
        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Nombre</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  required
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-slate-400 mb-2">Empresa</label>
                <input 
                  type="text" 
                  id="company" 
                  name="company"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                  placeholder="Nombre empresa"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email Corporativo</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                placeholder="nombre@empresa.com"
              />
            </div>

            {/* New Chatbot Type Selector */}
            <div>
              <label htmlFor="botType" className="flex items-center gap-2 text-sm font-medium text-slate-400 mb-2">
                <Bot className="w-4 h-4 text-emerald-500" /> Tipo de Chatbot
              </label>
              <div className="relative">
                <select 
                  id="botType"
                  name="botType"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all cursor-pointer"
                  defaultValue="Chatbot Básico (FAQ)"
                >
                  <option>Chatbot Básico (FAQ)</option>
                  <option>Asistente con Conocimiento (RAG)</option>
                  <option>Agente Integrado (Acciones/CRM)</option>
                  <option>Agente Cognitivo Avanzado</option>
                  <option>Aún no lo sé / Necesito asesoramiento</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-500">
                  <ChevronDown className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Mensaje</label>
              <textarea 
                id="message" 
                name="message"
                rows={4} 
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none"
                placeholder="Cuéntanos tus necesidades de automatización..."
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={formStatus === 'submitting' || formStatus === 'success'}
              className={`w-full py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                formStatus === 'success' 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-white text-slate-900 hover:bg-emerald-400 hover:text-white'
              }`}
            >
              {formStatus === 'idle' && (
                <>Enviar Mensaje <Send className="w-4 h-4" /></>
              )}
              {formStatus === 'submitting' && 'Enviando...'}
              {formStatus === 'success' && '¡Mensaje Enviado!'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;