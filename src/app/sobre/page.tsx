import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Headset, ShieldCheck, Target } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";

export const metadata: Metadata = {
  title: "Sobre Nós",
  description: "Conheça a FORBAC: sua parceira em equipamentos e acessórios táticos, com qualidade, resistência e confiança.",
  alternates: { canonical: "/sobre" },
};

const pillars = [
  { icon: ShieldCheck, title: "Qualidade", text: "Produtos escolhidos pela resistência e pelo acabamento." },
  { icon: Target, title: "Segurança", text: "Atendimento responsável e de acordo com a legislação." },
  { icon: Headset, title: "Atendimento", text: "Equipe especializada para orientar a sua escolha." },
];

export default function SobrePage() {
  return (
    <div className="bg-tactical">
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-[1.3fr_1fr] md:px-6 md:py-16">
        <div>
          <h1 className="font-display text-5xl font-extrabold italic uppercase">
            Sobre a <span className="text-gold">FORBAC</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/85">
            Mais que uma loja, a FORBAC é a sua parceira em equipamentos e acessórios táticos, oferecendo qualidade,
            resistência e confiança em cada detalhe.
          </p>
          <p className="mt-4 leading-relaxed text-white/75">
            Reunimos vestuário, calçados, bolsas, itens de proteção, acessórios táticos e relógios em um só lugar. Todo o
            atendimento é feito por consulta, para que você receba orientação antes de escolher.
          </p>
          <p className="mt-5 font-display text-2xl font-bold italic text-gold">Qualidade. Segurança. Estilo.</p>
          <Link
            href="/contato"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-2.5 font-semibold text-black transition hover:bg-white"
          >
            Fale com a gente <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mx-auto w-64 md:w-full md:max-w-sm">
          <Image src="/logo/forbac-emblema.png" alt="Emblema FORBAC" width={600} height={455} className="h-auto w-full" />
        </div>
      </section>

      <section className="border-y border-gold/30 bg-ink-2 py-12">
        <ul className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-3 md:px-6">
          {pillars.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-xl border border-gold/50 p-6 text-center">
              <Icon className="mx-auto size-10 text-gold" aria-hidden="true" />
              <h2 className="mt-3 font-display text-2xl font-bold uppercase">{title}</h2>
              <p className="mt-2 text-white/75">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <SectionTitle first="O que você" highlight="encontra" />
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => (
            <li key={c.slug}>
              <CategoryCard category={c} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
