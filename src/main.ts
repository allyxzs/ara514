// ARA 514 — Recursos Humanos: recrutamento, onboarding, benefícios e clima.
import { readFileSync } from "node:fs";
import { painel, type QuadroRH } from "./rh.ts";
import { rodarDemo } from "./demo.ts";
import { graficoSVG } from "./grafico.ts";
import { servir } from "./servidor.ts";

export const VERSAO = "1.0.0";

const USO = `ARA 514 — Recursos Humanos (local e privado)
Uso:
  ara514 demo                                   demonstração determinística offline
  ara514 painel arquivo.json                    painel de RH de um quadro JSON (exemplo/rh.json)
  ara514 grafico                                gráfico SVG do funil no stdout
  ara514 serve                                  mural da equipe em http://127.0.0.1:5140
  ara514 --version | --help
Nenhum dado de pessoa sai desta máquina.
`;

export function executar(args: string[]): void {
  const [comando, ...resto] = args;
  switch (comando) {
    case undefined:
    case "--help":
    case "-h":
    case "help":
      process.stdout.write(USO);
      break;
    case "--version":
    case "version":
      console.log("ara514", VERSAO);
      break;
    case "demo":
      process.stdout.write(rodarDemo());
      break;
    case "grafico":
      process.stdout.write(graficoSVG());
      break;
    case "painel": {
      if (!resto[0]) throw new Error("uso: ara514 painel arquivo.json");
      const quadro = JSON.parse(readFileSync(resto[0], "utf-8")) as QuadroRH;
      console.log(JSON.stringify(painel(quadro), null, 2));
      break;
    }
    case "serve":
      servir();
      break;
    default:
      process.stdout.write(USO);
      process.exitCode = 2;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    executar(process.argv.slice(2));
  } catch (e) {
    console.error("erro:", e instanceof Error ? e.message : e);
    process.exit(1);
  }
}
