import React from 'react';
import { Product, Article, SolutionBenefit } from './types';
import { 
  Bot, 
  Brain, 
  Zap, 
  Wand2, 
  Clock, 
  TrendingUp, 
  Users, 
  ShieldCheck 
} from 'lucide-react';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Chatbot Básico",
    description: "Respuestas predefinidas tipo FAQ. Sin memoria ni contexto.",
    iconType: 'bot',
    features: [
      { text: "Sin Base de Conocimiento", included: false },
      { text: "Sin Personalización", included: false }
    ]
  },
  {
    id: 2,
    name: "Asistente con Conocimiento",
    description: "Usa tus documentos para responder. Entiende el contexto.",
    iconType: 'brain',
    features: [
      { text: "Base de Conocimiento RAG", included: true },
      { text: "Búsqueda Vectorial (Embeddings)", included: true },
      { text: "Memoria de Conversación", included: true }
    ]
  },
  {
    id: 3,
    name: "Agente Integrado",
    description: "Conectado a tus sistemas. Ejecuta acciones reales.",
    iconType: 'lightning',
    features: [
      { text: "Conexión a CRM (Guardar Incidencias)", included: true },
      { text: "Envío de Emails Automático", included: true },
      { text: "Navegación Web (Buscar Links)", included: true }
    ]
  },
  {
    id: 4,
    name: "Agente Cognitivo Avanzado",
    description: "Inteligencia emocional y colaboración humano-IA.",
    iconType: 'wand',
    features: [
      { text: "Análisis de Sentimiento en Tiempo Real", included: true },
      { text: "Detección de Frustración", included: true },
      { text: "Handoff a Humano Fluido", included: true }
    ]
  }
];

export const ARTICLES: Article[] = [
  {
    id: 1,
    title: "¿Qué es RAG y por qué tu empresa lo necesita?",
    excerpt: "La Generación Aumentada por Recuperación está cambiando la forma en que los chatbots acceden a la información corporativa.",
    category: "Tecnología",
    date: "10 Oct 2023",
    readTime: "5 min",
    imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "La evolución de la Atención al Cliente: Del Script a la Empatía Artificial",
    excerpt: "Cómo los agentes cognitivos detectan frustración y adaptan su tono para mejorar la satisfacción del cliente.",
    category: "Negocios",
    date: "15 Oct 2023",
    readTime: "7 min",
    imageUrl: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Integrando Agentes IA en tu CRM",
    excerpt: "Guía técnica sobre cómo conectar modelos de lenguaje con Salesforce y HubSpot de forma segura.",
    category: "Integración",
    date: "22 Oct 2023",
    readTime: "6 min",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Ética en la IA: Transparencia en Chatbots",
    excerpt: "Por qué es crucial identificar siempre a tu asistente virtual como una IA ante el usuario final.",
    category: "Ética",
    date: "01 Nov 2023",
    readTime: "4 min",
    imageUrl: "https://images.unsplash.com/photo-1620825937374-87fc7d6bddc2?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "El futuro del Handoff: Colaboración Humano-IA",
    excerpt: "Estrategias para traspasar conversaciones complejas a agentes humanos sin perder el contexto.",
    category: "Estrategia",
    date: "12 Nov 2023",
    readTime: "8 min",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Embeddings Vectoriales explicados para CEOs",
    excerpt: "Entiende cómo tu base de datos se convierte en conocimiento matemático para tu chatbot.",
    category: "Tecnología",
    date: "20 Nov 2023",
    readTime: "5 min",
    imageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 7,
    title: "ROI en Automatización de Chats",
    excerpt: "Calculando el retorno de inversión tras implementar un Agente Integrado en soporte nivel 1.",
    category: "Negocios",
    date: "28 Nov 2023",
    readTime: "10 min",
    imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 8,
    title: "Prompt Engineering para Soporte Técnico",
    excerpt: "Mejores prácticas para diseñar las instrucciones de sistema de tus agentes.",
    category: "Ingeniería",
    date: "05 Dic 2023",
    readTime: "6 min",
    imageUrl: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=800&auto=format&fit=crop"
  }
];

export const SOLUTIONS: SolutionBenefit[] = [
  {
    title: "Disponibilidad 24/7",
    description: "Tus clientes no duermen, tu negocio tampoco debería dejar de atenderlos. Respuestas instantáneas en cualquier zona horaria.",
    iconName: "Clock"
  },
  {
    title: "Escalabilidad Infinita",
    description: "Atiende a 10 o a 10.000 usuarios simultáneamente sin degradación en la calidad del servicio ni tiempos de espera.",
    iconName: "TrendingUp"
  },
  {
    title: "Reducción de Costes Operativos",
    description: "Automatiza hasta el 80% de las consultas repetitivas, permitiendo que tu equipo humano se enfoque en problemas complejos.",
    iconName: "Users"
  },
  {
    title: "Consistencia de Marca",
    description: "Asegura que cada interacción siga las guías de tono y estilo de tu empresa, eliminando errores humanos por fatiga.",
    iconName: "ShieldCheck"
  }
];