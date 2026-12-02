import { BRAND_CONFIG } from '../config/brand';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#171713] text-[#E6D8BB] border-t border-[#E6D8BB]/12 py-16 sm:py-20">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E6D8BB]/12">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#inicio"
              className="font-serif text-3xl tracking-wide text-[#E6D8BB] inline-block"
            >
              {BRAND_CONFIG.brandName}
            </a>
            <p className="font-serif italic text-lg text-[#E6D8BB]/75 max-w-sm">
              “{BRAND_CONFIG.slogan}”
            </p>
            <p className="text-xs text-[#E6D8BB]/50 max-w-md leading-relaxed">
              {BRAND_CONFIG.contact.demonstrativeNotice}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B58A4B]">
              Navegação
            </p>
            <ul className="space-y-2 text-sm text-[#E6D8BB]/75">
              <li>
                <a href="#manifesto" className="hover:text-[#B58A4B] transition-colors">
                  Manifesto
                </a>
              </li>
              <li>
                <a href="#gastronomia" className="hover:text-[#B58A4B] transition-colors">
                  Gastronomia
                </a>
              </li>
              <li>
                <a href="#coquetelaria" className="hover:text-[#B58A4B] transition-colors">
                  Coquetelaria
                </a>
              </li>
              <li>
                <a href="#arquitetura" className="hover:text-[#B58A4B] transition-colors">
                  Arquitetura
                </a>
              </li>
              <li>
                <a href="#reservas" className="hover:text-[#B58A4B] transition-colors">
                  Reservas & Eventos
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-[#E6D8BB]/75">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B58A4B]">
              Casa & Contato (Configurável)
            </p>
            <p>{BRAND_CONFIG.contact.addressLine}</p>
            <p>{BRAND_CONFIG.contact.neighborhoodCity}</p>
            <p className="tabular-nums pt-1 text-[#E6D8BB]">
              WhatsApp: {BRAND_CONFIG.contact.whatsappDisplay}
            </p>
            <p className="text-xs text-[#E6D8BB]/60">
              {BRAND_CONFIG.contact.conciergeEmail} · {BRAND_CONFIG.contact.instagramHandle}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#E6D8BB]/50">
          <p>
            © {year} {BRAND_CONFIG.brandName}. {BRAND_CONFIG.shortDescriptor}.
          </p>
          <p>{BRAND_CONFIG.contact.valetNote}</p>
        </div>
      </div>
    </footer>
  );
}
