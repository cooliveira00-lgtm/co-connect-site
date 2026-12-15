-- Loja: preço promocional e destaque (definidos no painel) + serviços do briefing do fundador.
-- Idempotente; não apaga dados.

alter table public.products add column if not exists promo_price numeric(14,2) check (promo_price is null or promo_price >= 0);
alter table public.products add column if not exists featured boolean not null default false;

-- A vista pública ganha as duas colunas no fim (o preço promocional só aparece quando o preço é visível).
create or replace view public.products_public as
  select id, created_at, name, description, category_id, image_path,
         case when show_price then price else null end as price, show_price, availability, active,
         case when show_price then promo_price else null end as promo_price, featured
  from public.products where active;
revoke all on public.products_public from public;
grant select on public.products_public to anon, authenticated;

-- Serviços: "Informática e redes" passa a "Redes e infraestrutura" (mesmo endereço) e entram dois serviços novos.
update public.services set
  title = 'Redes e infraestrutura',
  short = 'Redes estruturadas, Wi-Fi empresarial, routers, switches e servidores.',
  description = 'Instalação e configuração de redes para escritórios e empresas, da cablagem à configuração dos equipamentos.',
  solutions = array['Instalação de redes estruturadas','Configuração de routers e switches','Redes Wi-Fi empresariais','VLANs e segmentação de redes','Redes cliente-servidor','Configuração e administração de servidores']
where slug = 'informatica-e-redes' and title = 'Informática e redes';

insert into public.services (slug, number, title, short, description, solutions, image_alt, sort_order) values
('informatica-e-assistencia-tecnica','04','Informática e assistência técnica',
 'Manutenção, reparação e configuração de computadores e impressoras.',
 'Assistência a computadores, impressoras e sistemas, para particulares e empresas.',
 array['Manutenção de computadores','Instalação e configuração de sistemas','Reparação e diagnóstico','Configuração de impressoras','Suporte técnico empresarial'],
 'Ilustração de computador portátil com ferramenta de manutenção', 4),
('servidores-e-sistemas-empresariais','06','Servidores e sistemas empresariais',
 'Windows Server, Active Directory, permissões e cópias de segurança.',
 'Instalação e administração de servidores e da infraestrutura informática das empresas.',
 array['Windows Server','Administração de utilizadores e permissões','Active Directory','Gestão de infraestrutura informática','Consultoria tecnológica','Backup e recuperação de dados'],
 'Ilustração de bastidor de servidores', 6)
on conflict (slug) do nothing;

-- Ordem e numeração dos serviços.
update public.services s set number = v.num, sort_order = v.ord
from (values
  ('cameras-de-vigilancia-cctv','01',1), ('controlo-de-acessos','02',2), ('seguranca-perimetral','03',3),
  ('informatica-e-assistencia-tecnica','04',4), ('informatica-e-redes','05',5), ('servidores-e-sistemas-empresariais','06',6),
  ('solucoes-em-ups','07',7), ('consultoria-e-suporte-tecnico','08',8), ('criacao-de-websites','09',9), ('gestao-de-trafego','10',10)
) as v(slug, num, ord)
where s.slug = v.slug;
