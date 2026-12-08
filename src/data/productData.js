export const PRODUCT = {
  name: 'Nike Shox R4',
  edition: 'Black / Metallic Silver / Max Orange',
  sku: 'AR3565-004',
  releaseYear: '2000 // REMASTER Y2K',
  price: 1299.9,
  originalPrice: 1499.9,
  installments: {
    count: 10,
    value: 129.99,
  },
  pixDiscountPercent: 5,
  sizes: [
    { br: 38, us: '7', cm: '25.0', stock: 6 },
    { br: 39, us: '7.5', cm: '25.5', stock: 4 },
    { br: 40, us: '8.5', cm: '26.5', stock: 5 },
    { br: 41, us: '9.5', cm: '27.5', stock: 3, hot: true },
    { br: 42, us: '10', cm: '28.0', stock: 2, hot: true },
    { br: 43, us: '11', cm: '29.0', stock: 4 },
    { br: 44, us: '12', cm: '30.0', stock: 1, hot: true },
  ],
};

export const LIGHTING_MODES = [
  {
    id: 'studio',
    label: 'Estúdio Flagship',
    description: 'Contraste dramático destacando o prata metálico e o neon Max Orange.',
    accent: '#FF5500',
  },
  {
    id: 'cyber',
    label: 'Y2K Cyber Rim',
    description: 'Luzes de recorte frias inspiradas nos laboratórios de engenharia dos anos 2000.',
    accent: '#D4D4D8',
  },
  {
    id: 'infrared',
    label: 'Max Orange Pulse',
    description: 'Foco total nas 4 colunas de propulsão com iluminação quente direcional.',
    accent: '#FF6B1A',
  },
];

export const SCROLL_CHAPTERS = [
  {
    id: 'hero',
    range: '0% — 25%',
    badge: 'ARQUIVO Y2K // ANO 2000',
    title: 'Engenharia Mecânica Visível',
    subtitle:
      'Projetado para parecer um foguete nos pés. O Nike Shox R4 rompeu o design convencional ao expor sua mecânica de propulsão em quatro colunas.',
    metric: '4 COLUNAS',
    metricLabel: 'Retorno de energia mecânica',
  },
  {
    id: 'tech-zoom',
    range: '25% — 55%',
    badge: 'PROPULSÃO MAX ORANGE',
    title: 'Compressão & Rebote Imediato',
    subtitle:
      'Quatro colunas de poliuretano de alta densidade absorvem o impacto do calcanhar e redistribuem a força pela placa estabilizadora Pebax.',
    metric: 'PEBAX®',
    metricLabel: 'Placa de dispersão de impacto',
  },
  {
    id: 'xray',
    range: '55% — 85%',
    badge: 'ANATOMIA EM CAMADAS',
    title: 'Cabedal Moldado & Fluxo Aero',
    subtitle:
      'Sintético moldado em Metallic Silver com perfurações a laser estratégicas para ventilação contínua e travamento anatômico.',
    metric: '360°',
    metricLabel: 'Inspeção estrutural interativa',
  },
];

export const EXPLODED_HOTSPOTS = [
  {
    id: 'upper',
    title: 'Cabedal Metallic Silver',
    tag: 'CAMADA 01 // ESTRUTURA',
    description:
      'Material sintético moldado por compressão com acabamento prateado reflexivo e linhas aerodinâmicas Y2K.',
    position: [0.15, 0.85, 0.2],
    layer: 'upper',
  },
  {
    id: 'perforations',
    title: 'Perfurações a Laser',
    tag: 'CAMADA 02 // VENTILAÇÃO',
    description:
      'Microaberturas cortadas a laser nas laterais e biqueira que reduzem peso e aceleram a troca térmica.',
    position: [-0.65, 0.45, 0.35],
    layer: 'upper',
  },
  {
    id: 'columns',
    title: 'Colunas Shox Max Orange',
    tag: 'CAMADA 03 // PROPULSÃO',
    description:
      '4 pilares traseiros em elastômero de alta resiliência que comprimem sob carga e impulsionam a passada.',
    position: [0.68, -0.35, 0.25],
    layer: 'columns',
  },
  {
    id: 'outsole',
    title: 'Solado Waffle Modificado',
    tag: 'CAMADA 04 // TRAÇÃO',
    description:
      'Borracha de carbono de alta abrasão com desenho Waffle circular para aderência urbana multidirecional.',
    position: [-0.25, -0.78, 0.2],
    layer: 'outsole',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    author: 'Lucas M.',
    city: 'São Paulo, SP',
    size: '41 BR',
    verified: true,
    quote:
      'O contraste do prata metálico com o laranja das molas ao vivo é absurdo. Conforto firme e estabilidade que nenhum tênis moderno replica.',
    tag: 'Sobre as Colunas Shox',
  },
  {
    id: 2,
    author: 'Rafael K.',
    city: 'Curitiba, PR',
    size: '42 BR',
    verified: true,
    quote:
      'Chegou em 48h com caixa original impecável. O cabedal moldado abraça o pé sem folga. Peça de colecionador para usar na rua.',
    tag: 'Sobre o Cabedal & Entrega',
  },
  {
    id: 3,
    author: 'Thiago V.',
    city: 'Belo Horizonte, MG',
    size: '40 BR',
    verified: true,
    quote:
      'Tinha o R4 original em 2002 e essa reedição Black/Silver/Max Orange acertou em cheio na densidade das colunas e no acabamento.',
    tag: 'Sobre Autenticidade Y2K',
  },
];
