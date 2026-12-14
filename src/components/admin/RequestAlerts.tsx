import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { BellRing, X } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { RequestRow } from "@/lib/types";

type Ctx = { pending: number; refresh: () => void; live: boolean; notifyPermission: NotificationPermission | "unsupported"; enableNotifications: () => void };
const AlertsContext = createContext<Ctx>({ pending: 0, refresh: () => {}, live: false, notifyPermission: "unsupported", enableNotifications: () => {} });
export const useRequestAlerts = () => useContext(AlertsContext);

const KIND = { orcamento: "Pedido de orçamento", contrato: "Proposta de assistência", contacto: "Mensagem de contacto" } as const;

/** Som curto de aviso (gerado no navegador, sem ficheiros). */
function beep() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ac = new Ctx();
    [880, 1320].forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = f; o.type = "sine";
      g.gain.setValueAtTime(0.0001, ac.currentTime + i * 0.16);
      g.gain.exponentialRampToValueAtTime(0.25, ac.currentTime + i * 0.16 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + i * 0.16 + 0.15);
      o.connect(g).connect(ac.destination); o.start(ac.currentTime + i * 0.16); o.stop(ac.currentTime + i * 0.16 + 0.16);
    });
    setTimeout(() => ac.close(), 800);
  } catch { /* sem som */ }
}

/**
 * Avisos em tempo real de novos pedidos no painel (Supabase Realtime):
 * contador de pendentes, alerta no ecrã, som, título do separador e notificação do navegador.
 * O Realtime respeita as políticas RLS: só administradores recebem os pedidos.
 */
export function RequestAlertsProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState(0);
  const [live, setLive] = useState(false);
  const [toasts, setToasts] = useState<RequestRow[]>([]);
  const [perm, setPerm] = useState<Ctx["notifyPermission"]>(typeof Notification === "undefined" ? "unsupported" : Notification.permission);
  const navigate = useNavigate();
  const baseTitle = useRef(document.title);

  const refresh = useCallback(() => {
    supabase!.from("requests").select("id", { count: "exact", head: true }).eq("status", "pendente").then(({ count }) => setPending(count ?? 0));
  }, []);

  useEffect(() => {
    refresh();
    const channel = supabase!
      .channel("pedidos-novos")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "requests" }, (payload) => {
        const r = payload.new as RequestRow;
        setToasts((t) => [r, ...t].slice(0, 3));
        refresh();
        beep();
        if (typeof Notification !== "undefined" && Notification.permission === "granted" && document.visibilityState !== "visible") {
          const n = new Notification(`Novo ${KIND[r.kind]?.toLowerCase() ?? "pedido"}`, { body: `${r.full_name}${r.service ? ` · ${r.service}` : ""}`, tag: r.id, icon: "/brand/icon-192.png" });
          n.onclick = () => { window.focus(); navigate("/admin/pedidos"); n.close(); };
        }
      })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "requests" }, refresh)
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "requests" }, refresh)
      .subscribe((status) => setLive(status === "SUBSCRIBED"));
    // Plano B: atualiza o contador a cada 60 s, mesmo sem Realtime.
    const t = setInterval(refresh, 60000);
    return () => { clearInterval(t); supabase!.removeChannel(channel); };
  }, [refresh, navigate]);

  useEffect(() => {
    document.title = pending > 0 ? `(${pending}) ${baseTitle.current}` : baseTitle.current;
  }, [pending]);

  const enableNotifications = () => {
    if (typeof Notification === "undefined") return;
    Notification.requestPermission().then(setPerm);
  };

  return (
    <AlertsContext.Provider value={{ pending, refresh, live, notifyPermission: perm, enableNotifications }}>
      {children}
      <div aria-live="polite" className="fixed bottom-4 right-4 z-[80] flex w-[min(380px,calc(100vw-2rem))] flex-col gap-3">
        {toasts.map((r) => (
          <div key={r.id} className="animate-fade-up overflow-hidden rounded-2xl border border-electric/30 bg-navy-950 text-white shadow-2xl">
            <div className="flex items-start gap-3 p-4">
              <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric">
                <BellRing className="h-5 w-5" />
                <span className="absolute inset-0 animate-ping rounded-xl bg-electric/50" />
              </span>
              <button className="min-w-0 flex-1 text-left" onClick={() => { navigate("/admin/pedidos"); setToasts((t) => t.filter((x) => x.id !== r.id)); }}>
                <p className="text-xs font-semibold uppercase tracking-wider text-electric-400">Novo · {KIND[r.kind] ?? "Pedido"}</p>
                <p className="mt-0.5 truncate font-display font-bold">{r.full_name}</p>
                <p className="truncate text-sm text-mist-300">{r.service ?? r.message}</p>
              </button>
              <button onClick={() => setToasts((t) => t.filter((x) => x.id !== r.id))} aria-label="Fechar aviso" className="rounded-lg p-1 text-mist-300 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </AlertsContext.Provider>
  );
}
