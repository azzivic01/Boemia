export type GastronomyCategoryId =
  | 'petiscos-autorais'
  | 'classicos-boteco'
  | 'carnes-grelhados'
  | 'compartilhaveis'
  | 'sobremesas';

export type CulinaryMotifType = 'skewer' | 'stoneware' | 'ember' | 'platter' | 'dessert';

export interface GastronomyCategory {
  id: GastronomyCategoryId;
  label: string;
  editorialSubtitle: string;
}

export interface DishItem {
  id: string;
  category: GastronomyCategoryId;
  name: string;
  shortDescription: string;
  price: number; // Configurável em BRL
  highlight?: boolean;
  pairingNote: string;
  motif: CulinaryMotifType;
  originNote?: string;
}

export interface SignatureFeaturePlate {
  id: string;
  chapterLabel: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  pairing: string;
  prepNote: string;
}

export const GASTRONOMY_CATEGORIES: GastronomyCategory[] = [
  {
    id: 'petiscos-autorais',
    label: 'Petiscos Autorais',
    editorialSubtitle: 'Releituras de bancada com técnicas de charcutaria e cocção lenta.',
  },
  {
    id: 'classicos-boteco',
    label: 'Clássicos de Boteco',
    editorialSubtitle: 'A memória afetiva do balcão carioca e paulistano em louça artesanal.',
  },
  {
    id: 'carnes-grelhados',
    label: 'Carnes & Grelhados',
    editorialSubtitle: 'Cortes selecionados finalizados na parrilla de carvão vegetal e cumaru.',
  },
  {
    id: 'compartilhaveis',
    label: 'Compartilháveis',
    editorialSubtitle: 'Porções generosas pensadas para o centro da mesa e conversas sem pressa.',
  },
  {
    id: 'sobremesas',
    label: 'Sobremesas',
    editorialSubtitle: 'Doçaria brasileira com café de altitude, mel de abelha nativa e flor de sal.',
  },
];

export const SIGNATURE_FEATURE_PLATES: SignatureFeaturePlate[] = [
  {
    id: 'sig-petiscos',
    chapterLabel: 'Em Destaque · Bancada & Fogo Baixo',
    title: 'Croquete de Cupim Defumado & Barriga Glaceada',
    subtitle: 'Dueto inaugural da cozinha autoral',
    description:
      'Croquetes de cupim cozido por catorze horas em cerveja escura, empanados em panko tostado, ao lado de cubos de barriga suína pururucada com redução de rapadura, cachaça envelhecida e limão-cravo.',
    price: 78,
    image: '/src/assets/images/gastronomia_petiscos_1796168783028.jpg',
    imageAlt:
      'Croquetes dourados de cupim e cubos de barriga suína glaceada servidos em cerâmica artesanal escura sobre madeira de nogueira',
    pairing: 'Harmoniza com Chope Lager de Baixa Fermentação ou Caipirinha de Limão Tostado.',
    prepNote: '14h de cocção lenta · Servido em cerâmica queimada a 1.280°C',
  },
  {
    id: 'sig-brasa',
    chapterLabel: 'Em Destaque · Parrilla de Cumaru',
    title: 'Picanha Maturada na Brasa & Tutano Assado',
    subtitle: 'Corte central servido sobre ardósia e travertino',
    description:
      'Picanha selecionada selada em brasa viva de madeira de lei, fatiada ao ponto da casa com flor de sal marinho, acompanhada de osso de tutano gratinado com ervas frescas e pimentas doces tostadas.',
    price: 164,
    image: '/src/assets/images/gastronomia_brasa_1796168783688.jpg',
    imageAlt:
      'Picanha fatiada na brasa com tutano assado, ervas e pimentas tostadas em travessa de ardósia e travertino',
    pairing: 'Harmoniza com Negroni de Amburana ou Tinto Brasileiro de Campanha Gaúcha.',
    prepNote: 'Maturação a seco 21 dias · Brasa aberta à vista do salão',
  },
];

export const GASTRONOMY_MENU: DishItem[] = [
  // Petiscos Autorais
  {
    id: 'cupim-croquete',
    category: 'petiscos-autorais',
    name: 'Croquete de Cupim em Cerveja Preta',
    shortDescription:
      'Massa cremosa sem farinha, empanamento crocante e emulsão de mostarda escura fermentada na casa.',
    price: 58,
    highlight: true,
    pairingNote: 'Chope pilsen artesanal ou cachaça em bálsamo',
    motif: 'stoneware',
    originNote: '4 unidades',
  },
  {
    id: 'barriga-glaceada',
    category: 'petiscos-autorais',
    name: 'Barriga Suína em Melaço de Cumaru',
    shortDescription:
      'Pele pururucada ao forno lento, glaceado cítrico de limão-cravo tostado e pimenta biquinho defumada.',
    price: 64,
    highlight: true,
    pairingNote: 'Caipirinha de lima da pérsia',
    motif: 'ember',
    originNote: 'Porção individual ou dupla',
  },
  {
    id: 'tartar-carne-sol',
    category: 'petiscos-autorais',
    name: 'Tartar de Carne de Sol Curada',
    shortDescription:
      'Contrafilé curado por 72h na casa, picado na ponta da faca com manteiga de garrafa, maxixe em conserva e chips de mandioca.',
    price: 72,
    pairingNote: 'Dry Martini de cachaça prata',
    motif: 'stoneware',
  },

  // Clássicos de Boteco
  {
    id: 'bolinho-bacalhau',
    category: 'classicos-boteco',
    name: 'Bolinho de Bacalhau Gadus Morhua',
    shortDescription:
      'Lascas altas de bacalhau do Porto, batata asterix assada no sal grosso e azeite extravirgem de oliva verde.',
    price: 68,
    highlight: true,
    pairingNote: 'Vinho verde ou água tônica botânica',
    motif: 'stoneware',
    originNote: '6 unidades',
  },
  {
    id: 'pastel-costela',
    category: 'classicos-boteco',
    name: 'Pastéis de Costela & Queijo Canastra',
    shortDescription:
      'Massa finíssima de cachaça descansada, recheio suculento de costela desfiada e vinagrete de manga verde.',
    price: 54,
    pairingNote: 'Chope claro no copo caldereta',
    motif: 'skewer',
    originNote: '4 unidades',
  },
  {
    id: 'ovos-codorna-conserva',
    category: 'classicos-boteco',
    name: 'Conservas de Balcão & Queijo Minas Maturado',
    shortDescription:
      'Jiló grelhado em escabeche suave, azeitonas pretas curadas, cebolinha pérola e cubos de Canastra meia-cura.',
    price: 49,
    pairingNote: 'Vermute brasileiro com casca de laranja',
    motif: 'stoneware',
  },

  // Carnes & Grelhados
  {
    id: 'picanha-tutano',
    category: 'carnes-grelhados',
    name: 'Picanha na Brasa & Tutano Assado',
    shortDescription:
      'Corte nobre selado na parrilla com sal de parrilla, tutano na manteiga de ervas e pimentões doces na brasa.',
    price: 164,
    highlight: true,
    pairingNote: 'Negroni envelhecido em amburana',
    motif: 'ember',
    originNote: '420g · Serve 2 pessoas',
  },
  {
    id: 'ancho-manteiga-garrafa',
    category: 'carnes-grelhados',
    name: 'Bife Ancho com Farofa de Brioche',
    shortDescription:
      'Entrecôte argentino grelhado na lenha de laranjeira, servido com farofa tostada na manteiga de garrafa e alho negro.',
    price: 148,
    pairingNote: 'Old Fashioned de cachaça jequitibá',
    motif: 'ember',
  },
  {
    id: 'polvo-na-brasa',
    category: 'carnes-grelhados',
    name: 'Tentáculo de Polvo & Purê de Cará',
    shortDescription:
      'Polvo tostado no carvão, creme sedoso de cará roxo, azeite de páprica defumada e coentro jovem.',
    price: 136,
    pairingNote: 'Branco mineral da Serra Catarinense',
    motif: 'ember',
  },

  // Compartilháveis
  {
    id: 'tabua-boemia',
    category: 'compartilhaveis',
    name: 'Tábua Casa Boêmia de Charcutaria & Brasa',
    shortDescription:
      'Linguiça artesanal de pernil com erva-doce, coração de alcatra fatiado, queijo tulha curado, pães de fermentação natural e picles da casa.',
    price: 185,
    highlight: true,
    pairingNote: 'Ideal para abrir a mesa em 3 a 4 pessoas',
    motif: 'platter',
  },
  {
    id: 'arroz-rabada',
    category: 'compartilhaveis',
    name: 'Arroz Caldoso de Rabada & Agrião',
    shortDescription:
      'Cozido em panela de ferro com arroz agulhinha envelhecido, rabada desfiada no próprio molho, gema curada e folhas frescas.',
    price: 152,
    pairingNote: 'Tinto leve ou cachaça em carvalho francês',
    motif: 'platter',
    originNote: 'Para 2 a 3 pessoas',
  },

  // Sobremesas
  {
    id: 'pudim-cumaru',
    category: 'sobremesas',
    name: 'Pudim de Leite Fresco & Fava de Cumaru',
    shortDescription:
      'Textura aveludada sem furinhos, calda âmbar de açúcar mascavo tostado e tuile crocante de castanha-do-pará.',
    price: 38,
    highlight: true,
    pairingNote: 'Espresso curto ou Licor de Jabuticaba',
    motif: 'dessert',
  },
  {
    id: 'romeu-julieta-brasa',
    category: 'sobremesas',
    name: 'Goiabada Cascão Quente & Sorvete de Requeijão',
    shortDescription:
      'Goiabada artesanal de Ponte Nova aquecida com queijo serrano grelhado e sorvete cremoso de requeijão de corte.',
    price: 42,
    pairingNote: 'Cachaça extra-premium em bálsamo',
    motif: 'dessert',
  },
];
