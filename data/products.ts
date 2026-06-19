/**
 * ============================================================================
 * CATÁLOGO DE PRODUTOS  ✏️  (edite aqui para trocar/adicionar produtos)
 * ============================================================================
 * Sem backend nesta versão: os produtos vivem neste arquivo, tipados.
 *
 * IMAGENS: as fotos reais ficam em /public/images/produtos/ e
 *   /public/images/colecoes/. Para trocar uma foto, substitua o arquivo
 *   correspondente (mesmo nome) ou ajuste o campo `image` abaixo.
 * ============================================================================
 */

export type CategorySlug = "bolos" | "doces-finos" | "salgados";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  /** Imagem de capa da coleção (em /public/images/colecoes/). */
  image: string;
}

export interface ProductOption {
  /** Nome do grupo de opções, ex.: "Tamanho" ou "Sabor". */
  label: string;
  /** Valores possíveis, ex.: ["Pequeno", "Médio", "Grande"]. */
  values: string[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  /** Descrição curta (cards e listagens). */
  description: string;
  /** Descrição longa (página do produto). */
  longDescription: string;
  /** Preço base em reais (number). Ex.: 89.9 -> R$ 89,90 */
  price: number;
  /** Texto opcional ao lado do preço, ex.: "a partir de" ou "/ kg". */
  priceNote?: string;
  /** Imagem principal (em /public/images/produtos/). */
  image: string;
  /** Galeria adicional na página do produto (opcional). */
  gallery?: string[];
  /** Opções de personalização (tamanho, sabor...). */
  options?: ProductOption[];
  /** Destaque na Home. */
  featured?: boolean;
}

export const categories: Category[] = [
  {
    slug: "bolos",
    name: "Bolos",
    description:
      "Bolos artesanais de camadas, com massas leves e recheios na medida certa.",
    image: "/images/colecoes/bolos.jpg",
  },
  {
    slug: "doces-finos",
    name: "Doces Finos & Brigadeiros",
    description:
      "Brigadeiros gourmet e docinhos de festa feitos um a um, com acabamento impecável.",
    image: "/images/colecoes/doces.jpg",
  },
  {
    slug: "salgados",
    name: "Salgados",
    description:
      "Salgados artesanais fritos na hora — coxinha, kibe e mais, crocantes e bem recheados.",
    image: "/images/colecoes/salgados.jpg",
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Bolo de Chocolate Belga",
    slug: "bolo-chocolate-belga",
    category: "bolos",
    description:
      "Massa de cacau intenso, ganache sedosa e finas camadas de chocolate belga.",
    longDescription:
      "Um clássico levado ao seu ápice. Camadas de massa úmida de cacau intenso intercaladas com ganache de chocolate belga 53%, finalizadas com raspas e uma leve folha dourada. Servido na temperatura ideal para realçar o aroma.",
    price: 159.9,
    priceNote: "a partir de",
    image: "/images/produtos/bolo-chocolate-belga.jpg",
    options: [
      { label: "Tamanho", values: ["15 cm (até 12 fatias)", "20 cm (até 20 fatias)", "25 cm (até 30 fatias)"] },
    ],
    featured: true,
  },
  {
    id: "2",
    name: "Naked Cake de Frutas Vermelhas",
    slug: "naked-cake-frutas-vermelhas",
    category: "bolos",
    description:
      "Pão de ló artesanal, creme delicado e frutas vermelhas frescas da estação.",
    longDescription:
      "Delicado e elegante, com pão de ló feito à mão, recheio de creme suave de baunilha de Madagascar e camadas generosas de frutas vermelhas frescas. Acabamento naked que revela cada camada — perfeito para celebrações com ar natural e sofisticado.",
    price: 179.9,
    priceNote: "a partir de",
    image: "/images/produtos/naked-cake-frutas-vermelhas.jpg",
    options: [
      { label: "Tamanho", values: ["15 cm", "20 cm", "25 cm"] },
      { label: "Frutas", values: ["Mix da estação", "Morango", "Frutas vermelhas"] },
    ],
    featured: true,
  },
  {
    id: "3",
    name: "Bolo Red Velvet",
    slug: "bolo-red-velvet",
    category: "bolos",
    description:
      "Massa aveludada de cor intensa com cream cheese suave e levemente cítrico.",
    longDescription:
      "O equilíbrio perfeito entre o aveludado da massa e a acidez delicada do cream cheese artesanal. Cada fatia entrega maciez e um sabor inconfundível, com acabamento liso e elegante.",
    price: 169.9,
    priceNote: "a partir de",
    image: "/images/produtos/bolo-red-velvet.jpg",
    options: [{ label: "Tamanho", values: ["15 cm", "20 cm", "25 cm"] }],
  },
  {
    id: "4",
    name: "Brigadeiros Gourmet (caixa com 12)",
    slug: "brigadeiros-gourmet-12",
    category: "doces-finos",
    description:
      "Brigadeiros cremosos enrolados à mão, em sabores assinatura da casa.",
    longDescription:
      "Doze brigadeiros gourmet feitos com chocolate nobre e enrolados um a um. Caixa montada com cuidado, ideal para presentear ou adoçar qualquer ocasião. Sabores podem ser combinados.",
    price: 64.9,
    image: "/images/colecoes/doces.jpg",
    options: [
      { label: "Sabores", values: ["Tradicional", "Belga 70%", "Pistache", "Sortido"] },
    ],
    featured: true,
  },
  {
    id: "5",
    name: "Trufas Artesanais (caixa com 9)",
    slug: "trufas-artesanais-9",
    category: "doces-finos",
    description:
      "Casca fina de chocolate e recheios intensos que derretem na boca.",
    longDescription:
      "Nove trufas de casca fininha e recheio cremoso, em sabores que vão do clássico ao inesperado. Um presente discreto e sofisticado, embalado à mão.",
    price: 72.9,
    image: "/images/produtos/trufas-artesanais.jpg",
    options: [
      { label: "Sabores", values: ["Meio amargo", "Maracujá", "Avelã", "Sortido"] },
    ],
    featured: true,
  },
  {
    id: "6",
    name: "Docinhos Finos de Festa (cento)",
    slug: "docinhos-finos-cento",
    category: "doces-finos",
    description:
      "Seleção de docinhos clássicos com acabamento impecável para festas.",
    longDescription:
      "Cento de docinhos finos para celebrações: beijinho, brigadeiro, casadinho e mais, todos enrolados à mão e finalizados com capricho. Personalizamos cores e forminhas para combinar com a sua festa.",
    price: 220.0,
    priceNote: "/ cento",
    image: "/images/produtos/docinhos-finos-festa.jpg",
  },
  {
    id: "7",
    name: "Macarons Franceses (caixa com 6)",
    slug: "macarons-franceses-6",
    category: "doces-finos",
    description:
      "Casquinha leve e recheio sedoso, em cores delicadas e sabores autorais.",
    longDescription:
      "Seis macarons de casquinha leve e recheio cremoso, equilibrando textura e sabor. Cores suaves e sabores que mudam com a estação — uma joia da confeitaria francesa feita à mão.",
    price: 58.9,
    image: "/images/produtos/macarons-franceses.jpg",
    options: [{ label: "Sabores", values: ["Sortido da estação", "Pistache", "Frutas vermelhas"] }],
  },
  {
    id: "8",
    name: "Coxinha de Frango (cento)",
    slug: "coxinha-de-frango-cento",
    category: "salgados",
    description:
      "Coxinhas crocantes, recheadas com frango desfiado temperado na hora.",
    longDescription:
      "Massa leve e douradinha por fora, recheio generoso de frango desfiado bem temperado por dentro. Fritas na hora para chegar crocantes à sua festa. Cento ideal para confraternizações e eventos.",
    price: 180.0,
    priceNote: "/ cento",
    image: "/images/colecoes/salgados.jpg",
    options: [
      { label: "Recheio", values: ["Frango", "Frango com catupiry", "Sortido"] },
    ],
    featured: true,
  },
  {
    id: "9",
    name: "Kibe Artesanal (cento)",
    slug: "kibe-artesanal-cento",
    category: "salgados",
    description:
      "Kibes sequinhos e bem temperados, no ponto certo de trigo e carne.",
    longDescription:
      "Receita tradicional de kibe frito, com trigo selecionado e carne bem temperada com hortelã. Crocantes por fora e macios por dentro — um clássico que não pode faltar na mesa de salgados.",
    price: 170.0,
    priceNote: "/ cento",
    image: "/images/colecoes/salgados.jpg",
  },
  {
    id: "10",
    name: "Mix de Salgados para Festa (cento)",
    slug: "mix-de-salgados-festa-cento",
    category: "salgados",
    description:
      "Variedade de salgados fritos para agradar todos os convidados.",
    longDescription:
      "Seleção variada com coxinha, kibe, bolinha de queijo e risólis, fritos na hora. Cento montado na proporção ideal para a sua festa — praticidade e sabor para receber bem.",
    price: 190.0,
    priceNote: "/ cento",
    image: "/images/colecoes/salgados.jpg",
    options: [
      { label: "Seleção", values: ["Mix tradicional", "Mais coxinha", "Mais kibe"] },
    ],
    featured: true,
  },
];

/** Retorna os produtos marcados como destaque (para a Home). */
export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

/** Busca um produto pelo slug (página de produto). */
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Retorna os produtos de uma categoria. */
export function getProductsByCategory(category: CategorySlug): Product[] {
  return products.filter((p) => p.category === category);
}

/** Busca uma categoria pelo slug. */
export function getCategory(slug: CategorySlug): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
