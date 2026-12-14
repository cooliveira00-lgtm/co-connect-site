import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2, Loader2, Upload, X, Images } from "lucide-react";
import { supabase, publicMediaUrl } from "@/lib/supabase";
import { Modal, PageTitle, Empty, Toggle, SaveBar, uploadMedia, removeMedia, confirmDelete } from "@/components/admin/ui";
import { PROJECT_TYPES } from "@/data/services";
import type { ProjectRow } from "@/lib/types";

export default function ProjectsAdmin() {
  const [rows, setRows] = useState<ProjectRow[] | null>(null);
  const [edit, setEdit] = useState<Partial<ProjectRow> | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const load = useCallback(() => { supabase!.from("projects").select("*").order("sort_order").order("created_at", { ascending: false }).then(({ data, error }) => { setErr(error?.message ?? null); setRows((data as ProjectRow[]) ?? []); }); }, []);
  useEffect(load, [load]);

  async function toggle(p: ProjectRow) { const { error } = await supabase!.from("projects").update({ published: !p.published }).eq("id", p.id); if (error) setErr(error.message); else load(); }
  async function remove(p: ProjectRow) {
    if (!confirmDelete(`o projeto "${p.title}" e as suas fotografias`)) return;
    const { error } = await supabase!.from("projects").delete().eq("id", p.id);
    if (error) setErr(error.message); else { await removeMedia(p.images ?? []); load(); }
  }

  return (
    <>
      <PageTitle title="Projetos" action={<button className="btn-primary" onClick={() => setEdit({ published: false, images: [], sort_order: 0 })}><Plus className="h-4 w-4" /> Adicionar projeto</button>} />
      <p className="mb-5 text-sm text-navy-900/60">Publique apenas projetos reais, com autorização do cliente quando necessário.</p>
      {err && <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>}
      {rows === null ? <Loader2 className="mx-auto h-6 w-6 animate-spin text-electric" /> : rows.length === 0 ? <Empty>Sem dados disponíveis. Adicione o primeiro projeto realizado.</Empty> : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((p) => (
            <div key={p.id} className="card overflow-hidden">
              <div className="relative aspect-[16/10] bg-mist">{p.images?.[0] && <img src={publicMediaUrl(p.images[0])!} alt="" className="h-full w-full object-cover" />}<span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-navy-950/70 px-2 py-0.5 text-xs text-white"><Images className="h-3 w-3" />{p.images?.length ?? 0}</span></div>
              <div className="p-5">
                <p className="text-xs font-semibold text-electric">{p.service_type}</p>
                <h2 className="font-display font-bold">{p.title}</h2>
                <div className="mt-4 flex items-center justify-between">
                  <Toggle checked={p.published} onChange={() => toggle(p)} label={p.published ? "Publicado" : "Oculto"} />
                  <div className="flex gap-1">
                    <button onClick={() => setEdit(p)} className="rounded-lg p-2 hover:bg-mist" aria-label={`Editar ${p.title}`}><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => remove(p)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" aria-label={`Eliminar ${p.title}`}><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {edit && <ProjectForm initial={edit} onClose={() => setEdit(null)} onSaved={() => { setEdit(null); load(); }} />}
    </>
  );
}

function ProjectForm({ initial, onClose, onSaved }: { initial: Partial<ProjectRow>; onClose: () => void; onSaved: () => void }) {
  const [v, setV] = useState({ title: initial.title ?? "", service_type: initial.service_type ?? "", description: initial.description ?? "", published: initial.published ?? false, sort_order: String(initial.sort_order ?? 0) });
  const [images, setImages] = useState<string[]>(initial.images ?? []);
  const [busy, setBusy] = useState(false); const [up, setUp] = useState(false); const [err, setErr] = useState<string | null>(null);
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((s) => ({ ...s, [k]: e.target.value }));

  async function add(files: FileList) {
    setUp(true); setErr(null);
    try { for (const f of Array.from(files)) { const p = await uploadMedia(f, "projects"); setImages((cur) => [...cur, p]); } } catch (e) { setErr((e as Error).message); }
    setUp(false);
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!v.title.trim() || !v.service_type.trim()) return setErr("Indique o nome do projeto e o tipo de serviço.");
    if (v.published && images.length === 0) return setErr("Carregue pelo menos uma fotografia antes de publicar.");
    setBusy(true); setErr(null);
    const payload = { title: v.title.trim(), service_type: v.service_type.trim(), description: v.description.trim() || null, published: v.published, sort_order: Number(v.sort_order) || 0, images };
    const { error } = initial.id ? await supabase!.from("projects").update(payload).eq("id", initial.id) : await supabase!.from("projects").insert(payload);
    setBusy(false);
    if (error) return setErr(error.message);
    await removeMedia((initial.images ?? []).filter((p) => !images.includes(p)));
    onSaved();
  }

  return (
    <Modal title={initial.id ? "Editar projeto" : "Novo projeto"} onClose={onClose} wide>
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2"><span className="label">Nome do projeto *</span><input className="input" value={v.title} onChange={set("title")} /></label>
        <label><span className="label">Tipo de serviço *</span><input className="input" list="tipos" value={v.service_type} onChange={set("service_type")} /><datalist id="tipos">{PROJECT_TYPES.map((t) => <option key={t} value={t} />)}</datalist></label>
        <label><span className="label">Ordem</span><input className="input" type="number" value={v.sort_order} onChange={set("sort_order")} /></label>
        <label className="sm:col-span-2"><span className="label">Breve descrição</span><textarea className="input" rows={3} value={v.description} onChange={set("description")} /></label>
        <div className="sm:col-span-2">
          <span className="label">Fotografias</span>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {images.map((p, i) => (
              <div key={p} className="group relative aspect-square overflow-hidden rounded-xl bg-mist">
                <img src={publicMediaUrl(p)!} alt="" className="h-full w-full object-cover" />
                {i === 0 && <span className="absolute left-1 top-1 rounded bg-electric px-1.5 text-[10px] font-semibold text-white">Capa</span>}
                <button type="button" onClick={() => setImages(images.filter((x) => x !== p))} className="absolute right-1 top-1 rounded-full bg-navy-950/80 p-1 text-white" aria-label="Remover fotografia"><X className="h-3.5 w-3.5" /></button>
              </div>
            ))}
            <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-navy-950/15 text-xs text-navy-900/60 hover:border-electric">
              {up ? <Loader2 className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" />} Adicionar
              <input type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" className="sr-only" onChange={(e) => { if (e.target.files?.length) add(e.target.files); e.target.value = ""; }} />
            </label>
          </div>
        </div>
        <div className="sm:col-span-2"><Toggle checked={v.published} onChange={(b) => setV((s) => ({ ...s, published: b }))} label="Publicar no website" /></div>
        <div className="sm:col-span-2"><SaveBar busy={busy || up} onCancel={onClose} error={err} /></div>
      </form>
    </Modal>
  );
}
