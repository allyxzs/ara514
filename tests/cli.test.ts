import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

function rodar(...args: string[]): string {
  return execFileSync("./bin/ara514", args, { encoding: "utf-8" });
}

test("--version", () => {
  assert.equal(rodar("--version").trim(), "ara514 1.0.0");
});

test("demo pela CLI", () => {
  assert.match(rodar("demo"), /ARA 514 — Recursos Humanos/);
});

test("painel no exemplo JSON", () => {
  const saida = JSON.parse(rodar("painel", "exemplo/rh.json")) as { conversaoPct: number; vagasAbertas: number };
  assert.equal(saida.vagasAbertas, 2);
  assert.equal(saida.conversaoPct, 40);
});

test("grafico pela CLI é SVG", () => {
  assert.match(rodar("grafico"), /^<svg /);
});
