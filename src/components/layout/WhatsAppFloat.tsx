import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { waLink, waPortugalLink } from "@/lib/whatsapp";
import { SITE } from "@/lib/site";

const BUBBLE_KEY = "co-wa-bubble";

/** Botão de WhatsApp: o visitante escolhe o contacto de Angola ou de Portugal (nunca misturados). */
export function WhatsAppFloat() {
  const [bubble, setBubble] = useState(false);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try { if (sessionStorage.getItem(BUBBLE_KEY)) return; } catch { /* sem sessionStorage */ }
    const show = window.setTimeout(() => { setBubble(true); try { sessionStorage.setItem(BUBBLE_KEY, "1"); } catch { /* ignore */ } }, 6000);
    const hide = window.setTimeout(() => setBubble(false), 16000);
    return () => { window.clearTimeout(show); window.clearTimeout(hide); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close); document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open ? (
        <div id="wa-escolha" className="wa-bubble w-64 rounded-2xl bg-white p-3 text-navy-950 shadow-[0_18px_40px_-12px_rgba(6,21,43,.45)] ring-1 ring-navy-950/5">
          <p className="px-2 pb-2 pt-1 text-sm font-semibold">Falar no WhatsApp</p>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-mist">
            <span className="text-xl" aria-hidden="true">{SITE.markets.angola.flag}</span>
            <span className="text-sm"><span className="block font-semibold">Angola</span><span className="text-navy-900/60">{SITE.markets.angola.whatsappDisplay}</span></span>
          </a>
          <a href={waPortugalLink()} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-mist">
            <span className="text-xl" aria-hidden="true">{SITE.markets.portugal.flag}</span>
            <span className="text-sm"><span className="block font-semibold">Portugal</span><span className="text-navy-900/60">{SITE.markets.portugal.whatsappDisplay}</span></span>
          </a>
        </div>
      ) : bubble && (
        <div className="wa-bubble relative max-w-[15rem] rounded-2xl rounded-br-sm bg-white px-4 py-3 pr-8 text-sm text-navy-950 shadow-[0_18px_40px_-12px_rgba(6,21,43,.45)] ring-1 ring-navy-950/5" role="status">
          <strong className="block font-semibold">Precisa de ajuda?</strong>
          <span className="text-navy-900/70">Fale connosco pelo WhatsApp.</span>
          <button type="button" onClick={() => setBubble(false)} aria-label="Fechar aviso" className="absolute right-1.5 top-1.5 rounded-full p-1 text-navy-900/40 hover:bg-mist hover:text-navy-900"><X className="h-3.5 w-3.5" /></button>
        </div>
      )}
      <button
        type="button"
        onClick={() => { setOpen((v) => !v); setBubble(false); }}
        aria-expanded={open}
        aria-controls="wa-escolha"
        aria-label={open ? "Fechar opções de WhatsApp" : "Falar com a C.O CONNECT pelo WhatsApp"}
        className="relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1FAF54] text-white shadow-[0_12px_30px_-8px_rgba(31,175,84,.7)] transition hover:bg-[#25C063] active:scale-95"
      >
        {!open && <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#1FAF54]/40 [animation-duration:2.6s]" />}
        {open ? <X className="h-6 w-6" /> : <WhatsAppIcon className="h-7 w-7" />}
      </button>
    </div>
  );
}
