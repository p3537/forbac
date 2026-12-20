import type { CategorySlug } from "./categories";

/**
 * Produtos do catálogo.
 * - price: preencha somente com o valor oficial (ex.: 199.9). Sem valor, o card mostra "Consulte o valor".
 * - featured: aparece em "Produtos em destaque" na página inicial.
 */
export type Product = {
  id: string;
  name: string;
  description: string;
  category: CategorySlug;
  image: string;
  price?: number;
  featured?: boolean;
  /** Selo opcional no card, ex.: "Destaque" ou "Novidade". */
  badge?: string;
  /** Tamanhos que o cliente pode escolher antes de consultar. */
  sizes?: readonly string[];
};

/** Grades de tamanho usadas nos produtos. */
export const SIZES = {
  roupa: ["P", "M", "G", "GG"],
  calcado: ["37", "38", "39", "40", "41", "42"],
} as const;

export const products: Product[] = [
  {
    id: "calca-tatica",
    name: "Calça Tática",
    description: "Calça de modelagem tática com bolsos laterais.",
    category: "vestuario",
    image: "/images/produtos/calca-tatica.jpg",
    sizes: SIZES.roupa,
    featured: true,
    badge: "Destaque",
  },
  {
    id: "camisa-tatica",
    name: "Camisa Tática",
    description: "Camisa tática de manga longa com gola e zíper.",
    category: "vestuario",
    image: "/images/produtos/camisa-tatica.jpg",
    sizes: SIZES.roupa,
    featured: true,
    badge: "Destaque",
  },
  {
    id: "coturno-militar",
    name: "Coturno Militar",
    description: "Coturno de cano alto com cadarço.",
    category: "calcados-e-bolsas",
    image: "/images/produtos/coturno-militar.jpg",
    sizes: SIZES.calcado,
    featured: true,
    badge: "Destaque",
  },
  {
    id: "bone-forbac",
    name: "Boné FORBAC",
    description: "Boné preto com o emblema FORBAC.",
    category: "vestuario",
    image: "/images/produtos/bone-forbac.jpg",
    featured: true,
    badge: "Destaque",
  },
  {
    id: "oculos-tatico",
    name: "Óculos Tático",
    description: "Óculos de proteção com lente escura.",
    category: "protecao",
    image: "/images/produtos/oculos-tatico.jpg",
    featured: true,
    badge: "Destaque",
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
