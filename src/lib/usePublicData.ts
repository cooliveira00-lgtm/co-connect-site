import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { SAMPLE_PRODUCT_ROWS } from "@/data/sampleProducts";
import type { CategoryRow, ProductRow, ProjectRow, SettingsRow } from "./types";

type State<T> = { data: T; loading: boolean; error: string | null };

function useQuery<T>(run: () => PromiseLike<{ data: unknown; error: { message: string } | null }> | null, initial: T, deps: unknown[] = []): State<T> {
  const [state, setState] = useState<State<T>>({ data: initial, loading: Boolean(supabase), error: null });
  useEffect(() => {
    const p = run();
    if (!p) { setState({ data: initial, loading: false, error: null }); return; }
    let alive = true;
    p.then(({ data, error }) => { if (alive) setState({ data: (data as T) ?? initial, loading: false, error: error?.message ?? null }); });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}

/** Produtos da loja. Sem Supabase configurado (pré-visualização), mostra os produtos-modelo. */
export const usePublicProducts = () =>
  useQuery<ProductRow[]>(() => supabase?.from("products_public").select("*").order("created_at", { ascending: true }) ?? null, supabase ? [] : SAMPLE_PRODUCT_ROWS);

export const useCategories = () =>
  useQuery<CategoryRow[]>(() => supabase?.from("product_categories").select("*").order("sort_order") ?? null, []);

export const usePublicProjects = () =>
  useQuery<ProjectRow[]>(() => supabase?.from("projects").select("*").eq("published", true).order("sort_order").order("created_at", { ascending: false }) ?? null, []);

/** Definições editáveis no painel (ex.: horário de atendimento, mapa). */
export function useSettings(): Record<string, string> {
  const { data } = useQuery<SettingsRow[]>(() => supabase?.from("site_settings").select("key,value") ?? null, []);
  return Object.fromEntries(data.map((r) => [r.key, r.value]));
}
