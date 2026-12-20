import { Info } from "lucide-react";

export default function ComplianceNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-start gap-2 text-xs leading-relaxed text-white/60 ${className}`}>
      <Info className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
      <span>
        Este site é um catálogo de consulta: não realiza vendas, pagamentos ou envios. Armas, munições e demais produtos
        controlados não são vendidos pela internet; sua comercialização segue a legislação brasileira e depende das
        autorizações e da documentação exigidas.
      </span>
    </p>
  );
}
