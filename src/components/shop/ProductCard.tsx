import { Link } from "react-router-dom";
import { ArrowRight, Package, Cctv, HardDrive, Fingerprint, DoorOpen, Cog, Cable, Router, Monitor, BatteryCharging, Keyboard, Laptop, Printer, type LucideIcon } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { publicMediaUrl } from "@/lib/supabase";
import { waProductLink } from "@/lib/whatsapp";
import { AVAILABILITY_LABEL, type ProductRow } from "@/lib/types";
import { hasPromo } from "@/data/shop";

export const formatKz = (n: number) => new Intl.NumberFormat("pt-AO", { style: "currency", currency: "AOA", maximumFractionDigits: 0 }).format(n);

const CATEGORY_ICONS: [RegExp, LucideIcon][] = [
  [/c[âa]mara|cctv/i, Cctv], [/gravador|dvr|nvr/i, HardDrive], [/acesso|biom/i, Fingerprint], [/videoporteiro|porteiro/i, DoorOpen], [/motor|port[ãa]o/i, Cog],
  [/router|switch|wi-?fi/i, Router], [/rede|cabo|cablag/i, Cable], [/port[áa]til/i, Laptop], [/impressor/i, Printer], [/computador|monitor/i, Monitor],
  [/ups|bateria/i, BatteryCharging], [/acess[óo]rio|teclado|rato/i, Keyboard],
];
export const iconFor = (text?: string): LucideIcon => CATEGORY_ICONS.find(([re]) => re.test(text ?? ""))?.[1] ?? Package;

export const productPath = (p: ProductRow) => `/loja/produto/${p.id}`;

/** Preço do produto: só aparece quando o administrador o tornou visível. */
export function Price({ product, large = false }: { product: ProductRow; large?: boolean }) {
  if (!product.show_price || product.price == null) return <span className={`${large ? "text-base" : "text-sm"} font-semibold text-navy-900/70`}>Preço sob consulta</span>;
  if (hasPromo(product)) {
    return (
      <span className="flex flex-wrap items-baseline gap-x-2">
        <span className={`font-display font-extrabold text-electric ${large ? "text-3xl" : "text-lg"}`}>{formatKz(product.promo_price!)}</span>
        <s className={`${large ? "text-base" : "text-xs"} text-navy-900/50`}>{formatKz(product.price)}</s>
      </span>
    );
  }
  return <span className={`font-display font-extrabold text-navy-950 ${large ? "text-3xl" : "text-lg"}`}>{formatKz(product.price)}</span>;
}

export function ProductImage({ product, category, className = "" }: { product: ProductRow; category?: string; className?: string }) {
  const img = publicMediaUrl(product.image_path);
  if (img) return <img src={img} alt={product.name} loading="lazy" className={`h-full w-full object-contain p-5 ${className}`} />;
  const Icon = iconFor(`${category ?? ""} ${product.name}`);
  return (
    <div className={`flex h-full items-center justify-center bg-gradient-to-br from-mist to-[#e3ebf5] ${className}`}>
      <Icon strokeWidth={1.2} className="h-16 w-16 text-electric/70" aria-hidden="true" />
    </div>
  );
}

/** Cartão de produto (Loja, destaques e produtos relacionados). */
export function ProductCard({ product, category }: { product: ProductRow; category?: string }) {
  const promo = hasPromo(product);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-950/[0.08] bg-white transition duration-200 hover:-translate-y-0.5 hover:border-electric/30 hover:shadow-[0_18px_40px_-24px_rgba(6,21,43,.45)]">
      <Link to={productPath(product)} className="relative block aspect-[4/3.2] overflow-hidden bg-mist" tabIndex={-1} aria-hidden="true">
        <ProductImage product={product} category={category} />
        {promo && <span className="absolute left-3 top-3 rounded-md bg-electric px-2 py-0.5 text-[11px] font-bold uppercase text-white">Promoção</span>}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        {category && <p className="text-[11px] font-semibold uppercase tracking-wide text-electric">{category}</p>}
        <h3 className="mt-1 font-display text-[15px] font-bold leading-snug text-navy-950">
          <Link to={productPath(product)} className="hover:text-electric">{product.name}</Link>
        </h3>
        {product.description && <p className="mt-1.5 line-clamp-2 text-sm text-navy-900/65">{product.description}</p>}
        <div className="mt-auto pt-3">
          <Price product={product} />
          <p className="mt-0.5 text-xs text-navy-900/50">{AVAILABILITY_LABEL[product.availability]}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link to={productPath(product)} className="btn-outline px-2 py-2 text-xs">Ver produto <ArrowRight className="h-3.5 w-3.5" /></Link>
            <a href={waProductLink(product.name, "orcamento")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-2 py-2 text-xs"><WhatsAppIcon className="h-3.5 w-3.5" /> Orçamento</a>
          </div>
        </div>
      </div>
    </article>
  );
}
