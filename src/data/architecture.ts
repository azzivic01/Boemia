export type SpatialAspectId =
  | 'balcao'
  | 'mesas'
  | 'iluminacao'
  | 'detalhes'
  | 'loucas'
  | 'materiais'
  | 'noturna';

export interface SpatialAspect {
  id: SpatialAspectId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  specLabel: string;
  specValue: string;
  textureClass: string;
  materialName: string;
}

export const ARCHITECTURE_GALLERY = {
  salon: {
    src: '/src/assets/images/ambiente_salao_1796168783916.jpg',
    alt: 'Salão principal com painéis ripados de madeira escura, banquetas em couro conhaque e mesas de mármore iluminadas por abajures de latão',
    figure: 'Prancha 01 · O Salão Principal',
    caption:
      'Banquetas curvas em couro conhaque, ripado acústico em madeira nobre e mesas em mármore branco com abajures de latão.',
  },
  details: {
    src: '/src/assets/images/ambiente_detalhes_1796168785369.jpg',
    alt: 'Natureza-morta com garrafa âmbar de cachaça artesanal, dosador e colher bailarina em latão escovado, cerâmica escura e linho sobre mármore',
    figure: 'Prancha 02 · Matéria & Serviço',
    caption:
      'Dosadores em latão escovado, garrafas numeradas de alambique, cerâmica esmaltada à mão e linho lavado sobre mármore.',
  },
};

export const SPATIAL_ASPECTS: SpatialAspect[] = [
  {
    id: 'balcao',
    index: '01',
    title: 'O Balcão Circular',
    subtitle: 'Corpo em travertino bruto & torneiras de latão',
    description:
      'Desenhado como palco central da casa: um balcão em arco que convida ao diálogo direto com os bartenders, sem barreiras visuais.',
    specLabel: 'Superfície & Estrutura',
    specValue: 'Travertino Romano · 14 lugares frontais',
    textureClass: 'texture-travertino',
    materialName: 'Mármore Travertino',
  },
  {
    id: 'mesas',
    index: '02',
    title: 'Mesas & Banquetas',
    subtitle: 'Proporções de bistrô com conforto de sala de estar',
    description:
      'Espaçamento generoso entre mesas para preservar a privacidade das conversas, combinando tampos de pedra fria ao abraço do couro natural.',
    specLabel: 'Estofamento & Ergonomia',
    specValue: 'Couro bovino conhaque · Distanciamento amplo',
    textureClass: 'texture-couro',
    materialName: 'Couro Conhaque',
  },
  {
    id: 'iluminacao',
    index: '03',
    title: 'Iluminação Âmbar',
    subtitle: 'Luz baixa dimerizada em 2.200K',
    description:
      'Nenhum ponto de luz direta agride o olhar. Pendentes de vidro soprado e luminárias de mesa em latão desenham sombras quentes sobre cada prato.',
    specLabel: 'Temperatura de Cor',
    specValue: '2.200K Âmbar Quente · Dimerização progressiva',
    textureClass: 'texture-latao',
    materialName: 'Luz Âmbar & Vidro',
  },
  {
    id: 'detalhes',
    index: '04',
    title: 'Detalhes Arquitetônicos',
    subtitle: 'Marchetaria ripada e filetes metálicos',
    description:
      'Paredes revestidas em madeira ripada que absorvem o ruído do salão lotado, permitindo que a trilha sonora e a conversa convivam em harmonia.',
    specLabel: 'Acústica & Marcenaria',
    specValue: 'Ripado em madeira nobre · Frisos em latão',
    textureClass: 'texture-jacaranda',
    materialName: 'Jacarandá & Frisos',
  },
  {
    id: 'loucas',
    index: '05',
    title: 'Louças & Cristais',
    subtitle: 'Grés queimado em alta temperatura',
    description:
      'Pratos e cumbucas moldados em olaria paulista com esmalte mineral escuro que valoriza a cor dos grelhados, acompanhados por cristais lapidados.',
    specLabel: 'Ofício & Origem',
    specValue: 'Cerâmica grés 1.280°C · Cristal sem chumbo',
    textureClass: 'texture-ceramica',
    materialName: 'Cerâmica Artesanal',
  },
  {
    id: 'materiais',
    index: '06',
    title: 'Paleta de Materiais',
    subtitle: 'Madeira escura, latão, pedra e linho',
    description:
      'Todos os materiais da casa envelhecem com dignidade: o latão escovado cria pátina com o toque, o couro ganha brilho e a madeira aprofunda o tom.',
    specLabel: 'Curadoria Tátil',
    specValue: 'Zero sintéticos aparentes · Pátina viva',
    textureClass: 'texture-latao',
    materialName: 'Latão Escovado',
  },
  {
    id: 'noturna',
    index: '07',
    title: 'Experiência Noturna',
    subtitle: 'Do aperitivo das seis ao último cálice',
    description:
      'À medida que a noite avança, a casa desacelera a iluminação, intensifica a seleção de vinis brasileiros e transforma o jantar em tertúlia.',
    specLabel: 'Curadoria Sonora',
    specValue: 'Samba-jazz, MPB anos 70 & bossa em vinil',
    textureClass: 'texture-jacaranda',
    materialName: 'Clima Noturno',
  },
];
