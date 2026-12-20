import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Category } from "@/data/categories";

export default function CategoryCard({ category, showDescription = true }: { category: Category; showDescription?: boolean }) {
  return (
    <Link
      href={`/catalogo?categoria=${category.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-gold/70 bg-ink-2 transition hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_0_24px_rgba(245,196,0,0.25)]"
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={category.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" aria-hidden="true" />
      </div>
      <div className="flex flex-1 items-end justify-between gap-2 p-3">
        <div>
          <h3 className="font-display text-base font-bold uppercase leading-tight md:text-lg">{category.name}</h3>
          {showDescription && <p className="mt-1 text-[11px] leading-snug text-white/70 sm:text-xs">{category.description}</p>}
        </div>
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold text-black" aria-hidden="true">
          <ChevronRight className="size-5" />
        </span>
      </div>
    </Link>
  );
}
