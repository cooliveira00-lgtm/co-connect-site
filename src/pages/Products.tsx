import { useMemo, useState } from "react";
import { Search, PackageSearch, Package, MessageCircleQuestion, Cctv, HardDrive, Fingerprint, DoorOpen, Cog, Cable, Router, Monitor, BatteryCharging, Keyboard, type LucideIcon } from "lucide-react";
import { Seo } from "@/components/Seo";
import { PageHero } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/icons";
import { CtaBand } from "@/components/blocks";
import { useCategories, usePublicProducts } from "@/lib/usePublicData";
import { publicMediaUrl } from "@/lib/supabase";
import { waLink, waProductLink } from "@/lib/whatsapp";
import { PRODUCT_CATEGORIES } from "@/data/services";
import { AVAILABILITY_LABEL, type ProductRow } from "@/lib/types";

export const formatKz = (n: number) => new Intl.NumberFormat("pt-AO", { style: "currency", currency: "AOA", maximumFractionDigits: 0 }).format(n);

export default function Products() {
  const products = usePublicProducts();
  const categories = useCategories();
  const [cat, setCat] = useState<string>("all");
  const [q, setQ] = useState("");

  const catName = useMemo(() => new Map(categories.data.length ? categories.data.map((c) => [c.id, c.name]) : PRODUCT_CATEGORIES.map((n) => [n, n])), [categories.data]);
  const catList = categories.data.length ? categories.data.map((c) => ({ id: c.id, name: c.name })) : PRODUCT_CATEGORIES.map((n) => ({ id: n, name: n }));

  const filtered = products.data.filter((p) => {
    if (cat !== "all" && p.category_id !== cat) return false;
    const t = q.trim().toLowerCase();
    if (!t) return true;
    return [p.name, p.description ?? "", catName.get(p.category_id ?? "") ?? ""].some((s) => s.toLowerCase().includes(t));
  });

  const hasProducts = products.data.length > 0;

  return (
    <>
      <Seo title="Loja – equipamentos de segurança e informática" description="Câmaras de vigilância, DVR/NVR, controlo de acessos, videoporteiros, motores para portões, redes, computadores, UPS e acessórios em Angola. Consulte preços pelo WhatsApp." />
      <PageHero eyebrow="Loja C.O CONNECT" title="Equipamentos para segurança e tecnologia." intro="Consulte os equipamentos que comercializamos e peça o preço ou um orçamento diretamente pelo WhatsApp." />

      <section className="bg-mist py-12 sm:py-16">
        <div className="container">
          <div className="card flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Pesquisar produtos</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist-300" />
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Pesquisar produtos…" className="input pl-11" disabled={!hasProducts} />
            </label>
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin] lg:max-w-[60%]" role="tablist" aria-label="Filtrar por categoria">
              {[{ id: "all", name: "Todos" }, ...catList].map((c) => (
                <button key={c.id} role="tab" aria-selected={cat === c.id} disabled={!hasProducts && c.id !== "all"} onClick={() => setCat(c.id)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition disabled:opacity-50 ${cat === c.id ? "border-electric bg-electric text-white" : "border-navy-950/10 bg-white text-navy-900 hover:border-electric/50"}`}>
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {products.loading ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-80 animate-pulse rounded-2xl bg-white" />)}</div>
          ) : !hasProducts ? (
            <EmptyCatalog categories={catList.map((c) => c.name)} />
          ) : filtered.length === 0 ? (
            <div className="mt-16 text-center text-navy-900/60"><PackageSearch className="mx-auto h-10 w-10" /><p className="mt-3">Nenhum produto corresponde à pesquisa.</p></div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p, i) => <ProductCard key={p.id} product={p} category={catName.get(p.category_id ?? "")} index={i} />)}
            </div>
          )}
        </div>
      </section>
      <CtaBand title="Não encontrou o que procura?" text="Diga-nos que equipamento precisa. Ajudamos a escolher a solução adequada." />
    </>
  );
}

const CATEGORY_ICONS: [RegExp, LucideIcon][] = [
  [/câmara/i, Cctv], [/gravador|dvr|nvr/i, HardDrive], [/acesso/i, Fingerprint], [/videoporteiro/i, DoorOpen], [/motor|port[ãa]o/i, Cog],
  [/router|switch/i, Router], [/rede/i, Cable], [/computador/i, Monitor], [/ups|bateria/i, BatteryCharging], [/acess[óo]rio/i, Keyboard],
];
const iconFor = (category?: string): LucideIcon => CATEGORY_ICONS.find(([re]) => re.test(category ?? ""))?.[1] ?? Package;

function ProductCard({ product, category, index }: { product: ProductRow; category?: string; index: number }) {
  const img = publicMediaUrl(product.image_path);
  return (
    <Reveal delay={(index % 4) * 60} className="h-full">
      <article className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1">
        <div className="relative aspect-square overflow-hidden bg-mist">
          {img ? <img src={img} alt={product.name} loading="lazy" className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105" /> : <ProductPlaceholder category={category} />}
          {category && <span className="absolute left-3 top-3 rounded-full bg-navy-950/85 px-3 py-1 text-[11px] font-medium text-white">{category}</span>}
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg font-bold leading-snug">{product.name}</h3>
          {product.description && <p className="mt-2 line-clamp-3 flex-1 text-sm text-navy-900/70">{product.description}</p>}
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-navy-900/55">{AVAILABILITY_LABEL[product.availability]}</span>
            {product.show_price && product.price != null && <span className="font-display text-base font-bold text-electric">{formatKz(product.price)}</span>}
          </div>
          <div className="mt-4 grid gap-2">
            <a href={waProductLink(product.name, "preco")} target="_blank" rel="noopener noreferrer" className="btn-outline py-2.5 text-xs"><MessageCircleQuestion className="h-4 w-4" /> Consultar preço</a>
            <a href={waProductLink(product.name, "orcamento")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp py-2.5 text-xs"><WhatsAppIcon className="h-4 w-4" /> Orçamento pelo WhatsApp</a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProductPlaceholder({ category }: { category?: string }) {
  const Icon = iconFor(category);
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute h-40 w-40 rounded-full bg-electric/25 blur-3xl" />
      <Icon strokeWidth={1.3} className="relative h-20 w-20 text-electric-400 transition duration-500 group-hover:scale-110" />
    </div>
  );
}

function EmptyCatalog({ categories }: { categories: string[] }) {
  return (
    <div className="mt-10">
      <div className="rounded-2xl border border-dashed border-navy-950/15 bg-white p-8 text-center">
        <Package className="mx-auto h-10 w-10 text-electric" />
        <h2 className="mt-4 font-display text-xl font-bold">Catálogo em atualização</h2>
        <p className="mx-auto mt-2 max-w-lg text-navy-900/65">Estamos a preparar o catálogo online. Entretanto, escolha a categoria e peça informações pelo WhatsApp.</p>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {categories.map((c) => (
          <a key={c} href={waLink(`Olá, C.O CONNECT! Gostaria de informações sobre: ${c}.`)} target="_blank" rel="noopener noreferrer"
            className="group flex items-center justify-between gap-2 rounded-xl border border-navy-950/10 bg-white px-4 py-3.5 text-sm font-medium transition hover:border-[#1FAF54]">
            {c} <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#1FAF54] opacity-60 group-hover:opacity-100" />
          </a>
        ))}
      </div>
    </div>
  );
}
