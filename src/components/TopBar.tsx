import { Headset, MapPin, ShieldCheck } from "lucide-react";
import SmartLink from "./SmartLink";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { instagramHref, whatsappHref } from "@/lib/contact";

export default function TopBar() {
  return (
    <div className="hidden border-b border-white/10 bg-black text-xs text-white/85 md:block">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6">
        <ul className="flex items-center gap-10">
          <li className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-gold" aria-hidden="true" /> Qualidade garantida
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="size-4 text-gold" aria-hidden="true" /> Atendimento em todo o Brasil
          </li>
          <li className="flex items-center gap-2">
            <Headset className="size-4 text-gold" aria-hidden="true" /> Atendimento especializado
          </li>
        </ul>
        <div className="flex items-center gap-3">
          <SmartLink href={instagramHref()} aria-label="Instagram da FORBAC" className="text-gold hover:text-white">
            <InstagramIcon />
          </SmartLink>
          <SmartLink href={whatsappHref()} aria-label="WhatsApp da FORBAC" className="text-[#25D366] hover:text-white">
            <WhatsAppIcon />
          </SmartLink>
        </div>
      </div>
    </div>
  );
}
