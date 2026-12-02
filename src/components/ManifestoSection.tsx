import { EditorialReveal, EditorialRule } from './motion/EditorialReveal';

const PILLARS = [
  {
    index: '01',
    title: 'A Memória do Boteco',
    body: 'Preservamos o gesto espontâneo da conversa no balcão, o chope tirado com colarinho firme e o respeito absoluto pelos clássicos de esquina.',
  },
  {
    index: '02',
    title: 'Cozinha de Brasa & Tempo',
    body: 'Cortes maturados na casa, caldos reduzidos por catorze horas e ingredientes brasileiros tratados com precisão de alta gastronomia.',
  },
  {
    index: '03',
    title: 'A Arte de Receber',
    body: 'Luxo sem rigidez: luz baixa em 2.200K, acústica acolhedora, louça moldada à mão e serviço atento que sabe a hora exata de chegar.',
  },
];

export function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="bg-[#E6D8BB] text-[#171713] py-24 sm:py-32 lg:py-40"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial chapter rail */}
          <div className="lg:col-span-3 space-y-4">
            <EditorialReveal>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#493022]">
                01. Manifesto da Casa
              </p>
              <p className="mt-3 font-serif italic text-lg text-[#493022]/85">
                Sobre o tempo, o encontro e o sabor brasileiro.
              </p>
            </EditorialReveal>
          </div>

          {/* Right main editorial spread */}
          <div className="lg:col-span-9 space-y-12">
            <EditorialReveal delay={0.08}>
              <h2
                className="font-serif font-normal text-[#171713] leading-[1.06] tracking-[-0.015em]"
                style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.85rem)' }}
              >
                O boteco sempre foi a verdadeira sala de estar do Brasil. Nós apenas trocamos a pressa pela permanência.
              </h2>
            </EditorialReveal>

            <EditorialRule className="bg-[#493022]/25" />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
              <EditorialReveal delay={0.14} className="md:col-span-7">
                <p className="text-base sm:text-lg leading-[1.8] text-[#171713]/85 first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#493022]">
                  Nascemos da convicção de que a boemia brasileira merece o mesmo cuidado técnico dedicado às grandes mesas do mundo. Aqui, o croquete divide espaço com o tutano assado na brasa; a cachaça de alambique conversa em pé de igualdade com os grandes destilados; e cada mesa é pensada para noites que começam no aperitivo e atravessam a madrugada sem formalidades frias.
                </p>
              </EditorialReveal>

              <EditorialReveal delay={0.2} className="md:col-span-5">
                <blockquote className="py-5 border-t border-b border-[#493022]/25 font-serif italic text-xl sm:text-2xl leading-snug text-[#493022]">
                  “Elegância não é distância. É servir um clássico popular no ponto exato, na temperatura certa e com alma.”
                </blockquote>
              </EditorialReveal>
            </div>

            {/* Three typographic pillars separated by whitespace & hairlines — zero cards */}
            <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
              {PILLARS.map((pillar, idx) => (
                <EditorialReveal
                  key={pillar.index}
                  delay={0.1 * (idx + 1)}
                  className="pt-6 border-t border-[#493022]/20 space-y-3"
                >
                  <span className="block text-xs tracking-[0.2em] text-[#493022]/70 tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="font-serif text-2xl text-[#171713] font-medium">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#171713]/75">
                    {pillar.body}
                  </p>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
