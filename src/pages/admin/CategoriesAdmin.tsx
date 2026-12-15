import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Plus, Trash2, Loader2, Check, Pencil } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { PageTitle, Empty, confirmDelete } from "@/components/admin/ui";
import type { CategoryRow } from "@/lib/types";

const slugify = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type DbError = { code?: string; message: string } | null;
export function categoryErrorMessage(error: DbError): string | null {
  if (!error) return null;
  if (error.code === "23505") return "Já existe uma categoria com esse nome (ou muito parecido).";
  if (error.code === "42501" || /row-level security|permission denied/i.test(error.message)) return "Sem permissão para gerir categorias: esta conta não está registada como administrador. Saia e volte a entrar no painel.";
  if (/JWT|expired/i.test(error.message)) return "A sessão expirou. Saia e volte a entrar no painel.";
  return `Não foi possível guardar: ${error.message}`;
}

/** Cria uma categoria e devolve-a, ou uma mensagem de erro em português. */
export async function createCategory(rawName: string, sortOrder: number): Promise<{ row?: CategoryRow; error?: string }> {
  const name = rawName.trim().replace(/\s+/g, " ");
  if (!name) return { error: "Indique o nome da categoria." };
  const slug = slugify(name);
  if (!slug) return { error: "O nome da categoria tem de ter letras ou números." };
  const { data, error } = await supabase!.from("product_categories").insert({ name, slug, sort_order: sortOrder }).select().single();
  if (error) return { error: categoryErrorMessage(error)! };
  return { row: data as CategoryRow };
}

export default function CategoriesAdmin() {
  const [rows, setRows] = useState<CategoryRow[] | null>(null);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState<{ id: string; name: string; sort_order: string } | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const load = useCallback(() => { supabase!.from("product_categories").select("*").order("sort_order").then(({ data, error }) => { setErr(error?.message ?? null); setRows((data as CategoryRow[]) ?? []); }); }, []);
  useEffect(load, [load]);

  async function add(e: FormEvent) {
    e.preventDefault();
    setErr(null); setOk(null);
    if (!name.trim()) return setErr("Escreva o nome da categoria antes de carregar em Adicionar.");
    setBusy(true);
    const nextOrder = Math.max(0, ...(rows ?? []).map((r) => r.sort_order)) + 1;
    const { row, error } = await createCategory(name, nextOrder);
    setBusy(false);
    if (error) return setErr(error);
    setName(""); setOk(`Categoria "${row!.name}" adicionada.`); load();
  }
  async function save() {
    if (!editing) return;
    const { error } = await supabase!.from("product_categories").update({ name: editing.name.trim(), slug: slugify(editing.name), sort_order: Number(editing.sort_order) || 0 }).eq("id", editing.id);
    if (error) setErr(categoryErrorMessage(error)); else { setEditing(null); load(); }
  }
  async function remove(c: CategoryRow) {
    if (!confirmDelete(`a categoria "${c.name}" (os produtos ficam sem categoria)`)) return;
    const { error } = await supabase!.from("product_categories").delete().eq("id", c.id);
    if (error) setErr(categoryErrorMessage(error)); else load();
  }

  return (
    <>
      <PageTitle title="Categorias de produtos" />
      <form onSubmit={add} className="card mb-5 flex gap-3 p-4">
        <input className="input" placeholder="Nova categoria" value={name} onChange={(e) => setName(e.target.value)} aria-label="Nome da nova categoria" />
        <button type="submit" disabled={busy} className="btn-primary shrink-0">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />} Adicionar</button>
      </form>
      {err && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>}
      {ok && <p role="status" className="mb-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{ok}</p>}
      {rows === null ? <Loader2 className="mx-auto h-6 w-6 animate-spin text-electric" /> : rows.length === 0 ? <Empty>Sem dados disponíveis.</Empty> : (
        <ul className="card divide-y divide-navy-950/5">
          {rows.map((c) => (
            <li key={c.id} className="flex items-center gap-3 px-4 py-3">
              {editing?.id === c.id ? (<>
                <input className="input w-20" type="number" value={editing.sort_order} onChange={(e) => setEditing({ ...editing, sort_order: e.target.value })} aria-label="Ordem" />
                <input className="input" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} aria-label="Nome" />
                <button onClick={save} className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50" aria-label="Guardar"><Check className="h-4 w-4" /></button>
              </>) : (<>
                <span className="w-8 text-xs text-navy-900/50">{c.sort_order}</span>
                <span className="flex-1 font-medium">{c.name}</span>
                <button onClick={() => setEditing({ id: c.id, name: c.name, sort_order: String(c.sort_order) })} className="rounded-lg p-2 hover:bg-mist" aria-label={`Editar ${c.name}`}><Pencil className="h-4 w-4" /></button>
                <button onClick={() => remove(c)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" aria-label={`Eliminar ${c.name}`}><Trash2 className="h-4 w-4" /></button>
              </>)}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
