import SmartLink from "./SmartLink";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { hasInstagram, hasWhatsApp, instagramHandle, instagramHref, whatsappHref } from "@/lib/contact";

/** Botões de WhatsApp e Instagram. Sem dados configurados, mostram "em breve". */
export default function ContactBlock({ stacked = false }: { stacked?: boolean }) {
  const wa = hasWhatsApp();
  const ig = hasInstagram();
  return (
    <div className={`flex gap-4 ${stacked ? "flex-col" : "flex-col sm:flex-row sm:items-center"}`}>
      {wa ? (
        <SmartLink
          href={whatsappHref("Olá, FORBAC! Gostaria de fazer uma consulta.")}
          className="inline-flex items-center justify-center gap-3 rounded-xl bg-gold px-6 py-3.5 font-display text-xl font-bold text-black shadow-[0_0_24px_rgba(245,196,0,0.3)] transition hover:bg-white"
        >
          <WhatsAppIcon className="size-7" /> Falar no WhatsApp
        </SmartLink>
      ) : (
        <span className="inline-flex items-center justify-center gap-3 rounded-xl border border-gold/50 px-6 py-3.5 text-white/70">
          <WhatsAppIcon className="size-6 text-gold" /> WhatsApp em breve
        </span>
      )}
      {ig ? (
        <SmartLink
          href={instagramHref()}
          className="inline-flex items-center justify-center gap-3 rounded-xl border-2 border-gold px-6 py-3 font-semibold transition hover:bg-gold hover:text-black"
        >
          <InstagramIcon className="size-6" />
          <span className="text-left leading-tight">
            <span className="block text-xs font-normal opacity-80">Siga nosso Instagram</span>
            {instagramHandle()}
          </span>
        </SmartLink>
      ) : (
        <span className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/20 px-6 py-3.5 text-white/70">
          <InstagramIcon className="size-6 text-gold" /> Instagram em breve
        </span>
      )}
    </div>
  );
}
