import cctvEscritorio from "@/assets/img/real/cctv-escritorio.webp";
import videowall from "@/assets/img/real/videowall.webp";
import cablagemCamara from "@/assets/img/real/cablagem-camara.webp";
import camaraExterior from "@/assets/img/real/camara-exterior.webp";
import camaraDome from "@/assets/img/real/camara-dome.webp";
import bastidorEscritorio from "@/assets/img/real/bastidor-escritorio.webp";
import configuracaoRede from "@/assets/img/real/configuracao-rede.webp";

/** Fotografias reais de trabalhos da equipa C.O CONNECT (fornecidas pela empresa). */
export const REAL_PHOTOS = [
  { src: camaraExterior, caption: "Instalação de câmara de vigilância no exterior", w: 720, h: 960 },
  { src: bastidorEscritorio, caption: "Instalação de bastidor de rede num escritório", w: 825, h: 1100 },
  { src: videowall, caption: "Sala de monitorização com videowall", w: 873, h: 1100 },
  { src: cablagemCamara, caption: "Passagem de cabos e instalação de câmara", w: 720, h: 960 },
  { src: cctvEscritorio, caption: "Configuração de sistema CCTV num escritório", w: 825, h: 1100 },
  { src: camaraDome, caption: "Câmara dome instalada no exterior", w: 720, h: 960 },
  { src: configuracaoRede, caption: "Configuração de equipamentos de rede", w: 825, h: 1100 },
] as const;

export { cctvEscritorio, videowall };
