import { CheckCircle2, AlertTriangle, RotateCcw } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { waLink } from "@/lib/whatsapp";
import type { SubmitResult } from "./submit";

/** Confirmação após submissão, com encaminhamento opcional para o WhatsApp. */
export function FormResult({ result, whatsappMessage, onReset }: { result: SubmitResult; whatsappMessage: string; onReset: () => void }) {
  const ok = result.saved;
  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center px-2 py-8 text-center">
      <span className={`inline-flex h-16 w-16 items-center justify-center rounded-full ${ok ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"}`}>
        {ok ? <CheckCircle2 className="h-8 w-8" /> : <AlertTriangle className="h-8 w-8" />}
      </span>
      <h3 className="mt-5 font-display text-2xl font-bold">{ok ? "Pedido enviado com sucesso" : "Não foi possível registar o pedido"}</h3>
      <p className="mt-3 max-w-md text-navy-900/70">
        {ok
          ? "Obrigado pelo contacto. A nossa equipa vai analisar o pedido e entrar em contacto consigo. Se preferir uma resposta mais rápida, envie também o pedido pelo WhatsApp."
          : "O sistema de pedidos está temporariamente indisponível. Os seus dados não foram perdidos: envie o pedido diretamente pelo WhatsApp com o botão abaixo."}
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <a href={waLink(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><WhatsAppIcon /> {ok ? "Enviar também pelo WhatsApp" : "Enviar pelo WhatsApp"}</a>
        <button type="button" onClick={onReset} className="btn-outline"><RotateCcw className="h-4 w-4" /> {ok ? "Novo pedido" : "Voltar ao formulário"}</button>
      </div>
    </div>
  );
}
