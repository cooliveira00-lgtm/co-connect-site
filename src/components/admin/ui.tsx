import { useEffect, type ReactNode } from "react";
import { X, Loader2, Upload } from "lucide-react";
import { supabase, MEDIA_BUCKET, publicMediaUrl } from "@/lib/supabase";

export function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-50 flex items-end justify-center bg-navy-950/60 backdrop-blur-sm sm:items-center sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`flex max-h-[92dvh] w-full flex-col rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl ${wide ? "sm:max-w-3xl" : "sm:max-w-xl"}`}>
        <div className="flex items-center justify-between border-b border-navy-950/10 px-6 py-4">
          <h2 className="font-display text-lg font-bold">{title}</h2>
          <button onClick={onClose} aria-label="Fechar" className="rounded-lg p-2 hover:bg-mist"><X className="h-5 w-5" /></button>
        </div>
        <div className="overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3 text-sm font-medium">
      <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={`relative h-6 w-11 rounded-full transition ${checked ? "bg-electric" : "bg-navy-950/20"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${checked ? "left-[22px]" : "left-0.5"}`} />
      </button>
      {label}
    </label>
  );
}

export function SaveBar({ busy, onCancel, error, submitLabel = "Guardar" }: { busy: boolean; onCancel: () => void; error?: string | null; submitLabel?: string }) {
  return (
    <div className="mt-6 border-t border-navy-950/10 pt-5">
      {error && <p role="alert" className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <div className="flex justify-end gap-3">
        <button type="button" onClick={onCancel} className="btn-outline">Cancelar</button>
        <button type="submit" disabled={busy} className="btn-primary">{busy && <Loader2 className="h-4 w-4 animate-spin" />} {submitLabel}</button>
      </div>
    </div>
  );
}

const MAX_MB = 5;

/** Carrega uma imagem para o bucket `media` (apenas administradores, garantido por políticas de Storage). */
export async function uploadMedia(file: File, folder: string): Promise<string> {
  if (!supabase) throw new Error("Supabase não configurado.");
  if (!/^image\/(jpeg|png|webp|avif)$/.test(file.type)) throw new Error("Formato não suportado. Use JPG, PNG, WebP ou AVIF.");
  if (file.size > MAX_MB * 1024 * 1024) throw new Error(`A imagem excede ${MAX_MB} MB.`);
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, { cacheControl: "31536000", contentType: file.type });
  if (error) throw new Error(error.message);
  return path;
}

export async function removeMedia(paths: (string | null | undefined)[]) {
  const own = paths.filter((p): p is string => !!p && !/^https?:|^\//.test(p));
  if (supabase && own.length) await supabase.storage.from(MEDIA_BUCKET).remove(own);
}

export function ImagePicker({ value, fallback, onPick, busy, label = "Fotografia" }: { value?: string | null; fallback?: string; onPick: (f: File) => void; busy?: boolean; label?: string }) {
  const src = publicMediaUrl(value) ?? fallback;
  return (
    <div>
      <span className="label">{label}</span>
      <div className="flex items-center gap-4">
        <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-mist">{src && <img src={src} alt="" className="h-full w-full object-cover" />}</div>
        <label className="btn-outline cursor-pointer py-2.5">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />} {src ? "Alterar" : "Carregar"}
          <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) onPick(f); e.target.value = ""; }} />
        </label>
      </div>
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-dashed border-navy-950/15 bg-white p-10 text-center text-sm text-navy-900/60">{children}</div>;
}

export function PageTitle({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="font-display text-2xl font-extrabold">{title}</h1>
      {action}
    </div>
  );
}

export const fmtDate = (s: string) => new Date(s).toLocaleString("pt-PT", { dateStyle: "short", timeStyle: "short", timeZone: "Africa/Luanda" });

export function confirmDelete(what: string) {
  return window.confirm(`Eliminar ${what}? Esta ação não pode ser anulada.`);
}
