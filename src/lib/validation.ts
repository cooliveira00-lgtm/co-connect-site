export type Errors<T extends string> = Partial<Record<T, string>>;

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isPhone = (v: string) => v.replace(/\D/g, "").length >= 9 && v.replace(/\D/g, "").length <= 15;

type Rule = { required?: boolean; email?: boolean; phone?: boolean; min?: number; max?: number };

export function validate<T extends string>(values: Record<T, string>, rules: Partial<Record<T, Rule>>): Errors<T> {
  const errors: Errors<T> = {};
  for (const key in rules) {
    const r = rules[key]!;
    const v = (values[key] ?? "").trim();
    if (r.required && !v) { errors[key] = "Campo obrigatório."; continue; }
    if (!v) continue;
    if (r.email && !isEmail(v)) errors[key] = "Indique um email válido.";
    else if (r.phone && !isPhone(v)) errors[key] = "Indique um número de telefone válido.";
    else if (r.min && v.length < r.min) errors[key] = `Escreva pelo menos ${r.min} caracteres.`;
    else if (r.max && v.length > r.max) errors[key] = `Máximo de ${r.max} caracteres.`;
  }
  return errors;
}
