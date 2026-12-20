# FORBAC — Site oficial

Catálogo digital da FORBAC, com atendimento por consulta. Não tem carrinho, pagamento nem venda online.

- **Site no ar:** https://forbac.vercel.app
- **Código:** https://github.com/p3537/forbac (privado)
- **Hospedagem:** Vercel, projeto `forbac`. Cada envio para a branch `main` publica o site sozinho.

## Tecnologias

Next.js 16 (App Router), TypeScript, Tailwind CSS 4 e Lucide React. As fontes Barlow e Barlow Condensed ficam no próprio site.

## Como rodar no computador

Requisito: Node.js 20.9 ou mais novo.

```bash
npm install
npm run dev      # abre em http://localhost:3000
npm run lint     # verifica o código
npm run build    # testa a versão de produção
```

## Onde mudar cada coisa

| O que | Arquivo |
| --- | --- |
| WhatsApp, Instagram, e-mail e endereço do site | `src/config/site.ts` |
| Produtos: nome, descrição, foto, preço, selo e tamanhos | `src/data/products.ts` |
| Grades de tamanho (P a GG, 37 a 42) | `SIZES` em `src/data/products.ts` |
| Categorias | `src/data/categories.ts` |
| Cores e fontes | `src/app/globals.css` |
| Mensagem que vai para o WhatsApp | `productMessage` em `src/lib/contact.ts` |
| Logo | `public/logo/` |
| Fotos de produtos e categorias | `public/images/` |

### Contatos

Em `src/config/site.ts`:

```ts
contacts: {
  whatsapp: "5585999999999", // DDI + DDD + número, só números
  instagram: "forbac",       // sem @
  email: "",
},
```

Enquanto esses campos estiverem vazios, os botões mostram "em breve" ou levam para a página de Contato.

### Adicionar um produto

1. Coloque a foto em `public/images/produtos/` (JPG de até uns 50 KB).
2. Em `src/data/products.ts`, adicione um item:

```ts
{
  id: "mochila-tatica",                 // vira o endereço /produto/mochila-tatica
  name: "Mochila Tática",
  description: "Mochila com compartimentos modulares.",
  category: "calcados-e-bolsas",
  image: "/images/produtos/mochila-tatica.jpg",
  price: 249.9,                         // opcional; sem preço aparece "Consulte o valor"
  sizes: SIZES.roupa,                   // opcional: SIZES.roupa ou SIZES.calcado
  featured: true,                       // opcional: aparece em Produtos em Destaque
  badge: "Destaque",                    // opcional: selo na foto
},
```

## Estrutura

```
src/
  app/
    page.tsx               Início (banner, benefícios, destaques, Sobre)
    catalogo/page.tsx      Catálogo com pesquisa e filtro por categoria
    produto/[id]/page.tsx  Página de cada produto (foto para a prévia do WhatsApp)
    sobre/page.tsx         Sobre Nós
    contato/page.tsx       Contato
    layout.tsx             Estrutura geral, SEO e fontes
    sitemap.ts, robots.ts  SEO
  components/              Cabeçalho, menu, aba dos 3 pontos, cards, rodapé etc.
  config/site.ts           Configuração central
  data/                    Produtos e categorias
  lib/contact.ts           Links e mensagens do WhatsApp e Instagram
public/                    Logo e imagens
```

## Publicar alterações

```bash
git add .
git commit -m "Descrição da mudança"
git push
```

A Vercel publica sozinha em 1 a 2 minutos.

## Conformidade

O site é só um catálogo de consulta. Armas, munições e produtos controlados não são vendidos pela internet. A comercialização segue a legislação brasileira e depende das autorizações e da documentação exigidas.
