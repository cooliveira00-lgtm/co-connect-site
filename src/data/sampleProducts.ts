import type { ProductRow } from "@/lib/types";

/**
 * Produtos-modelo da loja: tipos de equipamento que a C.O CONNECT comercializa, SEM marca, preço
 * nem características técnicas. Ficam registados na base de dados (migração) marcados como
 * `is_sample` para serem editados ou eliminados no painel. Esta lista também é usada quando o
 * Supabase ainda não está configurado (pré-visualização).
 */
export const SAMPLE_PRODUCTS: { name: string; category: string; description: string; image?: string }[] = [
  { image: "/produtos/camara-ip.webp", name: "Câmara de vigilância IP", category: "Câmaras de vigilância", description: "Câmara IP para interior ou exterior. Consulte os modelos disponíveis." },
  { name: "Câmara com visão noturna", category: "Câmaras de vigilância", description: "Câmara para vigilância com pouca luz. Consulte os modelos disponíveis." },
  { name: "Gravador NVR", category: "Gravadores DVR e NVR", description: "Gravador para sistemas de câmaras IP." },
  { name: "Gravador DVR", category: "Gravadores DVR e NVR", description: "Gravador para sistemas de câmaras analógicas." },
  { name: "Leitor biométrico", category: "Equipamentos de controlo de acessos", description: "Controlo de entradas por impressão digital ou cartão." },
  { image: "/produtos/videoporteiro.webp", name: "Kit videoporteiro", category: "Videoporteiros", description: "Videoporteiro para residências e escritórios." },
  { image: "/produtos/motor-portao.webp", name: "Motor para portão de correr", category: "Motores para portões", description: "Automatização de portões de correr." },
  { image: "/produtos/cablagem.webp", name: "Cabo de rede e acessórios de cablagem", category: "Equipamentos de redes", description: "Material para cablagem estruturada." },
  { image: "/produtos/switch.webp", name: "Switch de rede", category: "Routers e switches", description: "Switch para redes de escritório e empresariais." },
  { name: "Router Wi-Fi", category: "Routers e switches", description: "Router para redes domésticas e empresariais." },
  { name: "Computador de secretária", category: "Computadores e periféricos", description: "Computadores para escritório. Consulte configurações." },
  { name: "UPS para escritório", category: "UPS e baterias", description: "Proteção de computadores e equipamentos contra cortes de energia." },
  { name: "Baterias para UPS", category: "UPS e baterias", description: "Substituição de baterias de UPS." },
  { name: "Teclado e rato", category: "Acessórios informáticos", description: "Acessórios para computador." },
];

/** Versão para a pré-visualização sem Supabase (categoria identificada pelo nome). */
export const SAMPLE_PRODUCT_ROWS: ProductRow[] = SAMPLE_PRODUCTS.map((p, i) => ({
  id: `amostra-${i}`, name: p.name, description: p.description, category_id: p.category, image_path: p.image ?? null,
  price: null, show_price: false, availability: "consultar", active: true, is_sample: true, created_at: "",
}));
