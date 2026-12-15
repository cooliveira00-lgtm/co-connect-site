import logoHorizontal from "@/assets/logo-horizontal.webp";

/**
 * Dados institucionais CONFIRMADOS da C.O CONNECT. O mercado principal é Angola; Portugal tem
 * apenas contacto próprio. Nunca misturar contactos, preços ou condições dos dois mercados.
 * Não adicionar aqui contactos, moradas ou horários que não tenham sido confirmados pelo fundador.
 */
export const SITE = {
  name: "C.O CONNECT",
  legalName: "C.O CONNECT – Comércio & Serviços",
  slogan: "Tecnologia que protege o que mais importa.",
  signature: "Tecnologia, segurança e confiança para o seu dia a dia.",
  url: (import.meta.env.VITE_SITE_URL as string | undefined) || "https://coconnect.com",
  whatsappNumber: "244951056009",
  whatsappDisplay: "+244 951 056 009",
  location: "Zango 4, Lado B, Luanda, Angola",
  email: "co.connect1001@gmail.com",
  /** Contactos por mercado (confirmados pelo fundador). */
  markets: {
    angola: { label: "Angola", flag: "🇦🇴", whatsappNumber: "244951056009", whatsappDisplay: "+244 951 056 009" },
    portugal: { label: "Portugal", flag: "🇵🇹", whatsappNumber: "351911055388", whatsappDisplay: "+351 911 055 388" },
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100070388355019",
    instagram: "https://www.instagram.com/co_connect",
    instagramHandle: "@co_connect",
    tiktok: "https://www.tiktok.com/@coconnect1001",
    tiktokHandle: "@COCONNECT1001",
  },
  /**
   * Logótipo oficial (versão horizontal, fundo azul-marinho), fornecido pela C.O CONNECT.
   * Usar apenas sobre fundos escuros. Não editar o ficheiro.
   */
  logoSrc: logoHorizontal as string,
} as const;

export const NAV = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre nós" },
  { to: "/servicos", label: "Serviços" },
  { to: "/assistencia-tecnica", label: "Assistência técnica" },
  { to: "/loja", label: "Loja" },
  { to: "/projetos", label: "Projetos" },
  { to: "/contactos", label: "Contactos" },
] as const;

/** Províncias de Angola (divisão político-administrativa em vigor desde 2025). */
export const PROVINCES = [
  "Bengo", "Benguela", "Bié", "Cabinda", "Cuando", "Cubango", "Cuanza Norte", "Cuanza Sul", "Cunene",
  "Huambo", "Huíla", "Icolo e Bengo", "Luanda", "Lunda Norte", "Lunda Sul", "Malanje", "Moxico",
  "Moxico Leste", "Namibe", "Uíge", "Zaire",
];
