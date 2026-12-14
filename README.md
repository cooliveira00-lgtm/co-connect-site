# Website institucional C.O CONNECT – Comércio & Serviços

Website institucional (Angola) com painel administrativo. **React + TypeScript + Tailwind CSS + Supabase**, criado com Vite.

> Tecnologia que protege o que mais importa.

## Páginas

| Rota | Conteúdo |
|---|---|
| `/` | Início: hero, faixa de serviços, sobre, serviços, contratos, porquê escolher, pedido de orçamento |
| `/sobre` | Sobre nós, missão, pilares |
| `/servicos` e `/servicos/:slug` | 7 serviços, cada um com página de detalhe e mensagem de WhatsApp própria |
| `/assistencia-tecnica` | Contratos de assistência + formulário para empresas |
| `/produtos` | Catálogo com filtros por categoria e pesquisa (dados do painel) |
| `/projetos` | Galeria de projetos reais (dados do painel) |
| `/contactos` | Contactos, horário e mapa editáveis, formulário de orçamento e de contacto |
| `/privacidade`, `/termos`, `/cookies` | Páginas legais |
| `/admin` | Painel administrativo protegido |

## Desenvolvimento

```sh
npm install
cp .env.example .env    # preencher com os dados do Supabase
npm run dev             # http://localhost:5173
npm test                # testes unitários
npm run build           # gera dist/
```

Sem `.env` o site funciona, mas os formulários não guardam pedidos: mostram um aviso e encaminham para o WhatsApp.

## Configuração do Supabase (obrigatória para formulários e painel)

1. Criar um projeto em <https://supabase.com> (região recomendada: a mais próxima de Angola, ex. `eu-west`).
2. **SQL Editor** → colar e executar `supabase/migrations/20261214000000_init_site.sql`.
   Cria tabelas, políticas RLS, o bucket de imagens `media` e o conteúdo base (7 serviços e 10 categorias). Pode ser executado de novo sem duplicar dados.
3. **Project Settings → API**: copiar `Project URL` e a chave `anon`/`publishable` para o `.env`:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
   Nunca usar a chave `service_role` no site.
4. **Authentication → Users → Add user**: criar o utilizador do administrador (email + palavra-passe forte).
5. Dar permissão de administrador (SQL Editor):
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'EMAIL_DO_ADMINISTRADOR';
   ```
6. **Authentication → URL Configuration**: em *Site URL* e *Redirect URLs* adicionar o domínio final (ex. `https://coconnect.com/admin`) para a recuperação de palavra-passe funcionar.
7. Recomendado: **Authentication → Sign In / Providers → Email** desativar "Allow new users to sign up" (os administradores são criados manualmente).

### Segurança (RLS)

| Tabela | Público (anon) | Administrador |
|---|---|---|
| `requests` | só **inserir** (estado forçado a `pendente`, sem notas) | ler, alterar, eliminar |
| `services`, `product_categories`, `site_settings` | ler | gerir |
| `products` | **sem acesso**; lê a vista `products_public` (só ativos; preço só se `show_price`) | gerir |
| `projects` | ler só os publicados | gerir |
| `admins` | sem acesso | gerido apenas no SQL Editor |
| Storage `media` | ler (bucket público) | carregar, alterar, eliminar (JPG/PNG/WebP/AVIF, máx. 5 MB) |

## Publicação

Qualquer alojamento de sites estáticos serve (Vercel, Netlify, Cloudflare Pages). Comando de build `npm run build`, pasta `dist`. As variáveis `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` e `VITE_SITE_URL` têm de ser definidas no alojamento. `vercel.json` e `public/_redirects` já tratam das rotas da aplicação.

## O que ainda depende da C.O CONNECT

- **Logótipo oficial**: colocar o ficheiro em `public/brand/logo.png` e definir `logoSrc: "/brand/logo.png"` em `src/lib/site.ts`. Até lá aparece apenas o nome em texto.
- **Domínio**: o SEO usa `https://coconnect.com` (`VITE_SITE_URL`, `public/robots.txt`, `public/sitemap.xml`, `index.html`). Atualizar se o domínio final for outro.
- **Horário de atendimento** e **mapa**: no painel → Definições.
- **Produtos e projetos reais**: no painel (nada foi inventado; as páginas mostram estados "em preparação" enquanto vazias).
- **Fotografias**: as atuais vieram do projeto anterior do site (repositório `c.o-connect`). Podem ser substituídas por fotografias reais no painel → Serviços.
