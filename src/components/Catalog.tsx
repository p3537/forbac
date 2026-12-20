"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { categories, type CategorySlug } from "@/data/categories";
import type { Product } from "@/data/products";
import { whatsappHref } from "@/lib/contact";
import ProductCard from "./ProductCard";
import SmartLink from "./SmartLink";
import { WhatsAppIcon } from "./icons";

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

type Props = { products: Product[]; initialCategory?: CategorySlug | ""; initialQuery?: string };

export default function Catalog({ products, initialCategory = "", initialQuery = "" }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [category, setCategory] = useState<CategorySlug | "">(initialCategory);
  const [query, setQuery] = useState(initialQuery);

  const syncUrl = (cat: string, q: string) => {
    const params = new URLSearchParams();
    if (cat) params.set("categoria", cat);
    if (q.trim()) params.set("q", q.trim());
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return products.filter((p) => {
      if (category && p.category !== category) return false;
      if (!q) return true;
      const cat = categories.find((c) => c.slug === p.category)?.name ?? "";
      return normalize(`${p.name} ${p.description} ${cat}`).includes(q);
    });
  }, [products, category, query]);

  const countFor = (slug: CategorySlug) => products.filter((p) => p.category === slug).length;
  const activeName = categories.find((c) => c.slug === category)?.name;

  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
      active ? "border-gold bg-gold text-black" : "border-white/25 text-white/85 hover:border-gold hover:text-gold"
    }`;

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
      <aside aria-label="Filtros" className="space-y-5">
        <div className="relative">
          <label htmlFor="pesquisa-catalogo" className="sr-only">
            Pesquisar no catálogo
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/60" aria-hidden="true" />
          <input
            id="pesquisa-catalogo"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              syncUrl(category, e.target.value);
            }}
            placeholder="Pesquisar produto..."
            className="h-11 w-full rounded-lg border border-white/25 bg-ink-2 pl-9 pr-3 text-white placeholder:text-white/50 focus:border-gold focus:outline-none"
          />
        </div>

        <fieldset>
          <legend className="mb-3 font-display text-lg font-bold uppercase text-gold">Categorias</legend>
          <div className="flex flex-wrap gap-2 lg:flex-col">
            <button
              type="button"
              aria-pressed={category === ""}
              onClick={() => {
                setCategory("");
                syncUrl("", query);
              }}
              className={`${chip(category === "")} lg:text-left`}
            >
              Todas ({products.length})
            </button>
            {categories.map((c) => (
              <button
                key={c.slug}
                type="button"
                aria-pressed={category === c.slug}
                onClick={() => {
                  setCategory(c.slug);
                  syncUrl(c.slug, query);
                }}
                className={`${chip(category === c.slug)} lg:text-left`}
              >
                {c.name} ({countFor(c.slug)})
              </button>
            ))}
          </div>
        </fieldset>
      </aside>

      <section aria-live="polite">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-white/70">
          <span>
            {filtered.length} {filtered.length === 1 ? "produto" : "produtos"}
            {activeName ? ` em ${activeName}` : ""}
            {query.trim() ? ` para “${query.trim()}”` : ""}
          </span>
          {(category || query) && (
            <button
              type="button"
              onClick={() => {
                setCategory("");
                setQuery("");
                syncUrl("", "");
              }}
              className="inline-flex items-center gap-1 text-gold hover:underline"
            >
              <X className="size-4" aria-hidden="true" /> Limpar filtros
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
            {filtered.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} showDescription />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-dashed border-gold/50 bg-ink-2 p-8 text-center">
            <p className="font-display text-2xl font-bold">Nenhum produto encontrado</p>
            <p className="mx-auto mt-2 max-w-md text-white/70">
              {activeName
                ? `Os itens de ${activeName} serão publicados em breve. Fale com a gente para saber o que temos disponível.`
                : "Tente outro termo ou fale com a gente para consultar disponibilidade."}
            </p>
            <SmartLink
              href={whatsappHref(activeName ? `Olá, FORBAC! Gostaria de consultar produtos de ${activeName}.` : undefined)}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 font-semibold text-black hover:bg-white"
            >
              <WhatsAppIcon /> Fazer uma consulta
            </SmartLink>
          </div>
        )}
      </section>
    </div>
  );
}
