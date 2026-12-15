// Página web: mural de cortiça da equipe, com crachás pendurados por cordão
// e presilha em cada etapa do funil, papel de onboarding espetado com
// tachinha e bilhetinhos do clima. Sem CDN, sem fontes externas.
export const PAGINA_HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 514 — Recursos Humanos · mural da equipe</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Georgia, "Times New Roman", serif; background: #4a3421; color: #3a2a1a; }
  .moldura { max-width: 1240px; margin: 18px auto; padding: 14px; background: #6e4a2a;
    border-radius: 10px; box-shadow: inset 0 0 0 3px #573a20, 0 10px 30px rgba(0,0,0,.45); }
  .cortica { border-radius: 6px; padding: 22px 22px 28px;
    background-color: #c89b62;
    background-image: radial-gradient(#b0824c 1.6px, transparent 1.7px), radial-gradient(#d9b27c 1.4px, transparent 1.5px);
    background-size: 17px 17px, 23px 23px; background-position: 0 0, 8px 11px;
    box-shadow: inset 0 0 60px rgba(90,58,25,.55); }
  header { display: flex; flex-wrap: wrap; align-items: baseline; gap: 14px; }
  h1 { margin: 0; font-size: 30px; letter-spacing: .5px; }
  .placa { background: #f7ecd2; border: 2px solid #8a6a3f; border-radius: 4px; padding: 10px 16px;
    transform: rotate(-.6deg); box-shadow: 2px 3px 6px rgba(60,38,15,.4); }
  .placa small { display: block; font-style: italic; color: #6b543a; }
  .resumo { margin-left: auto; background: #fff8e6; border: 1px dashed #8a6a3f; padding: 8px 14px;
    border-radius: 4px; transform: rotate(.8deg); font-size: 15px; }
  h2 { font-size: 19px; margin: 26px 0 4px; }
  h2 .tachinha { display: inline-block; width: 13px; height: 13px; border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #ff9d8a, #c0392b 70%); margin-right: 8px;
    box-shadow: 1px 2px 3px rgba(0,0,0,.4); vertical-align: -1px; }
  .funil { display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; }
  .coluna h3 { text-align: center; margin: 6px 0 0; font-size: 15px; text-transform: capitalize;
    background: rgba(247,236,210,.85); border-radius: 3px; padding: 3px 0; }
  .cracha { position: relative; margin: 34px auto 4px; width: 168px; cursor: pointer; }
  .cordao { position: absolute; left: 50%; top: -32px; width: 44px; height: 36px; margin-left: -22px;
    border: 4px solid #2e7d6b; border-bottom: none; border-radius: 22px 22px 0 0; }
  .presilha { position: absolute; left: 50%; top: -8px; margin-left: -11px; width: 22px; height: 14px;
    background: linear-gradient(#d9d9d9, #8f8f8f); border: 1px solid #666; border-radius: 3px; z-index: 2; }
  .cartao { background: #fdfdf8; border: 1px solid #c9b896; border-radius: 9px;
    padding: 20px 10px 10px; text-align: center; box-shadow: 2px 4px 8px rgba(60,38,15,.45);
    transition: transform .15s; }
  .cracha:nth-child(odd) .cartao { transform: rotate(-1.6deg); }
  .cracha:nth-child(even) .cartao { transform: rotate(1.4deg); }
  .cracha:hover .cartao, .cracha:focus .cartao { transform: rotate(0) scale(1.04); }
  .foto { width: 52px; height: 52px; margin: 0 auto 6px; border-radius: 50%; display: flex;
    align-items: center; justify-content: center; font-weight: bold; font-size: 19px; color: #fff8e6;
    background: #b5651d; border: 3px solid #e8dcc0; }
  .nome { font-weight: bold; font-size: 15px; line-height: 1.15; }
  .vaga { font-size: 12.5px; color: #6b543a; font-style: italic; }
  .faixa { margin-top: 8px; font-size: 11.5px; letter-spacing: 1px; text-transform: uppercase;
    color: #fff8e6; border-radius: 3px; padding: 2px 0; }
  .parado { color: #a93226; font-size: 12px; font-weight: bold; margin-top: 5px; }
  .detalhe { min-height: 24px; margin-top: 14px; background: #fff3b0; padding: 10px 14px; max-width: 560px;
    transform: rotate(-.5deg); box-shadow: 2px 3px 6px rgba(60,38,15,.4); font-size: 15px; }
  .baixo { display: grid; grid-template-columns: 1.2fr 1fr; gap: 20px; align-items: start; }
  .papel { background: #fffdf2; border-radius: 3px; padding: 16px 20px 18px; position: relative;
    box-shadow: 3px 5px 10px rgba(60,38,15,.45); transform: rotate(.4deg);
    background-image: repeating-linear-gradient(transparent, transparent 27px, #e3d5b8 28px); }
  .papel label { display: block; padding: 3.5px 0; font-size: 15px; cursor: pointer; }
  .papel .vencido { color: #a93226; font-weight: bold; }
  .bilhetes { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .bilhete { padding: 14px; min-height: 118px; box-shadow: 2px 4px 8px rgba(60,38,15,.4); font-size: 14.5px; }
  .bilhete:nth-child(1) { background: #fff3b0; transform: rotate(-1.4deg); }
  .bilhete:nth-child(2) { background: #ffd9c0; transform: rotate(1.2deg); }
  .bilhete:nth-child(3) { background: #d8ecc8; transform: rotate(1deg); }
  .bilhete:nth-child(4) { background: #f9d5e5; transform: rotate(-1deg); }
  .bilhete b { font-size: 22px; }
  .alerta { color: #a93226; font-weight: bold; }
  footer { margin-top: 24px; font-size: 13.5px; font-style: italic; color: #4f3a22; }
  @media (max-width: 900px) { .funil { grid-template-columns: repeat(2, 1fr); } .baixo { grid-template-columns: 1fr; } }
</style>
</head>
<body>
<div class="moldura"><div class="cortica">
  <header>
    <div class="placa"><h1>ARA 514 · Recursos Humanos</h1>
    <small>mural da equipe — recrutamento, onboarding, benefícios e clima</small></div>
    <div class="resumo" id="resumo">pendurando os crachás…</div>
  </header>

  <h2><span class="tachinha"></span>Quadro de crachás — quem está em cada etapa</h2>
  <div class="funil" id="funil"></div>
  <div class="detalhe" id="detalhe">Clique num crachá para ver os detalhes da pessoa candidata.</div>

  <div class="baixo">
    <section>
      <h2><span class="tachinha"></span>Onboarding espetado no mural</h2>
      <div class="papel" id="onboarding"></div>
    </section>
    <section>
      <h2><span class="tachinha"></span>Clima da equipe (bilhetinhos anônimos)</h2>
      <div class="bilhetes" id="clima"></div>
      <h2><span class="tachinha"></span>Benefícios</h2>
      <div class="papel" id="beneficios"></div>
    </section>
  </div>
  <footer>Dados fictícios da demo · tudo roda em 127.0.0.1:5140, sem mandar nada para a nuvem ·
  API: GET /api/health · GET /api/demo · POST /api/painel</footer>
</div></div>
<script>
const ETAPAS = ["triagem","entrevista","teste","proposta","contratado"];
const CORES = {triagem:"#b5651d",entrevista:"#2e7d6b",teste:"#a8841a",proposta:"#7a4a2b",contratado:"#3f6d4e"};
const iniciais = n => n.split(" ").map(p=>p[0]).slice(0,2).join("");
let dados = null;
async function carregar() {
  const r = await fetch("/api/demo"); dados = await r.json();
  const p = dados.painel, q = dados.quadro;
  document.getElementById("resumo").textContent =
    p.vagasAbertas + " vagas abertas (" + p.posicoesAbertas + " posições) · " +
    p.candidatosAtivos + " candidatos ativos · conversão " + p.conversaoPct + "% · referência " + p.referencia;
  const tituloVaga = Object.fromEntries(q.vagas.map(v=>[v.id, v.titulo]));
  document.getElementById("funil").innerHTML = ETAPAS.map(etapa =>
    '<div class="coluna"><h3>' + etapa + " (" + p.funil[etapa] + ")</h3>" +
    q.candidatos.filter(c=>c.etapa===etapa).map(c =>
      '<div class="cracha" tabindex="0" data-nome="' + c.nome + '">' +
      '<div class="cordao" style="border-color:' + CORES[etapa] + '"></div><div class="presilha"></div>' +
      '<div class="cartao"><div class="foto" style="background:' + CORES[etapa] + '">' + iniciais(c.nome) + "</div>" +
      '<div class="nome">' + c.nome + '</div><div class="vaga">' + tituloVaga[c.vagaId] + "</div>" +
      '<div class="faixa" style="background:' + CORES[etapa] + '">' + etapa + "</div>" +
      (c.diasNaEtapa > 14 ? '<div class="parado">parado há ' + c.diasNaEtapa + " dias</div>" : "") +
      "</div></div>").join("") + "</div>").join("");
  document.querySelectorAll(".cracha").forEach(el => {
    const mostrar = () => {
      const c = q.candidatos.find(x=>x.nome===el.dataset.nome);
      document.getElementById("detalhe").textContent =
        c.nome + " — vaga de " + tituloVaga[c.vagaId] + ", etapa " + c.etapa +
        " há " + c.diasNaEtapa + " dia(s)." + (c.diasNaEtapa > 14 ? " Passou de 14 dias: vale um empurrão gentil." : "");
    };
    el.addEventListener("click", mostrar); el.addEventListener("focus", mostrar);
  });
  renderOnboarding(); renderClimaBeneficios();
}
function renderOnboarding() {
  const q = dados.quadro, ref = q.referencia;
  const feitos = q.onboarding.filter(i=>i.feito).length;
  const pct = Math.round(feitos / q.onboarding.length * 1000) / 10;
  document.getElementById("onboarding").innerHTML =
    "<b>" + feitos + "/" + q.onboarding.length + " tarefas (" + pct + "%)</b> — marque conforme anda:" +
    q.onboarding.map((i,idx) =>
      '<label><input type="checkbox" data-idx="' + idx + '"' + (i.feito?" checked":"") + "> " +
      "<b>" + i.pessoa + "</b> — " + i.tarefa + " <small>(prazo " + i.prazo + ")</small>" +
      (!i.feito && i.prazo < ref ? ' <span class="vencido">vencido</span>' : "") + "</label>").join("");
  document.querySelectorAll("#onboarding input").forEach(cb =>
    cb.addEventListener("change", () => { dados.quadro.onboarding[+cb.dataset.idx].feito = cb.checked; renderOnboarding(); }));
}
function renderClimaBeneficios() {
  const p = dados.painel;
  document.getElementById("clima").innerHTML = p.clima.dimensoes.map(d =>
    '<div class="bilhete">' + d.dimensao + "<br><b>" + d.media + "/5</b><br>" +
    d.favoraveisPct + "% favoráveis · " + d.respostas + " respostas" +
    (d.alerta ? '<br><span class="alerta">abaixo de 3,5 — olhar com carinho</span>' : "") + "</div>").join("");
  document.getElementById("beneficios").innerHTML =
    p.beneficios.itens.map(b => "<div>" + b.nome + ": adesão " + b.adesaoPct + "% · R$ " +
      b.custoMensal.toLocaleString("pt-BR",{minimumFractionDigits:2}) + "/mês</div>").join("") +
    "<div><b>Total: R$ " + p.beneficios.custoMensalTotal.toLocaleString("pt-BR",{minimumFractionDigits:2}) + "/mês</b></div>";
}
carregar();
</script>
</body>
</html>
`;
