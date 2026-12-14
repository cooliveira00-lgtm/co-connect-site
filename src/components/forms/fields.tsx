import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

type Base = { label: string; error?: string; required?: boolean; hint?: string; className?: string };

function Wrap({ id, label, error, required, hint, className = "", children }: Base & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label} {required ? <span className="text-electric" aria-hidden="true">*</span> : <span className="font-normal text-navy-900/50">(opcional)</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-navy-900/55">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

export function TextField({ label, error, required, hint, className, ...rest }: Base & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <Wrap {...{ id, label, error, required, hint, className }}>
      <input id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={`input ${error ? "border-red-400" : ""}`} {...rest} />
    </Wrap>
  );
}

export function SelectField({ label, error, required, hint, className, options, placeholder = "Selecione…", ...rest }: Base & SelectHTMLAttributes<HTMLSelectElement> & { options: string[]; placeholder?: string }) {
  const id = useId();
  return (
    <Wrap {...{ id, label, error, required, hint, className }}>
      <select id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={`input appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%230A1D38%22><path d=%22M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4z%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10 ${error ? "border-red-400" : ""}`} {...rest}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </Wrap>
  );
}

export function TextArea({ label, error, required, hint, className, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <Wrap {...{ id, label, error, required, hint, className }}>
      <textarea id={id} rows={5} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={`input resize-y ${error ? "border-red-400" : ""}`} {...rest} />
    </Wrap>
  );
}

/** Campo-armadilha para robôs (oculto para pessoas). */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>Não preencher <input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} /></label>
    </div>
  );
}
