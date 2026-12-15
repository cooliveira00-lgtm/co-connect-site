import { SITE } from "./site";

export const WHATSAPP_MESSAGES: Record<string, string> = {
  default: "Olá, C.O CONNECT! Gostaria de obter mais informações sobre os vossos serviços.",
  "cameras-de-vigilancia-cctv": "Olá, C.O CONNECT! Gostaria de solicitar um orçamento para instalação de câmaras de vigilância.",
  "controlo-de-acessos": "Olá, C.O CONNECT! Gostaria de solicitar um orçamento para um sistema de controlo de acessos.",
  "seguranca-perimetral": "Olá, C.O CONNECT! Gostaria de solicitar um orçamento para segurança perimetral (cerca elétrica / portão automático).",
  "informatica-e-redes": "Olá, C.O CONNECT! Gostaria de obter informações sobre redes e infraestrutura.",
  "solucoes-em-ups": "Olá, C.O CONNECT! Gostaria de obter informações sobre soluções em UPS.",
  "criacao-de-websites": "Olá, C.O CONNECT! Gostaria de solicitar uma proposta para desenvolvimento de um website profissional.",
  "informatica-e-assistencia-tecnica": "Olá, C.O CONNECT! Gostaria de pedir assistência técnica informática (computadores, impressoras ou sistemas).",
  "servidores-e-sistemas-empresariais": "Olá, C.O CONNECT! Gostaria de obter informações sobre servidores e sistemas para a minha empresa.",
  empresas: "Olá, C.O CONNECT! Gostaria de pedir uma proposta comercial para a minha empresa.",
  "gestao-de-trafego": "Olá, C.O CONNECT! Gostaria de obter informações sobre gestão de tráfego e anúncios pagos para a minha empresa.",
  "consultoria-e-suporte-tecnico": "Olá, C.O CONNECT! Gostaria de obter informações sobre consultoria e suporte técnico.",
  assistencia: "Olá, C.O CONNECT! Tenho interesse num contrato de assistência técnica para a minha empresa.",
};

/** Normaliza um número (Angola por omissão) para o formato do wa.me. */
export function normalizePhone(phone: string): string {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.length === 9 && digits.startsWith("9")) digits = `244${digits}`;
  return digits;
}

export function waLink(message?: string, phone: string = SITE.whatsappNumber): string {
  const base = `https://wa.me/${normalizePhone(phone)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function waServiceLink(key?: string | null): string {
  return waLink((key && WHATSAPP_MESSAGES[key]) || WHATSAPP_MESSAGES.default);
}

/** Ligação de WhatsApp para o mercado de Portugal (contacto próprio, sem preços de Angola). */
export function waPortugalLink(message = "Olá, C.O CONNECT! Escrevo de Portugal e gostaria de obter mais informações."): string {
  return waLink(message, SITE.markets.portugal.whatsappNumber);
}

export function waProductLink(productName: string, kind: "preco" | "orcamento"): string {
  return waLink(
    kind === "preco"
      ? `Olá, C.O CONNECT! Gostaria de consultar o preço do produto: ${productName}.`
      : `Olá, C.O CONNECT! Gostaria de solicitar um orçamento para o produto: ${productName}.`,
  );
}

export type RequestKind = "orcamento" | "contrato" | "contacto";

const TITLES: Record<RequestKind, string> = {
  orcamento: "Pedido de orçamento",
  contrato: "Pedido de proposta de assistência técnica",
  contacto: "Mensagem de contacto",
};

/** Mensagem de WhatsApp com o resumo de um pedido submetido no site. */
export function requestMessage(kind: RequestKind, fields: [string, string | undefined | null][]): string {
  const lines = [`Olá, C.O CONNECT! ${TITLES[kind]} (enviado pelo website):`];
  for (const [label, value] of fields) if (value && String(value).trim()) lines.push(`${label}: ${String(value).trim()}`);
  return lines.join("\n");
}
