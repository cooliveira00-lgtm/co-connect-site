import { Seo } from "@/components/Seo";
import { PageHero } from "@/components/ui/Section";
import { SITE } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";

type Kind = "privacidade" | "termos" | "cookies" | "devolucoes";

const CONTENT: Record<Kind, { title: string; sections: [string, string][] }> = {
  privacidade: {
    title: "Política de privacidade",
    sections: [
      ["Responsável", `${SITE.legalName}, ${SITE.location}. Contacto: WhatsApp ${SITE.whatsappDisplay} ou email ${SITE.email}.`],
      ["Dados recolhidos", "Recolhemos apenas os dados que nos envia nos formulários do website: nome, empresa, telefone, email, localização, serviço pretendido e a descrição do pedido."],
      ["Finalidade", "Os dados são usados exclusivamente para responder ao seu pedido de contacto, orçamento ou proposta de assistência técnica, e para o acompanhamento comercial desse pedido."],
      ["Partilha", "Não vendemos nem cedemos os seus dados a terceiros. Os dados são guardados num serviço de base de dados (Supabase) com acesso restrito a administradores autorizados da C.O CONNECT."],
      ["Conservação", "Os dados são conservados apenas durante o tempo necessário para tratar o pedido e cumprir obrigações legais aplicáveis."],
      ["Os seus direitos", "Pode pedir a consulta, correção ou eliminação dos seus dados em qualquer momento, contactando-nos pelo WhatsApp."],
      ["WhatsApp", "Se optar por enviar o pedido pelo WhatsApp, a mensagem é tratada também pela plataforma WhatsApp, de acordo com as condições desse serviço."],
    ],
  },
  termos: {
    title: "Termos e condições",
    sections: [
      ["Âmbito", `Estes termos regulam a utilização do website da ${SITE.legalName}.`],
      ["Informação", "A informação sobre serviços e equipamentos é apresentada a título informativo. Preços, disponibilidade e características são confirmados apenas em proposta ou orçamento formal."],
      ["Pedidos de orçamento", "O envio de um pedido pelo website não constitui contrato. Qualquer serviço depende de proposta aceite por ambas as partes."],
      ["Propriedade intelectual", "Os conteúdos, a marca e os elementos gráficos deste website pertencem à C.O CONNECT ou são usados com autorização."],
      ["Alterações", "Estes termos podem ser atualizados. A versão em vigor é a publicada nesta página."],
    ],
  },
  cookies: {
    title: "Política de cookies",
    sections: [
      ["O que usamos", "Este website não usa cookies de publicidade nem de rastreamento de terceiros."],
      ["Armazenamento técnico", "A área de administração usa armazenamento local do navegador para manter a sessão dos administradores autenticados. Os visitantes do website público não precisam de iniciar sessão."],
      ["Serviços externos", "Ao abrir o WhatsApp, o Facebook, o TikTok ou um mapa incorporado, esses serviços podem usar os seus próprios cookies, de acordo com as respetivas políticas."],
    ],
  },
  devolucoes: {
    title: "Política de devoluções",
    sections: [
      ["Condições", "As condições de troca e devolução de cada equipamento (prazo, estado do produto e garantia) são indicadas no momento da compra ou no orçamento."],
      ["Como pedir uma troca ou devolução", "Contacte-nos pelo WhatsApp ou por email, com o nome do produto e a data da compra. Indicamos os passos seguintes."],
      ["Equipamento instalado pela C.O CONNECT", "Para equipamentos instalados pela nossa equipa, a assistência é a combinada no orçamento ou no contrato de assistência técnica."],
    ],
  },
};

export default function Legal({ kind }: { kind: Kind }) {
  const c = CONTENT[kind];
  return (
    <>
      <Seo title={c.title} description={`${c.title} do website da C.O CONNECT – Comércio & Serviços.`} />
      <PageHero eyebrow="Informação legal" title={c.title} />
      <section className="py-16">
        <div className="container max-w-3xl space-y-8">
          {c.sections.map(([h, t]) => (
            <div key={h}>
              <h2 className="font-display text-xl font-bold">{h}</h2>
              <p className="mt-2 leading-relaxed text-navy-900/75">{t}</p>
            </div>
          ))}
          <p className="rounded-xl bg-mist p-4 text-sm text-navy-900/70">
            Dúvidas? Fale connosco pelo <a href={waLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-electric">WhatsApp {SITE.whatsappDisplay}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
