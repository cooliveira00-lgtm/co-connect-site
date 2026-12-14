import { useEffect, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { PageTitle } from "@/components/admin/ui";
import { safeMapUrl } from "@/pages/Contacts";

export default function SettingsAdmin() {
  const [hours, setHours] = useState(""); const [map, setMap] = useState("");
  const [loading, setLoading] = useState(true); const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    supabase!.from("site_settings").select("key,value").then(({ data }) => {
      const m = Object.fromEntries((data ?? []).map((r: { key: string; value: string }) => [r.key, r.value]));
      setHours(m.business_hours ?? ""); setMap(m.map_embed_url ?? ""); setLoading(false);
    });
  }, []);

  async function save(e: FormEvent) {
    e.preventDefault();
    if (map.trim() && !safeMapUrl(map.trim())) return setMsg({ ok: false, text: "O mapa tem de ser um endereço de incorporação do Google Maps (https://www.google.com/maps/embed?...)." });
    setBusy(true); setMsg(null);
    const { error } = await supabase!.from("site_settings").upsert([{ key: "business_hours", value: hours.trim() }, { key: "map_embed_url", value: map.trim() }]);
    setBusy(false);
    setMsg(error ? { ok: false, text: error.message } : { ok: true, text: "Definições guardadas." });
  }

  if (loading) return <Loader2 className="mx-auto h-6 w-6 animate-spin text-electric" />;
  return (
    <>
      <PageTitle title="Definições do website" />
      <form onSubmit={save} className="card max-w-2xl space-y-5 p-6">
        <label className="block"><span className="label">Horário de atendimento</span>
          <textarea className="input" rows={4} value={hours} onChange={(e) => setHours(e.target.value)} placeholder={"Ex.: Segunda a sexta: 08:00 – 17:00\nSábado: 08:00 – 13:00"} />
          <span className="mt-1 block text-xs text-navy-900/55">Vazio: o site mostra "Confirme o horário pelo WhatsApp".</span>
        </label>
        <label className="block"><span className="label">Mapa de localização (Google Maps)</span>
          <input className="input" value={map} onChange={(e) => setMap(e.target.value)} placeholder="https://www.google.com/maps/embed?pb=..." />
          <span className="mt-1 block text-xs text-navy-900/55">No Google Maps: Partilhar → Incorporar um mapa → copie apenas o endereço que está dentro de src="...".</span>
        </label>
        {msg && <p role="alert" className={`rounded-lg px-3 py-2 text-sm ${msg.ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}
        <button disabled={busy} className="btn-primary">{busy && <Loader2 className="h-4 w-4 animate-spin" />} Guardar</button>
      </form>
    </>
  );
}
