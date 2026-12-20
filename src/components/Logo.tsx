import Image from "next/image";
import Link from "next/link";

type Props = { size?: "sm" | "md" | "lg"; className?: string };

const sizes = {
  sm: { img: 40, title: "text-2xl", sub: "text-[8px] tracking-[0.3em]" },
  md: { img: 56, title: "text-[2.1rem]", sub: "text-[10px] tracking-[0.35em]" },
  lg: { img: 72, title: "text-5xl", sub: "text-xs tracking-[0.4em]" },
};

export default function Logo({ size = "md", className = "" }: Props) {
  const s = sizes[size];
  return (
    <Link href="/" aria-label="FORBAC — Loja de Armas, página inicial" className={`flex items-center gap-2 ${className}`}>
      <Image
        src="/logo/forbac-emblema-sm.png"
        alt=""
        width={s.img}
        height={Math.round(s.img * 0.76)}
        priority
        className="h-auto"
        style={{ width: s.img }}
      />
      <span className="flex flex-col text-left leading-none">
        <span className={`font-display font-extrabold italic ${s.title} leading-[0.9]`}>
          FOR<span className="text-gold">BAC</span>
        </span>
        <span className={`mt-1 flex items-center gap-1.5 font-semibold uppercase text-white/90 ${s.sub}`}>
          <span className="h-px w-3 bg-gold" aria-hidden="true" />
          Loja de Armas
          <span className="h-px w-3 bg-gold" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
