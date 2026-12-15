import cctv from "@/assets/img/service-cctv.webp";
import access from "@/assets/img/service-access.webp";
import perimeter from "@/assets/img/service-perimeter.webp";
import network from "@/assets/img/service-network.webp";
import ups from "@/assets/img/service-ups.webp";
import websites from "@/assets/img/service-websites.webp";
import consulting from "@/assets/img/service-consulting.webp";
import traffic from "@/assets/img/service-traffic.webp";
import servers from "@/assets/img/service-servers.webp";
import itSupport from "@/assets/img/service-it-support.webp";
import type { ServiceRow } from "@/lib/types";

export type IconKey = "cctv" | "access" | "perimeter" | "network" | "ups" | "web" | "traffic" | "support" | "it" | "server";

export type Service = Omit<ServiceRow, "id" | "image_path" | "active"> & { image: string; icon: IconKey };

export const SERVICES: Service[] = [
  {
    slug: "cameras-de-vigilancia-cctv", number: "01", icon: "cctv", sort_order: 1,
    title: "Câmaras de vigilância (CCTV)",
    short: "Videovigilância para residências, empresas, lojas, armazéns e condomínios.",
    description: "Instalação, configuração e manutenção de sistemas de videovigilância para residências, empresas, lojas, armazéns e condomínios.",
    solutions: ["Câmaras IP e analógicas", "Sistemas DVR e NVR", "Câmaras com visão noturna", "Monitorização remota pelo smartphone", "Gravação e armazenamento de imagens", "Manutenção e atualização de sistemas existentes"],
    image: cctv, image_alt: "Técnico a instalar uma câmara de vigilância numa fachada comercial",
  },
  {
    slug: "controlo-de-acessos", number: "02", icon: "access", sort_order: 2,
    title: "Controlo de acessos",
    short: "Sistemas inteligentes para controlar entradas e saídas.",
    description: "Implementação de sistemas inteligentes para controlar e monitorizar entradas e saídas de pessoas.",
    solutions: ["Leitores biométricos", "Controlo por cartão", "Fechaduras eletrónicas", "Videoporteiros", "Sistemas de reconhecimento e identificação", "Controlo de acessos empresarial"],
    image: access, image_alt: "Leitor biométrico instalado à entrada de um escritório",
  },
  {
    slug: "seguranca-perimetral", number: "03", icon: "perimeter", sort_order: 3,
    title: "Segurança perimetral",
    short: "Cercas elétricas, portões automáticos e deteção perimetral.",
    description: "Soluções de proteção perimetral para aumentar a segurança de residências, empresas, armazéns e condomínios.",
    solutions: ["Cercas elétricas", "Portões automáticos", "Motores para portões", "Sistemas de deteção perimetral", "Automatização de entradas", "Manutenção e assistência técnica"],
    image: perimeter, image_alt: "Muro com cerca elétrica e portão automatizado numa propriedade",
  },
  {
    slug: "informatica-e-assistencia-tecnica", number: "04", icon: "it", sort_order: 4,
    title: "Informática e assistência técnica",
    short: "Manutenção, reparação e configuração de computadores e impressoras.",
    description: "Assistência a computadores, impressoras e sistemas, para particulares e empresas.",
    solutions: ["Manutenção de computadores", "Instalação e configuração de sistemas", "Reparação e diagnóstico", "Configuração de impressoras", "Suporte técnico empresarial"],
    image: itSupport, image_alt: "Ilustração de computador portátil com ferramenta de manutenção",
  },
  {
    slug: "informatica-e-redes", number: "05", icon: "network", sort_order: 5,
    title: "Redes e infraestrutura",
    short: "Redes estruturadas, Wi-Fi empresarial, routers, switches e servidores.",
    description: "Instalação e configuração de redes para escritórios e empresas, da cablagem à configuração dos equipamentos.",
    solutions: ["Instalação de redes estruturadas", "Configuração de routers e switches", "Redes Wi-Fi empresariais", "VLANs e segmentação de redes", "Redes cliente-servidor", "Configuração e administração de servidores"],
    image: network, image_alt: "Painel de ligações de rede com cabos estruturados",
  },
  {
    slug: "servidores-e-sistemas-empresariais", number: "06", icon: "server", sort_order: 6,
    title: "Servidores e sistemas empresariais",
    short: "Windows Server, Active Directory, permissões e cópias de segurança.",
    description: "Instalação e administração de servidores e da infraestrutura informática das empresas.",
    solutions: ["Windows Server", "Administração de utilizadores e permissões", "Active Directory", "Gestão de infraestrutura informática", "Consultoria tecnológica", "Backup e recuperação de dados"],
    image: servers, image_alt: "Ilustração de bastidor de servidores",
  },
  {
    slug: "solucoes-em-ups", number: "07", icon: "ups", sort_order: 7,
    title: "Soluções em UPS",
    short: "Alimentação ininterrupta para proteger equipamentos e operações.",
    description: "Proteção dos equipamentos e continuidade das operações através de sistemas de alimentação ininterrupta.",
    solutions: ["Fornecimento de UPS", "Instalação e configuração", "Proteção de servidores", "Sistemas de backup energético", "Manutenção e substituição de baterias"],
    image: ups, image_alt: "Equipamentos UPS profissionais instalados numa sala técnica",
  },
  {
    slug: "criacao-de-websites", number: "09", icon: "web", sort_order: 9,
    title: "Criação de websites",
    short: "Websites modernos para empresas, lojas e empreendedores.",
    description: "Desenvolvimento de websites modernos e profissionais para empresas, lojas e empreendedores que pretendem fortalecer a sua presença digital.",
    solutions: ["Websites institucionais", "Websites empresariais", "Lojas online", "Landing pages", "Catálogos digitais", "Integração com WhatsApp", "Design responsivo"],
    image: websites, image_alt: "Computador a apresentar um website empresarial profissional",
  },
  {
    slug: "consultoria-e-suporte-tecnico", number: "08", icon: "support", sort_order: 8,
    title: "Consultoria e suporte técnico",
    short: "Diagnóstico, planeamento e acompanhamento tecnológico.",
    description: "Acompanhamento especializado para empresas que precisam de melhorar a sua infraestrutura tecnológica.",
    solutions: ["Consultoria informática", "Diagnóstico técnico", "Planeamento de infraestrutura", "Assistência remota", "Manutenção preventiva e corretiva", "Acompanhamento tecnológico"],
    image: consulting, image_alt: "Profissionais de informática a analisar a infraestrutura de uma empresa",
  },
  {
    slug: "gestao-de-trafego", number: "10", icon: "traffic", sort_order: 10,
    title: "Gestão de tráfego",
    short: "Anúncios pagos nas redes sociais e na internet para chegar a mais clientes.",
    description: "Planeamento e gestão de campanhas de anúncios pagos para dar mais visibilidade à sua empresa e levar clientes até ao seu WhatsApp, website ou loja.",
    solutions: ["Campanhas no Facebook e Instagram", "Anúncios no TikTok e no Google", "Definição do público-alvo", "Criação e otimização de anúncios", "Ligação dos anúncios ao WhatsApp", "Acompanhamento e relatório das campanhas"],
    image: traffic, image_alt: "Gráfico de crescimento a ilustrar a gestão de campanhas de anúncios",
  },
];

SERVICES.sort((a, b) => a.sort_order - b.sort_order);

export const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), "Contrato de assistência técnica", "Fornecimento de equipamentos", "Outro"];

export const PRODUCT_CATEGORIES = [
  "Câmaras de vigilância", "Gravadores DVR e NVR", "Equipamentos de controlo de acessos", "Videoporteiros",
  "Motores para portões", "Equipamentos de redes", "Routers e switches", "Computadores e periféricos",
  "UPS e baterias", "Acessórios informáticos",
];

export const PROJECT_TYPES = [
  "Instalação de câmaras de vigilância", "Instalação de cercas elétricas", "Automatização de portões",
  "Instalação de sistemas biométricos", "Montagem de bastidores de rede", "Instalação de UPS", "Infraestruturas informáticas",
];
