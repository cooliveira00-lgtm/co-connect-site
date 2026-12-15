import { videowall } from "@/data/realPhotos";
import { ArrowDown, CheckCircle2, ShieldOff, Gauge, CalendarCheck, Headset } from "lucide-react";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Section";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ContractForm } from "@/components/forms/ContractForm";
import { waServiceLink } from "@/lib/whatsapp";

const SCOPE = [
  "Gestão e manutenção de redes corporativas", "Fornecimento e suporte de material informático", "Manutenção preventiva e corretiva",
  "Sistemas de segurança eletrónica", "Manutenção de câmaras de vigilância", "Manutenção de cercas elétricas",
  "Assistência a portões automatizados", "Diagnóstico e resolução de falhas técnicas", "Apoio técnico quando precisa",
];
const BENEFITS = [
  { icon: ShieldOff, title: "Menos avarias de surpresa", text: "A manutenção regular apanha os problemas antes de pararem o trabalho." },
  { icon: Gauge, title: "Sabe o estado do que tem", text: "Revemos as redes, os computadores e os sistemas de segurança com regularidade." },
  { icon: CalendarCheck, title: "Custos previstos", text: "A manutenção fica combinada no contrato, em vez de ser paga avaria a avaria." },
  { icon: Headset, title: "Um técnico que conhece o seu espaço", text: "Quando há um problema, quem vem já conhece a instalação." },
];

export default function Assistance() {
  return (
    <>
      <Seo title="Assistência técnica e contratos" description="Contratos de assistência técnica informática e de segurança eletrónica em Angola: manutenção de redes, CCTV, cercas elétricas e portões, com contratos à medida de cada empresa." />
      <section className="bg-navy-950 text-white">
        <div className="container grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow">Assistência técnica e contratos</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[1.04] sm:text-5xl lg:text-[3.4rem]">
              Assistência técnica para empresas.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">Um contrato com a C.O CONNECT cobre a manutenção das redes, dos computadores e dos sistemas de segurança da sua empresa.</p>
            <p className="mt-3 max-w-xl text-mist-300">Para escritórios, lojas, condomínios e outros negócios que precisam que a tecnologia funcione todos os dias. O contrato é feito à medida de cada empresa.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#proposta" className="btn-primary">Pedir proposta <ArrowDown className="h-4 w-4" /></a>
              <a href={waServiceLink("assistencia")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><WhatsAppIcon /> WhatsApp</a>
            </div>
          </div>
          <img src={videowall} alt="Sala de monitorização com videowall instalada pela C.O CONNECT" width={873} height={1100} className="aspect-[4/3] w-full rounded-3xl border border-white/10 object-cover" />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="O que o contrato pode incluir" title="Escolhemos consigo o que entra no contrato." />
          <ul className="grid gap-3 sm:grid-cols-2">
            {SCOPE.map((s, i) => (
              <Reveal as="li" key={s} delay={(i % 4) * 50}>
                <div className="flex h-full items-center gap-3 rounded-xl border border-navy-950/10 bg-white p-4 text-[15px] font-medium shadow-sm">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-electric" /> {s}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy-900 py-20 text-white sm:py-28">
        <div className="container">
          <SectionHeading dark eyebrow="Porquê ter contrato" title="O que ganha com um contrato." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 80}>
                <div className="card-dark h-full p-7">
                  <b.icon className="h-6 w-6 text-electric-400" />
                  <h3 className="mt-4 font-display text-xl font-bold">{b.title}</h3>
                  <p className="mt-2 text-sm text-mist-300">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="proposta" className="scroll-mt-24 bg-mist py-20 sm:py-28">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Proposta para empresas" title="Pedir proposta de assistência" intro="Preencha o formulário com os dados da empresa e o que tem instalado. Depois de vermos a sua infraestrutura, enviamos a proposta." />
            <Reveal delay={100}>
              <p className="mt-6 text-sm text-navy-900/60">Após o envio, pode também encaminhar o pedido diretamente para o nosso WhatsApp.</p>
            </Reveal>
          </div>
          <Reveal delay={100}><div className="card p-6 sm:p-8"><ContractForm /></div></Reveal>
        </div>
      </section>
    </>
  );
}
