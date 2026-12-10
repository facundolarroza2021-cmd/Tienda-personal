import { Plus } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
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
                      className={`inline-flex items-center justify-center w-6 h-6 text-white shrink-0 ${
                        shouldReduceMotion
                          ? ''
                          : 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
                      } ${isOpen ? 'rotate-45' : 'rotate-0'}`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <div
                    id={`faq-panel-${faq.id}`}
                    aria-hidden={!isOpen}
                    className={`grid ${
                      shouldReduceMotion
                        ? ''
                        : 'transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
                    } ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`pb-5 pr-8 ${
                          shouldReduceMotion
                            ? ''
                            : 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
                        } ${isOpen ? 'translate-y-0' : '-translate-y-1'}`}
                      >
                        <p className="text-sm text-neutral-300 leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
