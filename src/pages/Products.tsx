import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, PackageSearch, Package, X, SlidersHorizontal } from "lucide-react";
import { Seo } from "@/components/Seo";
import { WhatsAppIcon } from "@/components/ui/icons";
import { CtaBand } from "@/components/blocks";
import { ProductCard } from "@/components/shop/ProductCard";
import { useCategories, usePublicProducts } from "@/lib/usePublicData";
import { waLink } from "@/lib/whatsapp";
import { PRODUCT_CATEGORIES } from "@/data/services";
import { SHOP_CATEGORIES, SHOP_SECTIONS, categoryNameOf, findGroup, hasPromo, inGroup } from "@/data/shop";
import type { CategoryRow } from "@/lib/types";

export { formatKz } from "@/components/shop/ProductCard";

export default function Products() {
  const products = usePublicProducts();
  const categories = useCategories();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const cat = params.get("categoria");
  const group = findGroup(params.get("grupo"));
  const promoOnly = params.get("promocoes") === "1";

  // Sem base de dados (pré-visualização), as categorias vêm da lista base.
  const cats: CategoryRow[] = useMemo(
    () => categories.data.length ? categories.data : (products.data.some((p) => p.id.startsWith("amostra-")) ? PRODUCT_CATEGORIES.map((n, i) => ({ id: n, name: n, slug: n, sort_order: i })) : []),
    [categories.data, products.data],
  );
  const set = (k: string, v: string | null) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v); else next.delete(k);
    if (k === "grupo") next.delete("categoria");
    if (k === "categoria") next.delete("grupo");
    setParams(next, { replace: true });
  };

  const filtered = products.data.filter((p) => {
    if (group && !inGroup(p, group, cats)) return false;
    if (cat && p.category_id !== cat) return false;
    if (promoOnly && !hasPromo(p)) return false;
    const t = q.trim().toLowerCase();
    if (!t) return true;
    return [p.name, p.description ?? "", categoryNameOf(p, cats)].some((s) => s.toLowerCase().includes(t));
  });
  const promoCount = products.data.filter(hasPromo).length;
  const title = promoOnly ? "Promoções" : group?.title ?? cats.find((c) => c.id === cat)?.name ?? "Loja";
  const anyFilter = Boolean(q || cat || group || promoOnly);

  return (
    <>
      <Seo title={title === "Loja" ? "Loja – equipamentos de informática, segurança eletrónica e redes" : `${title} – Loja`} description="Câmaras de vigilância, DVR/NVR, controlo de acessos, videoporteiros, motores para portões, redes, computadores, UPS e acessórios em Angola. Peça o preço ou um orçamento pelo WhatsApp." />

      <section className="border-b border-navy-950/[0.06] bg-gradient-to-b from-[#eef4fb] to-white">
        <div className="container py-8 sm:py-10">
          <nav aria-label="Caminho" className="text-xs text-navy-900/55"><Link to="/" className="hover:text-electric">Início</Link> / <Link to="/loja" className="hover:text-electric">Loja</Link>{title !== "Loja" && <> / <span className="text-navy-900">{title}</span></>}</nav>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-navy-950 sm:text-4xl">{title}</h1>
          <p className="mt-2 max-w-2xl text-navy-900/70">{group?.text ?? "Equipamentos de informática, segurança eletrónica e redes. Peça o preço ou um orçamento pelo WhatsApp."}</p>
          <label className="relative mt-6 block max-w-xl">
            <span className="sr-only">Pesquisar produtos</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-900/40" />
            <input type="search" value={q} onChange={(e) => set("q", e.target.value || null)} placeholder="Pesquisar produtos…" className="input pl-11" />
          </label>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-12">
        <div className="container grid gap-8 lg:grid-cols-[250px_1fr]">
          {/* Filtros */}
          <aside aria-label="Filtros" className="min-w-0 lg:sticky lg:top-32 lg:self-start">
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-navy-950"><SlidersHorizontal className="h-4 w-4" /> Filtrar</p>
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
              <FilterButton active={!anyFilter || (!group && !cat && !promoOnly)} onClick={() => setParams(q ? { q } : {}, { replace: true })}>Todos os produtos</FilterButton>
              {promoCount > 0 && <FilterButton active={promoOnly} onClick={() => set("promocoes", promoOnly ? null : "1")}>Promoções ({promoCount})</FilterButton>}
              <p className="hidden pt-3 text-[11px] font-semibold uppercase tracking-wider text-navy-900/45 lg:block">Áreas</p>
              {SHOP_SECTIONS.map((g) => <FilterButton key={g.slug} active={group?.slug === g.slug} onClick={() => set("grupo", group?.slug === g.slug ? null : g.slug)}>{g.title}</FilterButton>)}
              <p className="hidden pt-3 text-[11px] font-semibold uppercase tracking-wider text-navy-900/45 lg:block">Categorias</p>
              {SHOP_CATEGORIES.slice(1).map((g) => <FilterButton key={g.slug} active={group?.slug === g.slug} onClick={() => set("grupo", group?.slug === g.slug ? null : g.slug)}>{g.title}</FilterButton>)}
              {cats.length > 0 && <p className="hidden pt-3 text-[11px] font-semibold uppercase tracking-wider text-navy-900/45 lg:block">Tipos de produto</p>}
              {cats.map((c) => <FilterButton key={c.id} active={cat === c.id} onClick={() => set("categoria", cat === c.id ? null : c.id)}>{c.name}</FilterButton>)}
            </div>
          </aside>

          {/* Produtos */}
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm text-navy-900/60">
              <span>{products.loading ? "A carregar…" : `${filtered.length} ${filtered.length === 1 ? "produto" : "produtos"}`}</span>
              {anyFilter && <button type="button" onClick={() => setParams({}, { replace: true })} className="inline-flex items-center gap-1 font-medium text-electric hover:underline"><X className="h-4 w-4" /> Limpar filtros</button>}
            </div>
            {products.loading ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-96 animate-pulse rounded-2xl bg-mist" />)}</div>
            ) : products.data.length === 0 ? (
              <EmptyState title="Catálogo em atualização" text="Estamos a preparar o catálogo online. Diga-nos que equipamento procura e respondemos pelo WhatsApp." />
            ) : filtered.length === 0 ? (
              <EmptyState icon="search" title={promoOnly ? "Sem promoções de momento" : "Ainda não há produtos aqui"} text={`Peça-nos ${group ? `equipamento de ${group.title.toLowerCase()}` : "o que procura"} pelo WhatsApp: indicamos o que temos disponível.`} />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((p) => <ProductCard key={p.id} product={p} category={categoryNameOf(p, cats)} />)}
              </div>
            )}
          </div>
        </div>
      </section>
      <CtaBand title="Não encontrou o que procura?" text="Diga-nos que equipamento precisa. Ajudamos a escolher e indicamos o que temos disponível." />
    </>
  );
}

function FilterButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`shrink-0 rounded-full border px-3.5 py-1.5 text-left text-sm transition lg:rounded-lg lg:border-transparent lg:px-3 lg:py-2 ${active ? "border-electric bg-electric text-white lg:bg-electric/10 lg:text-electric lg:font-semibold" : "border-navy-950/10 text-navy-900/80 hover:text-electric lg:hover:bg-mist"}`}>
      {children}
    </button>
  );
}

function EmptyState({ title, text, icon }: { title: string; text: string; icon?: "search" }) {
  const I = icon === "search" ? PackageSearch : Package;
  return (
    <div className="rounded-2xl border border-dashed border-navy-950/15 bg-mist/50 p-10 text-center">
      <I className="mx-auto h-10 w-10 text-electric" />
      <h2 className="mt-4 font-display text-xl font-bold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-navy-900/65">{text}</p>
      <a href={waLink("Olá, C.O CONNECT! Gostaria de saber se têm o seguinte equipamento: ")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6"><WhatsAppIcon /> Perguntar pelo WhatsApp</a>
    </div>
  );
}
