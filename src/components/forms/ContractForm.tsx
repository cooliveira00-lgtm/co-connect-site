import { useState, type FormEvent } from "react";
import { Send, Loader2, Check } from "lucide-react";
import { TextField, SelectField, TextArea, Honeypot } from "./fields";
import { FormResult } from "./FormResult";
import { submitRequest, type SubmitResult } from "./submit";
import { validate, type Errors } from "@/lib/validation";
import { requestMessage } from "@/lib/whatsapp";

export const CONTRACT_SERVICES = [
  "Gestão e manutenção de redes", "Manutenção de computadores", "Fornecimento de material informático",
  "Câmaras de vigilância (CCTV)", "Controlo de acessos", "Cercas elétricas", "Portões automatizados", "UPS e energia", "Servidores",
];
const COMPUTERS = ["1 a 5", "6 a 15", "16 a 30", "31 a 50", "Mais de 50", "Não sei / não se aplica"];

type K = "company_name" | "full_name" | "phone" | "email" | "location" | "computers_count" | "message";
const EMPTY: Record<K, string> = { company_name: "", full_name: "", phone: "", email: "", location: "", computers_count: "", message: "" };

export function ContractForm() {
  const [v, setV] = useState({ ...EMPTY });
  const [services, setServices] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors<K | "services">>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [trap, setTrap] = useState("");

  const set = (k: K) => (e: { target: { value: string } }) => { setV((s) => ({ ...s, [k]: e.target.value })); if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined })); };
  const toggle = (s: string) => { setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s])); setErrors((x) => ({ ...x, services: undefined })); };

  const waMsg = requestMessage("contrato", [
    ["Empresa", v.company_name], ["Responsável", v.full_name], ["Telefone", v.phone], ["Email", v.email], ["Localização", v.location],
    ["Nº aproximado de computadores", v.computers_count], ["Serviços necessários", services.join(", ")], ["Necessidades", v.message],
  ]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs: Errors<K | "services"> = validate(v, {
      company_name: { required: true, min: 2, max: 120 }, full_name: { required: true, min: 3, max: 120 }, phone: { required: true, phone: true },
      email: { required: true, email: true, max: 160 }, location: { required: true, max: 160 }, computers_count: { required: true }, message: { max: 3000 },
    });
    if (!services.length) errs.services = "Selecione pelo menos um serviço.";
    setErrors(errs);
    if (Object.keys(errs).length) { document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus(); return; }
    if (trap) { setResult({ saved: true }); return; }
    setBusy(true);
    const res = await submitRequest({
      kind: "contrato", full_name: v.full_name, company_name: v.company_name, phone: v.phone, email: v.email, province: null,
      location: v.location, service: "Contrato de assistência técnica", client_type: "Empresa", computers_count: v.computers_count,
      services_needed: services, message: v.message || "(sem descrição adicional)",
    });
    setBusy(false);
    setResult(res);
  }

  if (result) return <FormResult result={result} whatsappMessage={waMsg} onReset={() => { if (result.saved) { setV({ ...EMPTY }); setServices([]); } setResult(null); }} />;

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2" aria-label="Formulário de proposta de assistência técnica">
      <Honeypot value={trap} onChange={setTrap} />
      <TextField label="Nome da empresa" required autoComplete="organization" value={v.company_name} onChange={set("company_name")} error={errors.company_name} />
      <TextField label="Nome do responsável" required autoComplete="name" value={v.full_name} onChange={set("full_name")} error={errors.full_name} />
      <TextField label="Número de telefone" required type="tel" inputMode="tel" autoComplete="tel" placeholder="9XX XXX XXX" value={v.phone} onChange={set("phone")} error={errors.phone} />
      <TextField label="Email" required type="email" autoComplete="email" value={v.email} onChange={set("email")} error={errors.email} />
      <TextField label="Localização" required placeholder="Município / bairro, província" value={v.location} onChange={set("location")} error={errors.location} />
      <SelectField label="Número aproximado de computadores" required options={COMPUTERS} value={v.computers_count} onChange={set("computers_count")} error={errors.computers_count} />
      <fieldset className="sm:col-span-2">
        <legend className="label">Serviços necessários <span className="text-electric" aria-hidden="true">*</span></legend>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {CONTRACT_SERVICES.map((s) => {
            const on = services.includes(s);
            return (
              <label key={s} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition ${on ? "border-electric bg-electric/5 text-navy-950" : "border-navy-950/15 text-navy-900/80 hover:border-electric/50"}`}>
                <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(s)} aria-invalid={!!errors.services} />
                <span className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${on ? "border-electric bg-electric text-white" : "border-navy-950/25"}`}>{on && <Check className="h-3.5 w-3.5" />}</span>
                {s}
              </label>
            );
          })}
        </div>
        {errors.services && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.services}</p>}
      </fieldset>
      <TextArea className="sm:col-span-2" label="Descrição das necessidades" placeholder="Ex.: número de escritórios, equipamentos existentes, problemas frequentes, horário de funcionamento…" value={v.message} onChange={set("message")} error={errors.message} />
      <div className="sm:col-span-2">
        <button type="submit" disabled={busy} className="btn-primary w-full py-4 uppercase sm:w-auto sm:px-8">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Solicitar proposta de assistência
        </button>
      </div>
    </form>
  );
}
