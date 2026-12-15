import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * Cena 3D do topo da página inicial: escudo de segurança, câmara CCTV, câmara dome,
 * bastidor de rede e anel de ligações. Construída só com formas geométricas
 * (sem modelos descarregados), para ficar leve.
 */

const ELECTRIC = "#168FE5";
const ELECTRIC_SOFT = "#7cc8ff";

export type HotspotId = "cctv" | "network" | "perimeter" | "access";
export const HOTSPOTS: Record<HotspotId, { label: string; slug: string }> = {
  cctv: { label: "Câmaras de vigilância (CCTV)", slug: "cameras-de-vigilancia-cctv" },
  network: { label: "Informática e redes", slug: "informatica-e-redes" },
  perimeter: { label: "Segurança perimetral", slug: "seguranca-perimetral" },
  access: { label: "Controlo de acessos", slug: "controlo-de-acessos" },
};

type Input = { px: number; py: number; scroll: number; drag: number; vel: number; dragging: boolean; moved: number };

function useHover(id: HotspotId, hovered: HotspotId | null, setHovered: (h: HotspotId | null) => void, onSelect: (h: HotspotId) => void) {
  return {
    onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setHovered(id); },
    onPointerOut: () => setHovered(null),
    onClick: (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelect(id); },
    active: hovered === id,
  };
}

/** Anima a escala/brilho de um grupo quando está em destaque. */
function useLift(ref: MutableRefObject<THREE.Group | null>, active: boolean, phase: number, amp = 0.08) {
  useFrame(({ clock }, dt) => {
    const g = ref.current; if (!g) return;
    const s = THREE.MathUtils.damp(g.scale.x, active ? 1.1 : 1, 8, dt);
    g.scale.setScalar(s);
    g.position.y = g.userData.baseY + Math.sin(clock.elapsedTime * 0.9 + phase) * amp;
  });
}

function Shield({ hovered, setHovered, onSelect }: SceneProps) {
  const h = useHover("perimeter", hovered, setHovered, onSelect);
  const ref = useRef<THREE.Group>(null);
  const glow = useRef<THREE.MeshStandardMaterial>(null);
  const { geo, outline } = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 1.55);
    s.bezierCurveTo(0.45, 1.35, 0.95, 1.25, 1.3, 1.25);
    s.lineTo(1.3, 0.15);
    s.bezierCurveTo(1.3, -0.75, 0.7, -1.3, 0, -1.72);
    s.bezierCurveTo(-0.7, -1.3, -1.3, -0.75, -1.3, 0.15);
    s.lineTo(-1.3, 1.25);
    s.bezierCurveTo(-0.95, 1.25, -0.45, 1.35, 0, 1.55);
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.32, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.08, bevelSegments: 4, curveSegments: 36 });
    geo.center();
    const pts = s.getSpacedPoints(120).map((p) => new THREE.Vector3(p.x * 0.8, p.y * 0.8 - 0.02, 0.27));
    const outline = new THREE.BufferGeometry().setFromPoints(pts);
    return { geo, outline };
  }, []);
  const check = useMemo(() => {
    const seg = (a: [number, number], b: [number, number]) => {
      const dx = b[0] - a[0], dy = b[1] - a[1];
      return { pos: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.3] as [number, number, number], len: Math.hypot(dx, dy) + 0.13, rot: Math.atan2(dy, dx) };
    };
    return [seg([-0.5, 0.02], [-0.14, -0.36]), seg([-0.14, -0.36], [0.55, 0.42])];
  }, []);
  useLift(ref, h.active, 0, 0.06);
  useFrame(({ clock }) => { if (glow.current) glow.current.emissiveIntensity = (h.active ? 3.2 : 2) + Math.sin(clock.elapsedTime * 2) * 0.5; });
  return (
    <group ref={ref} userData={{ baseY: 0 }} onPointerOver={h.onPointerOver} onPointerOut={h.onPointerOut} onClick={h.onClick}>
      <mesh geometry={geo} castShadow>
        <meshPhysicalMaterial color="#14407a" metalness={0.55} roughness={0.3} clearcoat={0.6} clearcoatRoughness={0.25} />
      </mesh>
      <lineLoop geometry={outline}>
        <lineBasicMaterial color={ELECTRIC_SOFT} toneMapped={false} />
      </lineLoop>
      {check.map((c, i) => (
        <mesh key={i} position={c.pos} rotation={[0, 0, c.rot]}>
          <boxGeometry args={[c.len, 0.15, 0.08]} />
          <meshStandardMaterial ref={i === 0 ? glow : undefined} color={ELECTRIC} emissive={ELECTRIC} emissiveIntensity={2} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function BulletCamera({ hovered, setHovered, onSelect, input }: SceneProps) {
  const h = useHover("cctv", hovered, setHovered, onSelect);
  const ref = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const led = useRef<THREE.MeshStandardMaterial>(null);
  const body = useMemo(() => new RoundedBoxGeometry(1.25, 0.42, 0.46, 4, 0.12), []);
  useLift(ref, h.active, 1.3);
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    if (head.current) {
      // "Vigia": varre devagar e acompanha o ponteiro.
      const target = Math.sin(t * 0.5) * 0.35 + input.current.px * 0.5 + 0.35;
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, target, 3, dt);
      head.current.rotation.z = THREE.MathUtils.damp(head.current.rotation.z, -0.22 + input.current.py * 0.15, 3, dt);
    }
    if (led.current) led.current.emissiveIntensity = Math.sin(t * 4) > 0 ? 4 : 0.6;
  });
  return (
    <group ref={ref} position={[2.45, 1.45, 0.3]} userData={{ baseY: 1.45 }} onPointerOver={h.onPointerOver} onPointerOut={h.onPointerOut} onClick={h.onClick}>
      {/* suporte */}
      <mesh position={[0.25, 0.62, 0]}><cylinderGeometry args={[0.3, 0.3, 0.07, 32]} /><meshStandardMaterial color="#dfe6ee" metalness={0.3} roughness={0.4} /></mesh>
      <mesh position={[0.25, 0.4, 0]}><cylinderGeometry args={[0.06, 0.08, 0.42, 16]} /><meshStandardMaterial color="#c9d3de" metalness={0.4} roughness={0.35} /></mesh>
      <group ref={head} position={[0.25, 0.2, 0]}>
        <group position={[-0.35, 0, 0]}>
          <mesh geometry={body}><meshPhysicalMaterial color={h.active ? "#ffffff" : "#eef3f8"} metalness={0.2} roughness={0.25} clearcoat={0.8} /></mesh>
          {/* pala */}
          <mesh position={[-0.12, 0.26, 0]}><boxGeometry args={[1.45, 0.05, 0.54]} /><meshStandardMaterial color="#e3e9f0" metalness={0.2} roughness={0.35} /></mesh>
          {/* lente */}
          <mesh position={[-0.64, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.17, 0.17, 0.06, 32]} /><meshStandardMaterial color="#06101f" metalness={0.9} roughness={0.1} /></mesh>
          <mesh position={[-0.67, 0, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.13, 0.018, 12, 40]} /><meshStandardMaterial color={ELECTRIC} emissive={ELECTRIC} emissiveIntensity={2.4} toneMapped={false} /></mesh>
          <mesh position={[-0.675, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.07, 0.07, 0.02, 24]} /><meshPhysicalMaterial color="#1b3d6e" metalness={1} roughness={0.05} clearcoat={1} /></mesh>
          {/* LED de gravação */}
          <mesh position={[-0.62, 0.15, 0.17]}><sphereGeometry args={[0.025, 12, 12]} /><meshStandardMaterial ref={led} color="#ff4d4d" emissive="#ff2a2a" emissiveIntensity={3} toneMapped={false} /></mesh>
        </group>
      </group>
    </group>
  );
}

function DomeCamera({ hovered, setHovered, onSelect }: SceneProps) {
  const h = useHover("access", hovered, setHovered, onSelect);
  const ref = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  useLift(ref, h.active, 2.6);
  useFrame((_, dt) => { if (ring.current) ring.current.rotation.z += dt * 0.8; });
  return (
    <group ref={ref} position={[2.15, -1.45, 0.7]} rotation={[0.35, -0.4, 0]} userData={{ baseY: -1.45 }} onPointerOver={h.onPointerOver} onPointerOut={h.onPointerOut} onClick={h.onClick}>
      <mesh><cylinderGeometry args={[0.52, 0.56, 0.16, 48]} /><meshPhysicalMaterial color="#eef3f8" metalness={0.2} roughness={0.3} clearcoat={0.7} /></mesh>
      <mesh position={[0, 0.08, 0]}><sphereGeometry args={[0.4, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshPhysicalMaterial color="#0a1730" metalness={0.6} roughness={0.05} transmission={0} clearcoat={1} clearcoatRoughness={0.02} /></mesh>
      <mesh ref={ring} position={[0, 0.09, 0]} rotation={[-Math.PI / 2, 0, 0]}><torusGeometry args={[0.44, 0.015, 8, 64, Math.PI * 1.4]} /><meshStandardMaterial color={ELECTRIC} emissive={ELECTRIC} emissiveIntensity={2.2} toneMapped={false} /></mesh>
    </group>
  );
}

function Rack({ hovered, setHovered, onSelect }: SceneProps) {
  const h = useHover("network", hovered, setHovered, onSelect);
  const ref = useRef<THREE.Group>(null);
  const shell = useMemo(() => new RoundedBoxGeometry(1.15, 2.7, 0.9, 4, 0.08), []);
  const leds = useRef<THREE.MeshStandardMaterial[]>([]);
  const units = [0.95, 0.62, 0.29, -0.04, -0.37, -0.7, -1.0];
  useLift(ref, h.active, 4.1, 0.05);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    leds.current.forEach((m, i) => { if (m) m.emissiveIntensity = Math.sin(t * (3 + (i % 5)) + i * 1.7) > 0.2 ? 3.2 : 0.4; });
  });
  return (
    <group ref={ref} position={[-2.65, -0.15, -0.9]} rotation={[0, 0.45, 0]} userData={{ baseY: -0.15 }} onPointerOver={h.onPointerOver} onPointerOut={h.onPointerOut} onClick={h.onClick}>
      <mesh geometry={shell}><meshPhysicalMaterial color="#0c2140" metalness={0.7} roughness={0.35} clearcoat={0.5} /></mesh>
      {units.map((y, u) => (
        <group key={u} position={[0, y, 0.455]}>
          <mesh><boxGeometry args={[0.95, 0.24, 0.03]} /><meshStandardMaterial color={u === 3 ? "#173a63" : "#122d50"} metalness={0.5} roughness={0.4} /></mesh>
          {/* portas de rede */}
          {u % 2 === 1 && Array.from({ length: 8 }, (_, p) => (
            <mesh key={p} position={[-0.3 + p * 0.075, -0.02, 0.02]}><boxGeometry args={[0.05, 0.05, 0.01]} /><meshStandardMaterial color="#04101f" /></mesh>
          ))}
          {[0, 1, 2].map((k) => (
            <mesh key={k} position={[0.3 + k * 0.06, 0.05, 0.02]}>
              <boxGeometry args={[0.03, 0.03, 0.01]} />
              <meshStandardMaterial ref={(m) => { if (m) leds.current[u * 3 + k] = m; }} color={k === 2 ? "#34d399" : ELECTRIC} emissive={k === 2 ? "#34d399" : ELECTRIC} emissiveIntensity={2} toneMapped={false} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

/** Anel de rede com nós e pulsos de dados à volta do escudo. */
function NetworkRing() {
  const ref = useRef<THREE.Group>(null);
  const pulses = useRef<THREE.Mesh[]>([]);
  const R = 2.25, N = 9;
  const { nodes, line } = useMemo(() => {
    const nodes = Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2; return new THREE.Vector3(Math.cos(a) * R, Math.sin(a * 2) * 0.12, Math.sin(a) * R); });
    const line = new THREE.BufferGeometry().setFromPoints([...nodes, nodes[0]]);
    return { nodes, line };
  }, []);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(nodes, true), [nodes]);
  useFrame(({ clock }, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.18;
    pulses.current.forEach((m, i) => { if (m) m.position.copy(curve.getPointAt(((clock.elapsedTime * 0.08) + i / 3) % 1)); });
  });
  return (
    <group rotation={[0.32, 0, -0.12]}>
      <group ref={ref}>
        <line>
          <primitive object={line} attach="geometry" />
          <lineBasicMaterial color={ELECTRIC} transparent opacity={0.45} toneMapped={false} />
        </line>
        {nodes.map((p, i) => (
          <mesh key={i} position={p}><sphereGeometry args={[0.06, 16, 16]} /><meshStandardMaterial color={ELECTRIC_SOFT} emissive={ELECTRIC} emissiveIntensity={2.5} toneMapped={false} /></mesh>
        ))}
        {[0, 1, 2].map((i) => (
          <mesh key={i} ref={(m) => { if (m) pulses.current[i] = m; }}><sphereGeometry args={[0.04, 12, 12]} /><meshBasicMaterial color="#ffffff" toneMapped={false} /></mesh>
        ))}
      </group>
    </group>
  );
}

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 3, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.6, r * Math.sin(ph) * Math.sin(th) - 1.5], i * 3);
    }
    return new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(pos, 3));
  }, [count]);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y -= dt * 0.03; });
  return <points ref={ref} geometry={geo}><pointsMaterial color={ELECTRIC_SOFT} size={0.035} sizeAttenuation transparent opacity={0.7} depthWrite={false} /></points>;
}

function FloorGlow() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const g = c.getContext("2d")!; const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(22,143,229,0.55)"); grd.addColorStop(1, "rgba(22,143,229,0)");
    g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  return <mesh position={[0, -2.25, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[6.5, 6.5]} /><meshBasicMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>;
}

type SceneProps = { hovered: HotspotId | null; setHovered: (h: HotspotId | null) => void; onSelect: (h: HotspotId) => void; input: MutableRefObject<Input> };

function Rig({ children, input }: { children: React.ReactNode; input: MutableRefObject<Input> }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    const g = ref.current; if (!g) return;
    const inp = input.current;
    if (!inp.dragging) { inp.drag += inp.vel; inp.vel *= 0.94; }
    const ty = inp.px * 0.35 + inp.scroll * 0.9 + inp.drag;
    const tx = -inp.py * 0.12 + inp.scroll * 0.25;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, ty, 4, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, tx, 4, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, inp.scroll * 0.4, 4, dt);
  });
  return <group ref={ref}>{children}</group>;
}

export default function HeroScene({ onSelect, onHover, onReady, compact = false }: { onSelect: (slug: string) => void; onHover?: (label: string | null) => void; onReady?: () => void; compact?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [hovered, setHoveredState] = useState<HotspotId | null>(null);
  const input = useRef<Input>({ px: 0, py: 0, scroll: 0, drag: 0, vel: 0, dragging: false, moved: 0 });

  const setHovered = (h: HotspotId | null) => { setHoveredState(h); onHover?.(h ? HOTSPOTS[h].label : null); };
  const select = (h: HotspotId) => { if (input.current.moved > 8) return; onSelect(`/servicos/${HOTSPOTS[h].slug}`); };

  useEffect(() => {
    const el = wrap.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    const onMove = (e: PointerEvent) => {
      const inp = input.current;
      inp.px = (e.clientX / window.innerWidth) * 2 - 1;
      inp.py = (e.clientY / window.innerHeight) * 2 - 1;
    };
    // Progresso do scroll relativo à própria cena (-0.5 a entrar, +0.5 a sair).
    const onScroll = () => { const r = el.getBoundingClientRect(); const k = (window.innerHeight - r.top) / (window.innerHeight + r.height); input.current.scroll = Math.max(-0.5, Math.min(0.5, k - 0.5)); };
    onScroll();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    // Arrastar para rodar (com inércia).
    let lastX = 0;
    const down = (e: PointerEvent) => { input.current.dragging = true; input.current.vel = 0; input.current.moved = 0; lastX = e.clientX; };
    const move = (e: PointerEvent) => { if (!input.current.dragging) return; input.current.moved += Math.abs(e.clientX - lastX); const dx = (e.clientX - lastX) * 0.008; lastX = e.clientX; input.current.drag += dx; input.current.vel = dx; };
    const up = () => { input.current.dragging = false; };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove); window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up);
    };
  }, []);

  const props: SceneProps = { hovered, setHovered, onSelect: select, input };
  return (
    <div ref={wrap} className="h-full w-full touch-pan-y" style={{ cursor: hovered ? "pointer" : "grab" }}>
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={compact ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0.4, compact ? 12 : 8.6], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); requestAnimationFrame(() => onReady?.()); }}
        aria-hidden="true"
      >
        <ambientLight intensity={0.45} />
        <hemisphereLight args={["#bfe3ff", "#06152B", 0.6]} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} />
        <directionalLight position={[-1, 1, 8]} intensity={0.55} color="#d7ecff" />
        <pointLight position={[-4, 1, 3]} intensity={30} color={ELECTRIC} distance={14} />
        <pointLight position={[3, -2, -3]} intensity={18} color="#5aa8ff" distance={12} />
        <Rig input={input}>
          <Shield {...props} />
          <BulletCamera {...props} />
          <DomeCamera {...props} />
          <Rack {...props} />
          <NetworkRing />
          <Particles count={compact ? 120 : 260} />
        </Rig>
        <FloorGlow />
      </Canvas>
    </div>
  );
}
