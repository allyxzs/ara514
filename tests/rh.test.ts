import { test } from "node:test";
import assert from "node:assert/strict";
import { painel, resumirClima, type QuadroRH } from "../src/rh.ts";
import { quadroDemo } from "../src/demo.ts";

test("funil, conversão e candidatos parados da demo", () => {
  const p = painel(quadroDemo());
  assert.deepEqual(p.funil, { triagem: 3, entrevista: 3, teste: 2, proposta: 1, contratado: 3 });
  assert.equal(p.reprovados, 1);
  assert.equal(p.candidatosAtivos, 9);
  assert.equal(p.conversaoPct, 23.1);
  assert.deepEqual(p.parados.map((c) => c.nome), ["Lara Nunes", "Beatriz Melo"]);
});

test("vagas abertas somam posições, vaga fechada fica fora", () => {
  const p = painel(quadroDemo());
  assert.equal(p.vagasAbertas, 3);
  assert.equal(p.posicoesAbertas, 6);
  const dev = p.porVaga.find((v) => v.vagaId === "dev-backend");
  assert.deepEqual(dev, { vagaId: "dev-backend", titulo: "Dev Backend", candidatos: 6, contratados: 1, posicoes: 2 });
});

test("onboarding: percentual e vencidos pela data de referência", () => {
  const p = painel(quadroDemo());
  assert.equal(p.onboarding.feitos, 5);
  assert.equal(p.onboarding.total, 8);
  assert.equal(p.onboarding.pct, 62.5);
  assert.equal(p.onboarding.vencidos.length, 1);
  assert.equal(p.onboarding.vencidos[0]?.pessoa, "Julia Prado");
});

test("benefícios: adesão e custo mensal total", () => {
  const p = painel(quadroDemo());
  assert.equal(p.beneficios.custoMensalTotal, 56128.2);
  assert.equal(p.beneficios.itens[0]?.adesaoPct, 93.3);
  assert.equal(p.beneficios.itens[1]?.adesaoPct, 100);
});

test("clima agregado: média, favoráveis e alerta abaixo de 3,5", () => {
  const c = resumirClima(quadroDemo().clima);
  assert.equal(c.mediaGeral, 3.98);
  assert.equal(c.respostas, 40);
  assert.deepEqual(c.alertas, ["Carga de trabalho"]);
  const lideranca = c.dimensoes[0];
  assert.equal(lideranca?.media, 4.3);
  assert.equal(lideranca?.favoraveisPct, 90);
});

test("clima vazio não quebra e não alerta", () => {
  const c = resumirClima([{ dimensao: "X", notas: [] }]);
  assert.equal(c.mediaGeral, 0);
  assert.deepEqual(c.alertas, []);
});

test("validações rejeitam quadro inconsistente", () => {
  const base = quadroDemo();
  const vagaRuim: QuadroRH = { ...base, candidatos: [{ nome: "Zé", vagaId: "nada", etapa: "triagem", diasNaEtapa: 1 }] };
  assert.throws(() => painel(vagaRuim), /vaga desconhecida/);
  const notaRuim: QuadroRH = { ...base, clima: [{ dimensao: "X", notas: [9] }] };
  assert.throws(() => painel(notaRuim), /fora da escala/);
  const adesaoRuim: QuadroRH = { ...base, beneficios: [{ nome: "Y", custoMensalPorPessoa: 10, aderentes: 5, elegiveis: 2 }] };
  assert.throws(() => painel(adesaoRuim), /aderentes maior/);
  assert.throws(() => painel({ ...base, referencia: "15/12/2026" }), /AAAA-MM-DD/);
});
