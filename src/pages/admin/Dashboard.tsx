import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Inbox, Clock, Search, CheckCircle2, Package, ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { PageTitle, fmtDate } from "@/components/admin/ui";
import { STATUS_LABEL, type RequestRow } from "@/lib/types";
import { useRequestAlerts } from "@/components/admin/RequestAlerts";
import { BellRing } from "lucide-react";

function NotifyBanner() {
  const { notifyPermission, enableNotifications } = useRequestAlerts();
  if (notifyPermission === "granted" || notifyPermission === "unsupported") return null;
  return (
    <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-electric/20 bg-electric/5 p-4 sm:flex-row sm:items-center">
      <BellRing className="h-6 w-6 shrink-0 text-electric" />
      <p className="flex-1 text-sm text-navy-900/80">
        {notifyPermission === "denied"
          ? "As notificações estão bloqueadas neste navegador. Para as receber, permita notificações para este site nas definições do navegador."
          : "Receba um aviso no computador ou telemóvel sempre que entrar um pedido novo, mesmo com outro separador aberto."}
      </p>
      {notifyPermission === "default" && <button onClick={enableNotifications} className="btn-primary shrink-0 py-2.5">Ativar notificações</button>}
    </div>
  );
}

type Counts = { total: number | null; pendente: number | null; em_analise: number | null; concluido: number | null; produtos: number | null };

export default function Dashboard() {
  const [c, setC] = useState<Counts>({ total: null, pendente: null, em_analise: null, concluido: null, produtos: null });
  const [recent, setRecent] = useState<RequestRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { pending } = useRequestAlerts();
  useEffect(() => {
    const sb = supabase!;
    const count = (q: PromiseLike<{ count: number | null; error: { message: string } | null }>) => q.then((r) => { if (r.error) setError(r.error.message); return r.count; });
    Promise.all([
      count(sb.from("requests").select("id", { count: "exact", head: true })),
      count(sb.from("requests").select("id", { count: "exact", head: true }).eq("status", "pendente")),
      count(sb.from("requests").select("id", { count: "exact", head: true }).eq("status", "em_analise")),
      count(sb.from("requests").select("id", { count: "exact", head: true }).eq("status", "concluido")),
      count(sb.from("products").select("id", { count: "exact", head: true })),
    ]).then(([total, pendente, em_analise, concluido, produtos]) => setC({ total, pendente, em_analise, concluido, produtos }));
    sb.from("requests").select("*").order("created_at", { ascending: false }).limit(6).then(({ data }) => setRecent((data as RequestRow[]) ?? []));
  }, [pending]);

  const cards = [
    { label: "Total de pedidos", value: c.total, icon: Inbox, tone: "bg-electric/10 text-electric" },
    { label: "Pendentes", value: c.pendente, icon: Clock, tone: "bg-amber-100 text-amber-700" },
    { label: "Em análise", value: c.em_analise, icon: Search, tone: "bg-sky-100 text-sky-700" },
    { label: "Concluídos", value: c.concluido, icon: CheckCircle2, tone: "bg-emerald-100 text-emerald-700" },
    { label: "Produtos registados", value: c.produtos, icon: Package, tone: "bg-navy-950/10 text-navy-900" },
  ];

  return (
    <>
      <PageTitle title="Dashboard" />
      <NotifyBanner />
      {error && <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">Erro ao carregar dados: {error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((k) => (
          <div key={k.label} className="card p-5">
            <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${k.tone}`}><k.icon className="h-5 w-5" /></span>
            <p className="mt-4 font-display text-3xl font-extrabold">{k.value ?? "–"}</p>
            <p className="text-sm text-navy-900/60">{k.label}</p>
          </div>
        ))}
      </div>
      <div className="card mt-8 p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold">Pedidos recentes</h2>
          <Link to="/admin/pedidos" className="inline-flex items-center gap-1 text-sm font-semibold text-electric">Ver todos <ArrowRight className="h-4 w-4" /></Link>
        </div>
        {recent === null ? <p className="mt-4 text-sm text-navy-900/60">A carregar…</p> : recent.length === 0 ? <p className="mt-4 text-sm text-navy-900/60">Sem dados disponíveis.</p> : (
          <ul className="mt-4 divide-y divide-navy-950/5">
            {recent.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <span><strong>{r.full_name}</strong>{r.company_name && <span className="text-navy-900/60"> · {r.company_name}</span>}<span className="block text-xs text-navy-900/55">{r.service ?? r.kind} · {fmtDate(r.created_at)}</span></span>
                <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-medium">{STATUS_LABEL[r.status]}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
