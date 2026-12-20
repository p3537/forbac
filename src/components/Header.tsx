"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronRight, EllipsisVertical, Home, LayoutGrid, Menu, MapPin, Phone, Search, ShieldCheck, Users, X } from "lucide-react";
import Logo from "./Logo";
import SmartLink from "./SmartLink";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { categories } from "@/data/categories";
import { hasInstagram, hasLocation, hasWhatsApp, instagramHandle, instagramHref, locationHref, whatsappHref } from "@/lib/contact";
import { siteConfig } from "@/config/site";

const desktopLinks = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre Nós" },
  { href: "/contato", label: "Contato" },
];

function SearchForm({ onDone, autoFocus }: { onDone?: () => void; autoFocus?: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(q.trim() ? `/catalogo?q=${encodeURIComponent(q.trim())}` : "/catalogo");
        onDone?.();
      }}
      className="relative w-full"
    >
      <label htmlFor={autoFocus ? "busca-mobile" : "busca"} className="sr-only">
        Buscar produtos
      </label>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/60" aria-hidden="true" />
      <input
        id={autoFocus ? "busca-mobile" : "busca"}
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar produtos..."
        autoFocus={autoFocus}
        className="h-10 w-full rounded-full border border-white/25 bg-black/60 pl-9 pr-4 text-sm text-white placeholder:text-white/50 focus:border-gold focus:outline-none"
      />
    </form>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [catsOpen, setCatsOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [catsPanel, setCatsPanel] = useState(false);

  useEffect(() => {
    const open = () => {
      setSearchOpen(false);
      setCatsPanel(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("forbac:categorias", open);
    return () => window.removeEventListener("forbac:categorias", open);
  }, []);
  const [dropdown, setDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setDropdown(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdown(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const close = () => setMenuOpen(false);

  const pill = (active: boolean) =>
    `rounded-full px-5 py-2 font-display text-lg font-semibold transition-colors ${
      active ? "bg-gold text-black" : "text-white hover:text-gold"
    }`;

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-6">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="text-gold md:hidden"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
        >
          <Menu className="size-8" />
        </button>

        <Logo size="sm" className="md:hidden" />
        <Logo size="md" className="hidden md:flex" />

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 md:flex">
          <Link href="/" className={pill(isActive("/"))} aria-current={isActive("/") ? "page" : undefined}>
            Início
          </Link>
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdown((v) => !v)}
              className={`${pill(isActive("/catalogo"))} flex items-center gap-1`}
              aria-expanded={dropdown}
              aria-haspopup="true"
            >
              Categorias <ChevronDown className={`size-4 transition-transform ${dropdown ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {dropdown && (
              <ul className="absolute left-0 top-full mt-2 w-60 overflow-hidden rounded-xl border border-gold/40 bg-ink-2 py-2 shadow-2xl">
                <li>
                  <Link href="/catalogo" onClick={() => setDropdown(false)} className="block px-4 py-2 font-semibold text-gold hover:bg-white/5">
                    Todo o catálogo
                  </Link>
                </li>
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/catalogo?categoria=${c.slug}`}
                      onClick={() => setDropdown(false)}
                      className="block px-4 py-2 text-white/90 hover:bg-white/5 hover:text-gold"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {desktopLinks.slice(1).map((l) => (
            <Link key={l.href} href={l.href} className={pill(isActive(l.href))} aria-current={isActive(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden w-64 lg:block">
          <SearchForm />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setCatsPanel(false);
              setSearchOpen((v) => !v);
            }}
            className="text-gold lg:hidden"
            aria-label={searchOpen ? "Fechar busca" : "Abrir busca"}
            aria-expanded={searchOpen}
          >
            {searchOpen ? <X className="size-7" /> : <Search className="size-7" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setCatsPanel((v) => !v);
            }}
            className="-mr-1 rounded-full p-1 text-gold hover:bg-white/10"
            aria-label={catsPanel ? "Fechar categorias e atendimento" : "Abrir categorias e atendimento"}
            aria-expanded={catsPanel}
            aria-controls="painel-categorias"
          >
            {catsPanel ? <X className="size-7" /> : <EllipsisVertical className="size-7" />}
          </button>
        </div>
      </div>

      {catsPanel && (
        <div id="painel-categorias" className="border-t border-gold/40 bg-ink-2">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-5 pt-4 md:grid-cols-[2fr_1fr] md:px-6">
            <div>
              <p className="mb-3 font-display text-xl font-extrabold italic uppercase">
                Nossas <span className="text-gold">categorias</span>
              </p>
              <ul className="grid grid-cols-2 gap-2 lg:grid-cols-3">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/catalogo?categoria=${c.slug}`}
                      onClick={() => setCatsPanel(false)}
                      className="flex items-center gap-2 rounded-lg border border-gold/60 bg-black p-1.5 pr-2 hover:border-gold"
                    >
                      <Image src={c.image} alt="" width={56} height={40} className="h-10 w-14 shrink-0 rounded object-cover" />
                      <span className="flex-1 font-display text-sm font-bold uppercase leading-tight">{c.name}</span>
                      <ChevronRight className="size-4 shrink-0 text-gold" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="space-y-2 border-t border-gold/30 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <li>
                <Link
                  href="/sobre"
                  onClick={() => setCatsPanel(false)}
                  className="flex items-center gap-3 rounded-lg border border-gold/60 bg-black px-3 py-2.5 hover:border-gold"
                >
                  <Users className="size-6 text-gold" aria-hidden="true" />
                  <span className="flex-1 font-semibold">Sobre nós</span>
                  <ChevronRight className="size-4 text-gold" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <SmartLink
                  href={whatsappHref("Olá, FORBAC! Gostaria de fazer uma consulta.")}
                  onClick={() => setCatsPanel(false)}
                  className="flex items-center gap-3 rounded-lg border border-gold/60 bg-black px-3 py-2.5 hover:border-gold"
                >
                  <WhatsAppIcon className="size-6 text-[#25D366]" />
                  <span className="flex-1 font-semibold">Falar no WhatsApp</span>
                  {!hasWhatsApp() && <span className="text-xs text-white/50">em breve</span>}
                </SmartLink>
              </li>
              <li>
                <SmartLink
                  href={instagramHref()}
                  onClick={() => setCatsPanel(false)}
                  className="flex items-center gap-3 rounded-lg border border-gold/60 bg-black px-3 py-2.5 hover:border-gold"
                >
                  <InstagramIcon className="size-6 text-gold" />
                  <span className="flex-1 font-semibold">Nosso Instagram</span>
                  {hasInstagram() ? (
                    <span className="text-xs text-white/60">{instagramHandle()}</span>
                  ) : (
                    <span className="text-xs text-white/50">em breve</span>
                  )}
                </SmartLink>
              </li>
              <li>
                <SmartLink
                  href={locationHref()}
                  onClick={() => setCatsPanel(false)}
                  className="flex items-center gap-3 rounded-lg border border-gold/60 bg-black px-3 py-2.5 hover:border-gold"
                >
                  <MapPin className="size-6 text-gold" aria-hidden="true" />
                  <span className="flex-1">
                    <span className="block font-semibold">Nossa localização</span>
                    {hasLocation() && <span className="block text-xs text-white/60">{siteConfig.location.address}</span>}
                  </span>
                  {!hasLocation() && <span className="text-xs text-white/50">em breve</span>}
                </SmartLink>
              </li>
            </ul>
          </div>
        </div>
      )}

      {searchOpen && (
        <div className="border-t border-white/10 px-4 py-3 lg:hidden">
          <SearchForm autoFocus onDone={() => setSearchOpen(false)} />
        </div>
      )}

    </header>

      {/* Menu lateral (mobile) */}
      <div
        className={`fixed inset-0 z-50 bg-black/70 transition-opacity md:hidden ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={close}
        aria-hidden="true"
      />
      <aside
        id="menu-mobile"
        aria-label="Menu FORBAC"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-[85%] max-w-sm flex-col overflow-y-auto border-r-2 border-gold bg-ink-2 transition-transform md:hidden ${
          menuOpen ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gold/40 px-5 py-4">
          <p className="font-display text-2xl font-extrabold italic">
            MENU <span className="text-gold">FORBAC</span>
          </p>
          <button ref={closeBtnRef} type="button" onClick={close} aria-label="Fechar menu" className="text-gold">
            <X className="size-7" />
          </button>
        </div>
        <nav className="flex-1 px-3 py-2 text-lg">
          <Link href="/" onClick={close} className="flex items-center gap-4 rounded-lg px-3 py-3 hover:bg-white/5">
            <Home className="size-6 text-gold" aria-hidden="true" /> Início
          </Link>
          <button
            type="button"
            onClick={() => setCatsOpen((v) => !v)}
            className="flex w-full items-center gap-4 rounded-lg px-3 py-3 text-left hover:bg-white/5"
            aria-expanded={catsOpen}
          >
            <LayoutGrid className="size-6 text-gold" aria-hidden="true" /> Todas as Categorias
            <ChevronDown className={`ml-auto size-5 transition-transform ${catsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
          {catsOpen && (
            <ul className="mb-2 ml-14 space-y-1 text-base">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/catalogo?categoria=${c.slug}`} onClick={close} className="flex items-center gap-3 py-1.5 text-white/90 hover:text-gold">
                    <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <div className="my-2 h-px bg-white/10" />
          <Link href="/sobre" onClick={close} className="flex items-center gap-4 rounded-lg px-3 py-3 hover:bg-white/5">
            <Users className="size-6 text-gold" aria-hidden="true" /> Sobre Nós
          </Link>
          <Link href="/contato" onClick={close} className="flex items-center gap-4 rounded-lg px-3 py-3 hover:bg-white/5">
            <Phone className="size-6 text-gold" aria-hidden="true" /> Contato
          </Link>
          <SmartLink href={instagramHref()} onClick={close} className="flex items-center gap-4 rounded-lg px-3 py-3 hover:bg-white/5">
            <InstagramIcon className="size-6 text-gold" /> Instagram
          </SmartLink>
          <SmartLink href={whatsappHref()} onClick={close} className="flex items-center gap-4 rounded-lg px-3 py-3 hover:bg-white/5">
            <WhatsAppIcon className="size-6 text-gold" /> WhatsApp
          </SmartLink>
        </nav>
        <div className="m-4 flex items-center justify-center gap-4 rounded-xl border border-gold/60 px-4 py-4">
          <ShieldCheck className="size-10 text-gold" aria-hidden="true" />
          <p className="font-display text-xl font-extrabold italic leading-tight">
            QUALIDADE
            <br />
            <span className="text-gold">GARANTIDA</span>
          </p>
        </div>
      </aside>
    </>
  );
}
