import { useState } from 'react';
import {
  ARCHITECTURE_GALLERY,
  SPATIAL_ASPECTS,
  SpatialAspectId,
} from '../data/architecture';
import { EditorialReveal, EditorialRule, ParallaxFrame } from './motion/EditorialReveal';
import { ArchitecturalBlueprintSvg } from './svg/CulinaryMotifs';
import { EditorialImage } from './ui/EditorialImage';

export function ArchitectureSection() {
  const [selectedAspectId, setSelectedAspectId] =
    useState<SpatialAspectId>('balcao');

  const activeAspect =
    SPATIAL_ASPECTS.find((a) => a.id === selectedAspectId) ?? SPATIAL_ASPECTS[0];

  return (
    <section
      id="arquitetura"
      className="bg-[#211813] text-[#E6D8BB] py-24 sm:py-32 lg:py-36 border-t border-[#493022]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-7">
            <EditorialReveal>
              <p className="text-xs tracking-[0.22em] uppercase text-[#B58A4B]">
                04. Arquitetura & Ambiente
              </p>
              <h2
                className="mt-3 font-serif font-normal text-[#E6D8BB] leading-[1.04]"
                style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.9rem)' }}
              >
                Madeira nobre, latão vivo e sombra bem dosada.
              </h2>
            </EditorialReveal>
          </div>
          <div className="lg:col-span-5">
            <EditorialReveal delay={0.1}>
              <p className="text-sm sm:text-base text-[#E6D8BB]/75 leading-relaxed max-w-md lg:ml-auto">
                Projetado para abrigar conversas sem pressa. Cada superfície foi escolhida pela maneira como absorve o som e reflete a luz quente da noite.
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* Asymmetric Dual-Framing Gallery (distinct aspect ratios, zero repeated photos) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-20 lg:mb-28">
          {/* Wide 4:3 architectural dining room frame */}
          <figure className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <ParallaxFrame className="aspect-[4/3] w-full border border-[#E6D8BB]/15" offset={18}>
                <EditorialImage
                  src={ARCHITECTURE_GALLERY.salon.src}
                  alt={ARCHITECTURE_GALLERY.salon.alt}
                  fallbackTitle={ARCHITECTURE_GALLERY.salon.figure}
                  className="w-full h-full object-cover"
                />
              </ParallaxFrame>
            </EditorialReveal>
            <figcaption className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-1 text-xs text-[#E6D8BB]/65">
              <span className="uppercase tracking-[0.16em] text-[#B58A4B] shrink-0">
                {ARCHITECTURE_GALLERY.salon.figure}
              </span>
              <span className="font-serif italic text-sm text-[#E6D8BB]/75 sm:text-right">
                {ARCHITECTURE_GALLERY.salon.caption}
              </span>
            </figcaption>
          </figure>

          {/* Offset Vertical 3:4 Material & Tableware Still Life */}
          <figure className="lg:col-span-5 lg:mt-16 space-y-3">
            <EditorialReveal delay={0.14}>
              <ParallaxFrame className="aspect-[3/4] w-full border border-[#E6D8BB]/15" offset={14}>
                <EditorialImage
                  src={ARCHITECTURE_GALLERY.details.src}
                  alt={ARCHITECTURE_GALLERY.details.alt}
                  fallbackTitle={ARCHITECTURE_GALLERY.details.figure}
                  className="w-full h-full object-cover"
                />
              </ParallaxFrame>
            </EditorialReveal>
            <figcaption className="space-y-1 pt-1 text-xs text-[#E6D8BB]/65">
              <span className="block uppercase tracking-[0.16em] text-[#B58A4B]">
                {ARCHITECTURE_GALLERY.details.figure}
              </span>
              <span className="block font-serif italic text-sm text-[#E6D8BB]/75">
                {ARCHITECTURE_GALLERY.details.caption}
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Interactive Material & Atmosphere Dossier across 7 spatial dimensions */}
        <div className="pt-12 border-t border-[#E6D8BB]/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left selector list */}
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs tracking-[0.2em] uppercase text-[#B58A4B]">
                Caderno de Espaços & Materiais
              </p>
              <div
                role="tablist"
                aria-label="Dimensões arquitetônicas da casa"
                className="divide-y divide-[#E6D8BB]/12 border-t border-b border-[#E6D8BB]/12"
              >
                {SPATIAL_ASPECTS.map((aspect) => {
                  const isActive = aspect.id === selectedAspectId;
                  return (
                    <button
                      key={aspect.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedAspectId(aspect.id)}
                      className={`w-full py-3.5 px-2 flex items-baseline justify-between gap-4 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[#E6D8BB] bg-[#493022]/35'
                          : 'text-[#E6D8BB]/60 hover:text-[#E6D8BB]'
                      }`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="text-[11px] tracking-[0.18em] text-[#B58A4B] tabular-nums">
                          {aspect.index}
                        </span>
                        <span className="font-serif text-xl sm:text-2xl">
                          {aspect.title}
                        </span>
                      </span>
                      <span className="text-[11px] tracking-[0.12em] uppercase text-[#E6D8BB]/45 hidden sm:inline shrink-0">
                        {aspect.materialName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right tactile material plate + architectural line blueprint */}
            <div className="lg:col-span-7">
              <div className="p-7 sm:p-10 bg-[#171713] border border-[#E6D8BB]/14 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-1.5">
                    <span className="text-[11px] tracking-[0.2em] uppercase text-[#B58A4B] tabular-nums">
                      Especificação {activeAspect.index} · {activeAspect.materialName}
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#E6D8BB]">
                      {activeAspect.title}
                    </h3>
                    <p className="font-serif italic text-lg text-[#E6D8BB]/70">
                      {activeAspect.subtitle}
                    </p>
                  </div>

                  {/* Tactile swatch square */}
                  <div className="shrink-0 flex items-center gap-4">
                    <div
                      className={`w-20 h-20 border border-[#B58A4B]/40 ${activeAspect.textureClass}`}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <EditorialRule className="bg-[#E6D8BB]/15" />

                <p className="text-sm sm:text-base leading-relaxed text-[#E6D8BB]/80">
                  {activeAspect.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end pt-2">
                  <div className="sm:col-span-7 space-y-1">
                    <span className="block text-[10px] tracking-[0.18em] uppercase text-[#B58A4B]">
                      {activeAspect.specLabel}
                    </span>
                    <span className="block text-sm text-[#E6D8BB] font-medium">
                      {activeAspect.specValue}
                    </span>
                  </div>

                  <div className="sm:col-span-5 text-[#B58A4B]/70">
                    <ArchitecturalBlueprintSvg className="w-full h-auto max-w-[220px] sm:ml-auto" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
