import { useEffect, useState } from "react";
import { SERVICES, type Service } from "@/data/services";
import { supabase, publicMediaUrl } from "./supabase";
import type { ServiceRow } from "./types";

/**
 * Serviços do site. Usa o conteúdo base (SERVICES) e aplica as edições feitas no painel
 * (tabela `services`): textos, fotografias, ordem e ativação. Serviços desativados ficam ocultos.
 */
export function useServices(): { services: Service[]; loading: boolean } {
  const [rows, setRows] = useState<ServiceRow[] | null>(null);
  const [loading, setLoading] = useState(Boolean(supabase));

  useEffect(() => {
    if (!supabase) return;
    let alive = true;
    supabase.from("services").select("*").order("sort_order").then(({ data }) => {
      if (!alive) return;
      setRows((data as ServiceRow[] | null) ?? null);
      setLoading(false);
    });
    return () => { alive = false; };
  }, []);

  if (!rows || rows.length === 0) return { services: SERVICES, loading };

  const base = new Map(SERVICES.map((s) => [s.slug, s]));
  const services: Service[] = rows.filter((r) => r.active).map((r) => {
    const b = base.get(r.slug);
    return {
      slug: r.slug,
      number: r.number || b?.number || "",
      title: r.title,
      short: r.short,
      description: r.description,
      solutions: r.solutions?.length ? r.solutions : b?.solutions ?? [],
      image: publicMediaUrl(r.image_path) ?? b?.image ?? "",
      image_alt: r.image_alt ?? b?.image_alt ?? r.title,
      icon: b?.icon ?? "support",
      sort_order: r.sort_order,
    };
  });
  return { services, loading };
}
