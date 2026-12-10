import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { HERO_STUDIO_IMAGE_SRC } from '../data/agencyData';

interface HeroProps {
  onScheduleClick: () => void;
}

export default function Hero({ onScheduleClick }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  return (
    <section id="inicio" className="relative">
      <div className="max-w-6xl mx-auto px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-sm font-medium text-neutral-400">
              Diseño web y software para pymes
            </p>

            <h1
              className="font-display font-semibold tracking-tight text-white leading-[1.06]"
              style={{
                fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)',
                textWrap: 'balance',
              }}
            >
              Webs claras y software a medida.
            </h1>

            <p className="text-base lg:text-lg text-neutral-300 leading-relaxed max-w-lg">
              Diseñamos sitios que venden y sistemas simples que ordenan tu negocio. Sin
              tecnicismos ni vueltas.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={onScheduleClick}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium text-neutral-950 bg-white hover:bg-neutral-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Consultar proyecto
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#portafolio"
                className="inline-flex items-center py-2 text-sm font-medium text-white border-b border-white/40 hover:border-white transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Ver proyectos
              </a>
            </div>

            <div className="pt-8 mt-6 border-t border-white/10 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <p className="font-display text-2xl font-semibold text-white tabular-nums">38+</p>
                <p className="text-xs text-neutral-400">Proyectos activos</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-white tabular-nums">3 sem</p>
                <p className="text-xs text-neutral-400">Primera entrega</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-white tabular-nums">100%</p>
                <p className="text-xs text-neutral-400">A tu medida</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="aspect-[16/10] w-full border border-white/10 bg-[#0b0b0e] overflow-hidden">
              {!imageError ? (
                <img
                  src={HERO_STUDIO_IMAGE_SRC}
                  alt="Diseño web y portafolio corporativo de FWS Studio"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display text-2xl font-bold text-white">
                  FWS
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
