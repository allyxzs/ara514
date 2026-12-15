import { test } from "node:test";
import assert from "node:assert/strict";
import { rodarDemo } from "../src/demo.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo é determinística e traz os números conferidos", () => {
  assert.equal(rodarDemo(), rodarDemo());
  const d = rodarDemo();
  assert.match(d, /referência 2026-12-15/);
  assert.match(d, /Funil: triagem 3 → entrevista 3 → teste 2 → proposta 1 → contratado 3/);
  assert.match(d, /Onboarding: 5\/8 tarefas \(62\.5%\)/);
  assert.match(d, /Carga de trabalho: 2\.9\/5/);
});

test("grafico SVG é determinístico byte a byte", () => {
  assert.equal(graficoSVG(), graficoSVG());
  assert.match(graficoSVG(), /^<svg /);
  assert.match(graficoSVG(), /Funil de recrutamento/);
});
