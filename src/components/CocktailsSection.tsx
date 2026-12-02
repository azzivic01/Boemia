import { useState } from 'react';
import { formatCurrencyBRL } from '../config/brand';
import {
  COCKTAIL_CATEGORIES,
  COCKTAIL_FEATURE_IMAGE,
  COCKTAIL_MENU,
  CocktailCategoryId,
} from '../data/cocktails';
import { EditorialReveal, EditorialRule, ParallaxFrame } from './motion/EditorialReveal';
import { GlasswareSilhouette } from './svg/CulinaryMotifs';
import { EditorialImage } from './ui/EditorialImage';

function TasteScale({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-3 text-[11px] text-[#E6D8BB]/65">
      <span className="w-20 tracking-[0.08em] uppercase">{label}</span>
      <div className="flex items-center gap-1" aria-label={`${label}: ${value} de 5`}>
        {[1, 2, 3, 4, 5].map((step) => (
          <span
            key={step}
            className={`block h-[3px] w-4 transition-colors ${
              step <= value ? 'bg-[#B58A4B]' : 'bg-[#E6D8BB]/15'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function CocktailsSection() {
  const [activeCategory, setActiveCategory] =
    useState<CocktailCategoryId>('caipirinhas-autorais');
  const [expandedId, setExpandedId] = useState<string>('caipira-limao-tostado');

  const activeDrinks = COCKTAIL_MENU.filter(
    (item) => item.category === activeCategory
  );
  const categoryMeta = COCKTAIL_CATEGORIES.find((c) => c.id === activeCategory);

  const handleCategoryChange = (id: CocktailCategoryId) => {
    setActiveCategory(id);
    const firstInCategory = COCKTAIL_MENU.find((d) => d.category === id);
    if (firstInCategory) {
      setExpandedId(firstInCategory.id);
    }
  };

  return (
    <section
      id="coquetelaria"
      className="relative bg-[#191D16] text-[#E6D8BB] py-24 sm:py-32 lg:py-36 border-t border-[#526044]/35"
    >
      {/* Subtle botanical olive radial aura — never neon or garish */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(82,96,68,0.22),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left sticky macro photography column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <EditorialReveal>
              <p className="text-xs tracking-[0.22em] uppercase text-[#B58A4B]">
                03. Coquetelaria & Alambique
              </p>
              <h2
                className="mt-3 font-serif font-normal text-[#E6D8BB] leading-[1.05]"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
              >
                Gelo lapidado, madeiras brasileiras e botânica fresca.
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <div className="relative p-2.5 border border-[#526044]/45 bg-[#151812]">
                <ParallaxFrame className="aspect-[3/4] w-full" offset={16}>
                  <EditorialImage
                    src={COCKTAIL_FEATURE_IMAGE.src}
                    alt={COCKTAIL_FEATURE_IMAGE.alt}
                    fallbackTitle="Coquetelaria Casa Boêmia"
                    className="w-full h-full object-cover"
                  />
                </ParallaxFrame>
              </div>
              <p className="mt-3 font-serif italic text-xs text-[#E6D8BB]/60 leading-relaxed">
                {COCKTAIL_FEATURE_IMAGE.caption}
              </p>
            </EditorialReveal>
          </div>

          {/* Right interactive cocktail tasting salon */}
          <div className="lg:col-span-7 space-y-10">
            <EditorialReveal delay={0.08} className="space-y-4">
              <p className="text-sm sm:text-base text-[#E6D8BB]/80 leading-relaxed max-w-2xl">
                Nossa carta líquida investiga o Brasil além do óbvio: cachaças descansadas em jequitibá, amburana e ipê dialogam com vermutes envelhecidos, cítricos braseados e infusões botânicas zero álcool.
              </p>

              {/* Category selector tabs */}
              <div
                role="tablist"
                aria-label="Categorias de coquetelaria"
                className="pt-4 flex flex-wrap gap-x-6 gap-y-3 border-b border-[#526044]/40 pb-4"
              >
                {COCKTAIL_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(category.id)}
                      className={`relative pb-1.5 text-xs tracking-[0.14em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-[#B58A4B] font-semibold after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#B58A4B]'
                          : 'text-[#E6D8BB]/65 hover:text-[#E6D8BB]'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              {categoryMeta && (
                <p className="font-serif italic text-lg text-[#E6D8BB]/75">
                  {categoryMeta.curatorNote}
                </p>
              )}
            </EditorialReveal>

            {/* Cocktail rows with glassware SVG + ritual & flavor profile */}
            <div className="divide-y divide-[#526044]/35 border-t border-b border-[#526044]/35">
              {activeDrinks.map((drink) => {
                const isExpanded = expandedId === drink.id;
                return (
                  <article key={drink.id} className="py-7">
                    <button
                      type="button"
                      onClick={() => setExpandedId(drink.id)}
                      aria-expanded={isExpanded}
                      className="w-full text-left group cursor-pointer focus-visible:outline-none"
                    >
                      <div className="flex items-start gap-5">
                        <div
                          className={`mt-1 transition-colors shrink-0 ${
                            isExpanded
                              ? 'text-[#B58A4B]'
                              : 'text-[#526044] group-hover:text-[#E6D8BB]/80'
                          }`}
                        >
                          <GlasswareSilhouette
                            glassware={drink.glassware}
                            className="w-8 h-8"
                          />
                        </div>

                        <div className="flex-1 min-w-0 space-y-2">
                          <div className="flex items-baseline justify-between gap-4">
                            <h3 className="font-serif text-2xl sm:text-[1.7rem] text-[#E6D8BB] group-hover:text-[#B58A4B] transition-colors leading-snug">
                              {drink.name}
                            </h3>
                            <span className="font-serif text-2xl text-[#E6D8BB] tabular-nums shrink-0">
                              {formatCurrencyBRL(drink.price)}
                            </span>
                          </div>

                          <p className="text-[11px] tracking-[0.14em] uppercase text-[#95A783]">
                            {drink.baseSpirit}
                          </p>

                          <p className="text-sm text-[#E6D8BB]/75 leading-relaxed">
                            {drink.description}
                          </p>
                        </div>
                      </div>
                    </button>

                    {/* Expanded bartender ritual specs */}
                    {isExpanded && (
                      <div className="mt-5 ml-13 pl-5 border-l border-[#B58A4B]/35 space-y-4">
                        <EditorialRule className="bg-[#526044]/35" />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                          <div>
                            <span className="block text-[10px] tracking-[0.16em] uppercase text-[#B58A4B]">
                              Gelo & Serviço
                            </span>
                            <span className="mt-1 block text-[#E6D8BB]/85">
                              {drink.iceStyle}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[10px] tracking-[0.16em] uppercase text-[#B58A4B]">
                              Guarnição Aromática
                            </span>
                            <span className="mt-1 block text-[#E6D8BB]/85">
                              {drink.garnish}
                            </span>
                          </div>
                        </div>

                        <div className="pt-1 flex flex-wrap gap-x-8 gap-y-2">
                          <TasteScale label="Citricidade" value={drink.profile.citricidade} />
                          <TasteScale label="Dulçor" value={drink.profile.dulcor} />
                          <TasteScale label="Intensidade" value={drink.profile.intensidade} />
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
