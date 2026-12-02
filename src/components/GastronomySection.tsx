import { useState } from 'react';
import { formatCurrencyBRL } from '../config/brand';
import {
  DishItem,
  GASTRONOMY_CATEGORIES,
  GASTRONOMY_MENU,
  GastronomyCategoryId,
  SIGNATURE_FEATURE_PLATES,
} from '../data/gastronomy';
import { EditorialReveal, EditorialRule, ParallaxFrame } from './motion/EditorialReveal';
import { CulinaryMotifIcon } from './svg/CulinaryMotifs';
import { EditorialImage } from './ui/EditorialImage';

type FilterId = 'all' | GastronomyCategoryId;

export function GastronomySection() {
  const [activeCategory, setActiveCategory] = useState<FilterId>('all');
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);

  const visibleDishes =
    activeCategory === 'all'
      ? GASTRONOMY_MENU
      : GASTRONOMY_MENU.filter((dish) => dish.category === activeCategory);

  const activeCategoryMeta = GASTRONOMY_CATEGORIES.find(
    (c) => c.id === activeCategory
  );

  const firstPlate = SIGNATURE_FEATURE_PLATES[0];
  const secondPlate = SIGNATURE_FEATURE_PLATES[1];

  return (
    <section
      id="gastronomia"
      className="bg-[#171713] text-[#E6D8BB] py-24 sm:py-32 lg:py-36 border-t border-[#E6D8BB]/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-24">
          <div className="lg:col-span-7 space-y-4">
            <EditorialReveal>
              <p className="text-xs tracking-[0.22em] uppercase text-[#B58A4B]">
                02. Gastronomia Autoral
              </p>
              <h2
                className="mt-3 font-serif font-normal text-[#E6D8BB] leading-[1.04]"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 4rem)' }}
              >
                Da bancada ao fogo de chão: cozinha brasileira sem atalhos.
              </h2>
            </EditorialReveal>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <EditorialReveal delay={0.1}>
              <p className="text-sm sm:text-base text-[#E6D8BB]/70 leading-relaxed max-w-md lg:ml-auto">
                Fotografias editoriais demonstrativas de nossa curadoria culinária. Valores e pratos sazonais são atualizáveis diretamente na carta.
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* PART A: Two completely distinct asymmetric photo dossiers */}
        <div className="space-y-24 lg:space-y-32 mb-24 lg:mb-32">
          {/* Dossier 1: Large left 4:3 photograph + offset right tasting dossier */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <EditorialReveal>
                <ParallaxFrame className="aspect-[4/3] w-full border border-[#E6D8BB]/12">
                  <EditorialImage
                    src={firstPlate.image}
                    alt={firstPlate.imageAlt}
                    fallbackTitle={firstPlate.title}
                    className="w-full h-full object-cover"
                  />
                </ParallaxFrame>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <EditorialReveal delay={0.12}>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#B58A4B]">
                  {firstPlate.chapterLabel}
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#E6D8BB] leading-tight">
                  {firstPlate.title}
                </h3>
                <p className="mt-1 font-serif italic text-lg text-[#E6D8BB]/65">
                  {firstPlate.subtitle}
                </p>
              </EditorialReveal>

              <EditorialRule className="bg-[#B58A4B]/30" />

              <EditorialReveal delay={0.18} className="space-y-4">
                <p className="text-sm sm:text-base leading-relaxed text-[#E6D8BB]/80">
                  {firstPlate.description}
                </p>
                <p className="text-xs text-[#B58A4B]/90 leading-relaxed">
                  {firstPlate.pairing}
                </p>
                <div className="pt-2 flex items-baseline justify-between border-t border-[#E6D8BB]/12">
                  <span className="text-xs text-[#E6D8BB]/55">
                    {firstPlate.prepNote}
                  </span>
                  <span className="font-serif text-2xl text-[#E6D8BB] tabular-nums shrink-0 ml-4">
                    {formatCurrencyBRL(firstPlate.price)}
                  </span>
                </div>
              </EditorialReveal>
            </div>
          </article>

          {/* Dossier 2: Reversed asymmetric spread — Left editorial narrative, Right 4:3 frame */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
              <EditorialReveal delay={0.12}>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#B58A4B]">
                  {secondPlate.chapterLabel}
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#E6D8BB] leading-tight">
                  {secondPlate.title}
                </h3>
                <p className="mt-1 font-serif italic text-lg text-[#E6D8BB]/65">
                  {secondPlate.subtitle}
                </p>
              </EditorialReveal>

              <EditorialRule className="bg-[#B58A4B]/30" />

              <EditorialReveal delay={0.18} className="space-y-4">
                <p className="text-sm sm:text-base leading-relaxed text-[#E6D8BB]/80">
                  {secondPlate.description}
                </p>
                <p className="text-xs text-[#B58A4B]/90 leading-relaxed">
                  {secondPlate.pairing}
                </p>
                <div className="pt-2 flex items-baseline justify-between border-t border-[#E6D8BB]/12">
                  <span className="text-xs text-[#E6D8BB]/55">
                    {secondPlate.prepNote}
                  </span>
                  <span className="font-serif text-2xl text-[#E6D8BB] tabular-nums shrink-0 ml-4">
                    {formatCurrencyBRL(secondPlate.price)}
                  </span>
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <EditorialReveal>
                <ParallaxFrame className="aspect-[4/3] w-full border border-[#E6D8BB]/12" offset={20}>
                  <EditorialImage
                    src={secondPlate.image}
                    alt={secondPlate.imageAlt}
                    fallbackTitle={secondPlate.title}
                    className="w-full h-full object-cover"
                  />
                </ParallaxFrame>
              </EditorialReveal>
            </div>
          </article>
        </div>

        {/* PART B: Interactive Broadsheet Culinary Index across all 5 categories */}
        <div className="pt-12 border-t border-[#E6D8BB]/15">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#B58A4B]">
                Carta Completa da Cozinha
              </p>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#E6D8BB]">
                {activeCategoryMeta ? activeCategoryMeta.label : 'Todas as Estações'}
              </h3>
              <p className="mt-1.5 text-sm text-[#E6D8BB]/65">
                {activeCategoryMeta
                  ? activeCategoryMeta.editorialSubtitle
                  : 'Explore nossas cinco estações culinárias ou filtre por momento da mesa.'}
              </p>
            </div>

            {/* Functional single-line category selector */}
            <div
              role="tablist"
              aria-label="Categorias da gastronomia"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2 text-xs tracking-[0.12em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 border ${
                  activeCategory === 'all'
                    ? 'bg-[#B58A4B] text-[#171713] border-[#B58A4B] font-semibold'
                    : 'bg-transparent text-[#E6D8BB]/75 border-[#E6D8BB]/20 hover:border-[#B58A4B]/60 hover:text-[#E6D8BB]'
                }`}
              >
                Todos
              </button>
              {GASTRONOMY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`px-4 py-2 text-xs tracking-[0.12em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 border ${
                      isActive
                        ? 'bg-[#B58A4B] text-[#171713] border-[#B58A4B] font-semibold'
                        : 'bg-transparent text-[#E6D8BB]/75 border-[#E6D8BB]/20 hover:border-[#B58A4B]/60 hover:text-[#E6D8BB]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Broadsheet 2-column ledger with bespoke fine-line culinary engravings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-0 border-t border-[#E6D8BB]/12">
            {visibleDishes.map((dish) => {
              const isSelected = selectedDish?.id === dish.id;
              const categoryTitle =
                GASTRONOMY_CATEGORIES.find((c) => c.id === dish.category)?.label ?? '';

              return (
                <div
                  key={dish.id}
                  className={`py-7 border-b border-[#E6D8BB]/12 transition-colors duration-200 ${
                    isSelected ? 'bg-[#493022]/20 -mx-4 px-4' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="pt-1 text-[#B58A4B]/75 shrink-0">
                      <CulinaryMotifIcon motif={dish.motif} className="w-7 h-7" />
                    </div>

                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-serif text-xl sm:text-2xl text-[#E6D8BB] leading-snug">
                          {dish.name}
                        </h4>
                        <span className="font-serif text-xl text-[#E6D8BB] tabular-nums shrink-0">
                          {formatCurrencyBRL(dish.price)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 text-[11px] tracking-[0.12em] uppercase text-[#E6D8BB]/50">
                        <span>{categoryTitle}</span>
                        {dish.originNote && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{dish.originNote}</span>
                          </>
                        )}
                        {dish.highlight && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#B58A4B]">Sugestão do Chef</span>
                          </>
                        )}
                      </div>

                      <p className="text-sm text-[#E6D8BB]/75 leading-relaxed">
                        {dish.shortDescription}
                      </p>

                      <div className="pt-1 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedDish(isSelected ? null : dish)
                          }
                          className="text-[11px] tracking-[0.14em] uppercase text-[#B58A4B] hover:text-[#E6D8BB] transition-colors cursor-pointer"
                        >
                          {isSelected ? 'Ocultar harmonização' : 'Ver harmonização'}
                        </button>
                      </div>

                      {isSelected && (
                        <div className="pt-2 text-xs text-[#E6D8BB]/80 border-t border-[#B58A4B]/25">
                          <span className="text-[#B58A4B] uppercase tracking-[0.1em] mr-2">
                            Harmonização:
                          </span>
                          {dish.pairingNote}
                        </div>
                      )}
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
