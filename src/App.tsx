import { lazy, Suspense, useEffect } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { BackToTop } from "@/components/fx/effects";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import ServiceDetail from "@/pages/ServiceDetail";
import Assistance from "@/pages/Assistance";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import Projects from "@/pages/Projects";
import Contacts from "@/pages/Contacts";
import Legal from "@/pages/Legal";
import NotFound from "@/pages/NotFound";

const Admin = lazy(() => import("@/pages/admin/Admin"));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
  return null;
}

function PublicLayout() {
  return (
    <>
      <Header />
      <main id="conteudo"><Outlet /></main>
      <Footer />
      <BackToTop />
      <WhatsAppFloat />
    </>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="sobre" element={<About />} />
          <Route path="servicos" element={<Services />} />
          <Route path="servicos/:slug" element={<ServiceDetail />} />
          <Route path="assistencia-tecnica" element={<Assistance />} />
          <Route path="loja" element={<Products />} />
          <Route path="loja/produto/:id" element={<ProductDetail />} />
          <Route path="produtos" element={<Navigate to="/loja" replace />} />
          <Route path="projetos" element={<Projects />} />
          <Route path="contactos" element={<Contacts />} />
          <Route path="privacidade" element={<Legal kind="privacidade" />} />
          <Route path="termos" element={<Legal kind="termos" />} />
          <Route path="cookies" element={<Legal kind="cookies" />} />
          <Route path="devolucoes" element={<Legal kind="devolucoes" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="admin/*" element={<Suspense fallback={<div className="min-h-screen bg-navy-950" />}><Admin /></Suspense>} />
      </Routes>
    </>
  );
}
