# ARA 514 · Recursos Humanos

![Demonstração do mural da equipe](assets/demo.gif)

<p align="center"><img src="assets/logo.svg" width="120" alt="Logo do ARA 514: crachá pendurado por cordão"></p>

**O mural da equipe na sua máquina: crachás no funil, onboarding espetado e
bilhetinhos do clima — sem mandar dado de ninguém para a nuvem.**

Parte da família ARA 5xx (agentes de domínio). O ARA 514 organiza o básico de
RH de uma equipe pequena, tudo local e privado, em TypeScript com zero
dependências (Node 22+, type stripping nativo, sem build):

- **Recrutamento** — vagas e candidatos por etapa (triagem → entrevista →
  teste → proposta → contratado), conversão do funil e alerta de quem está
  parado há mais de 14 dias na mesma etapa;
- **Onboarding** — checklist por pessoa, percentual concluído e tarefas
  vencidas em relação à data de referência;
- **Benefícios** — adesão de cada benefício e custo mensal total;
- **Clima** — pesquisa agregada e anônima por dimensão (média 1–5, %
  favoráveis) com alerta quando uma dimensão cai abaixo de 3,5.

A interface web é um **quadro de crachás num mural de cortiça**: cada
candidato é um crachá pendurado por cordão e presilha na coluna da sua
etapa (clique para ver detalhes), o onboarding é um papel espetado com
tachinha que você marca conforme anda, e o clima vira bilhetinhos coloridos.

## Exemplo conferido (demo)

`./bin/ara514 demo` — dados fictícios fixos, referência 2026-12-15, saída real:

```text
ARA 514 — Recursos Humanos · demo (dados fictícios, referência 2026-12-15)
Vagas abertas: 3 (6 posições) · candidatos ativos: 9
Funil: triagem 3 → entrevista 3 → teste 2 → proposta 1 → contratado 3 (reprovados 1, conversão 23.1%)
Parado há 21 dias: Lara Nunes (entrevista) — vale um empurrão.
Parado há 18 dias: Beatriz Melo (teste) — vale um empurrão.
Onboarding: 5/8 tarefas (62.5%)
Onboarding vencido: Julia Prado — Treinamento de segurança da informação (prazo 2026-12-14)
Benefícios: custo mensal total R$ 56.128,20
  Plano de saúde: adesão 93.3% · R$ 20.160,00/mês
  Vale-refeição: adesão 100% · R$ 29.700,00/mês
  Auxílio home office: adesão 68.9% · R$ 4.650,00/mês
  Gympass: adesão 40% · R$ 1.618,20/mês
Clima (média geral 3.98/5, 40 respostas anônimas):
  Liderança: 4.3/5 · 90% favoráveis
  Carga de trabalho: 2.9/5 · 20% favoráveis · ALERTA (abaixo de 3,5)
  Reconhecimento: 4/5 · 80% favoráveis
  Ambiente e colegas: 4.7/5 · 100% favoráveis
Tudo local e privado: nenhum dado de pessoa sai desta máquina.
```

## O mural

![Mural de cortiça com crachás por etapa, papel de onboarding e bilhetinhos do clima](assets/print.png)

## Funil em gráfico

Gerado pelo próprio código (`./bin/ara514 grafico`), determinístico byte a byte:

![Gráfico de barras do funil de recrutamento](assets/grafico.svg)

## Como rodar

Requer Node 22 ou mais novo. Sem `npm install`, sem build:

```bash
./bin/ara514 demo                      # demonstração determinística offline
./bin/ara514 painel exemplo/rh.json    # painel completo (JSON) do seu quadro
./bin/ara514 grafico > funil.svg       # gráfico SVG do funil
./bin/ara514 serve                     # mural em http://127.0.0.1:5140
./bin/ara514 --version
```

O arquivo de entrada (veja `exemplo/rh.json`) traz `referencia`, `vagas`,
`candidatos` (com `etapa` e `diasNaEtapa`), `onboarding`, `beneficios` e
`clima` (notas anônimas agregadas de 1 a 5 por dimensão). O comando
`painel` valida o quadro e devolve o resumo completo em JSON.

## API (só localhost)

| Rota | O que faz |
| --- | --- |
| `GET /` | mural da equipe (página web) |
| `GET /api/health` | `{"ok":true,"agente":"ara514","porta":5140}` |
| `GET /api/demo` | quadro fictício da demo + painel calculado |
| `POST /api/painel` | recebe um quadro JSON e devolve o painel |

## Testes

```bash
make test    # node --test tests/*.test.ts
make check   # testes + gráfico com diff + demo + painel no exemplo
```

Os testes cobrem o núcleo (funil, conversão, parados, onboarding, benefícios,
clima e validações), a demo e o gráfico determinísticos, a CLI e o servidor
(health, demo, POST, página e 404).

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1:5140`, não
há CDN, telemetria nem chamada de rede externa, e os dados de candidatos e
equipe ficam nos arquivos da sua máquina. A pesquisa de clima trabalha só
com notas agregadas e anônimas — nunca com respostas identificáveis.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
