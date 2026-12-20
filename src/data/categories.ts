export type CategorySlug =
  | "vestuario"
  | "calcados-e-bolsas"
  | "protecao"
  | "acessorios-taticos"
  | "relogios"
  | "outros-produtos";

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
};

export const categories: Category[] = [
  {
    slug: "vestuario",
    name: "Vestuário",
    description: "Calças, camisas, bonés e manguitos.",
    image: "/images/categorias/vestuario.jpg",
  },
  {
    slug: "calcados-e-bolsas",
    name: "Calçados e Bolsas",
    description: "Coturnos e bolsas.",
    image: "/images/categorias/calcados-e-bolsas.jpg",
  },
  {
    slug: "protecao",
    name: "Proteção",
    description: "Abafadores e óculos de proteção.",
    image: "/images/categorias/protecao.jpg",
  },
  {
    slug: "acessorios-taticos",
    name: "Acessórios Táticos",
    description: "Coldres e porta-carregadores.",
    image: "/images/categorias/acessorios-taticos.jpg",
  },
  {
    slug: "relogios",
    name: "Relógios",
    description: "Relógios e modelos esportivos.",
    image: "/images/categorias/relogios.jpg",
  },
  {
    slug: "outros-produtos",
    name: "Outros Produtos",
    description: "Diversos itens do nosso catálogo.",
    image: "/images/categorias/outros-produtos.jpg",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
