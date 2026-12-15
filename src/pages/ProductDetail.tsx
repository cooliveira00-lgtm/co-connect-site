import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Truck, Wrench } from "lucide-react";
import { Seo } from "@/components/Seo";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Price, ProductCard, ProductImage } from "@/components/shop/ProductCard";
import { useCategories, usePublicProducts } from "@/lib/usePublicData";
import { waProductLink } from "@/lib/whatsapp";
import { AVAILABILITY_LABEL } from "@/lib/types";
import { categoryNameOf, hasPromo } from "@/data/shop";
import NotFound from "./NotFound";

export default function ProductDetail() {
  const { id } = useParams();
  const products = usePublicProducts();
  const categories = useCategories();
  const cats = categories.data;
  const product = products.data.find((p) => p.id === id);
  const related = useMemo(() => {
    if (!product) return [];
    const same = products.data.filter((p) => p.id !== product.id && p.category_id && p.category_id === product.category_id);
    const rest = products.data.filter((p) => p.id !== product.id && !same.includes(p));
    return [...same, ...rest].slice(0, 4);
  }, [product, products.data]);

  if (products.loading) return <div className="container py-24"><div className="h-96 animate-pulse rounded-3xl bg-mist" /></div>;
  if (!product) return <NotFound />;
  const category = categoryNameOf(product, cats);

  return (
    <>
      <Seo title={`${product.name} – Loja`} description={product.description ?? `${product.name} na loja C.O CONNECT. Peça o preço ou um orçamento pelo WhatsApp.`} />
      <section className="bg-white py-8 sm:py-12">
        <div className="container">
          <nav aria-label="Caminho" className="text-xs text-navy-900/55">
            <Link to="/" className="hover:text-electric">Início</Link> / <Link to="/loja" className="hover:text-electric">Loja</Link>
            {category && <> / <Link to={`/loja?categoria=${encodeURIComponent(product.category_id ?? "")}`} className="hover:text-electric">{category}</Link></>}
          </nav>
          <div className="mt-6 grid gap-10 lg:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-navy-950/[0.06] bg-mist">
              <ProductImage product={product} category={category} />
              {hasPromo(product) && <span className="absolute left-4 top-4 rounded-md bg-electric px-2.5 py-1 text-xs font-bold uppercase text-white">Promoção</span>}
            </div>
            <div>
              {category && <p className="text-xs font-semibold uppercase tracking-wide text-electric">{category}</p>}
              <h1 className="mt-2 font-display text-3xl font-extrabold text-navy-950 sm:text-4xl">{product.name}</h1>
              <div className="mt-5"><Price product={product} large /></div>
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-navy-900/70"><CheckCircle2 className="h-4 w-4 text-electric" /> {AVAILABILITY_LABEL[product.availability]}</p>
              {product.description && <p className="mt-6 leading-relaxed text-navy-900/75">{product.description}</p>}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a href={waProductLink(product.name, "preco")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><WhatsAppIcon /> Pedir este produto</a>
                <Link to="/contactos#orcamento" className="btn-outline">Pedir orçamento com instalação <ArrowRight className="h-4 w-4" /></Link>
              </div>
              <ul className="mt-8 space-y-3 rounded-2xl bg-mist p-5 text-sm text-navy-900/75">
                <li className="flex gap-3"><Wrench className="h-5 w-5 shrink-0 text-electric" /> Também podemos instalar e configurar este equipamento.</li>
                <li className="flex gap-3"><Truck className="h-5 w-5 shrink-0 text-electric" /> Preço, disponibilidade e entrega combinados pelo WhatsApp.</li>
              </ul>
              <Link to="/loja" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-electric hover:underline"><ArrowLeft className="h-4 w-4" /> Voltar à Loja</Link>
            </div>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="bg-mist py-12 sm:py-16">
          <div className="container">
            <h2 className="font-display text-2xl font-extrabold text-navy-950">Produtos relacionados</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} product={p} category={categoryNameOf(p, cats)} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
