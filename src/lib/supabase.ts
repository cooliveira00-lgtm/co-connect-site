import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/** true quando as variáveis do Supabase estão configuradas. */
export const supabaseReady = Boolean(url && anonKey);

/** Cliente com a chave pública (anon). A segurança dos dados é garantida pelas políticas RLS. */
export const supabase: SupabaseClient | null = supabaseReady ? createClient(url!, anonKey!) : null;

export const MEDIA_BUCKET = "media";

export function publicMediaUrl(path?: string | null): string | null {
  if (!path) return null;
  if (/^https?:\/\//.test(path) || path.startsWith("/")) return path;
  if (!supabase) return null;
  return supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}
