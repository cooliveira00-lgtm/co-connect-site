export type RequestStatus = "pendente" | "em_analise" | "concluido" | "cancelado";

export interface RequestRow {
  id: string;
  created_at: string;
  kind: "orcamento" | "contrato" | "contacto";
  full_name: string;
  company_name: string | null;
  phone: string;
  email: string | null;
  province: string | null;
  location: string | null;
  service: string | null;
  client_type: string | null;
  computers_count: string | null;
  services_needed: string[] | null;
  message: string;
  status: RequestStatus;
  internal_notes: string | null;
}

export interface ServiceRow {
  id: string;
  slug: string;
  number: string;
  title: string;
  short: string;
  description: string;
  solutions: string[];
  image_path: string | null;
  image_alt: string | null;
  sort_order: number;
  active: boolean;
}

export interface CategoryRow { id: string; name: string; slug: string; sort_order: number }

export interface ProductRow {
  id: string;
  name: string;
  description: string | null;
  category_id: string | null;
  image_path: string | null;
  price: number | null;
  show_price: boolean;
  availability: "consultar" | "disponivel" | "sob_encomenda" | "indisponivel";
  active: boolean;
  is_sample?: boolean;
  /** Preço promocional (opcional, definido no painel). */
  promo_price?: number | null;
  /** Mostrar nos destaques da página inicial. */
  featured?: boolean;
  created_at: string;
}

export interface ProjectRow {
  id: string;
  title: string;
  service_type: string;
  description: string | null;
  images: string[];
  published: boolean;
  sort_order: number;
  created_at: string;
}

export interface SettingsRow { key: string; value: string }

export const STATUS_LABEL: Record<RequestStatus, string> = {
  pendente: "Pendente",
  em_analise: "Em análise",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

export const AVAILABILITY_LABEL: Record<ProductRow["availability"], string> = {
  consultar: "Consultar disponibilidade",
  disponivel: "Disponível",
  sob_encomenda: "Sob encomenda",
  indisponivel: "Indisponível",
};
