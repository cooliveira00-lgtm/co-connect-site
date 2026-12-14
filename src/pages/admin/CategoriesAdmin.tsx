import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Plus, Trash2, Loader2, Check, Pencil } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { PageTitle, Empty, confirmDelete } from "@/components/admin/ui";
import type { CategoryRow } from "@/lib/types";

const slugify = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function CategoriesAdmin() {
  const [rows, setRows] = useState<CategoryRow[] | null>(null);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState<{ id: string; name: string; sort_order: string } | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const load = useCallback(() => { supabase!.from("product_categories").select("*").order("sort_order").then(({ data, error }) => { setErr(error?.message ?? null); setRows((data as CategoryRow[]) ?? []); }); }, []);
  useEffect(load, [load]);

  async function add(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const { error } = await supabase!.from("product_categories").insert({ name: name.trim(), slug: slugify(name), sort_order: (rows?.length ?? 0) + 1 });
    if (error) setErr(error.message); else { setName(""); load(); }
  }
  async function save() {
    if (!editing) return;
    const { error } = await supabase!.from("product_categories").update({ name: editing.name.trim(), slug: slugify(editing.name), sort_order: Number(editing.sort_order) || 0 }).eq("id", editing.id);
    if (error) setErr(error.message); else { setEditing(null); load(); }
  }
  async function remove(c: CategoryRow) {
    if (!confirmDelete(`a categoria "${c.name}" (os produtos ficam sem categoria)`)) return;
    const { error } = await supabase!.from("product_categories").delete().eq("id", c.id);
    if (error) setErr(error.message); else load();
  }

  return (
    <>
      <PageTitle title="Categorias de produtos" />
      <form onSubmit={add} className="card mb-5 flex gap-3 p-4">
        <input className="input" placeholder="Nova categoria" value={name} onChange={(e) => setName(e.target.value)} aria-label="Nome da nova categoria" />
        <button className="btn-primary shrink-0"><Plus className="h-4 w-4" /> Adicionar</button>
      </form>
      {err && <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>}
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
