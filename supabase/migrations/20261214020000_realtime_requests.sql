-- Avisos em tempo real no painel: publica a tabela de pedidos no Supabase Realtime.
-- O Realtime aplica as políticas RLS, por isso só administradores recebem os pedidos.
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'requests') then
    execute 'alter publication supabase_realtime add table public.requests';
  end if;
end $$;
