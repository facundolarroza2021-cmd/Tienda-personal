import { useState } from 'react';
import { FWS_LOGO_SRC } from '../data/agencyData';

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="relative py-12 bg-[#070709]/80">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <a href="#inicio" aria-label="FWS Inicio" className="shrink-0">
            {!logoError ? (
              <img
                src={FWS_LOGO_SRC}
                alt="FWS"
                onError={() => setLogoError(true)}
                className="h-5 w-auto object-contain"
              />
            ) : (
              <span className="font-display text-lg font-bold text-white">FWS</span>
            )}
          </a>
          <span className="text-xs text-neutral-400">© 2026 FWS</span>
        </div>

        <nav
          aria-label="Navegación del pie de página"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-neutral-400"
        >
          <a href="#servicios" className="hover:text-white transition-colors">
            Servicios
          </a>
          <a href="#portafolio" className="hover:text-white transition-colors">
            Portafolio
          </a>
          <a href="#preguntas" className="hover:text-white transition-colors">
            Preguntas
          </a>
          <a href="mailto:fwsagencia2026@gmail.com" className="text-white hover:underline">
            fwsagencia2026@gmail.com
          </a>
        </nav>
      </div>
    </footer>
  );
}
