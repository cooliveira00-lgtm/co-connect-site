-- Novo serviço confirmado pelo fundador: Gestão de tráfego (idempotente).
insert into public.services (slug, number, title, short, description, solutions, image_alt, sort_order)
values (
  'gestao-de-trafego', '08', 'Gestão de tráfego',
  'Anúncios pagos nas redes sociais e na internet para chegar a mais clientes.',
  'Planeamento e gestão de campanhas de anúncios pagos para dar mais visibilidade à sua empresa e levar clientes até ao seu WhatsApp, website ou loja.',
  array['Campanhas no Facebook e Instagram','Anúncios no TikTok e no Google','Definição do público-alvo','Criação e otimização de anúncios','Ligação dos anúncios ao WhatsApp','Acompanhamento e relatório das campanhas'],
  'Gráfico de crescimento a ilustrar a gestão de campanhas de anúncios', 8
)
on conflict (slug) do nothing;
