-- =====================================================================
-- C.O CONNECT – website institucional
-- Esquema, políticas RLS, Storage e conteúdo base (serviços e categorias).
-- Executar uma vez no SQL Editor do Supabase (ou `supabase db push`).
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- Administradores ----------
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

-- Função usada pelas políticas: true se o utilizador autenticado for administrador.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists "admins: leitura própria" on public.admins;
create policy "admins: leitura própria" on public.admins
  for select to authenticated using (user_id = auth.uid() or public.is_admin());
-- Sem políticas de insert/update/delete: a lista de administradores só é gerida no SQL Editor.

-- ---------- updated_at ----------
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ---------- Pedidos (orçamento, contrato, contacto) ----------
create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  kind text not null check (kind in ('orcamento','contrato','contacto')),
  full_name text not null check (char_length(full_name) between 2 and 120),
  company_name text check (char_length(company_name) <= 120),
  phone text not null check (char_length(phone) between 6 and 30),
  email text check (email is null or (char_length(email) <= 160 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')),
  province text check (char_length(province) <= 60),
  location text check (char_length(location) <= 160),
  service text check (char_length(service) <= 120),
  client_type text check (client_type is null or client_type in ('Particular','Empresa')),
  computers_count text check (char_length(computers_count) <= 40),
  services_needed text[] check (services_needed is null or cardinality(services_needed) <= 20),
  message text not null check (char_length(message) between 1 and 3000),
  status text not null default 'pendente' check (status in ('pendente','em_analise','concluido','cancelado')),
  internal_notes text check (char_length(internal_notes) <= 5000)
);
create index if not exists requests_created_idx on public.requests (created_at desc);
create index if not exists requests_status_idx on public.requests (status);
drop trigger if exists requests_touch on public.requests;
create trigger requests_touch before update on public.requests for each row execute function public.touch_updated_at();
alter table public.requests enable row level security;

drop policy if exists "requests: público pode submeter" on public.requests;
create policy "requests: público pode submeter" on public.requests
  for insert to anon, authenticated
  with check (status = 'pendente' and internal_notes is null);
drop policy if exists "requests: admin lê" on public.requests;
create policy "requests: admin lê" on public.requests for select to authenticated using (public.is_admin());
drop policy if exists "requests: admin altera" on public.requests;
create policy "requests: admin altera" on public.requests for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "requests: admin elimina" on public.requests;
create policy "requests: admin elimina" on public.requests for delete to authenticated using (public.is_admin());

-- ---------- Serviços ----------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  number text not null default '',
  title text not null,
  short text not null,
  description text not null,
  solutions text[] not null default '{}',
  image_path text,
  image_alt text,
  sort_order int not null default 0,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);
drop trigger if exists services_touch on public.services;
create trigger services_touch before update on public.services for each row execute function public.touch_updated_at();
alter table public.services enable row level security;
drop policy if exists "services: leitura pública" on public.services;
create policy "services: leitura pública" on public.services for select to anon, authenticated using (active or public.is_admin());
drop policy if exists "services: admin gere" on public.services;
create policy "services: admin gere" on public.services for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------- Categorias e produtos ----------
create table if not exists public.product_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  sort_order int not null default 0
);
alter table public.product_categories enable row level security;
drop policy if exists "categories: leitura pública" on public.product_categories;
create policy "categories: leitura pública" on public.product_categories for select to anon, authenticated using (true);
drop policy if exists "categories: admin gere" on public.product_categories;
create policy "categories: admin gere" on public.product_categories for all to authenticated using (public.is_admin()) with check (public.is_admin());

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 160),
  description text,
  category_id uuid references public.product_categories(id) on delete set null,
  image_path text,
  price numeric(14,2) check (price is null or price >= 0),
  show_price boolean not null default false,
  availability text not null default 'consultar' check (availability in ('consultar','disponivel','sob_encomenda','indisponivel')),
  active boolean not null default true,
  is_sample boolean not null default false
);
alter table public.products add column if not exists is_sample boolean not null default false;
drop trigger if exists products_touch on public.products;
create trigger products_touch before update on public.products for each row execute function public.touch_updated_at();
alter table public.products enable row level security;
drop policy if exists "products: admin gere" on public.products;
create policy "products: admin gere" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- O público NÃO lê a tabela products (só administradores). Lê esta vista, que mostra apenas
-- produtos ativos e esconde o preço quando show_price = false. (Vista com os direitos do dono, de propósito.)
create or replace view public.products_public as
  select id, created_at, name, description, category_id, image_path,
         case when show_price then price else null end as price, show_price, availability, active
  from public.products where active;
revoke all on public.products_public from public;
grant select on public.products_public to anon, authenticated;

-- ---------- Projetos ----------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  title text not null,
  service_type text not null,
  description text,
  images text[] not null default '{}',
  published boolean not null default false,
  sort_order int not null default 0
);
drop trigger if exists projects_touch on public.projects;
create trigger projects_touch before update on public.projects for each row execute function public.touch_updated_at();
alter table public.projects enable row level security;
drop policy if exists "projects: leitura pública" on public.projects;
create policy "projects: leitura pública" on public.projects for select to anon, authenticated using (published or public.is_admin());
drop policy if exists "projects: admin gere" on public.projects;
create policy "projects: admin gere" on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------- Definições do site ----------
create table if not exists public.site_settings (
  key text primary key check (key in ('business_hours','map_embed_url')),
  value text not null default ''
);
alter table public.site_settings enable row level security;
drop policy if exists "settings: leitura pública" on public.site_settings;
create policy "settings: leitura pública" on public.site_settings for select to anon, authenticated using (true);
drop policy if exists "settings: admin gere" on public.site_settings;
create policy "settings: admin gere" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------- Storage: bucket público "media" (escrita só para administradores) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "media: admin carrega" on storage.objects;
create policy "media: admin carrega" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media: admin altera" on storage.objects;
create policy "media: admin altera" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
drop policy if exists "media: admin elimina" on storage.objects;
create policy "media: admin elimina" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());
-- A leitura é pública por o bucket ser público (URLs diretas); não é preciso política de listagem.

-- ---------- Conteúdo base ----------
insert into public.services (slug, number, title, short, description, solutions, image_alt, sort_order) values
('cameras-de-vigilancia-cctv','01','Câmaras de vigilância (CCTV)','Videovigilância para residências, empresas, lojas, armazéns e condomínios.','Instalação, configuração e manutenção de sistemas de videovigilância para residências, empresas, lojas, armazéns e condomínios.', array['Câmaras IP e analógicas','Sistemas DVR e NVR','Câmaras com visão noturna','Monitorização remota pelo smartphone','Gravação e armazenamento de imagens','Manutenção e atualização de sistemas existentes'],'Técnico a instalar uma câmara de vigilância numa fachada comercial',1),
('controlo-de-acessos','02','Controlo de acessos','Sistemas inteligentes para controlar entradas e saídas.','Implementação de sistemas inteligentes para controlar e monitorizar entradas e saídas de pessoas.', array['Leitores biométricos','Controlo por cartão','Fechaduras eletrónicas','Videoporteiros','Sistemas de reconhecimento e identificação','Controlo de acessos empresarial'],'Leitor biométrico instalado à entrada de um escritório',2),
('seguranca-perimetral','03','Segurança perimetral','Cercas elétricas, portões automáticos e deteção perimetral.','Soluções de proteção perimetral para aumentar a segurança de residências, empresas, armazéns e condomínios.', array['Cercas elétricas','Portões automáticos','Motores para portões','Sistemas de deteção perimetral','Automatização de entradas','Manutenção e assistência técnica'],'Muro com cerca elétrica e portão automatizado numa propriedade',3),
('informatica-e-redes','04','Informática e redes','Redes LAN e Wi-Fi, cablagem estruturada e servidores.','Implementação, gestão e manutenção de infraestruturas informáticas para garantir conectividade e produtividade.', array['Instalação e configuração de redes LAN','Redes Wi-Fi empresariais','Cablagem estruturada','Configuração de routers e switches','Servidores e sistemas informáticos','Manutenção de computadores','Gestão de redes corporativas'],'Técnico a organizar um bastidor de rede com switches e cabos estruturados',4),
('solucoes-em-ups','05','Soluções em UPS','Alimentação ininterrupta para proteger equipamentos e operações.','Proteção dos equipamentos e continuidade das operações através de sistemas de alimentação ininterrupta.', array['Fornecimento de UPS','Instalação e configuração','Proteção de servidores','Sistemas de backup energético','Manutenção e substituição de baterias'],'Equipamentos UPS profissionais instalados numa sala técnica',5),
('criacao-de-websites','06','Criação de websites','Websites modernos para empresas, lojas e empreendedores.','Desenvolvimento de websites modernos e profissionais para empresas, lojas e empreendedores que pretendem fortalecer a sua presença digital.', array['Websites institucionais','Websites empresariais','Lojas online','Landing pages','Catálogos digitais','Integração com WhatsApp','Design responsivo'],'Computador a apresentar um website empresarial profissional',6),
('consultoria-e-suporte-tecnico','07','Consultoria e suporte técnico','Diagnóstico, planeamento e acompanhamento tecnológico.','Acompanhamento especializado para empresas que precisam de melhorar a sua infraestrutura tecnológica.', array['Consultoria informática','Diagnóstico técnico','Planeamento de infraestrutura','Assistência remota','Manutenção preventiva e corretiva','Acompanhamento tecnológico'],'Profissionais de informática a analisar a infraestrutura de uma empresa',7)
on conflict (slug) do nothing;

insert into public.product_categories (name, slug, sort_order) values
('Câmaras de vigilância','cameras-de-vigilancia',1),('Gravadores DVR e NVR','gravadores-dvr-e-nvr',2),
('Equipamentos de controlo de acessos','equipamentos-de-controlo-de-acessos',3),('Videoporteiros','videoporteiros',4),
('Motores para portões','motores-para-portoes',5),('Equipamentos de redes','equipamentos-de-redes',6),
('Routers e switches','routers-e-switches',7),('Computadores e periféricos','computadores-e-perifericos',8),
('UPS e baterias','ups-e-baterias',9),('Acessórios informáticos','acessorios-informaticos',10)
on conflict (slug) do nothing;

insert into public.site_settings (key, value) values ('business_hours',''),('map_embed_url','')
on conflict (key) do nothing;

-- Produtos-modelo da loja (sem marca, preço ou características): editar ou eliminar no painel.
insert into public.products (name, description, category_id, availability, is_sample)
select v.name, v.description, c.id, 'consultar', true
from (values
  ('Câmara de vigilância IP','Câmara IP para interior ou exterior. Consulte os modelos disponíveis.','cameras-de-vigilancia'),
  ('Câmara com visão noturna','Câmara para vigilância com pouca luz. Consulte os modelos disponíveis.','cameras-de-vigilancia'),
  ('Gravador NVR','Gravador para sistemas de câmaras IP.','gravadores-dvr-e-nvr'),
  ('Gravador DVR','Gravador para sistemas de câmaras analógicas.','gravadores-dvr-e-nvr'),
  ('Leitor biométrico','Controlo de entradas por impressão digital ou cartão.','equipamentos-de-controlo-de-acessos'),
  ('Kit videoporteiro','Videoporteiro para residências e escritórios.','videoporteiros'),
  ('Motor para portão de correr','Automatização de portões de correr.','motores-para-portoes'),
  ('Cabo de rede e acessórios de cablagem','Material para cablagem estruturada.','equipamentos-de-redes'),
  ('Switch de rede','Switch para redes de escritório e empresariais.','routers-e-switches'),
  ('Router Wi-Fi','Router para redes domésticas e empresariais.','routers-e-switches'),
  ('Computador de secretária','Computadores para escritório. Consulte configurações.','computadores-e-perifericos'),
  ('UPS para escritório','Proteção de computadores e equipamentos contra cortes de energia.','ups-e-baterias'),
  ('Baterias para UPS','Substituição de baterias de UPS.','ups-e-baterias'),
  ('Teclado e rato','Acessórios para computador.','acessorios-informaticos')
) as v(name, description, cat_slug)
join public.product_categories c on c.slug = v.cat_slug
where not exists (select 1 from public.products p where p.name = v.name);
