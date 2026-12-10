import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { FAQS } from '../data/agencyData';

export default function FaqSection() {
  const shouldReduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="preguntas" className="relative py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-sm font-medium text-neutral-400">Preguntas frecuentes</p>
            <h2 className="font-display text-2xl lg:text-3xl font-semibold tracking-tight text-white">
              Dudas comunes.
            </h2>
          </div>

          <div className="lg:col-span-8 border-t border-white/10 bg-[#0b0b0e]/70">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="border-b border-white/10 px-4 sm:px-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => toggleItem(faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left group cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-medium text-white group-hover:text-neutral-300 transition-colors">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-6 h-6 text-white shrink-0"
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${faq.id}`}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="pb-5 pr-8"
                      >
                        <p className="text-sm text-neutral-300 leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
