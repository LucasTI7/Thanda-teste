export type Category = {
  slug: string;
  name: string;
  emoji: string;
  tagline: string;
};

export type Collection = {
  slug: string;
  name: string;
  emoji: string;
  description: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  image: string;
  url: string; // link de afiliado
  badge?: string;
  isNew?: boolean;
  category: string; // category slug
  collections: string[]; // collection slugs
};

export const categories: Category[] = [
  { slug: "em-alta", name: "Em Alta", emoji: "🔥", tagline: "O que todo mundo está comprando agora" },
  { slug: "tecnologia", name: "Tecnologia", emoji: "💻", tagline: "Gadgets que resolvem de verdade" },
  { slug: "academia", name: "Academia", emoji: "🏋️", tagline: "Treino em casa ou na academia" },
  { slug: "casa", name: "Casa", emoji: "🏠", tagline: "Organização, conforto e estilo" },
  { slug: "cozinha", name: "Cozinha", emoji: "🍳", tagline: "Praticidade no dia a dia" },
  { slug: "pets", name: "Pets", emoji: "🐶", tagline: "Mimos para quem late e mia" },
  { slug: "beleza", name: "Beleza", emoji: "💄", tagline: "Autocuidado sem gastar muito" },
  { slug: "bebes", name: "Bebês", emoji: "👶", tagline: "Essenciais para os pequenos" },
  { slug: "automotivo", name: "Automotivo", emoji: "🚗", tagline: "Seu carro merece" },
  { slug: "presentes", name: "Presentes", emoji: "🎁", tagline: "Ideias que sempre acertam" },
  { slug: "promocoes", name: "Promoções", emoji: "💥", tagline: "Descontos que valem o clique" },
];

export const collections: Collection[] = [
  {
    slug: "presentes-pai-esportista",
    name: "Presentes para o pai esportista",
    emoji: "🏅",
    description: "Seleção pronta para quem treina, corre e ama um bom equipamento.",
  },
  {
    slug: "presentes-ate-100",
    name: "Presentes até R$100",
    emoji: "🎁",
    description: "Ideias de presente bonitas, úteis e que cabem no orçamento.",
  },
  {
    slug: "parecem-caros",
    name: "Produtos que parecem caros, mas não são",
    emoji: "💎",
    description: "Acabamento premium, preço de gente normal.",
  },
  {
    slug: "mais-vendidos-da-semana",
    name: "Mais vendidos da semana",
    emoji: "🔥",
    description: "O ranking do que mais saiu nos últimos 7 dias.",
  },
  {
    slug: "testados-e-aprovados",
    name: "Testados e aprovados",
    emoji: "⭐",
    description: "Produtos com avaliação alta e reputação comprovada.",
  },
  {
    slug: "essenciais-academia",
    name: "Essenciais para academia",
    emoji: "💪",
    description: "O kit básico para treinar sério sem gastar demais.",
  },
  {
    slug: "achados-para-casa",
    name: "Achados para casa",
    emoji: "🏠",
    description: "Pequenas coisas que mudam a sua rotina em casa.",
  },
  {
    slug: "tecnologia-que-vale",
    name: "Tecnologia que vale cada centavo",
    emoji: "📱",
    description: "Custo-benefício que faz sentido no mundo real.",
  },
];

export const products: Product[] = [
  {
    id: "galaxy-fit3",
    name: 'Samsung Galaxy Fit3 Amoled 1.6" Preto',
    description:
      "Monitora treino, batimentos e sono. O presente que ele vai olhar dezenas de vezes por dia.",
    badge: "Mais desejado",
    benefits: ["Bateria de longa duração", "Monitor de treino e sono", "Notificações no pulso"],
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_797854-MLA111393196895_052026-V.webp",
    url: "https://meli.la/1S9BvFS",
    category: "tecnologia",
    collections: [
      "presentes-pai-esportista",
      "tecnologia-que-vale",
      "mais-vendidos-da-semana",
      "essenciais-academia",
    ],
  },
  {
    id: "olympikus-cosmo",
    name: "Tênis Olympikus Cosmo",
    description: "Amortecimento leve para caminhadas longas e corridas de fim de semana.",
    badge: "Custo-benefício",
    benefits: ["Amortecimento leve", "Ideal para caminhada e corrida", "Marca brasileira"],
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_877413-MLB93415328604_092025-V.webp",
    url: "https://meli.la/1ZHjGch",
    category: "academia",
    collections: ["presentes-pai-esportista", "testados-e-aprovados", "essenciais-academia"],
  },
  {
    id: "puma-flyer-runner",
    name: "Tênis Puma Flyer Runner Mesh",
    description: "Estilo esportivo que ele usa do treino ao churrasco de domingo.",
    benefits: ["Visual esportivo casual", "Confortável o dia todo", "Combina com tudo"],
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_952078-MLA106636612396_022026-V.webp",
    url: "https://meli.la/2HDj89B",
    category: "academia",
    collections: ["presentes-pai-esportista", "parecem-caros", "essenciais-academia"],
  },
  {
    id: "headphone-dapon-h02d",
    name: "Headphone Dapon H02D Pro ANC",
    description: "Sem fio, firme no ouvido: playlist alta e treino sem enrosco de cabo.",
    benefits: ["Bluetooth sem fio", "Estojo com recarga", "Encaixe firme no treino"],
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_747319-MLA99407383876_112025-V.webp",
    url: "https://meli.la/1op4h11",
    category: "tecnologia",
    collections: [
      "presentes-pai-esportista",
      "tecnologia-que-vale",
      "presentes-ate-100",
      "essenciais-academia",
    ],
  },
  {
    id: "kit-camisetas-dry-fit",
    name: "Kit 3 Camisetas Dry Fit",
    description: "Tecido que seca rápido e não pesa no suor. Básico que nunca sobra no armário.",
    benefits: ["Secagem rápida", "Leve e respirável", "Uso diário no treino"],
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_901159-MLB114926011671_072026-V.webp",
    url: "https://meli.la/1y84UgS",
    category: "academia",
    collections: ["presentes-pai-esportista", "essenciais-academia", "presentes-ate-100"],
  },
  {
    id: "kit-bermudas-dry-fit",
    name: "Kit 5 Bermudas Dry Fit",
    description: "Leve, com bolso para o celular. Combina com qualquer treino.",
    benefits: ["Bolso para o celular", "Tecido leve", "Cintura com cordão"],
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_778958-MLB111950592139_052026-V.webp",
    url: "https://meli.la/1rvw6tP",
    category: "academia",
    collections: ["presentes-pai-esportista", "essenciais-academia", "presentes-ate-100"],
  },
  {
    id: "porta-medalhas",
    name: "Porta Medalhas de Corrida",
    description: "Para ele expor na parede cada prova que terminou. Presente com significado.",
    badge: "Mais emocionante",
    benefits: ["Fixação na parede", "Aço resistente", "Presente afetivo"],
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_809288-MLA108948215916_032026-V.webp",
    url: "https://meli.la/1TMdiDD",
    category: "casa",
    collections: ["presentes-pai-esportista", "achados-para-casa", "presentes-ate-100"],
  },
  {
    id: "garrafa-gocase",
    name: "Garrafa Térmica Gocase 650ml",
    description: "Gelada por horas no treino, quente no café da manhã. Uso diário garantido.",
    benefits: ["Mantém a temperatura por horas", "Aço inox", "Não vaza na mochila"],
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_760827-MLA99503683926_112025-V.webp",
    url: "https://meli.la/1GixXZa",
    category: "academia",
    collections: [
      "presentes-pai-esportista",
      "parecem-caros",
      "presentes-ate-100",
      "essenciais-academia",
    ],
  },
  {
    id: "creatina-1kg",
    name: "Creatina Monohidratada 1kg",
    description: "Mais força e recuperação entre as séries. O clássico de quem leva a sério.",
    benefits: ["Mais força nas séries", "Recuperação muscular", "Uso diário simples"],
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_894230-MLA111390627295_052026-V.webp",
    url: "https://meli.la/2oEHp86",
    category: "academia",
    collections: ["presentes-pai-esportista", "essenciais-academia", "mais-vendidos-da-semana"],
  },
  {
    id: "whey-1kg",
    name: "Whey Protein Concentrado 1kg",
    description: "Proteína prática no pós-treino para manter a massa muscular em dia.",
    benefits: ["Proteína no pós-treino", "Fácil de preparar", "Ajuda na massa muscular"],
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_859018-MLA100008028659_122025-V.webp",
    url: "https://meli.la/1iWFs3K",
    category: "academia",
    collections: ["presentes-pai-esportista", "essenciais-academia", "testados-e-aprovados"],
  },
  {
    id: "galaxy-a17",
    name: "Samsung Galaxy A17 128GB",
    description: "Bateria longa e boa câmera para registrar cada treino e viagem.",
    badge: "Presentão",
    benefits: ["Bateria para o dia todo", "Boa câmera", "Tela grande"],
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_807545-MLA91949036595_092025-V.webp",
    url: "https://meli.la/1nnmYey",
    category: "tecnologia",
    collections: ["presentes-pai-esportista", "tecnologia-que-vale", "mais-vendidos-da-semana"],
  },
  {
    id: "moto-g06",
    name: "Motorola Moto G06 256GB",
    description: "Alternativa com ótimo desempenho para quem quer investir um pouco mais.",
    benefits: ["Desempenho superior", "Acabamento premium", "Ótimo para fotos"],
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_793349-MLA91806774304_092025-V.webp",
    url: "https://meli.la/24TJmz7",
    category: "tecnologia",
    collections: ["presentes-pai-esportista", "tecnologia-que-vale", "parecem-caros"],
  },
  {
    id: "kit-bandejas-bambu",
    isNew: true,
    name: "Kit 2 Bandejas Bambu para Servir e Decorar",
    description: "Servir café, petiscos ou organizar a bancada com cara de casa bem cuidada.",
    benefits: ["Bambu natural", "Duas peças em tamanhos diferentes", "Serve e decora"],
    image:
      "https://http2.mlstatic.com/D_NQ_NP_2X_994791-MLB114244859596_082026-V.webp",
    url: "https://meli.la/2N78Ei8",
    category: "cozinha",
    collections: ["achados-para-casa", "parecem-caros", "presentes-ate-100"],
  },
  {
    id: "kit-luminarias-tomada",
    isNew: true,
    name: "Kit 2 Luminárias de Tomada LED — Luz Noturna",
    description: "Luz suave no corredor e no quarto do bebê, sem pesar na conta de luz.",
    benefits: ["Liga direto na tomada", "LED econômico", "Ideal para quarto e corredor"],
    image:
      "https://http2.mlstatic.com/D_NQ_NP_2X_605181-MLA99600584362_122025-V.webp",
    url: "https://meli.la/2N71ToF",
    category: "casa",
    collections: ["achados-para-casa", "presentes-ate-100"],
  },
  {
    id: "kit-pendentes-gota",
    isNew: true,
    badge: "Top",
    name: "Kit 5 Pendentes de Teto Gota em Alumínio",
    description: "Troca simples que dá ar de reforma na cozinha ou na sala de jantar.",
    benefits: ["Alumínio resistente", "Cinco unidades no kit", "Visual moderno"],
    image:
      "https://http2.mlstatic.com/D_NQ_NP_2X_829354-MLA96109943951_102025-V.webp",
    url: "https://meli.la/12PdCHs",
    category: "casa",
    collections: ["achados-para-casa", "parecem-caros"],
  },
  {
    id: "kit-3-bandejas-retangulares-mdf",
    isNew: true,
    name: "Kit 3 Bandejas Retangulares Decorativas de MDF",
    description: "Conjunto versátil para servir café, organizar o aparador ou decorar o bar.",
    benefits: ["Três peças retangulares", "Acabamento em MDF", "Serve e decora"],
    image:
      "https://http2.mlstatic.com/D_NQ_NP_766236-MLA111909511277_052026-V.webp",
    url: "https://meli.la/1SZ53rG",
    category: "cozinha",
    collections: ["achados-para-casa", "parecem-caros", "presentes-ate-100"],
  },
  {
    id: "bandeja-bambu-40cm",
    isNew: true,
    badge: "Top",
    name: "Bandeja de Bambu 40cm Decorativa e Organizadora",
    description: "Bambu natural em tamanho generoso para servir café da manhã ou organizar a bancada.",
    benefits: ["Bambu sustentável", "40cm de largura", "Visual clean e natural"],
    image:
      "https://http2.mlstatic.com/D_NQ_NP_772574-MLB113139350374_072026-V.webp",
    url: "https://meli.la/1By26fp",
    category: "cozinha",
    collections: ["achados-para-casa", "parecem-caros", "presentes-ate-100"],
  },
  {
    id: "kit-bandejas-redondas-mdf",
    isNew: true,
    name: "Kit Bandejas Redondas de MDF",
    description: "Conjunto de bandejas redondas para servir com charme e organizar detalhes da casa.",
    benefits: ["Design redondo elegante", "MDF resistente", "Várias funções no dia a dia"],
    image:
      "https://http2.mlstatic.com/D_NQ_NP_984690-MLB114773313863_072026-V.webp",
    url: "https://meli.la/11D8fym",
    category: "cozinha",
    collections: ["achados-para-casa", "parecem-caros", "presentes-ate-100"],
  },
  {
    id: "jogo-tacas-bowls-vidro",
    isNew: true,
    name: "Jogo de Taças Bowls de Vidro para Sobremesas e Sorvete",
    description: "Seis taças de vidro para sobremesas, sorvete e apresentar receitas com estilo.",
    benefits: ["Conjunto com 6 unidades", "Vidro resistente", "Ideal para sobremesas"],
    image:
      "https://http2.mlstatic.com/D_NQ_NP_761806-MLB110796598632_052026-V.webp",
    url: "https://meli.la/2qL5iPL",
    category: "cozinha",
    collections: ["achados-para-casa", "presentes-ate-100"],
  },
  {
    id: "faqueiro-tramontina-24pcs-inox",
    isNew: true,
    badge: "Top",
    name: "Faqueiro Tramontina 24 Peças Inox",
    description: "Kit completo de talheres em aço inox para 6 pessoas, resistente e fácil de limpar.",
    benefits: ["24 peças para 6 pessoas", "Aço inox resistente", "Não enferruja"],
    image:
      "https://http2.mlstatic.com/D_NQ_NP_662170-MLA110477309303_042026-V.webp",
    url: "https://meli.la/2cA5X36",
    category: "cozinha",
    collections: ["achados-para-casa", "presentes-ate-100"],
  },
  {
    id: "faqueiro-tramontina-buzios",
    isNew: true,
    name: "Faqueiro Tramontina Búzios 24 Peças com Detalhe",
    description: "Faqueiro com design clássico e detalhe diferenciado, pronto para mesa posta.",
    benefits: ["24 peças completas", "Aço inox com detalhe", "Marca Tramontina"],
    image:
      "https://http2.mlstatic.com/D_NQ_NP_931381-MLA96172499343_102025-V.webp",
    url: "https://meli.la/1Gd2JNd",
    category: "cozinha",
    collections: ["achados-para-casa", "parecem-caros"],
  },
  {
    id: "kit-comida-japonesa-bamboo",
    isNew: true,
    badge: "Mais desejado",
    name: "Kit Comida Japonesa 2 Pessoas em Bambu e Cerâmica",
    description: "Kit completo para montar um jantar japonês em casa com estilo e praticidade.",
    benefits: ["Serve 2 pessoas", "Bambu e cerâmica", "8 peças no conjunto"],
    image:
      "https://http2.mlstatic.com/D_NQ_NP_871351-MLB113745411278_072026-V.webp",
    url: "https://meli.la/1xjxE9q",
    category: "cozinha",
    collections: ["achados-para-casa", "presentes-ate-100"],
  },
  {
    id: "kit-10-potes-vidro",
    isNew: true,
    badge: "Mais desejado",
    name: "Kit 10 Potes de Vidro Marmita Hermético 640ml",
    description: "Potes de vidro com tampa hermética para marmita, freezer e organização na geladeira.",
    benefits: ["10 potes de 640ml", "Tampa hermética", "Livre de BPA"],
    image:
      "https://http2.mlstatic.com/D_NQ_NP_900432-MLA113518359539_062026-V.webp",
    url: "https://meli.la/2tW37A1",
    category: "cozinha",
    collections: ["achados-para-casa", "presentes-ate-100"],
  },
  {
    id: "balanca-digital-cozinha",
    isNew: true,
    name: "Balança Digital de Cozinha 10kg Branca",
    description: "Balança precisa para cozinha doméstica ou profissional, com capacidade de até 10 kg.",
    benefits: ["Capacidade de 10 kg", "Display digital", "Design compacto branco"],
    image:
      "https://http2.mlstatic.com/D_NQ_NP_898845-MLA105239244342_012026-V.webp",
    url: "https://meli.la/11djnrG",
    category: "cozinha",
    collections: ["achados-para-casa", "presentes-ate-100"],
  },
];


export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);

const highlighted = (p: Product) => Boolean(p.badge);

export const productsByCategory = (slug: string) => {
  if (slug === "em-alta") {
    return products.filter(
      (p) => highlighted(p) || p.collections.includes("mais-vendidos-da-semana"),
    );
  }
  if (slug === "promocoes") {
    return products.filter((p) => p.collections.includes("presentes-ate-100"));
  }
  return products.filter((p) => p.category === slug);
};

export const productsByCollection = (slug: string) =>
  products.filter((p) => p.collections.includes(slug));

/** Novos achados — os últimos produtos garimpados, mais recentes primeiro. */
export const latestProducts = () => products.filter((p) => p.isNew).reverse();

/** Coleções em destaque na vitrine da Home. */
export const featuredCollectionSlugs = [
  "achados-para-casa",
  "presentes-ate-100",
  "parecem-caros",
  "presentes-pai-esportista",
];
