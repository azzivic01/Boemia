import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND_CONFIG } from '../config/brand';
import { EditorialImage } from './ui/EditorialImage';

interface HeroSectionProps {
  onOpenReservation: () => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({ onOpenReservation }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const fadeProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease: LUXURY_EASE },
        };

  return (
    <section
      id="inicio"
      className="relative min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-end overflow-hidden bg-[#171713]"
    >
      {/* Full-bleed atmospheric bar photography */}
      <div className="absolute inset-0">
        <EditorialImage
          src={BRAND_CONFIG.heroImage}
          alt="Balcão circular em travertino e madeira escura da Casa Boêmia iluminado por pendentes âmbar"
          priority
          fallbackTitle={BRAND_CONFIG.brandName}
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Measured directional scrims for WCAG AA contrast and depth */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#171713]/95 via-[#171713]/65 to-[#171713]/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#171713] via-[#171713]/25 to-[#171713]/55"
          aria-hidden="true"
        />
      </div>

      {/* Asymmetric editorial foreground */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-32 pb-10 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 xl:col-span-6 space-y-6">
            <motion.p
              {...fadeProps(0.05)}
              className="text-xs tracking-[0.22em] uppercase text-[#B58A4B] font-medium"
            >
              {BRAND_CONFIG.heroLocationLabel}
              <span className="mx-2.5 text-[#E6D8BB]/40" aria-hidden="true">
                ·
              </span>
              {BRAND_CONFIG.shortDescriptor}
            </motion.p>

            <motion.h1
              {...fadeProps(0.15)}
              className="font-serif font-normal text-[#E6D8BB] leading-[0.95] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(3.15rem, 6.2vw, 5.75rem)' }}
            >
              {BRAND_CONFIG.brandName}
            </motion.h1>

            <motion.p
              {...fadeProps(0.25)}
              className="font-serif italic text-xl sm:text-2xl lg:text-[1.75rem] text-[#E6D8BB]/90 leading-snug max-w-xl"
            >
              “{BRAND_CONFIG.slogan}”
            </motion.p>

            <motion.div
              {...fadeProps(0.35)}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onOpenReservation}
                className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#B58A4B] text-[#171713] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#c99c58] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6D8BB]"
              >
                <span>Reservar Mesa</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <a
                href="#gastronomia"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#E6D8BB]/35 bg-[#171713]/45 backdrop-blur-xs text-[#E6D8BB] text-xs font-medium tracking-[0.16em] uppercase hover:border-[#B58A4B] hover:text-[#B58A4B] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58A4B]"
              >
                <span>Explorar Cardápio</span>
              </a>
            </motion.div>
          </div>

          {/* Right asymmetric quiet editorial caption */}
          <motion.div
            {...fadeProps(0.45)}
            className="hidden lg:flex lg:col-span-5 xl:col-span-6 justify-end"
          >
            <div className="max-w-xs text-right space-y-2 border-r border-[#B58A4B]/45 pr-5">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#B58A4B]">
                {BRAND_CONFIG.heroSeasonLabel}
              </p>
              <p className="text-sm text-[#E6D8BB]/75 leading-relaxed">
                Brasa em madeira de lei, cachaças de alambique raro e hospitalidade brasileira até tarde.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Single quiet architectural baseline bar */}
        <motion.div
          {...fadeProps(0.5)}
          className="mt-10 pt-5 border-t border-[#E6D8BB]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#E6D8BB]/65"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span>{BRAND_CONFIG.hours[0].days}: {BRAND_CONFIG.hours[0].hours}</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#B58A4B]/60">·</span>
            <span>{BRAND_CONFIG.hours[1].days}: {BRAND_CONFIG.hours[1].hours}</span>
          </div>

          <a
            href="#manifesto"
            className="inline-flex items-center gap-1.5 text-[#E6D8BB]/75 hover:text-[#B58A4B] transition-colors tracking-[0.14em] uppercase text-[11px] self-start sm:self-auto"
          >
            <span>Ler o Manifesto</span>
            <ArrowDownRight className="w-3.5 h-3.5 text-[#B58A4B]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
