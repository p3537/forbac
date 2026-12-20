"use client";

import { useId, useState } from "react";
import { productMessage, whatsappHref } from "@/lib/contact";
import SmartLink from "./SmartLink";
import { WhatsAppIcon } from "./icons";

type Props = { productId: string; productName: string; sizes?: readonly string[] };

/** Escolha de tamanho (quando houver) e botão de consulta com o tamanho na mensagem. */
export default function ProductConsult({ productId, productName, sizes }: Props) {
  const [size, setSize] = useState<string>("");
  const [warn, setWarn] = useState(false);
  const groupId = useId();
  const needsSize = !!sizes?.length;

  return (
    <div className="mt-auto flex w-full flex-col items-center gap-2 pt-1">
      {needsSize && (
        <div className="w-full">
          <p id={groupId} className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/70">
            Tamanho{size ? `: ${size}` : ""}
          </p>
          <div role="radiogroup" aria-labelledby={groupId} className="flex flex-wrap justify-center gap-1.5">
            {sizes!.map((s) => {
              const active = s === size;
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => {
                    setSize(s);
                    setWarn(false);
                  }}
                  className={`h-8 min-w-8 rounded-md border px-1.5 text-sm font-semibold transition ${
                    active
                      ? "border-gold bg-gold text-black"
                      : "border-white/30 text-white hover:border-gold hover:text-gold"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
          {warn && (
            <p role="alert" className="mt-1.5 text-xs font-semibold text-gold">
              Escolha um tamanho para consultar.
            </p>
          )}
        </div>
      )}
      <SmartLink
        href={whatsappHref(productMessage(productName, size || undefined, productId))}
        onClick={(e) => {
          if (needsSize && !size) {
            e.preventDefault();
            setWarn(true);
          }
        }}
        className="inline-flex w-full max-w-40 items-center justify-center gap-2 rounded-md bg-gold px-2 py-1.5 font-semibold text-black transition hover:bg-white"
        aria-label={`Consultar ${productName}${size ? `, tamanho ${size}` : ""}`}
      >
        <WhatsAppIcon className="size-4" /> Consultar
      </SmartLink>
    </div>
  );
}
