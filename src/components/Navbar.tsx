import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { FWS_LOGO_SRC } from '../data/agencyData';

interface NavbarProps {
  onNavigateContact: () => void;
}

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#portafolio', label: 'Portafolio' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navbar({ onNavigateContact }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleMobileAction = () => {
    setMobileMenuOpen(false);
    onNavigateContact();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070709]/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#inicio"
          aria-label="FWS Inicio"
          className="inline-flex items-center shrink-0 whitespace-nowrap"
        >
          {!logoError ? (
            <img
              src={FWS_LOGO_SRC}
              alt="FWS"
              onError={() => setLogoError(true)}
              className="h-5 sm:h-6 w-auto object-contain"
            />
          ) : (
            <span className="font-display text-xl font-bold tracking-tight text-white">FWS</span>
          )}
        </a>

        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-neutral-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateContact}
            className="hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-neutral-950 bg-white hover:bg-neutral-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Hablemos
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white border border-white/15 hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#070709] px-6 py-5 border-t border-white/10">
          <nav aria-label="Menú móvil" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-base font-medium text-neutral-200 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileAction}
              className="mt-2 w-full py-3 px-5 text-sm font-medium text-neutral-950 bg-white hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              Hablemos
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
