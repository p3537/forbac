import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Headset, Lock, MapPin, ShieldCheck } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import BenefitsBar from "@/components/BenefitsBar";
import HeroCarousel from "@/components/HeroCarousel";
import ContactBlock from "@/components/ContactBlock";
import { products } from "@/data/products";

const badges = [
  { icon: ShieldCheck, top: "Qualidade", bottom: "Garantida" },
  { icon: Lock, top: "Atendimento", bottom: "Seguro" },
  { icon: Headset, top: "Atendimento", bottom: "Especializado" },
];

/** Banner de imagem que leva ao catálogo. */
function BannerSlide({ src, alt, priority = false, sizes }: { src: string; alt: string; priority?: boolean; sizes: string }) {
  return (
    <Link href="/catalogo" className="block size-full" aria-label={`${alt} — ver catálogo`}>
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
    </Link>
  );
}

/** Slide em texto com a marca (igual ao modelo aprovado). */
function BrandSlide({ withBadges = true }: { withBadges?: boolean }) {
  return (
    <div className="relative size-full">
      <div className="absolute inset-y-0 left-0 w-full md:w-[55%] lg:w-[46%]">
        <Image
          src="/images/hero-forbac.jpg"
          alt=""
          fill
          sizes="(min-width: 1024px) 46vw, (min-width: 768px) 55vw, 100vw"
          className="object-cover object-left"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/40 to-black max-md:via-black/60 max-md:to-black/95" aria-hidden="true" />
      </div>
      <div className="pointer-events-none absolute -right-10 bottom-0 h-24 w-40 skew-x-[-35deg] bg-gold/90 max-md:hidden" aria-hidden="true" />

      <div className="relative mx-auto grid h-full max-w-7xl items-center gap-8 px-4 py-10 md:grid-cols-[1fr_auto] md:px-16">
        <div className="ml-auto flex w-full max-w-xl flex-col items-end text-right md:items-center md:text-center">
          <p className="font-display text-6xl font-extrabold italic leading-none sm:text-7xl lg:text-8xl" aria-hidden="true">
            FOR<span className="text-gold">BAC</span>
          </p>
          <p className="mt-2 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.45em] sm:text-lg" aria-hidden="true">
            <span className="h-0.5 w-8 bg-gold sm:w-16" /> Loja de Armas <span className="h-0.5 w-8 bg-gold sm:w-16" />
          </p>
          <p className="mt-6 font-display text-2xl font-bold italic uppercase leading-tight sm:text-3xl">
            Equipamento, estilo e segurança
            <br />
            <span className="text-gold">em um só lugar.</span>
          </p>
          <Link
            href="/catalogo"
            className="mt-7 inline-flex items-center gap-3 rounded-full border-2 border-gold bg-black/60 px-7 py-3 font-display text-lg font-bold uppercase text-gold transition hover:bg-gold hover:text-black"
          >
            Confira nosso catálogo <ChevronRight className="size-5" aria-hidden="true" />
          </Link>
        </div>

        {withBadges && (
          <ul className="hidden flex-col gap-8 lg:flex" aria-label="Diferenciais">
            {badges.map(({ icon: Icon, top, bottom }) => (
              <li key={bottom} className="flex items-center gap-4">
                <Icon className="size-11 text-gold" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-display text-lg font-bold uppercase leading-tight">
                  {top}
                  <br />
                  {bottom}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const featured = products.filter((p) => p.featured);

  return (
    <>
      <h1 className="sr-only">FORBAC — Loja de Armas</h1>

      {/* BANNERS — notebook/computador */}
      <div className="hidden md:block">
        <HeroCarousel
          label="Banners FORBAC"
          frameClassName="aspect-[1672/600] max-h-[620px] w-full"
          slides={[
            <BannerSlide
              key="equip"
              src="/images/banners/banner-equipamentos.jpg"
              alt="Equipamento tático e acessórios de qualidade FORBAC"
              sizes="100vw"
              priority
            />,
            <BannerSlide key="loja" src="/images/banners/banner-loja.jpg" alt="FORBAC Loja de Armas — qualidade, segurança e confiança" sizes="100vw" />,
            <BrandSlide key="marca" />,
          ]}
        />
      </div>

      {/* BANNERS — celular */}
      <div className="md:hidden">
        <HeroCarousel
          label="Banners FORBAC"
          frameClassName="aspect-[1024/1110] w-full"
          slides={[
            <BannerSlide
              key="mobile"
              src="/images/banners/banner-mobile.jpg"
              alt="Equipamento tático e acessórios FORBAC"
              sizes="100vw"
              priority
            />,
            <BrandSlide key="marca" withBadges={false} />,
          ]}
        />
      </div>

      <BenefitsBar />

      {/* DESTAQUES */}
      <section className="bg-tactical py-12" aria-labelledby="titulo-destaques">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div id="titulo-destaques">
            <SectionTitle first="Produtos" highlight="em destaque" />
          </div>
          <div className="mt-8">
            <FeaturedCarousel products={featured} />
          </div>
          <div className="mt-8 text-center">
            <Link href="/catalogo" className="inline-flex items-center gap-2 font-semibold text-gold hover:underline">
              Ver catálogo completo <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SOBRE + CONTATO */}
      <section className="border-t border-gold/40 bg-ink-2">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 md:px-6 md:py-16 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <div className="grid grid-cols-[1fr_auto] items-start gap-4 md:items-center" aria-labelledby="titulo-sobre">
            <div>
              <h2 id="titulo-sobre" className="font-display text-3xl font-extrabold italic uppercase leading-tight sm:text-4xl md:text-5xl">
                Sobre a <span className="text-gold">FORBAC</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/85">
                Mais que uma loja, a FORBAC é a sua parceira em equipamentos e acessórios táticos, oferecendo qualidade,
                resistência e confiança em cada detalhe.
              </p>
              <p className="mt-3 font-display text-xl font-bold italic text-gold">Qualidade. Segurança. Estilo.</p>
              <Link
                href="/sobre"
                className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-gold px-6 py-2 font-semibold text-gold transition hover:bg-gold hover:text-black"
              >
                Saiba mais <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <Image
              src="/logo/forbac-emblema.png"
              alt="Emblema FORBAC"
              width={400}
              height={320}
              className="h-auto w-24 sm:w-32 md:w-48"
            />
          </div>

          <div className="border-t border-gold/30 pt-10 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0" aria-labelledby="titulo-contato">
            <h2 id="titulo-contato" className="text-center font-display text-3xl font-extrabold italic uppercase sm:text-4xl lg:text-left">
              Entre em <span className="text-gold">contato</span>
            </h2>
            <p className="mt-2 text-center text-white/80 lg:text-left">Tire suas dúvidas ou faça sua consulta agora mesmo!</p>
            <div className="mt-6">
              <ContactBlock stacked />
            </div>
            <h3 className="mt-8 font-display text-2xl font-extrabold italic uppercase">Dados da loja</h3>
            <ul className="mt-3 space-y-3 text-white/85">
              <li className="flex items-center gap-3">
                <MapPin className="size-6 text-gold" aria-hidden="true" /> Atendimento em todo o Brasil
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="size-6 text-gold" aria-hidden="true" /> Atendimento seguro
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gold/40 bg-black/40">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-4 py-6">
            <ShieldCheck className="size-12 shrink-0 text-gold" strokeWidth={1.75} aria-hidden="true" />
            <p className="font-display text-2xl font-extrabold italic uppercase leading-tight sm:text-3xl">
              Sua <span className="text-gold">segurança</span> é a nossa <span className="text-gold">prioridade!</span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
