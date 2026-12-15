import { Cctv, Fingerprint, Fence, Router, Laptop, Cable, BatteryCharging, House, type LucideIcon } from "lucide-react";
import type { CategoryRow, ProductRow } from "@/lib/types";

/**
 * Organização da Loja. Os grupos não são guardados na base de dados: cada produto entra num grupo
 * pelo nome da sua categoria (ou do próprio produto). Assim as categorias criadas no painel
 * aparecem automaticamente no grupo certo.
 */
export type ShopGroup = { slug: string; title: string; text: string; icon: LucideIcon; match: RegExp };

/** Os três grandes grupos do menu principal. */
export const SHOP_SECTIONS: ShopGroup[] = [
  { slug: "informatica", title: "Informática", text: "Computadores, monitores, impressoras e acessórios.", icon: Laptop,
    match: /computador|port[áa]til|monitor|impressor|tablet|perif[ée]ric|carregador|teclado|rato|inform[áa]tic|smartphone|telem[óo]vel/i },
  { slug: "seguranca-eletronica", title: "Segurança Eletrónica", text: "Videovigilância, controlo de acessos e segurança perimetral.", icon: Cctv,
    match: /c[âa]mara|cctv|dvr|nvr|gravador|vigil[âa]ncia|alarme|acesso|biom[ée]tric|videoporteiro|porteiro|fechadura|cerca|port[ãa]o|motor/i },
  { slug: "redes-e-infraestrutura", title: "Redes e Infraestrutura", text: "Routers, switches, Wi-Fi, cablagem, servidores e UPS.", icon: Router,
    match: /rede|router|switch|access point|antena|wi-?fi|cablag|cabo|servidor|ups|bateria|armazenamento|disco/i },
];

/** Cartões de categorias da página inicial e da Loja. */
export const SHOP_CATEGORIES: ShopGroup[] = [
  SHOP_SECTIONS[0],
  { slug: "videovigilancia-cctv", title: "Videovigilância CCTV", text: "Câmaras, kits CCTV e gravadores DVR/NVR.", icon: Cctv,
    match: /c[âa]mara|cctv|dvr|nvr|gravador|vigil[âa]ncia/i },
  { slug: "controlo-de-acessos", title: "Controlo de Acessos", text: "Biometria, cartões, videoporteiros e fechaduras.", icon: Fingerprint,
    match: /acesso|biom[ée]tric|videoporteiro|porteiro|fechadura/i },
  { slug: "redes-e-internet", title: "Redes e Internet", text: "Routers, switches, access points e antenas.", icon: Router,
    match: /rede|router|switch|access point|antena|wi-?fi/i },
  { slug: "seguranca-perimetral", title: "Segurança Perimetral", text: "Cercas elétricas, alarmes e motores para portões.", icon: Fence,
    match: /cerca|port[ãa]o|motor|perimetr|alarme/i },
  { slug: "equipamentos-e-acessorios", title: "Equipamentos e Acessórios", text: "Cabos, periféricos, carregadores e outros.", icon: Cable,
    match: /acess[óo]rio|perif[ée]ric|carregador|cablag|cabo|teclado|rato/i },
  { slug: "energia-e-ups", title: "Energia e UPS", text: "UPS, baterias e proteção de equipamentos.", icon: BatteryCharging,
    match: /ups|bateria|energia|estabilizador/i },
  { slug: "casa-inteligente", title: "Casa Inteligente", text: "Automação e equipamentos inteligentes para casa.", icon: House,
    match: /casa inteligente|smart|dom[óo]tic|automa[çc][ãa]o residencial/i },
];

export const ALL_GROUPS = [...SHOP_SECTIONS, ...SHOP_CATEGORIES.slice(1)];
export const findGroup = (slug: string | null) => ALL_GROUPS.find((g) => g.slug === slug);

/** Nome da categoria de um produto (na pré-visualização sem base de dados, category_id já é o nome). */
export function categoryNameOf(p: ProductRow, cats: CategoryRow[]): string {
  if (!p.category_id) return "";
  return cats.find((c) => c.id === p.category_id)?.name ?? (cats.length ? "" : p.category_id);
}

export function inGroup(p: ProductRow, g: ShopGroup, cats: CategoryRow[]): boolean {
  return g.match.test(categoryNameOf(p, cats)) || g.match.test(p.name);
}

/** Categorias da base de dados que pertencem a um grupo (para os menus). */
export function categoriesOfGroup(g: ShopGroup, cats: CategoryRow[]): CategoryRow[] {
  return cats.filter((c) => g.match.test(c.name));
}

export const hasPromo = (p: ProductRow) => p.show_price && p.price != null && p.promo_price != null && p.promo_price < p.price;
