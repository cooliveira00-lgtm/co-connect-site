import { useState } from "react";
import { Images, X, ChevronLeft, ChevronRight, FolderOpen } from "lucide-react";
import { Seo } from "@/components/Seo";
import { PageHero } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/blocks";
import { usePublicProjects } from "@/lib/usePublicData";
import { publicMediaUrl } from "@/lib/supabase";
import { PROJECT_TYPES } from "@/data/services";
import { REAL_PHOTOS } from "@/data/realPhotos";
import { SectionHeading } from "@/components/ui/Section";
import type { ProjectRow } from "@/lib/types";

export default function Projects() {
  const { data, loading } = usePublicProjects();
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<{ project: ProjectRow; i: number } | null>(null);
  const types = Array.from(new Set(data.map((p) => p.service_type)));
  const list = filter === "all" ? data : data.filter((p) => p.service_type === filter);

  return (
    <>
      <Seo title="Projetos realizados" description="Projetos da C.O CONNECT em Angola: câmaras de vigilância, cercas elétricas, portões automáticos, biometria, bastidores de rede e UPS." />
      <PageHero eyebrow="Projetos realizados" title="Tecnologia aplicada a resultados reais." intro="Instalações de segurança eletrónica, redes e energia realizadas pela nossa equipa." />
      <section className="py-16 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="No terreno" title="A nossa equipa em ação." intro="Fotografias reais de instalações de videovigilância e salas de monitorização feitas pela C.O CONNECT." />
          <div className="mt-10 columns-2 gap-4 lg:columns-3 [&>*]:mb-4">
            {REAL_PHOTOS.map((p, i) => (
              <Reveal key={p.caption} delay={(i % 3) * 70}>
                <figure className="group relative break-inside-avoid overflow-hidden rounded-2xl bg-navy-900">
                  <img src={p.src} alt={p.caption} loading="lazy" width={p.w} height={p.h} className="w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 to-transparent p-4 pt-10 text-xs font-medium text-white sm:text-sm">{p.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-mist py-14 sm:py-20">
        <div className="container">
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="aspect-[4/3] animate-pulse rounded-2xl bg-white" />)}</div>
          ) : data.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-navy-950/15 bg-white p-10 text-center">
              <FolderOpen className="mx-auto h-10 w-10 text-electric" />
              <h2 className="mt-4 font-display text-xl font-bold">Fichas de projeto em preparação</h2>
              <p className="mx-auto mt-2 max-w-xl text-navy-900/65">Em breve vamos publicar aqui projetos detalhados nas áreas de:</p>
              <ul className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2">
                {PROJECT_TYPES.map((t) => <li key={t} className="rounded-full border border-navy-950/10 px-3.5 py-1.5 text-sm">{t}</li>)}
              </ul>
            </div>
          ) : (
            <>
              {types.length > 1 && (
                <div className="mb-8 flex flex-wrap gap-2">
                  {["all", ...types].map((t) => (
                    <button key={t} onClick={() => setFilter(t)} className={`rounded-full border px-4 py-2 text-sm font-medium ${filter === t ? "border-electric bg-electric text-white" : "border-navy-950/10 bg-white hover:border-electric/50"}`}>
                      {t === "all" ? "Todos" : t}
                    </button>
                  ))}
                </div>
              )}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((p, i) => {
                  const cover = publicMediaUrl(p.images?.[0]);
                  return (
                    <Reveal key={p.id} delay={(i % 3) * 70}>
                      <button type="button" onClick={() => setOpen({ project: p, i: 0 })} className="card group block w-full overflow-hidden text-left">
                        <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                          {cover && <img src={cover} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />}
                          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy-950/70 px-2.5 py-1 text-xs text-white"><Images className="h-3.5 w-3.5" /> {p.images?.length ?? 0}</span>
                          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                            <p className="text-xs font-semibold uppercase tracking-wider text-electric-400">{p.service_type}</p>
                            <h3 className="mt-1 font-display text-lg font-bold">{p.title}</h3>
                          </div>
                        </div>
                        {p.description && <p className="line-clamp-2 p-5 text-sm text-navy-900/70">{p.description}</p>}
                      </button>
                    </Reveal>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>
      {open && <Lightbox state={open} setState={setOpen} />}
      <CtaBand />
    </>
  );
}

function Lightbox({ state, setState }: { state: { project: ProjectRow; i: number }; setState: (s: { project: ProjectRow; i: number } | null) => void }) {
  const imgs = state.project.images ?? [];
  const go = (d: number) => setState({ ...state, i: (state.i + d + imgs.length) % imgs.length });
  return (
    <div role="dialog" aria-modal="true" aria-label={state.project.title} className="fixed inset-0 z-[60] flex flex-col bg-navy-950/95 p-4 text-white" onKeyDown={(e) => { if (e.key === "Escape") setState(null); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
      <div className="flex items-start justify-between gap-4">
        <div><p className="text-xs uppercase tracking-wider text-electric-400">{state.project.service_type}</p><h2 className="font-display text-xl font-bold">{state.project.title}</h2></div>
        <button autoFocus onClick={() => setState(null)} aria-label="Fechar" className="rounded-xl border border-white/15 p-2"><X className="h-5 w-5" /></button>
      </div>
      <div className="relative mt-4 flex flex-1 items-center justify-center">
        {imgs[state.i] && <img src={publicMediaUrl(imgs[state.i]) ?? ""} alt={`${state.project.title} – foto ${state.i + 1}`} className="max-h-[75vh] max-w-full rounded-xl object-contain" />}
        {imgs.length > 1 && (<>
          <button onClick={() => go(-1)} aria-label="Anterior" className="absolute left-0 rounded-full bg-white/10 p-3"><ChevronLeft /></button>
          <button onClick={() => go(1)} aria-label="Seguinte" className="absolute right-0 rounded-full bg-white/10 p-3"><ChevronRight /></button>
        </>)}
      </div>
      {state.project.description && <p className="mx-auto mt-4 max-w-3xl text-center text-sm text-mist-300">{state.project.description}</p>}
    </div>
  );
}
