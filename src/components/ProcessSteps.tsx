import { SectionHeading } from "@/components/ui/Section";

const STEPS = [
  { title: "Contacto", text: "Fala connosco pelo WhatsApp ou pelo formulário e diz-nos o que precisa e onde." },
  { title: "Avaliação", text: "Vemos o local e o que já está instalado, para saber o que faz falta." },
  { title: "Orçamento", text: "Enviamos a proposta com o equipamento e o trabalho a fazer." },
  { title: "Instalação", text: "Instalamos, configuramos e testamos tudo consigo." },
  { title: "Depois", text: "Ficamos disponíveis para manutenção e apoio técnico." },
];

/** Como trabalhamos: cinco passos simples, sem animação. */
export function ProcessSteps() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container">
        <SectionHeading eyebrow="Como trabalhamos" title="Do primeiro contacto à manutenção." />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-navy-950/10 bg-navy-950/10 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s, k) => (
            <li key={s.title} className="bg-white p-6">
              <span className="font-display text-sm font-bold text-electric">{String(k + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-lg font-bold text-navy-950">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-900/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
