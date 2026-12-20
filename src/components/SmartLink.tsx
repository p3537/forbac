import Link from "next/link";
import type { ComponentProps } from "react";
import { isExternal } from "@/lib/contact";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

/** Usa next/link para rotas internas e abre links externos em nova aba. */
export default function SmartLink({ href, children, ...rest }: Props) {
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
