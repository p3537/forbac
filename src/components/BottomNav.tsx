"use client";

import { usePathname } from "next/navigation";
import { Home, LayoutGrid } from "lucide-react";
import SmartLink from "./SmartLink";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { instagramHref } from "@/lib/contact";

export default function BottomNav() {
  const pathname = usePathname();
  const items = [
    {
      href: "/",
      label: "Início",
      icon: <Home className="size-6" aria-hidden="true" />,
      active: pathname === "/",
    },
    {
      href: "/catalogo",
      label: "Categorias",
      icon: <LayoutGrid className="size-6" aria-hidden="true" />,
      active: pathname.startsWith("/catalogo"),
    },
    {
      href: "/contato",
      label: "Fale Conosco",
      icon: <WhatsAppIcon className="size-6" />,
      active: pathname.startsWith("/contato"),
    },
    {
      href: instagramHref(),
      label: "Instagram",
      icon: <InstagramIcon className="size-6" />,
      active: false,
    },
  ];
  return (
    <nav
      aria-label="Atalhos"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/40 bg-black/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-4">
        {items.map((it) => (
          <li key={it.label}>
            {it.label === "Categorias" ? (
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("forbac:categorias"))
                }
                className={`flex w-full flex-col items-center gap-1 py-2 text-xs ${it.active ? "text-gold" : "text-white/85"}`}
              >
                <span className="text-gold">{it.icon}</span>
                {it.label}
              </button>
            ) : (
              <SmartLink
                href={it.href}
                aria-current={it.active ? "page" : undefined}
                className={`flex flex-col items-center gap-1 py-2 text-xs ${it.active ? "text-gold" : "text-white/85"}`}
              >
                <span className="text-gold">{it.icon}</span>
                {it.label}
              </SmartLink>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
