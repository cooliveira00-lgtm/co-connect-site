import { useEffect, useState, type FormEvent } from "react";
import { NavLink, Navigate, Route, Routes, Link } from "react-router-dom";
import type { Session } from "@supabase/supabase-js";
import { LayoutDashboard, Inbox, Wrench, Package, FolderKanban, Settings, LogOut, Loader2, ShieldAlert, ExternalLink, Menu, X, Tags } from "lucide-react";
import { Seo } from "@/components/Seo";
import { supabase, supabaseReady } from "@/lib/supabase";
import { SITE } from "@/lib/site";
import Dashboard from "./Dashboard";
import Requests from "./Requests";
import ServicesAdmin from "./ServicesAdmin";
import ProductsAdmin from "./ProductsAdmin";
import CategoriesAdmin from "./CategoriesAdmin";
import ProjectsAdmin from "./ProjectsAdmin";
import SettingsAdmin from "./SettingsAdmin";
import { RequestAlertsProvider, useRequestAlerts } from "@/components/admin/RequestAlerts";

type AuthState = "loading" | "signed_out" | "recovery" | "checking" | "not_admin" | "admin";

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [state, setState] = useState<AuthState>("loading");

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setState(data.session ? "checking" : "signed_out"); });
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s);
      if (event === "PASSWORD_RECOVERY") setState("recovery");
      else if (event === "SIGNED_OUT") setState("signed_out");
      else if (event === "SIGNED_IN") setState((cur) => (cur === "recovery" ? cur : "checking"));
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (state !== "checking" || !supabase || !session) return;
    supabase.rpc("is_admin").then(({ data, error }) => setState(!error && data === true ? "admin" : "not_admin"));
  }, [state, session]);

  if (!supabaseReady) return <Shell><Notice title="Supabase não configurado">Defina <code>VITE_SUPABASE_URL</code> e <code>VITE_SUPABASE_ANON_KEY</code> e aplique a migração em <code>supabase/migrations</code>. Consulte o README.</Notice></Shell>;
  if (state === "loading" || state === "checking") return <Shell><Loader2 className="mx-auto h-8 w-8 animate-spin text-electric-400" /></Shell>;
  if (state === "signed_out") return <Shell><Login /></Shell>;
  if (state === "recovery") return <Shell><NewPassword onDone={() => setState("checking")} /></Shell>;
  if (state === "not_admin") return (
    <Shell>
      <Notice title="Sem permissões de administrador" icon={<ShieldAlert className="h-8 w-8 text-amber-400" />}>
        A conta <strong>{session?.user.email}</strong> entrou com sucesso, mas não está registada como administradora. Um administrador deve adicioná-la na tabela <code>admins</code> (ver README).
        <button onClick={() => supabase!.auth.signOut()} className="btn-ghost-dark mt-6 w-full">Terminar sessão</button>
      </Notice>
    </Shell>
  );
  return <AdminLayout email={session?.user.email ?? ""} />;
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-navy-950 p-5 text-white">
      <Seo title="Área administrativa" description="Área reservada." noindex />
      <div className="bg-grid absolute inset-0" />
      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center"><img src={SITE.logoSrc} alt="C.O CONNECT – Comércio & Serviços" width={720} height={167} className="mx-auto h-12 w-auto" /><p className="mt-3 text-xs font-medium uppercase tracking-[0.22em] text-mist-300">Painel administrativo</p></div>
        {children}
        <Link to="/" className="mt-8 block text-center text-sm text-mist-300 hover:text-white">← Voltar ao website</Link>
      </div>
    </div>
  );
}

function Notice({ title, children, icon }: { title: string; children: React.ReactNode; icon?: React.ReactNode }) {
  return <div className="card-dark p-8 text-center text-sm text-mist-300">{icon && <div className="mb-4 flex justify-center">{icon}</div>}<h1 className="mb-3 font-display text-xl font-bold text-white">{title}</h1>{children}</div>;
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [mode, setMode] = useState<"login" | "reset">("login");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg(null);
    if (mode === "login") {
      const { error } = await supabase!.auth.signInWithPassword({ email: email.trim(), password });
      if (error) setMsg({ ok: false, text: "Email ou palavra-passe incorretos." });
    } else {
      const { error } = await supabase!.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/admin` });
      setMsg(error ? { ok: false, text: error.message } : { ok: true, text: "Se o email existir, receberá uma ligação para definir uma nova palavra-passe." });
    }
    setBusy(false);
  }

  const dark = "input border-white/15 bg-white/5 text-white placeholder:text-white/40";
  return (
    <form onSubmit={submit} className="card-dark space-y-4 p-7">
      <h1 className="font-display text-xl font-bold">{mode === "login" ? "Iniciar sessão" : "Recuperar palavra-passe"}</h1>
      <label className="block text-sm"><span className="mb-1.5 block text-mist-300">Email</span><input className={dark} type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      {mode === "login" && <label className="block text-sm"><span className="mb-1.5 block text-mist-300">Palavra-passe</span><input className={dark} type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>}
      {msg && <p role="alert" className={`rounded-lg px-3 py-2 text-sm ${msg.ok ? "bg-emerald-500/15 text-emerald-300" : "bg-red-500/15 text-red-300"}`}>{msg.text}</p>}
      <button disabled={busy} className="btn-primary w-full py-3.5">{busy && <Loader2 className="h-4 w-4 animate-spin" />}{mode === "login" ? "Entrar" : "Enviar ligação"}</button>
      <button type="button" onClick={() => { setMode(mode === "login" ? "reset" : "login"); setMsg(null); }} className="w-full text-center text-sm text-mist-300 hover:text-white">
        {mode === "login" ? "Esqueceu a palavra-passe?" : "Voltar ao início de sessão"}
      </button>
    </form>
  );
}

function NewPassword({ onDone }: { onDone: () => void }) {
  const [pw, setPw] = useState(""); const [pw2, setPw2] = useState("");
  const [err, setErr] = useState<string | null>(null); const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (pw.length < 10) return setErr("Use pelo menos 10 caracteres.");
    if (pw !== pw2) return setErr("As palavras-passe não coincidem.");
    setBusy(true);
    const { error } = await supabase!.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) setErr(error.message); else onDone();
  }
  const dark = "input border-white/15 bg-white/5 text-white";
  return (
    <form onSubmit={submit} className="card-dark space-y-4 p-7">
      <h1 className="font-display text-xl font-bold">Definir nova palavra-passe</h1>
      <input className={dark} type="password" autoComplete="new-password" placeholder="Nova palavra-passe" value={pw} onChange={(e) => setPw(e.target.value)} />
      <input className={dark} type="password" autoComplete="new-password" placeholder="Repetir palavra-passe" value={pw2} onChange={(e) => setPw2(e.target.value)} />
      {err && <p role="alert" className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-300">{err}</p>}
      <button disabled={busy} className="btn-primary w-full">Guardar</button>
    </form>
  );
}

const MENU = [
  { to: "", label: "Dashboard", icon: LayoutDashboard },
  { to: "pedidos", label: "Pedidos", icon: Inbox },
  { to: "servicos", label: "Serviços", icon: Wrench },
  { to: "produtos", label: "Produtos", icon: Package },
  { to: "categorias", label: "Categorias", icon: Tags },
  { to: "projetos", label: "Projetos", icon: FolderKanban },
  { to: "definicoes", label: "Definições", icon: Settings },
];

function AdminLayout({ email }: { email: string }) {
  return <RequestAlertsProvider><AdminShell email={email} /></RequestAlertsProvider>;
}

function AdminShell({ email }: { email: string }) {
  const [open, setOpen] = useState(false);
  const { pending, live } = useRequestAlerts();
  const nav = (
    <nav className="flex flex-1 flex-col gap-1">
      {MENU.map((m) => (
        <NavLink key={m.to} to={m.to === "" ? "/admin" : `/admin/${m.to}`} end={m.to === ""} onClick={() => setOpen(false)}
          className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${isActive ? "bg-electric text-white" : "text-mist-300 hover:bg-white/5 hover:text-white"}`}>
          <m.icon className="h-4 w-4" /> {m.label}
          {m.to === "pedidos" && pending > 0 && <span className="ml-auto inline-flex min-w-6 items-center justify-center rounded-full bg-amber-400 px-1.5 text-xs font-bold text-navy-950" aria-label={`${pending} pedidos pendentes`}>{pending}</span>}
        </NavLink>
      ))}
    </nav>
  );
  const foot = (
    <div className="mt-6 space-y-2 border-t border-white/10 pt-4 text-sm">
      <p className="flex items-center gap-2 px-1 text-xs text-mist-300"><span className={`h-2 w-2 rounded-full ${live ? "bg-emerald-400 shadow-[0_0_8px] shadow-emerald-400" : "bg-mist-300/50"}`} />{live ? "Avisos em tempo real ativos" : "Avisos a cada minuto"}</p>
      <p className="truncate px-1 text-xs text-mist-300">{email}</p>
      <Link to="/" className="flex items-center gap-2 rounded-xl px-3.5 py-2 text-mist-300 hover:bg-white/5 hover:text-white"><ExternalLink className="h-4 w-4" /> Ver website</Link>
      <button onClick={() => supabase!.auth.signOut()} className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-mist-300 hover:bg-white/5 hover:text-white"><LogOut className="h-4 w-4" /> Terminar sessão</button>
    </div>
  );
  return (
    <div className="min-h-screen bg-mist lg:flex">
      <Seo title="Painel administrativo" description="Área reservada." noindex />
      <aside className="hidden w-64 shrink-0 flex-col bg-navy-950 p-5 lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div className="mb-8 px-1"><img src={SITE.logoSrc} alt="C.O CONNECT" width={720} height={167} className="h-9 w-auto" /><p className="mt-2 text-[10px] font-medium uppercase tracking-[0.2em] text-mist-300">Administração</p></div>
        {nav}{foot}
      </aside>
      <header className="sticky top-0 z-30 flex items-center justify-between bg-navy-950 px-4 py-3 text-white lg:hidden">
        <img src={SITE.logoSrc} alt="C.O CONNECT · Administração" width={720} height={167} className="h-8 w-auto" />
        {pending > 0 && <span className="ml-auto mr-3 rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-navy-950">{pending} pendente{pending > 1 ? "s" : ""}</span>}
        <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="rounded-lg border border-white/15 p-2">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
      </header>
      {open && <div className="fixed inset-x-0 top-[60px] z-30 bg-navy-950 p-4 lg:hidden">{nav}{foot}</div>}
      <main className="min-w-0 flex-1 p-4 sm:p-8">
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="pedidos" element={<Requests />} />
          <Route path="servicos" element={<ServicesAdmin />} />
          <Route path="produtos" element={<ProductsAdmin />} />
          <Route path="categorias" element={<CategoriesAdmin />} />
          <Route path="projetos" element={<ProjectsAdmin />} />
          <Route path="definicoes" element={<SettingsAdmin />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </main>
    </div>
  );
}
