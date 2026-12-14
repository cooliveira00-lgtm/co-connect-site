import { useCallback, useEffect, useMemo, useState } from "react";
import { Search, Trash2, Loader2, Phone, Mail } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Modal, PageTitle, Empty, fmtDate, confirmDelete } from "@/components/admin/ui";
import { WhatsAppIcon } from "@/components/ui/icons";
import { STATUS_LABEL, type RequestRow, type RequestStatus } from "@/lib/types";
import { waLink } from "@/lib/whatsapp";
import { useRequestAlerts } from "@/components/admin/RequestAlerts";

const KIND_LABEL = { orcamento: "Orçamento", contrato: "Contrato", contacto: "Contacto" } as const;
const STATUS_TONE: Record<RequestStatus, string> = {
  pendente: "bg-amber-100 text-amber-800", em_analise: "bg-sky-100 text-sky-800", concluido: "bg-emerald-100 text-emerald-800", cancelado: "bg-navy-950/10 text-navy-900",
};

export default function Requests() {
  const [rows, setRows] = useState<RequestRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"all" | RequestStatus>("all");
  const [kind, setKind] = useState<"all" | RequestRow["kind"]>("all");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<RequestRow | null>(null);

  const load = useCallback(() => {
    supabase!.from("requests").select("*").order("created_at", { ascending: false }).limit(1000).then(({ data, error }) => {
      setError(error?.message ?? null); setRows((data as RequestRow[]) ?? []);
    });
  }, []);
  const { pending, refresh } = useRequestAlerts();
  useEffect(load, [load, pending]);

  const list = useMemo(() => (rows ?? []).filter((r) => {
    if (status !== "all" && r.status !== status) return false;
    if (kind !== "all" && r.kind !== kind) return false;
    const t = q.trim().toLowerCase();
    return !t || [r.full_name, r.company_name, r.phone, r.email, r.service, r.message].some((s) => (s ?? "").toLowerCase().includes(t));
  }), [rows, status, kind, q]);

  return (
    <>
      <PageTitle title="Pedidos" />
      <div className="card mb-5 flex flex-col gap-3 p-4 md:flex-row">
        <label className="relative flex-1"><span className="sr-only">Pesquisar</span><Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mist-300" /><input className="input pl-10" placeholder="Pesquisar por nome, telefone, serviço…" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <select className="input md:w-44" value={status} onChange={(e) => setStatus(e.target.value as typeof status)} aria-label="Estado">
          <option value="all">Todos os estados</option>{Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select className="input md:w-44" value={kind} onChange={(e) => setKind(e.target.value as typeof kind)} aria-label="Tipo">
          <option value="all">Todos os tipos</option>{Object.entries(KIND_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      {error && <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {rows === null ? <Loader2 className="mx-auto h-6 w-6 animate-spin text-electric" /> : list.length === 0 ? <Empty>{rows.length ? "Nenhum pedido corresponde aos filtros." : "Sem dados disponíveis."}</Empty> : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-mist text-xs uppercase tracking-wider text-navy-900/60"><tr><th className="px-4 py-3">Data</th><th className="px-4 py-3">Cliente</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Serviço</th><th className="px-4 py-3">Estado</th></tr></thead>
              <tbody className="divide-y divide-navy-950/5">
                {list.map((r) => (
                  <tr key={r.id} onClick={() => setSel(r)} className="cursor-pointer hover:bg-mist/60">
                    <td className="whitespace-nowrap px-4 py-3 text-navy-900/60">{fmtDate(r.created_at)}</td>
                    <td className="px-4 py-3"><button className="text-left font-semibold hover:text-electric" onClick={() => setSel(r)}>{r.full_name}</button>{r.company_name && <span className="block text-xs text-navy-900/55">{r.company_name}</span>}</td>
                    <td className="px-4 py-3">{KIND_LABEL[r.kind]}</td>
                    <td className="px-4 py-3">{r.service ?? "–"}</td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_TONE[r.status]}`}>{STATUS_LABEL[r.status]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {sel && <RequestDetail row={sel} onClose={() => setSel(null)} onChanged={(r) => { refresh(); setRows((cur) => (r ? cur!.map((x) => (x.id === r.id ? r : x)) : cur!.filter((x) => x.id !== sel.id))); setSel(r); }} />}
    </>
  );
}

function RequestDetail({ row, onClose, onChanged }: { row: RequestRow; onClose: () => void; onChanged: (r: RequestRow | null) => void }) {
  const [status, setStatus] = useState<RequestStatus>(row.status);
  const [notes, setNotes] = useState(row.internal_notes ?? "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function save() {
    setBusy(true); setMsg(null);
    const { data, error } = await supabase!.from("requests").update({ status, internal_notes: notes || null }).eq("id", row.id).select().single();
    setBusy(false);
    if (error) setMsg(error.message); else { onChanged(data as RequestRow); setMsg("Alterações guardadas."); }
  }
  async function remove() {
    if (!confirmDelete("este pedido")) return;
    const { error } = await supabase!.from("requests").delete().eq("id", row.id);
    if (error) setMsg(error.message); else onChanged(null);
  }

  const fields: [string, string | null | undefined][] = [
    ["Tipo", KIND_LABEL[row.kind]], ["Recebido", fmtDate(row.created_at)], ["Nome", row.full_name], ["Empresa", row.company_name],
    ["Telefone", row.phone], ["Email", row.email], ["Tipo de cliente", row.client_type], ["Província", row.province], ["Localização", row.location],
    ["Serviço", row.service], ["Nº de computadores", row.computers_count], ["Serviços necessários", row.services_needed?.join(", ")],
  ];
  const greeting = `Olá ${row.full_name.split(" ")[0]}, fala a C.O CONNECT. Recebemos o seu pedido${row.service ? ` sobre "${row.service}"` : ""} através do nosso website.`;

  return (
    <Modal title={`Pedido de ${row.full_name}`} onClose={onClose} wide>
      <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
        {fields.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt className="text-xs uppercase tracking-wider text-navy-900/50">{k}</dt><dd className="font-medium">{v}</dd></div>)}
      </dl>
      <div className="mt-5 rounded-xl bg-mist p-4 text-sm"><p className="text-xs uppercase tracking-wider text-navy-900/50">Descrição</p><p className="mt-1 whitespace-pre-line">{row.message}</p></div>
      <div className="mt-5 flex flex-wrap gap-2">
        <a href={waLink(greeting, row.phone)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp py-2.5"><WhatsAppIcon className="h-4 w-4" /> Contactar pelo WhatsApp</a>
        <a href={`tel:${row.phone.replace(/[^\d+]/g, "")}`} className="btn-outline py-2.5"><Phone className="h-4 w-4" /> Ligar</a>
        {row.email && <a href={`mailto:${row.email}`} className="btn-outline py-2.5"><Mail className="h-4 w-4" /> Email</a>}
      </div>
      <div className="mt-6 grid gap-4 border-t border-navy-950/10 pt-5 sm:grid-cols-[200px_1fr]">
        <label><span className="label">Estado</span>
          <select className="input" value={status} onChange={(e) => setStatus(e.target.value as RequestStatus)}>{Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        </label>
        <label><span className="label">Observações internas</span><textarea className="input" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Visíveis apenas para administradores" /></label>
      </div>
      {msg && <p className="mt-3 text-sm text-navy-900/70">{msg}</p>}
      <div className="mt-5 flex flex-wrap justify-between gap-3">
        <button onClick={remove} className="btn border border-red-200 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /> Eliminar</button>
        <button onClick={save} disabled={busy} className="btn-primary">{busy && <Loader2 className="h-4 w-4 animate-spin" />} Guardar alterações</button>
      </div>
    </Modal>
  );
}
