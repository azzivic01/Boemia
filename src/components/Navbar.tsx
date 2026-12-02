import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

interface NavbarProps {
  onOpenReservation: () => void;
}

const NAV_LINKS = [
  { href: '#manifesto', label: 'Manifesto' },
  { href: '#gastronomia', label: 'Gastronomia' },
  { href: '#coquetelaria', label: 'Coquetelaria' },
  { href: '#arquitetura', label: 'Arquitetura' },
  { href: '#reservas', label: 'Reservas' },
];

export function Navbar({ onOpenReservation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#171713]/95 backdrop-blur-md border-b border-[#E6D8BB]/12'
            : 'bg-gradient-to-b from-[#171713]/85 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#inicio"
            className="font-serif text-2xl md:text-[1.65rem] tracking-wide text-[#E6D8BB] hover:text-[#B58A4B] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#B58A4B]"
          >
            {BRAND_CONFIG.brandName}
          </a>

          {/* Zone 2: Clean single-line editorial nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-[13px] tracking-[0.12em] uppercase text-[#E6D8BB]/80"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#E6D8BB] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#B58A4B] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:text-[#B58A4B]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action + Mobile trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenReservation}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#B58A4B] text-[#171713] hover:bg-[#c99c58] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6D8BB]"
            >
              Reservar Mesa
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#E6D8BB] hover:text-[#B58A4B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#B58A4B]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen navigation drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação móvel"
          className="fixed inset-0 z-50 bg-[#171713] flex flex-col justify-between px-6 py-6 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#E6D8BB]/12 pb-4">
            <span className="font-serif text-2xl tracking-wide text-[#E6D8BB]">
              {BRAND_CONFIG.brandName}
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
              className="w-11 h-11 inline-flex items-center justify-center text-[#E6D8BB] hover:text-[#B58A4B] cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="group flex items-baseline gap-4 py-2 border-b border-[#E6D8BB]/10"
              >
                <span className="text-xs tracking-[0.2em] text-[#B58A4B] tabular-nums">
                  0{idx + 1}
                </span>
                <span className="font-serif text-3xl text-[#E6D8BB] group-hover:text-[#B58A4B] transition-colors">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-[#E6D8BB]/12 space-y-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenReservation();
              }}
              className="w-full py-3.5 text-xs font-medium tracking-[0.16em] uppercase bg-[#B58A4B] text-[#171713] hover:bg-[#c99c58] transition-colors cursor-pointer"
            >
              Reservar Mesa
            </button>
            <p className="text-xs text-[#E6D8BB]/60 text-center">
              {BRAND_CONFIG.contact.neighborhoodCity}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
