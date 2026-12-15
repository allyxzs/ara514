// Gráfico SVG do funil de recrutamento, gerado pelo próprio código.
// Determinístico byte a byte: mesma entrada, mesmo arquivo.
import { ETAPAS, painel } from "./rh.ts";
import { quadroDemo } from "./demo.ts";

const CORES: Record<string, string> = {
  triagem: "#b5651d",
  entrevista: "#2e7d6b",
  teste: "#c9a227",
  proposta: "#7a4a2b",
  contratado: "#3f6d4e",
};

export function graficoSVG(): string {
  const p = painel(quadroDemo());
  const largura = 720;
  const altura = 360;
  const max = Math.max(1, ...ETAPAS.map((e) => p.funil[e] ?? 0));
  const barras = ETAPAS.map((etapa, i) => {
    const valor = p.funil[etapa] ?? 0;
    const w = Math.round((valor / max) * 420);
    const y = 84 + i * 52;
    return [
      `  <text x="150" y="${y + 20}" text-anchor="end" font-family="sans-serif" font-size="15" fill="#3a2a1a">${etapa}</text>`,
      `  <rect x="164" y="${y}" width="${w}" height="30" rx="4" fill="${CORES[etapa]}"/>`,
      `  <text x="${174 + w}" y="${y + 20}" font-family="sans-serif" font-size="15" fill="#3a2a1a">${valor}</text>`,
    ].join("\n");
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">
  <rect width="${largura}" height="${altura}" fill="#f3e5cf"/>
  <text x="36" y="44" font-family="sans-serif" font-size="22" font-weight="bold" fill="#3a2a1a">ARA 514 — Funil de recrutamento (demo)</text>
  <text x="36" y="66" font-family="sans-serif" font-size="13" fill="#6b543a">candidatos por etapa · referência ${p.referencia} · conversão ${p.conversaoPct}%</text>
${barras}
</svg>
`;
}
