import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/data/products";
import { getCategory } from "@/data/categories";
import ProductConsult from "./ProductConsult";

export default function ProductCard({ product, showDescription = false }: { product: Product; showDescription?: boolean }) {
  const category = getCategory(product.category);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/15 bg-ink-2 transition hover:border-gold/70">
      <Link
        href={`/produto/${product.id}`}
        aria-label={`Ver ${product.name}`}
        className="relative block aspect-[4/3] overflow-hidden bg-gradient-to-b from-zinc-700 to-zinc-900"
      >
        {product.badge && (
          <span className="absolute left-2 top-2 z-10 rounded-full bg-gold px-3 py-0.5 text-[11px] font-bold uppercase tracking-wide text-black">
            {product.badge}
          </span>
        )}
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 60vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col items-center gap-1 p-3 text-center">
        {showDescription && category && (
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">{category.name}</p>
        )}
        <h3 className="text-sm font-medium sm:text-base">
          <Link href={`/produto/${product.id}`} className="hover:text-gold">
            {product.name}
          </Link>
        </h3>
        {showDescription && <p className="text-sm text-white/65">{product.description}</p>}
        <p className={product.price ? "text-lg font-bold" : "text-sm text-white/60"}>
          {product.price ? formatPrice(product.price) : "Consulte o valor"}
        </p>
        <ProductConsult productId={product.id} productName={product.name} sizes={product.sizes} />
      </div>
    </article>
  );
}
