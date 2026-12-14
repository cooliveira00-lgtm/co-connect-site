import { useState, type FormEvent } from "react";
import { Send, Loader2 } from "lucide-react";
import { TextField, TextArea, Honeypot } from "./fields";
import { FormResult } from "./FormResult";
import { submitRequest, type SubmitResult } from "./submit";
import { validate, type Errors } from "@/lib/validation";
import { requestMessage } from "@/lib/whatsapp";

type K = "full_name" | "phone" | "email" | "message";
const EMPTY: Record<K, string> = { full_name: "", phone: "", email: "", message: "" };

export function ContactForm() {
  const [v, setV] = useState({ ...EMPTY });
  const [errors, setErrors] = useState<Errors<K>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [trap, setTrap] = useState("");
  const set = (k: K) => (e: { target: { value: string } }) => { setV((s) => ({ ...s, [k]: e.target.value })); if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined })); };
  const waMsg = requestMessage("contacto", [["Nome", v.full_name], ["Telefone", v.phone], ["Email", v.email], ["Mensagem", v.message]]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(v, { full_name: { required: true, min: 3, max: 120 }, phone: { required: true, phone: true }, email: { email: true }, message: { required: true, min: 5, max: 3000 } });
    setErrors(errs);
    if (Object.keys(errs).length) return;
    if (trap) { setResult({ saved: true }); return; }
    setBusy(true);
    const res = await submitRequest({
      kind: "contacto", full_name: v.full_name, company_name: null, phone: v.phone, email: v.email, province: null, location: null,
      service: null, client_type: null, computers_count: null, services_needed: null, message: v.message,
    });
    setBusy(false);
    setResult(res);
  }

  if (result) return <FormResult result={result} whatsappMessage={waMsg} onReset={() => { if (result.saved) setV({ ...EMPTY }); setResult(null); }} />;

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-4" aria-label="Formulário de contacto">
      <Honeypot value={trap} onChange={setTrap} />
      <TextField label="Nome" required autoComplete="name" value={v.full_name} onChange={set("full_name")} error={errors.full_name} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Telefone / WhatsApp" required type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} error={errors.phone} />
        <TextField label="Email" type="email" autoComplete="email" value={v.email} onChange={set("email")} error={errors.email} />
      </div>
      <TextArea label="Mensagem" required rows={4} value={v.message} onChange={set("message")} error={errors.message} />
      <button type="submit" disabled={busy} className="btn-primary w-full py-3.5 sm:w-auto">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Enviar mensagem
      </button>
    </form>
  );
}
