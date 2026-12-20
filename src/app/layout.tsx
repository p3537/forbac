import type { Metadata, Viewport } from "next";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow/700.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/700-italic.css";
import "@fontsource/barlow-condensed/800-italic.css";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "FORBAC | Loja de Armas — Equipamento, estilo e segurança",
    template: "%s | FORBAC",
  },
  description: siteConfig.description,
  keywords: ["FORBAC", "loja tática", "vestuário tático", "coturno", "acessórios táticos", "proteção auditiva", "relógios"],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "FORBAC",
    title: "FORBAC | Loja de Armas",
    description: siteConfig.description,
    images: [{ url: "/logo/forbac.jpg", width: 630, height: 630, alt: "Logo FORBAC" }],
  },
  twitter: { card: "summary_large_image", images: ["/logo/forbac.jpg"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#conteudo"
          className="sr-only z-50 rounded bg-gold px-4 py-2 font-semibold text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Pular para o conteúdo
        </a>
        <TopBar />
        <Header />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
