import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-navy-950 text-white">
      <Seo title="Página não encontrada" description="A página que procura não existe." noindex />
      <div className="bg-grid absolute inset-0" />
      <div className="container relative text-center">
        <p className="font-display text-7xl font-extrabold text-electric-500">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold">Página não encontrada</h1>
        <p className="mt-3 text-mist-300">A página que procura não existe ou foi movida.</p>
        <Link to="/" className="btn-primary mt-8">Voltar ao início</Link>
      </div>
    </section>
  );
}
