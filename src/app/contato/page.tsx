import type { Metadata } from "next";
import { MapPin, ShieldCheck } from "lucide-react";
import ContactBlock from "@/components/ContactBlock";
import ComplianceNotice from "@/components/ComplianceNotice";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a FORBAC pelo WhatsApp ou Instagram e faça sua consulta.",
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  return (
    <div className="bg-tactical">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-2 md:px-6 md:py-16">
        <section>
          <h1 className="font-display text-5xl font-extrabold italic uppercase">
            Entre em <span className="text-gold">contato</span>
          </h1>
          <p className="mb-8 mt-3 text-lg text-white/80">Tire suas dúvidas ou faça sua consulta agora mesmo!</p>
          <ContactBlock stacked />
        </section>

        <section className="rounded-2xl border border-gold/50 bg-ink-2 p-6 md:p-8">
          <h2 className="font-display text-3xl font-extrabold italic uppercase">
            Dados da <span className="text-gold">loja</span>
          </h2>
          <ul className="mt-5 space-y-4 text-lg">
            <li className="flex items-center gap-3">
              <MapPin className="size-6 text-gold" aria-hidden="true" /> Atendimento em todo o Brasil
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck className="size-6 text-gold" aria-hidden="true" /> Atendimento seguro e por consulta
            </li>
          </ul>
          <div className="mt-8 flex items-center gap-4 border-t border-gold/40 pt-6">
            <ShieldCheck className="size-12 shrink-0 text-gold" aria-hidden="true" />
            <p className="font-display text-2xl font-extrabold italic uppercase leading-tight">
              Sua <span className="text-gold">segurança</span>
              <br />é a nossa <span className="text-gold">prioridade!</span>
            </p>
          </div>
          <ComplianceNotice className="mt-8" />
        </section>
      </div>
    </div>
  );
}
