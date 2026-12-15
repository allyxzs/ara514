// Demonstração determinística: equipe fictícia, data de referência fixa.
import { brl, painel, type QuadroRH } from "./rh.ts";

export const REFERENCIA_DEMO = "2026-12-15";

export function quadroDemo(): QuadroRH {
  return {
    referencia: REFERENCIA_DEMO,
    vagas: [
      { id: "dev-backend", titulo: "Dev Backend", area: "Engenharia", aberta: true, vagas: 2 },
      { id: "designer", titulo: "Designer de Produto", area: "Produto", aberta: true, vagas: 1 },
      { id: "suporte", titulo: "Analista de Suporte", area: "Atendimento", aberta: true, vagas: 3 },
      { id: "vendas", titulo: "Executivo de Vendas", area: "Comercial", aberta: false, vagas: 1 },
    ],
    candidatos: [
      { nome: "Marina Lopes", vagaId: "dev-backend", etapa: "triagem", diasNaEtapa: 3 },
      { nome: "Rafael Duarte", vagaId: "dev-backend", etapa: "entrevista", diasNaEtapa: 6 },
      { nome: "Beatriz Melo", vagaId: "dev-backend", etapa: "teste", diasNaEtapa: 18 },
      { nome: "Tiago Ramos", vagaId: "dev-backend", etapa: "proposta", diasNaEtapa: 2 },
      { nome: "Julia Prado", vagaId: "dev-backend", etapa: "contratado", diasNaEtapa: 0 },
      { nome: "Caio Ferraz", vagaId: "dev-backend", etapa: "reprovado", diasNaEtapa: 0 },
      { nome: "Lara Nunes", vagaId: "designer", etapa: "entrevista", diasNaEtapa: 21 },
      { nome: "Pedro Saito", vagaId: "designer", etapa: "teste", diasNaEtapa: 5 },
      { nome: "Ana Beatriz", vagaId: "suporte", etapa: "triagem", diasNaEtapa: 1 },
      { nome: "Lucas Vieira", vagaId: "suporte", etapa: "triagem", diasNaEtapa: 4 },
      { nome: "Fernanda Reis", vagaId: "suporte", etapa: "entrevista", diasNaEtapa: 9 },
      { nome: "Gabriel Costa", vagaId: "suporte", etapa: "contratado", diasNaEtapa: 0 },
      { nome: "Helena Dias", vagaId: "vendas", etapa: "contratado", diasNaEtapa: 0 },
    ],
    onboarding: [
      { pessoa: "Julia Prado", tarefa: "Assinar contrato e enviar documentos", feito: true, prazo: "2026-12-10" },
      { pessoa: "Julia Prado", tarefa: "Retirar notebook e crachá", feito: true, prazo: "2026-12-12" },
      { pessoa: "Julia Prado", tarefa: "Conhecer o time e o padrinho", feito: false, prazo: "2026-12-16" },
      { pessoa: "Julia Prado", tarefa: "Treinamento de segurança da informação", feito: false, prazo: "2026-12-14" },
      { pessoa: "Gabriel Costa", tarefa: "Assinar contrato e enviar documentos", feito: true, prazo: "2026-12-11" },
      { pessoa: "Gabriel Costa", tarefa: "Acesso aos sistemas de atendimento", feito: false, prazo: "2026-12-17" },
      { pessoa: "Helena Dias", tarefa: "Roteiro de clientes da primeira semana", feito: true, prazo: "2026-12-09" },
      { pessoa: "Helena Dias", tarefa: "Treinamento do CRM", feito: true, prazo: "2026-12-13" },
    ],
    beneficios: [
      { nome: "Plano de saúde", custoMensalPorPessoa: 480, aderentes: 42, elegiveis: 45 },
      { nome: "Vale-refeição", custoMensalPorPessoa: 660, aderentes: 45, elegiveis: 45 },
      { nome: "Auxílio home office", custoMensalPorPessoa: 150, aderentes: 31, elegiveis: 45 },
      { nome: "Gympass", custoMensalPorPessoa: 89.9, aderentes: 18, elegiveis: 45 },
    ],
    clima: [
      { dimensao: "Liderança", notas: [5, 4, 4, 5, 3, 4, 5, 4, 4, 5] },
      { dimensao: "Carga de trabalho", notas: [3, 2, 3, 4, 2, 3, 3, 2, 4, 3] },
      { dimensao: "Reconhecimento", notas: [4, 4, 5, 3, 4, 4, 5, 4, 3, 4] },
      { dimensao: "Ambiente e colegas", notas: [5, 5, 4, 5, 4, 5, 5, 4, 5, 5] },
    ],
  };
}

export function rodarDemo(): string {
  const p = painel(quadroDemo());
  const linhas: string[] = [];
  linhas.push(`ARA 514 — Recursos Humanos · demo (dados fictícios, referência ${p.referencia})`);
  linhas.push(`Vagas abertas: ${p.vagasAbertas} (${p.posicoesAbertas} posições) · candidatos ativos: ${p.candidatosAtivos}`);
  linhas.push(
    `Funil: triagem ${p.funil["triagem"]} → entrevista ${p.funil["entrevista"]} → teste ${p.funil["teste"]} → proposta ${p.funil["proposta"]} → contratado ${p.funil["contratado"]} (reprovados ${p.reprovados}, conversão ${p.conversaoPct}%)`,
  );
  for (const c of p.parados) linhas.push(`Parado há ${c.diasNaEtapa} dias: ${c.nome} (${c.etapa}) — vale um empurrão.`);
  linhas.push(`Onboarding: ${p.onboarding.feitos}/${p.onboarding.total} tarefas (${p.onboarding.pct}%)`);
  for (const v of p.onboarding.vencidos) linhas.push(`Onboarding vencido: ${v.pessoa} — ${v.tarefa} (prazo ${v.prazo})`);
  linhas.push(`Benefícios: custo mensal total ${brl(p.beneficios.custoMensalTotal)}`);
  for (const b of p.beneficios.itens) linhas.push(`  ${b.nome}: adesão ${b.adesaoPct}% · ${brl(b.custoMensal)}/mês`);
  linhas.push(`Clima (média geral ${p.clima.mediaGeral}/5, ${p.clima.respostas} respostas anônimas):`);
  for (const d of p.clima.dimensoes) {
    linhas.push(`  ${d.dimensao}: ${d.media}/5 · ${d.favoraveisPct}% favoráveis${d.alerta ? " · ALERTA (abaixo de 3,5)" : ""}`);
  }
  linhas.push("Tudo local e privado: nenhum dado de pessoa sai desta máquina.");
  return linhas.join("\n") + "\n";
}
