export type CocktailCategoryId =
  | 'caipirinhas-autorais'
  | 'coqueteis-classicos'
  | 'drinks-exclusivos'
  | 'sem-alcool';

export type GlasswareType = 'rocks' | 'coupe' | 'highball' | 'tulipa';

export interface CocktailCategory {
  id: CocktailCategoryId;
  label: string;
  curatorNote: string;
}

export interface CocktailItem {
  id: string;
  category: CocktailCategoryId;
  name: string;
  description: string;
  price: number;
  baseSpirit: string;
  glassware: GlasswareType;
  iceStyle: string;
  garnish: string;
  profile: {
    citricidade: number; // 1 a 5
    dulcor: number; // 1 a 5
    intensidade: number; // 1 a 5
  };
}

export const COCKTAIL_FEATURE_IMAGE = {
  src: '/src/assets/images/coquetelaria_autor_1796168783865.jpg',
  alt: 'Coquetel autoral de cachaça artesanal em copo de cristal lapidado com bloco de gelo translúcido e casca de limão tostada sobre couro e latão',
  caption: 'Fig. 03 — Alambique & Gelo Lapidado · Serviço sobre couro conhaque e latão escovado',
};

export const COCKTAIL_CATEGORIES: CocktailCategory[] = [
  {
    id: 'caipirinhas-autorais',
    label: 'Caipirinhas Autorais',
    curatorNote: 'Cachaças de alambique de pequeno lote, açúcares de engenho e cítricos brasileiros.',
  },
  {
    id: 'coqueteis-classicos',
    label: 'Coquetéis Clássicos',
    curatorNote: 'Execução rigorosa dos grandes clássicos mundiais com toques sutis de madeiras nacionais.',
  },
  {
    id: 'drinks-exclusivos',
    label: 'Drinks Exclusivos',
    curatorNote: 'Criações sazonais da brigada de bar com infusões botânicas, clarificações e defumação.',
  },
  {
    id: 'sem-alcool',
    label: 'Sem Álcool',
    curatorNote: 'Destilados botânicos zero álcool, fermentados artesanais e combinações complexas.',
  },
];

export const COCKTAIL_MENU: CocktailItem[] = [
  // Caipirinhas Autorais
  {
    id: 'caipira-limao-tostado',
    category: 'caipirinhas-autorais',
    name: 'Boêmia de Limão Tostado & Cumaru',
    description:
      'Cachaça prata orgânica do Vale do Paraíba, limão-tahiti tostado na chapa, xarope leve de rapadura clara e tintura de cumaru.',
    price: 48,
    baseSpirit: 'Cachaça Prata de Alambique (42%)',
    glassware: 'rocks',
    iceStyle: 'Bloco translúcido lapidado à mão',
    garnish: 'Zest de limão braseado e folha de hortelã-pimenta',
    profile: { citricidade: 4, dulcor: 2, intensidade: 4 },
  },
  {
    id: 'caipira-caju-erva-mate',
    category: 'caipirinhas-autorais',
    name: 'Caju do Sertão & Mate Tostado',
    description:
      'Cachaça descansada em jequitibá-rosa, polpa fresca de caju prensada a frio, limão-cravo e redução de erva-mate tostada.',
    price: 52,
    baseSpirit: 'Cachaça em Jequitibá-Rosa',
    glassware: 'rocks',
    iceStyle: 'Cubo maciço cristalino',
    garnish: 'Lâmina de caju desidratado',
    profile: { citricidade: 3, dulcor: 3, intensidade: 3 },
  },
  {
    id: 'caipira-jabuticaba',
    category: 'caipirinhas-autorais',
    name: 'Jabuticaba de Sabará & Gengibre',
    description:
      'Cachaça branca mineira, jabuticabas maceradas com flor de sal, suco de limão-siciliano e toque picante de gengibre fresco.',
    price: 49,
    baseSpirit: 'Cachaça Branca de Salinas',
    glassware: 'rocks',
    iceStyle: 'Gelo quebrado seco',
    garnish: 'Pó de casca de jabuticaba na borda',
    profile: { citricidade: 4, dulcor: 3, intensidade: 3 },
  },

  // Coquetéis Clássicos
  {
    id: 'negroni-amburana',
    category: 'coqueteis-classicos',
    name: 'Negroni de Amburana',
    description:
      'Gin botânico nacional, vermute tinto envelhecido em carvalho, bitter italiano e reposo de 30 dias em barril de amburana.',
    price: 56,
    baseSpirit: 'Gin Seco · Vermute · Amburana',
    glassware: 'rocks',
    iceStyle: 'Esfera cristalina 55mm',
    garnish: 'Casca de laranja-baía perfumada',
    profile: { citricidade: 2, dulcor: 2, intensidade: 5 },
  },
  {
    id: 'rabo-de-galo-nobre',
    category: 'coqueteis-classicos',
    name: 'Rabo de Galo Reserva 1950',
    description:
      'Nossa homenagem ao ícone paulistano: blend de duas cachaças em bálsamo e carvalho, vermute doce italiano e bitter de alcachofra.',
    price: 54,
    baseSpirit: 'Blend de Cachaças Envelhecidas',
    glassware: 'coupe',
    iceStyle: 'Servido sem gelo, taça pré-resfriada a -8°C',
    garnish: 'Twist de limão-cravo e cereja amarena',
    profile: { citricidade: 1, dulcor: 3, intensidade: 5 },
  },
  {
    id: 'macuna-sour',
    category: 'coqueteis-classicos',
    name: 'Amaro & Whisky Sour na Brasa',
    description:
      'Bourbon de centeio, redução de açúcar demerara queimado, limão fresco e espuma sedosa de aquafaba com angostura.',
    price: 58,
    baseSpirit: 'Bourbon Centeio & Amaro',
    glassware: 'coupe',
    iceStyle: 'Batido em dupla coagem',
    garnish: 'Gotas aromáticas de bitter artesanal',
    profile: { citricidade: 4, dulcor: 2, intensidade: 4 },
  },

  // Drinks Exclusivos
  {
    id: 'ouro-velho',
    category: 'drinks-exclusivos',
    name: 'Ouro Envelhecido',
    description:
      'Cachaça extra-premium 5 anos em ipê, cordial clarificado de abacaxi grelhado, mel de abelha jataí e fumaça sutil de alecrim.',
    price: 62,
    baseSpirit: 'Cachaça Single Cask Ipê 5 Anos',
    glassware: 'rocks',
    iceStyle: 'Bloco lapidado com carimbo da casa',
    garnish: 'Ramo de alecrim defumado na hora',
    profile: { citricidade: 3, dulcor: 2, intensidade: 5 },
  },
  {
    id: 'jardim-oliva',
    category: 'drinks-exclusivos',
    name: 'Verde Oliva & Copaíba',
    description:
      'Gin destilado com folhas de oliveira, jerez seco, cordial de uva verde e água tônica artesanal de capim-santo.',
    price: 58,
    baseSpirit: 'Gin Botânico & Jerez Fino',
    glassware: 'highball',
    iceStyle: 'Bastão de gelo longo transparente',
    garnish: 'Azeitona verde em salmoura suave',
    profile: { citricidade: 3, dulcor: 1, intensidade: 3 },
  },
  {
    id: 'noite-no-balcao',
    category: 'drinks-exclusivos',
    name: 'Meia-Noite no Balcão',
    description:
      'Rum envelhecido, cold brew de café bourbon amarelo da Mantiqueira, licor de cacau da Bahia e tintura de cardamomo.',
    price: 56,
    baseSpirit: 'Rum Añejo & Café Especial',
    glassware: 'coupe',
    iceStyle: 'Resfriamento rápido em mixing glass',
    garnish: 'Raspas finas de cacau 70%',
    profile: { citricidade: 1, dulcor: 2, intensidade: 5 },
  },

  // Sem Álcool
  {
    id: 'botanico-cerrado',
    category: 'sem-alcool',
    name: 'Tônica Botânica do Cerrado',
    description:
      'Hidrolato artesanal de casca de laranja-amarga, capim-limão, zimbro e água tônica seca de quinino natural.',
    price: 34,
    baseSpirit: 'Infusão Botânica Zero Álcool',
    glassware: 'highball',
    iceStyle: 'Bastão translúcido',
    garnish: 'Casca de toranja e zimbro macerado',
    profile: { citricidade: 4, dulcor: 1, intensidade: 2 },
  },
  {
    id: 'mate-maracuja-fumaca',
    category: 'sem-alcool',
    name: 'Mate Defumado & Maracujá do Mato',
    description:
      'Chá mate tostado em infusão fria de 12 horas, polpa de maracujá azedo, xarope de gengibre e gaseificação fina na casa.',
    price: 32,
    baseSpirit: 'Fermentado Botânico Zero Álcool',
    glassware: 'tulipa',
    iceStyle: 'Cubos cristalinos grandes',
    garnish: 'Folha de capim-santo fresca',
    profile: { citricidade: 4, dulcor: 2, intensidade: 2 },
  },
];
