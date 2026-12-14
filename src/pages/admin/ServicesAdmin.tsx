import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { supabase, publicMediaUrl } from "@/lib/supabase";
import { Modal, PageTitle, Empty, Toggle, SaveBar, ImagePicker, uploadMedia, removeMedia, confirmDelete } from "@/components/admin/ui";
import { SERVICES } from "@/data/services";
import type { ServiceRow } from "@/lib/types";

const baseImage = (slug: string) => SERVICES.find((s) => s.slug === slug)?.image;
const slugify = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function ServicesAdmin() {
  const [rows, setRows] = useState<ServiceRow[] | null>(null);
  const [edit, setEdit] = useState<Partial<ServiceRow> | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    supabase!.from("services").select("*").order("sort_order").then(({ data, error }) => { setError(error?.message ?? null); setRows((data as ServiceRow[]) ?? []); });
  }, []);
  useEffect(load, [load]);

  async function toggle(r: ServiceRow) {
    const { error } = await supabase!.from("services").update({ active: !r.active }).eq("id", r.id);
    if (error) setError(error.message); else load();
  }
  async function remove(r: ServiceRow) {
    if (!confirmDelete(`o serviço "${r.title}"`)) return;
    const { error } = await supabase!.from("services").delete().eq("id", r.id);
    if (error) setError(error.message); else { await removeMedia([r.image_path]); load(); }
  }

  return (
    <>
      <PageTitle title="Serviços" action={<button className="btn-primary" onClick={() => setEdit({ active: true, solutions: [], sort_order: (rows?.length ?? 0) + 1 })}><Plus className="h-4 w-4" /> Adicionar serviço</button>} />
      <p className="mb-5 text-sm text-navy-900/60">Os serviços ativos aparecem no website. Sem fotografia carregada, usa-se a fotografia original do serviço.</p>
      {error && <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {rows === null ? <Loader2 className="mx-auto h-6 w-6 animate-spin text-electric" /> : rows.length === 0 ? <Empty>Sem dados disponíveis. Aplique a migração do Supabase para criar os serviços base.</Empty> : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((r) => (
            <div key={r.id} className={`card overflow-hidden ${r.active ? "" : "opacity-60"}`}>
              <div className="aspect-[16/9] bg-mist">{(publicMediaUrl(r.image_path) ?? baseImage(r.slug)) && <img src={publicMediaUrl(r.image_path) ?? baseImage(r.slug)} alt="" className="h-full w-full object-cover" />}</div>
              <div className="p-5">
                <p className="text-xs font-semibold text-electric">{r.number}</p>
                <h2 className="font-display font-bold">{r.title}</h2>
                <p className="mt-1 line-clamp-2 text-sm text-navy-900/65">{r.short}</p>
                <div className="mt-4 flex items-center justify-between">
                  <Toggle checked={r.active} onChange={() => toggle(r)} label={r.active ? "Ativo" : "Inativo"} />
                  <div className="flex gap-1">
                    <button onClick={() => setEdit(r)} className="rounded-lg p-2 hover:bg-mist" aria-label={`Editar ${r.title}`}><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => remove(r)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" aria-label={`Eliminar ${r.title}`}><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {edit && <ServiceForm initial={edit} onClose={() => setEdit(null)} onSaved={() => { setEdit(null); load(); }} />}
    </>
  );
}

function ServiceForm({ initial, onClose, onSaved }: { initial: Partial<ServiceRow>; onClose: () => void; onSaved: () => void }) {
  const [v, setV] = useState({ title: initial.title ?? "", number: initial.number ?? "", short: initial.short ?? "", description: initial.description ?? "", solutions: (initial.solutions ?? []).join("\n"), image_alt: initial.image_alt ?? "", sort_order: String(initial.sort_order ?? 0), active: initial.active ?? true, image_path: initial.image_path ?? null as string | null });
  const [busy, setBusy] = useState(false); const [up, setUp] = useState(false); const [err, setErr] = useState<string | null>(null);
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((s) => ({ ...s, [k]: e.target.value }));

  async function pick(f: File) {
    setUp(true); setErr(null);
    try { const p = await uploadMedia(f, "services"); setV((s) => ({ ...s, image_path: p })); } catch (e) { setErr((e as Error).message); }
    setUp(false);
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!v.title.trim() || !v.short.trim() || !v.description.trim()) return setErr("Preencha título, resumo e descrição.");
    setBusy(true); setErr(null);
    const payload = { title: v.title.trim(), number: v.number.trim(), short: v.short.trim(), description: v.description.trim(), solutions: v.solutions.split("\n").map((s) => s.trim()).filter(Boolean), image_alt: v.image_alt.trim() || null, sort_order: Number(v.sort_order) || 0, active: v.active, image_path: v.image_path };
    const q = initial.id ? supabase!.from("services").update(payload).eq("id", initial.id) : supabase!.from("services").insert({ ...payload, slug: slugify(v.title) });
    const { error } = await q;
    setBusy(false);
    if (error) return setErr(error.message);
    if (initial.image_path && initial.image_path !== v.image_path) await removeMedia([initial.image_path]);
    onSaved();
  }

  return (
    <Modal title={initial.id ? "Editar serviço" : "Novo serviço"} onClose={onClose} wide>
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-[1fr_120px_120px]">
        <label><span className="label">Título *</span><input className="input" value={v.title} onChange={set("title")} /></label>
        <label><span className="label">Número</span><input className="input" value={v.number} onChange={set("number")} placeholder="08" /></label>
        <label><span className="label">Ordem</span><input className="input" type="number" value={v.sort_order} onChange={set("sort_order")} /></label>
        <label className="sm:col-span-3"><span className="label">Resumo (cartão) *</span><input className="input" value={v.short} onChange={set("short")} /></label>
        <label className="sm:col-span-3"><span className="label">Descrição *</span><textarea className="input" rows={3} value={v.description} onChange={set("description")} /></label>
        <label className="sm:col-span-3"><span className="label">Soluções (uma por linha)</span><textarea className="input" rows={6} value={v.solutions} onChange={set("solutions")} /></label>
        <div className="sm:col-span-2"><ImagePicker value={v.image_path} fallback={initial.slug ? baseImage(initial.slug) : undefined} onPick={pick} busy={up} /></div>
        <div className="flex items-end"><Toggle checked={v.active} onChange={(a) => setV((s) => ({ ...s, active: a }))} label="Ativo" /></div>
        <label className="sm:col-span-3"><span className="label">Descrição da fotografia (acessibilidade/SEO)</span><input className="input" value={v.image_alt} onChange={set("image_alt")} /></label>
        <div className="sm:col-span-3"><SaveBar busy={busy || up} onCancel={onClose} error={err} /></div>
      </form>
    </Modal>
  );
}
