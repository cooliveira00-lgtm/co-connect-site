import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Send, Loader2, User, Building2 } from "lucide-react";
import { TextField, SelectField, TextArea, Honeypot } from "./fields";
import { FormResult } from "./FormResult";
import { submitRequest, type SubmitResult } from "./submit";
import { validate, type Errors } from "@/lib/validation";
import { requestMessage } from "@/lib/whatsapp";
import { PROVINCES } from "@/lib/site";
import { SERVICE_OPTIONS } from "@/data/services";

type K = "full_name" | "company_name" | "phone" | "email" | "province" | "service" | "client_type" | "message";
const EMPTY: Record<K, string> = { full_name: "", company_name: "", phone: "", email: "", province: "", service: "", client_type: "", message: "" };

export function QuoteForm({ defaultService = "" }: { defaultService?: string }) {
  const [v, setV] = useState({ ...EMPTY, service: defaultService });
  const [errors, setErrors] = useState<Errors<K>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [trap, setTrap] = useState("");

  const set = (k: K) => (e: { target: { value: string } }) => { setV((s) => ({ ...s, [k]: e.target.value })); if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined })); };

  const waMsg = requestMessage("orcamento", [
    ["Nome", v.full_name], ["Empresa", v.company_name], ["Telefone", v.phone], ["Email", v.email],
    ["Província", v.province], ["Serviço", v.service], ["Tipo de cliente", v.client_type], ["Pedido", v.message],
  ]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(v, {
      full_name: { required: true, min: 3, max: 120 }, company_name: { max: 120 }, phone: { required: true, phone: true },
      email: { email: true, max: 160 }, province: { required: true }, service: { required: true }, client_type: { required: true },
      message: { required: true, min: 10, max: 3000 },
    });
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    if (trap) { setResult({ saved: true }); return; }
    setBusy(true);
    const res = await submitRequest({
      kind: "orcamento", full_name: v.full_name, company_name: v.company_name, phone: v.phone, email: v.email,
      province: v.province, location: null, service: v.service, client_type: v.client_type, computers_count: null,
      services_needed: null, message: v.message,
    });
    setBusy(false);
    setResult(res);
  }

  if (result) {
    return <FormResult result={result} whatsappMessage={waMsg} onReset={() => { if (result.saved) setV({ ...EMPTY }); setResult(null); }} />;
  }

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2" aria-label="Formulário de pedido de orçamento">
      <Honeypot value={trap} onChange={setTrap} />
      <fieldset className="sm:col-span-2">
        <legend className="label">Tipo de cliente <span className="text-electric" aria-hidden="true">*</span></legend>
        <div className="grid grid-cols-2 gap-3">
          {[{ val: "Particular", Icon: User }, { val: "Empresa", Icon: Building2 }].map(({ val, Icon }) => (
            <label key={val} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition ${v.client_type === val ? "border-electric bg-electric/5 text-electric" : "border-navy-950/15 hover:border-electric/50"}`}>
              <input type="radio" name="client_type" value={val} checked={v.client_type === val} onChange={set("client_type")} className="sr-only" aria-invalid={!!errors.client_type} />
              <Icon className="h-4 w-4" /> {val}
            </label>
          ))}
        </div>
        {errors.client_type && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.client_type}</p>}
      </fieldset>
      <TextField label="Nome completo" required autoComplete="name" value={v.full_name} onChange={set("full_name")} error={errors.full_name} />
      <TextField label="Nome da empresa" autoComplete="organization" value={v.company_name} onChange={set("company_name")} error={errors.company_name} />
      <TextField label="Telefone / WhatsApp" required type="tel" inputMode="tel" autoComplete="tel" placeholder="9XX XXX XXX" value={v.phone} onChange={set("phone")} error={errors.phone} />
      <TextField label="Email" type="email" autoComplete="email" value={v.email} onChange={set("email")} error={errors.email} />
      <SelectField label="Província" required options={PROVINCES} value={v.province} onChange={set("province")} error={errors.province} />
      <SelectField label="Serviço pretendido" required options={SERVICE_OPTIONS} value={v.service} onChange={set("service")} error={errors.service} />
      <TextArea className="sm:col-span-2" label="Descrição do pedido" required placeholder="Descreva o local, o que pretende instalar ou resolver, e outras informações úteis." value={v.message} onChange={set("message")} error={errors.message} />
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-navy-900/55">Ao enviar, aceita que a C.O CONNECT use estes dados para responder ao seu pedido. <Link to="/privacidade" className="underline">Política de privacidade</Link>.</p>
        <button type="submit" disabled={busy} className="btn-primary shrink-0 px-6 py-3.5 uppercase">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Enviar pedido de orçamento
        </button>
      </div>
    </form>
  );
}
