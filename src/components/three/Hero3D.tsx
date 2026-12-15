import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { MousePointerClick } from "lucide-react";

const HeroScene = lazy(() => import("./HeroScene"));

/** Decide se o aparelho aguenta a cena 3D. Caso contrário fica a imagem estática. */
function canRender3D(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number };
  if (nav.connection?.saveData || /(^|-)2g$/.test(nav.connection?.effectiveType ?? "")) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 2) return false;
  if (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency < 3) return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

/**
 * Topo 3D: mostra a imagem de imediato e, depois de a página carregar, troca-a pela
 * cena 3D interativa (carregada à parte, só em aparelhos capazes).
 */
export function Hero3D({ fallback }: { fallback: ReactNode }) {
  const navigate = useNavigate();
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    if (!canRender3D()) return;
    setCompact(window.innerWidth < 768);
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const start = () => setEnabled(true);
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1500 }); else window.setTimeout(start, 600);
  }, []);

  return (
    <div className="relative">
      <div className={`transition-opacity duration-700 ${ready ? "pointer-events-none opacity-0" : "opacity-100"}`} aria-hidden={ready}>{fallback}</div>
      {enabled && (
        <div className={`absolute -inset-x-6 -inset-y-10 transition-opacity duration-1000 sm:-inset-x-10 ${ready ? "opacity-100" : "opacity-0"}`} style={{ maskImage: "radial-gradient(ellipse 72% 70% at 50% 50%, #000 62%, transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 72% 70% at 50% 50%, #000 62%, transparent 100%)" }} role="img" aria-label="Ilustração 3D interativa: escudo de segurança, câmara de vigilância, câmara dome e bastidor de rede">
          <Suspense fallback={null}>
            <HeroScene compact={compact} onReady={() => setReady(true)} onHover={setLabel} onSelect={(to) => navigate(to)} />
          </Suspense>
          <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center">
            <span className={`glass inline-flex items-center gap-2 rounded-full bg-navy-950/70 px-3.5 py-1.5 text-xs font-medium text-white transition ${label ? "scale-105 border-electric-500/60" : "text-mist-300"}`}>
              <MousePointerClick className="h-3.5 w-3.5 text-electric-400" />
              {label ? <>{label} · <span className="text-electric-400">ver serviço</span></> : "Arraste para rodar · toque num objeto"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
