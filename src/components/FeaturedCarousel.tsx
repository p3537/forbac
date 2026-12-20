"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";

export default function FeaturedCarousel({ products }: { products: Product[] }) {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const arrow =
    "absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full border-2 border-gold bg-black/80 text-gold hover:bg-gold hover:text-black sm:grid";

  return (
    <div className="relative">
      <button type="button" onClick={() => scroll(-1)} className={`${arrow} -left-3`} aria-label="Produtos anteriores">
        <ChevronLeft className="size-6" />
      </button>
      <ul ref={track} className="no-scrollbar grid grid-cols-2 gap-3 max-sm:[&>li:last-child:nth-child(odd)]:col-span-2 max-sm:[&>li:last-child:nth-child(odd)]:mx-auto max-sm:[&>li:last-child:nth-child(odd)]:w-[calc(50%-6px)] sm:flex sm:snap-x sm:snap-mandatory sm:gap-4 sm:overflow-x-auto sm:px-1 sm:pb-2" aria-label="Produtos em destaque">
        {products.map((p) => (
          <li key={p.id} className="sm:w-[calc(33.333%-11px)] sm:shrink-0 sm:snap-start lg:w-[calc(20%-13px)]">
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => scroll(1)} className={`${arrow} -right-3`} aria-label="Próximos produtos">
        <ChevronRight className="size-6" />
      </button>
    </div>
  );
}
