// ARA 514 — Recursos Humanos: núcleo local de recrutamento, onboarding,
// benefícios e clima. Tudo calculado na máquina, sem rede e sem dependências.

export const ETAPAS = ["triagem", "entrevista", "teste", "proposta", "contratado"] as const;
export type Etapa = (typeof ETAPAS)[number] | "reprovado";

export interface Vaga {
  id: string;
  titulo: string;
  area: string;
  aberta: boolean;
  vagas: number; // posições a preencher
}

export interface Candidato {
  nome: string;
  vagaId: string;
  etapa: Etapa;
  diasNaEtapa: number;
}

export interface ItemOnboarding {
  pessoa: string;
  tarefa: string;
  feito: boolean;
  prazo: string; // AAAA-MM-DD
}

export interface Beneficio {
  nome: string;
  custoMensalPorPessoa: number; // R$
  aderentes: number;
  elegiveis: number;
}

export interface DimensaoClima {
  dimensao: string;
  notas: number[]; // respostas anônimas agregadas, escala 1..5
}

export interface QuadroRH {
  referencia: string; // data de referência AAAA-MM-DD
  vagas: Vaga[];
  candidatos: Candidato[];
  onboarding: ItemOnboarding[];
  beneficios: Beneficio[];
  clima: DimensaoClima[];
}

export interface ResumoClima {
  dimensao: string;
  respostas: number;
  media: number;
  favoraveisPct: number; // % de notas 4 ou 5
  alerta: boolean; // média abaixo de 3,5
}

export interface PainelRH {
  referencia: string;
  vagasAbertas: number;
  posicoesAbertas: number;
  candidatosAtivos: number;
  funil: Record<string, number>;
  reprovados: number;
  conversaoPct: number; // contratados / candidatos que entraram no funil
  parados: { nome: string; etapa: Etapa; diasNaEtapa: number }[]; // > 14 dias na etapa
  porVaga: { vagaId: string; titulo: string; candidatos: number; contratados: number; posicoes: number }[];
  onboarding: { total: number; feitos: number; pct: number; vencidos: ItemOnboarding[] };
  beneficios: { custoMensalTotal: number; itens: { nome: string; adesaoPct: number; custoMensal: number }[] };
  clima: { mediaGeral: number; respostas: number; dimensoes: ResumoClima[]; alertas: string[] };
}

const arred = (n: number, casas = 2): number => Math.round(n * 10 ** casas) / 10 ** casas;

function validar(q: QuadroRH): void {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(q.referencia)) throw new Error("referencia deve ser AAAA-MM-DD");
  const ids = new Set<string>();
  for (const v of q.vagas) {
    if (ids.has(v.id)) throw new Error(`vaga duplicada: ${v.id}`);
    ids.add(v.id);
    if (!Number.isInteger(v.vagas) || v.vagas < 1) throw new Error(`vaga ${v.id}: vagas deve ser inteiro >= 1`);
  }
  const etapasValidas: string[] = [...ETAPAS, "reprovado"];
  for (const c of q.candidatos) {
    if (!ids.has(c.vagaId)) throw new Error(`candidato ${c.nome}: vaga desconhecida ${c.vagaId}`);
    if (!etapasValidas.includes(c.etapa)) throw new Error(`candidato ${c.nome}: etapa inválida ${c.etapa}`);
    if (c.diasNaEtapa < 0) throw new Error(`candidato ${c.nome}: diasNaEtapa negativo`);
  }
  for (const b of q.beneficios) {
    if (b.custoMensalPorPessoa < 0 || b.aderentes < 0 || b.elegiveis < 0) throw new Error(`benefício ${b.nome}: valores negativos`);
    if (b.aderentes > b.elegiveis) throw new Error(`benefício ${b.nome}: aderentes maior que elegíveis`);
  }
  for (const d of q.clima) {
    for (const nota of d.notas) {
      if (nota < 1 || nota > 5) throw new Error(`clima ${d.dimensao}: nota fora da escala 1..5 (${nota})`);
    }
  }
}

export function resumirClima(clima: DimensaoClima[]): PainelRH["clima"] {
  const dimensoes: ResumoClima[] = clima.map((d) => {
    const n = d.notas.length;
    const media = n === 0 ? 0 : arred(d.notas.reduce((s, x) => s + x, 0) / n);
    const favoraveis = d.notas.filter((x) => x >= 4).length;
    return {
      dimensao: d.dimensao,
      respostas: n,
      media,
      favoraveisPct: n === 0 ? 0 : arred((favoraveis / n) * 100, 1),
      alerta: n > 0 && media < 3.5,
    };
  });
  const todas = clima.flatMap((d) => d.notas);
  return {
    mediaGeral: todas.length === 0 ? 0 : arred(todas.reduce((s, x) => s + x, 0) / todas.length),
    respostas: todas.length,
    dimensoes,
    alertas: dimensoes.filter((d) => d.alerta).map((d) => d.dimensao),
  };
}

export function painel(q: QuadroRH): PainelRH {
  validar(q);
  const funil: Record<string, number> = {};
  for (const e of ETAPAS) funil[e] = q.candidatos.filter((c) => c.etapa === e).length;
  const reprovados = q.candidatos.filter((c) => c.etapa === "reprovado").length;
  const ativos = q.candidatos.filter((c) => c.etapa !== "reprovado" && c.etapa !== "contratado");
  const totalFunil = q.candidatos.length;

  const feitos = q.onboarding.filter((i) => i.feito).length;
  const vencidos = q.onboarding.filter((i) => !i.feito && i.prazo < q.referencia);

  const itensBeneficio = q.beneficios.map((b) => ({
    nome: b.nome,
    adesaoPct: b.elegiveis === 0 ? 0 : arred((b.aderentes / b.elegiveis) * 100, 1),
    custoMensal: arred(b.custoMensalPorPessoa * b.aderentes),
  }));

  return {
    referencia: q.referencia,
    vagasAbertas: q.vagas.filter((v) => v.aberta).length,
    posicoesAbertas: q.vagas.filter((v) => v.aberta).reduce((s, v) => s + v.vagas, 0),
    candidatosAtivos: ativos.length,
    funil,
    reprovados,
    conversaoPct: totalFunil === 0 ? 0 : arred(((funil["contratado"] ?? 0) / totalFunil) * 100, 1),
    parados: ativos
      .filter((c) => c.diasNaEtapa > 14)
      .map((c) => ({ nome: c.nome, etapa: c.etapa, diasNaEtapa: c.diasNaEtapa }))
      .sort((a, b) => b.diasNaEtapa - a.diasNaEtapa),
    porVaga: q.vagas.map((v) => ({
      vagaId: v.id,
      titulo: v.titulo,
      candidatos: q.candidatos.filter((c) => c.vagaId === v.id).length,
      contratados: q.candidatos.filter((c) => c.vagaId === v.id && c.etapa === "contratado").length,
      posicoes: v.vagas,
    })),
    onboarding: {
      total: q.onboarding.length,
      feitos,
      pct: q.onboarding.length === 0 ? 100 : arred((feitos / q.onboarding.length) * 100, 1),
      vencidos,
    },
    beneficios: {
      custoMensalTotal: arred(itensBeneficio.reduce((s, i) => s + i.custoMensal, 0)),
      itens: itensBeneficio,
    },
    clima: resumirClima(q.clima),
  };
}

export function brl(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
