import { supabase } from "@/lib/supabase";
import type { RequestRow } from "@/lib/types";

export type RequestInsert = Omit<RequestRow, "id" | "created_at" | "status" | "internal_notes">;

export type SubmitResult = { saved: true } | { saved: false; reason: "not_configured" | "error"; message?: string };

/** Guarda o pedido na tabela `requests` (inserção pública permitida apenas por RLS; leitura só para administradores). */
export async function submitRequest(payload: RequestInsert): Promise<SubmitResult> {
  if (!supabase) return { saved: false, reason: "not_configured" };
  const clean = Object.fromEntries(Object.entries(payload).map(([k, v]) => [k, typeof v === "string" ? v.trim() || null : v])) as RequestInsert;
  const { error } = await supabase.from("requests").insert(clean);
  if (error) {
    console.error("[pedido] erro ao guardar:", error.message);
    return { saved: false, reason: "error", message: error.message };
  }
  return { saved: true };
}
