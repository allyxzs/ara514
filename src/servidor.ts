import { createServer, type Server } from "node:http";
import { painel, type QuadroRH } from "./rh.ts";
import { quadroDemo } from "./demo.ts";
import { PAGINA_HTML } from "./pagina.ts";

export const PORTA = 5140;

function json(res: import("node:http").ServerResponse, status: number, valor: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(valor));
}

async function lerCorpo(req: import("node:http").IncomingMessage): Promise<unknown> {
  const partes: Buffer[] = [];
  for await (const parte of req) partes.push(parte as Buffer);
  return JSON.parse(Buffer.concat(partes).toString("utf-8"));
}

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(PAGINA_HTML);
      } else if (req.method === "GET" && url.pathname === "/api/health") {
        json(res, 200, { ok: true, agente: "ara514", porta: PORTA });
      } else if (req.method === "GET" && url.pathname === "/api/demo") {
        const quadro = quadroDemo();
        json(res, 200, { quadro, painel: painel(quadro) });
      } else if (req.method === "POST" && url.pathname === "/api/painel") {
        const quadro = (await lerCorpo(req)) as QuadroRH;
        json(res, 200, painel(quadro));
      } else {
        json(res, 404, { erro: "rota não encontrada" });
      }
    } catch (e) {
      json(res, 400, { erro: e instanceof Error ? e.message : "erro inesperado" });
    }
  });
}

export function servir(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () => {
    console.log(`ARA 514 em http://127.0.0.1:${PORTA} (só localhost; Ctrl+C para parar)`);
  });
}
