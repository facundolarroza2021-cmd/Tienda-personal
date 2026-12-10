import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/agencyData';

interface PortfolioProps {
  onRequestSimilar: (category: ProjectItem['category']) => void;
}

const CATEGORIES: ProjectCategory[] = ['Todos', 'Web', 'Software'];

export default function Portfolio({ onRequestSimilar }: PortfolioProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Todos');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="portafolio" className="relative py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-neutral-400 mb-2">Portafolio</p>
            <h2 className="font-display text-2xl lg:text-3xl font-semibold tracking-tight text-white">
              Trabajos recientes.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
            className="inline-flex items-center gap-1 p-1 bg-white/[0.04] border border-white/10 self-start sm:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-neutral-950'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout={!shouldReduceMotion}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="group border border-white/10 bg-[#0b0b0e]/90 hover:border-white/40 transition-colors flex"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="text-left flex flex-col w-full cursor-pointer"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-neutral-900 shrink-0">
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(project.id)}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-neutral-900 text-white font-display text-lg font-semibold">
                      {project.title}
                    </div>
                  )}
                </div>

                <div className="p-6 lg:p-7 flex flex-col flex-1 gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-white font-medium">{project.metric}</span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="w-4 h-4 text-neutral-400 group-hover:text-white transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-sm text-neutral-300 leading-relaxed pb-1">
                    {project.summary}
                  </p>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#0c0c10] border border-white/20 max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#0c0c10] border-b border-white/10">
                <div className="flex items-center gap-2 text-xs text-neutral-400">
                  <span>{selectedProject.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selectedProject.year}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Cerrar detalle del proyecto"
                  className="inline-flex items-center justify-center w-9 h-9 border border-white/15 text-white hover:bg-white hover:text-neutral-950 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="aspect-[16/9] w-full bg-neutral-900 border-b border-white/10 overflow-hidden">
                {!failedImages[selectedProject.id] ? (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(selectedProject.id)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-neutral-900 text-white font-display text-2xl font-semibold">
                    {selectedProject.title}
                  </div>
                )}
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h3
                    id="modal-project-title"
                    className="font-display text-2xl font-semibold tracking-tight text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-neutral-300">
                    {selectedProject.metric} · Plazo {selectedProject.timeline}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-white/10">
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-medium text-neutral-400">Desafío</h4>
                    <p className="text-sm text-neutral-200 leading-relaxed">
                      {selectedProject.challenge}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-medium text-neutral-400">Solución</h4>
                    <p className="text-sm text-neutral-200 leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      const category = selectedProject.category;
                      setSelectedProject(null);
                      onRequestSimilar(category);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-neutral-950 bg-white hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Solicitar similar
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
