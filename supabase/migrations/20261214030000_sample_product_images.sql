-- Fotografias ilustrativas para alguns produtos-modelo (ficheiros em /public/produtos).
-- Só atualiza produtos-modelo ainda sem fotografia; não mexe em produtos editados no painel.
update public.products p set image_path = v.img
from (values
  ('Câmara de vigilância IP','/produtos/camara-ip.webp'),
  ('Kit videoporteiro','/produtos/videoporteiro.webp'),
  ('Motor para portão de correr','/produtos/motor-portao.webp'),
  ('Cabo de rede e acessórios de cablagem','/produtos/cablagem.webp'),
  ('Switch de rede','/produtos/switch.webp')
) as v(name, img)
where p.name = v.name and p.is_sample and p.image_path is null;
