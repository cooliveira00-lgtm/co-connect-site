import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2, Loader2, Package, Search } from "lucide-react";
import { supabase, publicMediaUrl } from "@/lib/supabase";
import { Modal, PageTitle, Empty, Toggle, SaveBar, ImagePicker, uploadMedia, removeMedia, confirmDelete } from "@/components/admin/ui";
import { AVAILABILITY_LABEL, type CategoryRow, type ProductRow } from "@/lib/types";
import { formatKz } from "@/pages/Products";
import { createCategory } from "./CategoriesAdmin";

export default function ProductsAdmin() {
  const [rows, setRows] = useState<ProductRow[] | null>(null);
  const [cats, setCats] = useState<CategoryRow[]>([]);
  const [edit, setEdit] = useState<Partial<ProductRow> | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [q, setQ] = useState(""); const [cat, setCat] = useState("all");

  const load = useCallback(() => {
    supabase!.from("products").select("*").order("created_at", { ascending: false }).then(({ data, error }) => { setErr(error?.message ?? null); setRows((data as ProductRow[]) ?? []); });
    supabase!.from("product_categories").select("*").order("sort_order").then(({ data }) => setCats((data as CategoryRow[]) ?? []));
  }, []);
  useEffect(load, [load]);
  const catName = useMemo(() => new Map(cats.map((c) => [c.id, c.name])), [cats]);
  const list = (rows ?? []).filter((p) => (cat === "all" || p.category_id === cat) && (!q.trim() || p.name.toLowerCase().includes(q.trim().toLowerCase())));

  async function remove(p: ProductRow) {
    if (!confirmDelete(`o produto "${p.name}"`)) return;
    const { error } = await supabase!.from("products").delete().eq("id", p.id);
    if (error) setErr(error.message); else { await removeMedia([p.image_path]); load(); }
  }
  async function toggle(p: ProductRow) {
    const { error } = await supabase!.from("products").update({ active: !p.active }).eq("id", p.id);
    if (error) setErr(error.message); else load();
  }

  return (
    <>
      <PageTitle title="Produtos" action={<button className="btn-primary" onClick={() => setEdit({ active: true, availability: "consultar", show_price: false })}><Plus className="h-4 w-4" /> Adicionar produto</button>} />
      <p className="mb-5 text-sm text-navy-900/60">Os produtos marcados como <strong>Modelo</strong> são exemplos sem marca nem preço. Ao editar e guardar um, passa a ser um produto normal.</p>
      <div className="card mb-5 flex flex-col gap-3 p-4 sm:flex-row">
        <label className="relative flex-1"><Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mist-300" /><input className="input pl-10" placeholder="Pesquisar produto" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Pesquisar produto" /></label>
        <select className="input sm:w-64" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Categoria"><option value="all">Todas as categorias</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
      </div>
      {err && <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>}
      {rows === null ? <Loader2 className="mx-auto h-6 w-6 animate-spin text-electric" /> : list.length === 0 ? <Empty>{rows.length ? "Nenhum produto corresponde aos filtros." : "Sem dados disponíveis. Adicione o primeiro produto."}</Empty> : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-mist text-xs uppercase tracking-wider text-navy-900/60"><tr><th className="px-4 py-3">Produto</th><th className="px-4 py-3">Categoria</th><th className="px-4 py-3">Preço</th><th className="px-4 py-3">Disponibilidade</th><th className="px-4 py-3">Visível</th><th className="px-4 py-3" /></tr></thead>
            <tbody className="divide-y divide-navy-950/5">
              {list.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-mist">{p.image_path ? <img src={publicMediaUrl(p.image_path)!} alt="" className="h-full w-full object-cover" /> : <Package className="h-5 w-5 text-mist-300" />}</div><span className="font-semibold">{p.name}{p.is_sample && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-amber-800">Modelo</span>}{p.featured && <span className="ml-2 rounded-full bg-electric/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-electric">Destaque</span>}{p.promo_price != null && <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-800">Promoção</span>}</span></div></td>
                  <td className="px-4 py-3">{catName.get(p.category_id ?? "") ?? "–"}</td>
                  <td className="px-4 py-3">{p.price != null ? formatKz(p.price) : "–"}{p.price != null && !p.show_price && <span className="block text-xs text-navy-900/50">oculto no site</span>}</td>
                  <td className="px-4 py-3">{AVAILABILITY_LABEL[p.availability]}</td>
                  <td className="px-4 py-3"><Toggle checked={p.active} onChange={() => toggle(p)} label="" /></td>
                  <td className="px-4 py-3 text-right"><button onClick={() => setEdit(p)} className="rounded-lg p-2 hover:bg-mist" aria-label={`Editar ${p.name}`}><Pencil className="h-4 w-4" /></button><button onClick={() => remove(p)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" aria-label={`Eliminar ${p.name}`}><Trash2 className="h-4 w-4" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {edit && <ProductForm initial={edit} cats={cats} onCategoryAdded={(c) => setCats((l) => [...l, c])} onClose={() => setEdit(null)} onSaved={() => { setEdit(null); load(); }} />}
    </>
  );
}

function ProductForm({ initial, cats, onCategoryAdded, onClose, onSaved }: { initial: Partial<ProductRow>; cats: CategoryRow[]; onCategoryAdded: (c: CategoryRow) => void; onClose: () => void; onSaved: () => void }) {
  const [newCat, setNewCat] = useState<string | null>(null); const [catBusy, setCatBusy] = useState(false);
  const [v, setV] = useState({ name: initial.name ?? "", description: initial.description ?? "", category_id: initial.category_id ?? "", price: initial.price != null ? String(initial.price) : "", show_price: initial.show_price ?? false, availability: initial.availability ?? "consultar", active: initial.active ?? true, image_path: initial.image_path ?? null as string | null, promo_price: initial.promo_price != null ? String(initial.promo_price) : "", featured: initial.featured ?? false });
  const [busy, setBusy] = useState(false); const [up, setUp] = useState(false); const [err, setErr] = useState<string | null>(null);
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((s) => ({ ...s, [k]: e.target.value }));

  async function pick(f: File) { setUp(true); setErr(null); try { const p = await uploadMedia(f, "products"); setV((s) => ({ ...s, image_path: p })); } catch (e) { setErr((e as Error).message); } setUp(false); }
  async function addCat() {
    if (newCat === null) return;
    setCatBusy(true); setErr(null);
    const { row, error } = await createCategory(newCat, Math.max(0, ...cats.map((c) => c.sort_order)) + 1);
    setCatBusy(false);
    if (error) return setErr(error);
    onCategoryAdded(row!); setV((s) => ({ ...s, category_id: row!.id })); setNewCat(null);
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!v.name.trim()) return setErr("Indique o nome do produto.");
    const price = v.price.trim() ? Number(v.price.replace(/\s/g, "").replace(",", ".")) : null;
    if (price != null && (Number.isNaN(price) || price < 0)) return setErr("Preço inválido.");
    const promo = v.promo_price.trim() ? Number(v.promo_price.replace(/\s/g, "").replace(",", ".")) : null;
    if (promo != null && (Number.isNaN(promo) || promo < 0)) return setErr("Preço promocional inválido.");
    if (promo != null && (price == null || promo >= price)) return setErr("O preço promocional tem de ser menor do que o preço normal.");
    setBusy(true); setErr(null);
    const payload = { is_sample: false, name: v.name.trim(), description: v.description.trim() || null, category_id: v.category_id || null, price, show_price: v.show_price && price != null, availability: v.availability, active: v.active, image_path: v.image_path, promo_price: promo, featured: v.featured };
    const { error } = initial.id ? await supabase!.from("products").update(payload).eq("id", initial.id) : await supabase!.from("products").insert(payload);
    setBusy(false);
    if (error) return setErr(error.message);
    if (initial.image_path && initial.image_path !== v.image_path) await removeMedia([initial.image_path]);
    onSaved();
  }

  return (
    <Modal title={initial.id ? "Editar produto" : "Novo produto"} onClose={onClose} wide>
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2"><span className="label">Nome *</span><input className="input" value={v.name} onChange={set("name")} /></label>
        <label className="sm:col-span-2"><span className="label">Breve descrição</span><textarea className="input" rows={3} value={v.description} onChange={set("description")} placeholder="Apenas características confirmadas do equipamento." /></label>
        <div>
          <label><span className="label">Categoria</span><select className="input" value={v.category_id} onChange={set("category_id")}><option value="">Sem categoria</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
          {newCat === null ? (
            <button type="button" onClick={() => setNewCat("")} className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-electric hover:underline"><Plus className="h-3.5 w-3.5" /> Nova categoria</button>
          ) : (
            <div className="mt-2 flex gap-2">
              <input className="input py-2 text-sm" autoFocus value={newCat} onChange={(e) => setNewCat(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCat(); } if (e.key === "Escape") setNewCat(null); }} placeholder="Nome da nova categoria" aria-label="Nome da nova categoria" />
              <button type="button" onClick={addCat} disabled={catBusy} className="btn-primary shrink-0 px-3 py-2 text-sm">{catBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Criar"}</button>
              <button type="button" onClick={() => setNewCat(null)} className="shrink-0 rounded-lg px-2 text-sm text-navy-900/60 hover:bg-mist">Cancelar</button>
            </div>
          )}
        </div>
        <label><span className="label">Disponibilidade</span><select className="input" value={v.availability} onChange={set("availability")}>{Object.entries(AVAILABILITY_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
        <label><span className="label">Preço (Kz)</span><input className="input" inputMode="decimal" value={v.price} onChange={set("price")} placeholder="Deixe vazio se não aplicável" /></label>
        <label><span className="label">Preço promocional (Kz)</span><input className="input" inputMode="decimal" value={v.promo_price} onChange={set("promo_price")} placeholder="Opcional: só se houver promoção" /></label>
        <div className="flex flex-col justify-end gap-3 pb-1 sm:col-span-2 sm:flex-row sm:flex-wrap sm:gap-6">
          <Toggle checked={v.featured} onChange={(b) => setV((s) => ({ ...s, featured: b }))} label="Mostrar nos destaques da página inicial" />
          <Toggle checked={v.show_price} onChange={(b) => setV((s) => ({ ...s, show_price: b }))} label="Mostrar preço no site" />
          <Toggle checked={v.active} onChange={(b) => setV((s) => ({ ...s, active: b }))} label="Visível no site" />
        </div>
        <div className="sm:col-span-2"><ImagePicker value={v.image_path} onPick={pick} busy={up} /></div>
        <div className="sm:col-span-2"><SaveBar busy={busy || up} onCancel={onClose} error={err} /></div>
      </form>
    </Modal>
  );
}
