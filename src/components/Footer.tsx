import Link from "next/link";
import { MapPin, ShieldCheck } from "lucide-react";
import Logo from "./Logo";
import SmartLink from "./SmartLink";
import ComplianceNotice from "./ComplianceNotice";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { navLinks } from "@/config/site";
import { categories } from "@/data/categories";
import { instagramHref, whatsappHref } from "@/lib/contact";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

const heading = "mb-3 font-display text-lg font-bold uppercase text-gold";
const linkCls = "text-white/75 hover:text-gold";

export default async function Footer() {
  const year = await currentYear();
  return (
    <footer className="border-t-2 border-gold bg-black pb-24 md:pb-0">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-6 py-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="col-span-2 flex flex-col items-center border-b border-white/10 pb-8 text-center lg:col-span-1 lg:items-start lg:border-0 lg:pb-0 lg:text-left">
          <Logo size="md" />
          <p className="mt-4 font-display text-xl font-semibold">
            Qualidade <span className="text-gold">•</span> Segurança <span className="text-gold">•</span> Estilo
          </p>
          <div className="mt-4 flex gap-3">
            <SmartLink
              href={instagramHref()}
              aria-label="Instagram da FORBAC"
              className="rounded-lg border border-gold/60 p-2 text-gold hover:bg-gold hover:text-black"
            >
              <InstagramIcon className="size-6" />
            </SmartLink>
            <SmartLink
              href={whatsappHref()}
              aria-label="WhatsApp da FORBAC"
              className="rounded-lg border border-gold/60 p-2 text-[#25D366] hover:bg-gold hover:text-black"
            >
              <WhatsAppIcon className="size-6" />
            </SmartLink>
          </div>
        </div>

        <nav aria-label="Navegação do rodapé">
          <p className={heading}>Navegação</p>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Categorias do rodapé">
          <p className={heading}>Categorias</p>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/catalogo?categoria=${c.slug}`} className={linkCls}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-1">
          <p className={heading}>Atendimento</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-5 text-gold" aria-hidden="true" /> Atendimento seguro
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-5 text-gold" aria-hidden="true" /> Atendimento em todo o Brasil
            </li>
            <li>
              <Link href="/contato" className={linkCls}>
                Fale conosco
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-white/10 px-6 py-5">
        <ComplianceNotice className="mb-3" />
        <p className="text-center text-xs text-white/50">© {year} FORBAC. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
