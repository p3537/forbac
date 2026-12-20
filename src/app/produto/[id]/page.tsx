import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import ProductConsult from "@/components/ProductConsult";
import ProductCard from "@/components/ProductCard";
import ComplianceNotice from "@/components/ComplianceNotice";
import { getCategory } from "@/data/categories";
import { formatPrice, getProduct, products } from "@/data/products";

type Params = Promise<{ id: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Produto não encontrado" };
  return {
    title: product.name,
    description: `${product.description} Consulte disponibilidade e valores com a FORBAC.`,
    alternates: { canonical: `/produto/${product.id}` },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "FORBAC",
      title: `${product.name} | FORBAC`,
      description: product.description,
      images: [{ url: product.image, alt: product.name }],
    },
    twitter: { card: "summary_large_image", images: [product.image] },
  };
}

export default async function ProdutoPage({ params }: { params: Params }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();
  const category = getCategory(product.category);
  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  return (
    <div className="bg-tactical">
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
        <Link
          href={category ? `/catalogo?categoria=${category.slug}` : "/catalogo"}
          className="mb-6 inline-flex items-center gap-1 text-sm text-gold hover:underline"
        >
          <ChevronLeft className="size-4" aria-hidden="true" /> Voltar para {category ? category.name : "o catálogo"}
        </Link>

        <div className="grid gap-6 md:grid-cols-2 md:gap-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/50 bg-gradient-to-b from-zinc-700 to-zinc-900">
            {product.badge && (
              <span className="absolute left-3 top-3 z-10 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-black">
                {product.badge}
              </span>
            )}
            <Image src={product.image} alt={product.name} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>

          <div className="flex flex-col">
            {category && <p className="text-xs font-semibold uppercase tracking-wider text-gold">{category.name}</p>}
            <h1 className="mt-1 font-display text-4xl font-extrabold italic uppercase leading-tight md:text-5xl">{product.name}</h1>
            <p className="mt-3 text-lg text-white/80">{product.description}</p>
            <p className={`mt-4 ${product.price ? "text-2xl font-bold" : "text-white/60"}`}>
              {product.price ? formatPrice(product.price) : "Consulte o valor"}
            </p>
            <div className="mt-6 max-w-sm rounded-xl border border-white/15 bg-ink-2 p-4 [&_a]:max-w-none [&_a]:py-2.5 [&_a]:text-lg">
              <ProductConsult productId={product.id} productName={product.name} sizes={product.sizes} />
            </div>
            <p className="mt-3 text-sm text-white/60">
              A mensagem já vai com o nome do produto, o tamanho escolhido e o link com a foto.
            </p>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-14" aria-labelledby="relacionados">
            <h2 id="relacionados" className="mb-5 font-display text-3xl font-extrabold italic uppercase">
              Veja <span className="text-gold">também</span>
            </h2>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {related.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <ComplianceNotice className="mt-12 border-t border-white/10 pt-6" />
      </div>
    </div>
  );
}
