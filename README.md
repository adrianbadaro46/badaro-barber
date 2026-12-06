# Badaro Barber

Landing page premium para a **Badaro Barber**, com identidade urbana em preto, branco e amarelo, animações de entrada, galeria, mapa e agendamento via WhatsApp.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript** estrito
- **Tailwind CSS 4** com tokens de marca centralizados
- **Motion** para animações/parallax, respeitando `prefers-reduced-motion`
- SEO: metadata, canonical, Open Graph/Twitter, JSON-LD (`HairSalon`), `sitemap.xml`, `robots.txt`, manifest e imagem OG dinâmica
- Fontes self-hosted (Anton + Manrope)
- Docker multi-stage com runtime non-root e healthcheck

## Requisitos

- Node.js **22+** (veja `.nvmrc` / `.node-version`)
- npm 10+
- Docker + Docker Compose (opcional)

## Rodando localmente

```bash
npm install
cp .env.example .env.local   # ajuste NEXT_PUBLIC_SITE_URL se necessário
npm run dev
```

Acesse <http://localhost:3000>.

## Configuração central

Quase todo o conteúdo editável está em **`src/config/site.ts`**:

| Campo | O que altera |
| --- | --- |
| `name`, `shortName`, `monogram`, `tagline` | Nome e assinatura |
| `description`, `url`, `locale` | SEO, metadata e canonical |
| `whatsapp.number/display/url/message` | Número e mensagem do WhatsApp |
| `instagram.handle/url` | Perfil do Instagram |
| `address.*` | Endereço, referência, links e embed do Google Maps |
| `hours` | Horário de funcionamento |
| `services` | Serviços, descrições, preços, duração e destaque |
| `gallery` | Itens da galeria |
| `images` | Hero e imagens da seção Sobre |
| `socials` | Cards de contato e ícones do rodapé |
| `colors` | Cores oficiais da marca |

As cores também vivem em `src/app/globals.css` (`--color-brand`, `--color-ink`, etc.). Mantenha os dois em sincronia ao trocar a paleta.

### WhatsApp

O agendamento abre `https://wa.me/<numero>?text=<mensagem>` (sem banco de dados). Para trocar o número, edite `WHATSAPP_NUMBER` em `src/config/site.ts`. Mensagens por serviço ficam em `src/lib/whatsapp.ts`.

## Imagens

Coloque as fotos em `public/images/` e ajuste `alt`/dimensões em `src/config/site.ts` quando necessário.

| Arquivo | Uso | Proporção sugerida |
| --- | --- | --- |
| `image-fade-7.jpeg` | Hero | 2:3 |
| `about-interior.jpg` | Sobre (principal) | 3:2 |
| `about-at-work.jpg` | Sobre (secundária) | 2:3 |
| `image-fade-*.jpeg` | Galeria | 2:3 / 3:2 (conforme item) |

## Deploy no Cloudflare Pages (recomendado para este projeto)

O projeto está preparado para **export estático** no Cloudflare Pages.

### Configuração no painel do Cloudflare Pages

- **Framework preset:** Next.js (Static HTML Export) / None
- **Build command:** `npm run pages:build`
- **Build output directory:** `out`
- **Node version:** `22` (já definido em `.nvmrc` / `.node-version`)
- **Environment variable (Production & Preview):**
  - `NEXT_PUBLIC_SITE_URL=https://seu-dominio.com` (URL pública final)

> `npm run pages:build` usa `STATIC_EXPORT=1 next build`, que gera `out/` com HTML estático.

### Arquivos específicos para Cloudflare

- `public/_headers` — headers de segurança e cache (aplicados no Cloudflare Pages)
- `public/_redirects` — redirects/rewrites simples (se precisar)
- `next.config.ts` — alterna automaticamente:
  - `STATIC_EXPORT=1`/`CF_PAGES=1` => `output: "export"` (Cloudflare Pages)
  - padrão => `output: "standalone"` (Docker/Node)

### Observação importante (static export)

No modo estático, recursos que dependem de servidor Node em runtime não são usados. Este projeto já foi ajustado para isso (sem `headers()` do Next no modo export; headers vão em `public/_headers`).

## Docker / Node (alternativa)

### Desenvolvimento

```bash
docker compose up --build
```

### Produção (Node standalone)

```bash
npm run build
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
node .next/standalone/server.js
```

### Produção (Docker)

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://seudominio.com -t badaro-barber:latest .
docker run --rm -p 3000:3000 badaro-barber:latest
```

> `NEXT_PUBLIC_SITE_URL` é embutida no build (metadata/canonical/OG/sitemap).

## Scripts

```bash
npm run dev             # desenvolvimento
npm run lint            # eslint
npm run typecheck       # TypeScript
npm run build           # build standalone (Docker/Node)
npm run pages:build     # build estático para Cloudflare Pages (gera out/)
npm run start           # next start (não é o modo recomendado com standalone)
```

## Checklist antes de publicar

- [ ] Confirmar `NEXT_PUBLIC_SITE_URL` com o domínio final
- [ ] Revisar serviços, preços, horários e endereço em `src/config/site.ts`
- [ ] Confirmar número do WhatsApp e links sociais
- [ ] Substituir fotos por imagens reais (e revisar `alt`)
- [ ] Revisar JSON-LD em `src/app/layout.tsx` se mudar dados de negócio
- [ ] Fazer deploy no Cloudflare Pages com `npm run pages:build` e output `out`
