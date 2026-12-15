import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";
import { quadroDemo } from "../src/demo.ts";

let servidor: Server;
let base = "";

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  if (endereco && typeof endereco === "object") base = `http://127.0.0.1:${endereco.port}`;
});

after(() => servidor.close());

test("GET /api/health", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara514", porta: 5140 });
});

test("GET /api/demo traz quadro e painel", async () => {
  const r = await fetch(`${base}/api/demo`);
  const corpo = (await r.json()) as { painel: { funil: Record<string, number> } };
  assert.equal(corpo.painel.funil["contratado"], 3);
});

test("POST /api/painel calcula a partir do quadro enviado", async () => {
  const r = await fetch(`${base}/api/painel`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(quadroDemo()),
  });
  assert.equal(r.status, 200);
  const corpo = (await r.json()) as { conversaoPct: number; clima: { alertas: string[] } };
  assert.equal(corpo.conversaoPct, 23.1);
  assert.deepEqual(corpo.clima.alertas, ["Carga de trabalho"]);
});

test("POST inválido responde 400 com o erro", async () => {
  const r = await fetch(`${base}/api/painel`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ referencia: "x", vagas: [], candidatos: [], onboarding: [], beneficios: [], clima: [] }),
  });
  assert.equal(r.status, 400);
});

test("página é o mural de crachás", async () => {
  const r = await fetch(`${base}/`);
  const html = await r.text();
  assert.equal(r.status, 200);
  assert.match(html, /mural da equipe/);
  assert.match(html, /cracha/);
  assert.match(html, /cortica/);
});

test("rota desconhecida responde 404", async () => {
  const r = await fetch(`${base}/nada`);
  assert.equal(r.status, 404);
});
