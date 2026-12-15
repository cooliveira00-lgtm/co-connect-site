import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { waLink } from "@/lib/whatsapp";

const BUBBLE_KEY = "co-wa-bubble";

export function WhatsAppFloat() {
  // Pequeno balão de convite: aparece uma vez por visita, alguns segundos depois de abrir o site.
  const [bubble, setBubble] = useState(false);
  useEffect(() => {
    try { if (sessionStorage.getItem(BUBBLE_KEY)) return; } catch { /* sem sessionStorage */ }
    const show = window.setTimeout(() => { setBubble(true); try { sessionStorage.setItem(BUBBLE_KEY, "1"); } catch { /* ignore */ } }, 6000);
    const hide = window.setTimeout(() => setBubble(false), 16000);
    return () => { window.clearTimeout(show); window.clearTimeout(hide); };
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-end gap-3 sm:bottom-6 sm:right-6">
      {bubble && (
        <div className="wa-bubble relative mb-2 max-w-[15rem] rounded-2xl rounded-br-sm bg-white px-4 py-3 pr-8 text-sm text-navy-950 shadow-[0_18px_40px_-12px_rgba(6,21,43,.45)] ring-1 ring-navy-950/5" role="status">
          <strong className="block font-semibold">Precisa de ajuda?</strong>
          <span className="text-navy-900/70">Fale connosco pelo WhatsApp.</span>
          <button type="button" onClick={() => setBubble(false)} aria-label="Fechar aviso" className="absolute right-1.5 top-1.5 rounded-full p-1 text-navy-900/40 hover:bg-mist hover:text-navy-900"><X className="h-3.5 w-3.5" /></button>
        </div>
      )}
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a C.O CONNECT pelo WhatsApp"
        onClick={() => setBubble(false)}
        className="group relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1FAF54] text-white shadow-[0_12px_30px_-8px_rgba(31,175,84,.7)] transition hover:scale-110 hover:bg-[#25C063] active:scale-95"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#1FAF54]/40 [animation-duration:2.6s]" />
        <span className="wa-nudge inline-flex"><WhatsAppIcon className="h-7 w-7" /></span>
        {!bubble && (
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-navy-950 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100 sm:block">
            Fale connosco
          </span>
        )}
      </a>
    </div>
  );
}
