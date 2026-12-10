export type ProjectCategory = 'Todos' | 'Web' | 'Software';

export interface ServiceItem {
  index: string;
  title: string;
  categoryKey: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  year: string;
  metric: string;
  summary: string;
  challenge: string;
  solution: string;
  timeline: string;
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FWS_LOGO_SRC = '/assets/fws-logo-white.png';
export const OVEJA_NEGRA_IMAGE_SRC =
  '/assets/aistudio/Gemini_Generated_Image_r3j6g4r3j6g4r3j6_10597e4e.jpeg';
export const PORTFOLIO_WEB_IMAGE_SRC =
  '/assets/aistudio/Gemini_Generated_Image_jdc0y4jdc0y4jdc0_144acd88.jpeg';
export const HERO_STUDIO_IMAGE_SRC = PORTFOLIO_WEB_IMAGE_SRC;

export const SERVICES: ServiceItem[] = [
  {
    index: '01.',
    title: 'Diseño Web',
    categoryKey: 'Web',
    summary: 'Sitios rápidos y claros enfocados en convertir visitas en consultas reales.',
  },
  {
    index: '02.',
    title: 'Software a Medida',
    categoryKey: 'Software',
    summary: 'Sistemas internos para reemplazar planillas y ordenar pedidos, turnos o stock.',
  },
  {
    index: '03.',
    title: 'Portales B2B',
    categoryKey: 'B2B',
    summary: 'Catálogos mayoristas con precios por cliente, cuentas corrientes y reorden rápido.',
  },
  {
    index: '04.',
    title: 'Automatización',
    categoryKey: 'Consultoría',
    summary: 'Integración directa entre tu web, facturación, ERP y herramientas diarias.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'oveja-negra',
    title: 'Oveja Negra Barbershop',
    client: 'Oveja Negra Barbershop',
    category: 'Software',
    year: '2026',
    metric: 'Reservas online 24/7',
    summary:
      'Sistema web de reservas por barbero con confirmación inmediata, código de turno y recordatorios automáticos por WhatsApp.',
    challenge:
      'Alta carga de mensajes manuales para coordinar turnos y ausencias de último momento sin confirmación previa.',
    solution:
      'Plataforma ágil mobile-first donde cada cliente elige servicio, profesional y horario en segundos con recordatorio automático.',
    timeline: '4 semanas',
    image: OVEJA_NEGRA_IMAGE_SRC,
    imageAlt: 'Sistema de reservas online de Oveja Negra Barbershop desarrollado por FWS',
  },
  {
    id: 'sitio-corporativo-fws',
    title: 'Sitio Corporativo & Portafolio',
    client: 'FWS Studio',
    category: 'Web',
    year: '2026',
    metric: 'Carga ultrarrápida',
    summary:
      'Diseño editorial minimalista en blanco y negro con navegación directa, catálogo de proyectos y contacto integrado.',
    challenge:
      'Presentar servicios web y software con claridad comercial evitando páginas recargadas y textos extensos.',
    solution:
      'Arquitectura visual a medida sobre retícula oscura de alto contraste con foco en conversión y velocidad.',
    timeline: '3 semanas',
    image: PORTFOLIO_WEB_IMAGE_SRC,
    imageAlt: 'Sitio Corporativo y Portafolio diseñado por FWS Studio',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'plazos',
    question: '¿Cuánto tarda un proyecto?',
    answer:
      'Un sitio web corporativo demora entre 3 y 5 semanas. Un sistema a medida o portal B2B entre 6 y 10 semanas, con avances visibles cada semana.',
  },
  {
    id: 'presupuesto',
    question: '¿Cómo se trabaja el presupuesto?',
    answer:
      'Definimos un alcance y precio cerrado luego de una reunión inicial sin costo. Se abona en tres etapas contra entregables concretos.',
  },
  {
    id: 'propiedad',
    question: '¿El código y dominio quedan a nuestro nombre?',
    answer:
      'Sí, el 100%. Todo se registra bajo las cuentas de tu empresa, sin ataduras ni licencias ocultas.',
  },
  {
    id: 'integraciones',
    question: '¿Se integra con Excel, ERP o facturación?',
    answer:
      'Sí. Conectamos la plataforma con las herramientas que ya usás para evitar la doble carga de datos.',
  },
  {
    id: 'soporte',
    question: '¿Qué pasa después del lanzamiento?',
    answer:
      'Incluimos 30 días de garantía técnica y capacitación para tu equipo. Luego podés sumar soporte mensual o mejoras puntuales.',
  },
];
