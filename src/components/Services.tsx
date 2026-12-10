import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SERVICES } from '../data/agencyData';

interface ServicesProps {
  onSelectService: (categoryKey: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="servicios" className="relative py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-neutral-400 mb-2">Servicios</p>
            <h2 className="font-display text-2xl lg:text-3xl font-semibold tracking-tight text-white">
              Qué construimos para tu empresa.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-[#0b0b0e]/85 backdrop-blur-xs">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.index}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="flex"
            >
              <button
                type="button"
                onClick={() => onSelectService(service.categoryKey)}
                className="group w-full p-6 lg:p-7 flex flex-col justify-between gap-6 text-left transition-all duration-200 hover:bg-white/[0.03] hover:-translate-y-0.5 cursor-pointer"
              >
                <div className="space-y-3">
                  <span className="font-mono text-xs text-neutral-400 tabular-nums">
                    {service.index}
                  </span>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">{service.summary}</p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white group-hover:text-neutral-200 transition-colors self-start">
                  <span>Consultar</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
