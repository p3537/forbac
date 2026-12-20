import { Headset, MapPin, MessageCircle, ShieldCheck } from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "Qualidade garantida", text: "Produtos selecionados" },
  { icon: Headset, title: "Atendimento especializado", text: "Orientação antes da escolha" },
  { icon: MapPin, title: "Todo o Brasil", text: "Atendimento em todo o país" },
  { icon: MessageCircle, title: "Consulta rápida", text: "Fale com a nossa equipe" },
];

/** Faixa de benefícios logo abaixo do banner. */
export default function BenefitsBar() {
  return (
    <section aria-label="Benefícios" className="border-b border-gold/30 bg-black">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            className={`flex items-center gap-3 px-3 py-3 text-left md:flex-col md:gap-1 md:py-5 md:text-center ${
              i % 2 === 1 ? "border-l border-white/10" : ""
            } ${i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <Icon className="size-6 shrink-0 text-gold md:size-7" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-bold uppercase leading-tight md:text-lg">{title}</p>
              <p className="text-[11px] leading-snug text-white/65 md:text-sm">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
