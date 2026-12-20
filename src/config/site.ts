/**
 * Configuração central da FORBAC.
 *
 * Preencha os contatos oficiais abaixo. Enquanto estiverem vazios,
 * os botões de consulta levam para a página de Contato.
 *
 * whatsapp: somente números, com DDI e DDD. Ex.: "5585999999999"
 * instagram: somente o usuário, sem @. Ex.: "forbac"
 */
export const siteConfig = {
  name: "FORBAC",
  tagline: "Loja de Armas",
  slogan: "Equipamento, estilo e segurança em um só lugar.",
  description:
    "FORBAC: catálogo de vestuário, calçados, proteção, acessórios táticos e relógios, com atendimento por consulta.",
  url: "https://forbac.vercel.app",
  contacts: {
    whatsapp: "",
    instagram: "",
    email: "",
  },
  /**
   * Localização da loja (botão "Nossa localização" do menu dos 3 pontinhos).
   * address: endereço que aparece no menu. Ex.: "Rua Exemplo, 123 — Fortaleza/CE"
   * mapsUrl: link do Google Maps da loja (opcional). Sem ele, o link é montado pelo endereço.
   * Enquanto os dois estiverem vazios, o botão mostra "em breve".
   */
  location: {
    address: "",
    mapsUrl: "",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Início" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/sobre", label: "Sobre Nós" },
  { href: "/contato", label: "Contato" },
] as const;
