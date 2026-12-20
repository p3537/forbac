import type { Metadata } from "next";
import { Suspense } from "react";
import Catalog from "@/components/Catalog";
import SectionTitle from "@/components/SectionTitle";
import ComplianceNotice from "@/components/ComplianceNotice";
import { categories, getCategory, type CategorySlug } from "@/data/categories";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Catálogo",
  description: `Catálogo FORBAC: ${categories.map((c) => c.name).join(", ")}. Atendimento por consulta.`,
  alternates: { canonical: "/catalogo" },
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function FilteredCatalog({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const cat = typeof params.categoria === "string" ? params.categoria : "";
  const q = typeof params.q === "string" ? params.q : "";
  const initialCategory = getCategory(cat) ? (cat as CategorySlug) : "";
  return <Catalog key={`${initialCategory}|${q}`} products={products} initialCategory={initialCategory} initialQuery={q} />;
}

export default function CatalogoPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="bg-tactical py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionTitle as="h1" first="Nosso" highlight="Catálogo" />
        <p className="mx-auto mb-10 mt-4 max-w-2xl text-center text-white/75">
          Escolha a categoria, pesquise pelo nome e clique em <strong className="text-gold">Consultar</strong> para falar com a
          nossa equipe sobre disponibilidade e valores.
        </p>
        <Suspense fallback={<Catalog products={products} />}>
          <FilteredCatalog searchParams={searchParams} />
        </Suspense>
        <ComplianceNotice className="mt-12 border-t border-white/10 pt-6" />
      </div>
    </div>
  );
}
