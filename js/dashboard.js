/* =========================
   dashboard.js (COMPLETO)
   - KPIs consolidados
   - Gráficos diários (Chart.js)
   - Leitura rápida + Comentário do mês
   - Ícones "i" com modal (ajuda)
   + SIDEBAR: mostra 1 mês por vez (clique)
   + COMPARATIVO GERAL: totais + Δ (mês a mês) + recomendações
========================= */

/* Helpers */
function sum(a){ return (a||[]).reduce((x,y)=>x+(Number(y)||0),0); }
function fmt(n){ return (Number(n)||0).toLocaleString("pt-BR"); }
function maxInfo(labels, arr){
  let max = -Infinity, idx = -1;
  (arr||[]).forEach((v,i)=>{ if(Number(v)>max){ max=Number(v); idx=i; }});
  return { max: (max===-Infinity?0:max), label: labels?.[idx] || "-" };
}
function rate(n, d){
  const num = Number(n)||0;
  const den = Number(d)||0;
  if(den === 0) return 0;
  return (num/den)*100;
}
function pctFmt(v){
  const n = Number(v)||0;
  return `${n.toFixed(1)}%`;
}
function deltaPct(prev, cur){
  const p = Number(prev)||0;
  const c = Number(cur)||0;
  if(p === 0 && c === 0) return 0;
  if(p === 0) return 100;
  return ((c - p) / p) * 100;
}
function deltaFmt(v){
  const n = Number(v)||0;
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(1)}%`;
}

/* =========================
   Ajuda (ícone i)
========================= */
const HELP = {
  views: "Total de vezes que o conteúdo foi exibido (inclui repetições para a mesma conta).",
  reach: "Número de contas únicas que visualizaram o conteúdo ao menos uma vez no período.",
  interactions: "Soma de ações no conteúdo (curtidas, comentários, compartilhamentos e salvamentos).",
  visits: "Quantidade de acessos ao perfil originados a partir dos conteúdos.",
  follows: "Novos seguidores conquistados no período."
};

/* Modal Ajuda */
function openHelp(title, body){
  const modal = document.getElementById("helpModal");
  const t = document.getElementById("helpTitle");
  const b = document.getElementById("helpBody");
  if(!modal || !t || !b) return;
  t.textContent = title;
  b.innerHTML = body;
  modal.classList.add("active");
}
function closeHelp(){
  const modal = document.getElementById("helpModal");
  modal?.classList.remove("active");
}
document.addEventListener("click", (e)=>{
  if(e.target?.id === "helpClose") closeHelp();
  if(e.target?.id === "helpModal") closeHelp();
});
document.addEventListener("keydown",(e)=>{
  if(e.key === "Escape") closeHelp();
});
function infoIcon(key, title){
  return `<span class="info" data-help="${key}" data-title="${title}" title="Clique para ver">i</span>`;
}

/* =========================
   DADOS (SEUS DADOS) — NÃO MEXI
========================= */
const DATA = {
  "2025-10": {
    key: "2025-10",
    anchor: "outubro",
    label: "Outubro/2025",
    range: "01/10/2025 — 31/10/2025",
    labels: ["01/10","02/10","03/10","04/10","05/10","06/10","07/10","08/10","09/10","10/10","11/10","12/10","13/10","14/10","15/10","16/10","17/10","18/10","19/10","20/10","21/10","22/10","23/10","24/10","25/10","26/10","27/10","28/10","29/10","30/10","31/10"],
    views: [599,534,614,238,656,318,665,534,606,575,639,590,604,570,571,559,561,540,806,951,1061,1238,900,718,782,694,825,882,913,904,833],
    reach: [217,202,206,159,221,187,202,189,223,212,225,226,231,211,221,226,223,214,218,233,231,225,223,195,207,197,208,204,210,218,211],
    interactions: [9,6,9,3,15,8,8,6,13,9,15,12,15,11,16,15,10,11,9,15,15,12,12,13,11,10,13,13,12,15,11],
    visits: [11,13,10,6,13,9,9,9,10,12,13,11,11,10,11,11,10,11,9,11,11,11,10,10,10,10,10,12,10,10,9],
    follows: [1,1,0,0,2,0,1,0,1,0,1,0,1,0,1,0,1,0,1,2,1,1,1,0,0,1,2,1,1,0,0]
  },

  "2025-11": {
    key: "2025-11",
    anchor: "novembro",
    label: "Novembro/2025",
    range: "01/11/2025 — 30/11/2025",
    labels: ["01/11","02/11","03/11","04/11","05/11","06/11","07/11","08/11","09/11","10/11","11/11","12/11","13/11","14/11","15/11","16/11","17/11","18/11","19/11","20/11","21/11","22/11","23/11","24/11","25/11","26/11","27/11","28/11","29/11","30/11"],
    views: [887,659,887,746,732,815,777,773,764,741,703,773,818,722,749,732,714,750,744,684,677,825,730,820,930,778,872,838,837,855],
    reach: [171,162,164,158,156,160,156,158,156,154,150,154,159,152,155,153,152,153,151,144,143,159,149,157,171,153,161,159,160,161],
    interactions: [20,17,17,16,19,21,21,18,18,16,15,15,18,18,17,17,19,20,18,16,16,19,17,19,20,18,18,20,20,20],
    visits: [14,13,13,12,13,13,13,13,13,12,12,12,13,12,12,12,14,14,13,12,12,13,12,13,14,13,13,13,13,13],
    follows: [1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,2,2,2,0,2,1,0,2,1,2,1,0,0,0]
  },

  "2025-12": {
    key: "2025-12",
    anchor: "dezembro",
    label: "Dezembro/2025",
    range: "01/12/2025 — 07/01/2026",
    labels: ["01/12","02/12","03/12","04/12","05/12","06/12","07/12","08/12","09/12","10/12","11/12","12/12","13/12","14/12","15/12","16/12","17/12","18/12","19/12","20/12","21/12","22/12","23/12","24/12","25/12","26/12","27/12","28/12","29/12","30/12","31/12","01/01","02/01","03/01","04/01","05/01","06/01","07/01"],
    views: [521,580,525,467,479,392,409,396,356,334,327,302,323,298,319,305,392,392,436,428,450,316,383,307,311,280,302,284,281,267,265,284,281,279,280,270,288,284],
    reach: [120,126,126,121,120,117,116,115,115,112,112,109,111,110,115,116,122,124,129,128,131,118,123,119,119,116,118,118,117,116,116,118,118,118,118,117,118,118],
    interactions: [9,9,8,7,8,8,7,7,6,6,6,6,7,6,6,6,7,7,7,7,8,6,7,6,6,6,6,6,6,5,5,6,6,6,6,6,6,6],
    visits: [8,9,9,8,8,8,8,8,8,8,8,7,7,7,7,7,8,8,8,8,8,7,8,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7],
    follows: [0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,1,1,2,2,1,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,1,0]
  }
};

/* Totais */
function totalsOf(m){
  return {
    views: sum(m.views),
    reach: sum(m.reach),
    interactions: sum(m.interactions),
    visits: sum(m.visits),
    follows: sum(m.follows)
  };
}

/* Charts */
function makeLine(canvasId, labels, data){
  const ctx = document.getElementById(canvasId);
  if(!ctx) return;

  new Chart(ctx,{
    type:"line",
    data:{ labels, datasets:[{ data, borderColor:"#1877f2", borderWidth:3, tension:.35, pointRadius:0 }] },
    options:{
      responsive:true,
      maintainAspectRatio:false,
      plugins:{legend:{display:false},tooltip:{mode:"index",intersect:false}},
      scales:{
        x:{grid:{display:false},ticks:{maxTicksLimit:10}},
        y:{beginAtZero:true,grid:{color:"#e4e6eb"},ticks:{maxTicksLimit:5}}
      }
    }
  });
}

/* Leitura rápida */
function quickHTML(m){
  const t = totalsOf(m);
  const peakV = maxInfo(m.labels, m.views);
  const peakR = maxInfo(m.labels, m.reach);
  const avgViews = Math.round(t.views / (m.views.length || 1));
  const daysAbove = (m.views||[]).filter(v => Number(v) >= avgViews).length;

  return `
    <div class="quick">
      <div style="font-weight:850;">Leitura rápida do período</div>
      <ul>
        <li><b>Visualizações:</b> ${fmt(t.views)} (média ${fmt(avgViews)}/dia) • <b>${daysAbove}</b> dias acima da média</li>
        <li><b>Pico de visualizações:</b> ${fmt(peakV.max)} em <b>${peakV.label}</b></li>
        <li><b>Pico de alcance:</b> ${fmt(peakR.max)} em <b>${peakR.label}</b></li>
        <li><b>Interações:</b> ${fmt(t.interactions)} • <b>Visitas ao perfil:</b> ${fmt(t.visits)} • <b>Seguidores:</b> ${fmt(t.follows)}</li>
      </ul>
    </div>
  `;
}

function monthComment(key){
  if(key === "2025-10"){
    return `<b>Comentário do mês:</b><br>
    Outubro está estável com picos pontuais — identificar e replicar formatos dos dias de pico tende a acelerar ganho sem aumentar esforço.`;
  }
  if(key === "2025-11"){
    return `<b>Comentário do mês:</b><br>
    Novembro sustenta volume e melhora em engajamento — oportunidade de reforçar CTA e levar mais gente do consumo (views) para intenção (visitas).`;
  }
  if(key === "2025-12"){
    return `<b>Comentário do mês:</b><br>
    Dezembro tem menor volume total, mas pede estratégia de distribuição e captura — aumentar consistência e apostar em Reels/Stories com CTA para converter.`;
  }
  return `<b>Comentário do mês:</b><br>Sem comentário disponível.`;
}

/* Render mês */
function monthCard(key){
  const m = DATA[key];
  const t = totalsOf(m);
  const id = (s)=>`${key}-${s}`;

  return `
    <section class="card monthSection" id="${m.anchor}" data-month="${key}">
      <div class="titleRow">
        <h2>${m.label}</h2>
        <span class="badge">Totais do período • ${m.range}</span>
      </div>

      <div class="kpis">
        <div class="kpi"><div class="label">Visualizações ${infoIcon("views","Visualizações")}</div><div class="val">${fmt(t.views)}</div></div>
        <div class="kpi"><div class="label">Alcance ${infoIcon("reach","Alcance")}</div><div class="val">${fmt(t.reach)}</div></div>
        <div class="kpi"><div class="label">Interações ${infoIcon("interactions","Interações")}</div><div class="val">${fmt(t.interactions)}</div></div>
        <div class="kpi"><div class="label">Visitas ao perfil ${infoIcon("visits","Visitas ao perfil")}</div><div class="val">${fmt(t.visits)}</div></div>
        <div class="kpi"><div class="label">Seguidores ${infoIcon("follows","Seguidores")}</div><div class="val">${fmt(t.follows)}</div></div>
      </div>

      <div class="gridCharts">
        <div class="mini"><h3>Visualizações (diário)</h3><div class="chartWrap"><canvas id="${id('views')}"></canvas></div></div>
        <div class="mini"><h3>Alcance (diário)</h3><div class="chartWrap"><canvas id="${id('reach')}"></canvas></div></div>
        <div class="mini"><h3>Interações (diário)</h3><div class="chartWrap"><canvas id="${id('interactions')}"></canvas></div></div>
        <div class="mini"><h3>Visitas ao perfil (diário)</h3><div class="chartWrap"><canvas id="${id('visits')}"></canvas></div></div>
      </div>

      ${quickHTML(m)}
      <div class="quick" style="margin-top:10px;">${monthComment(key)}</div>
    </section>
  `;
}

function renderMonths(){
  const el = document.getElementById("months");
  if(!el) return;

  const keys = ["2025-10","2025-11","2025-12"];
  el.innerHTML = keys.map(monthCard).join("");

  keys.forEach(key=>{
    const m = DATA[key];
    makeLine(`${key}-views`, m.labels, m.views);
    makeLine(`${key}-reach`, m.labels, m.reach);
    makeLine(`${key}-interactions`, m.labels, m.interactions);
    makeLine(`${key}-visits`, m.labels, m.visits);
  });
}

/* clique no i -> modal */
document.addEventListener("click",(e)=>{
  const el = e.target?.closest?.(".info");
  if(!el) return;
  const key = el.getAttribute("data-help");
  const title = el.getAttribute("data-title") || "Ajuda";
  const body = `<b>${title}</b><br>${HELP[key] || ""}`;
  openHelp(title, body);
});

/* =========================
   COMPARATIVO GERAL (com Δ real)
========================= */
function renderComparativo(){
  const body = document.getElementById("compareTableBody");
  const highlights = document.getElementById("compareHighlights");
  const insights = document.getElementById("compareInsights");
  const plan = document.getElementById("nextMonthPlan");
  if(!body || !highlights || !insights || !plan) return;

  const keys = ["2025-10","2025-11","2025-12"];

  const rows = keys.map(k=>{
    const m = DATA[k];
    const t = totalsOf(m);
    const eff = rate(t.interactions, t.reach); // interações/reach
    const intent = rate(t.visits, t.reach);   // visitas/reach
    return { key:k, label:m.label, range:m.range, ...t, eff, intent };
  });

  body.innerHTML = rows.map((r, idx)=>{
    const prev = idx>0 ? rows[idx-1] : null;

    const dash = `<span class="sub">—</span>`;
    const d = (cur, p)=> prev ? deltaFmt(deltaPct(p, cur)) : dash;

    return `
      <tr>
        <td><b>${r.label}</b><br><span class="sub">${r.range}</span></td>

        <td class="nowrap">${fmt(r.views)}</td>
        <td class="nowrap">${d(r.views, prev?.views)}</td>

        <td class="nowrap">${fmt(r.reach)}</td>
        <td class="nowrap">${d(r.reach, prev?.reach)}</td>

        <td class="nowrap">${fmt(r.interactions)}</td>
        <td class="nowrap">${d(r.interactions, prev?.interactions)}</td>

        <td class="nowrap">${fmt(r.visits)}</td>
        <td class="nowrap">${d(r.visits, prev?.visits)}</td>

        <td class="nowrap">${fmt(r.follows)}</td>
        <td class="nowrap">${d(r.follows, prev?.follows)}</td>

        <td class="nowrap">${pctFmt(r.eff)}</td>
        <td class="nowrap">${prev ? deltaFmt(deltaPct(prev.eff, r.eff)) : dash}</td>

        <td class="nowrap">${pctFmt(r.intent)}</td>
        <td class="nowrap">${prev ? deltaFmt(deltaPct(prev.intent, r.intent)) : dash}</td>
      </tr>
    `;
  }).join("");

  // destaque melhor e pior (por eficiência)
  const bestEff = [...rows].sort((a,b)=>b.eff-a.eff)[0];
  const bestIntent = [...rows].sort((a,b)=>b.intent-a.intent)[0];
  const bestViews = [...rows].sort((a,b)=>b.views-a.views)[0];

  const nov = rows.find(r=>r.key==="2025-11");
  const out = rows.find(r=>r.key==="2025-10");
  const dez = rows.find(r=>r.key==="2025-12");

  const deltaNovVsOutViews = deltaPct(out.views, nov.views);
  const deltaDezVsNovViews = deltaPct(nov.views, dez.views);

  highlights.innerHTML = `
    <div style="font-weight:850;">Destaques do comparativo</div>
    <ul>
      <li><b>Maior volume de Views:</b> ${bestViews.label} (${fmt(bestViews.views)})</li>
      <li><b>Maior eficiência (Interações/Reach):</b> ${bestEff.label} (${pctFmt(bestEff.eff)})</li>
      <li><b>Maior intenção (Visitas/Reach):</b> ${bestIntent.label} (${pctFmt(bestIntent.intent)})</li>
    </ul>
  `;

  insights.innerHTML = `
    <div style="font-weight:850;">Leitura comparativa (Δ real)</div>
    <ul>
      <li><b>Out → Nov:</b> Views ${deltaFmt(deltaNovVsOutViews)} • Reach ${deltaFmt(deltaPct(out.reach, nov.reach))} • Interações ${deltaFmt(deltaPct(out.interactions, nov.interactions))}</li>
      <li><b>Nov → Dez:</b> Views ${deltaFmt(deltaDezVsNovViews)} • Reach ${deltaFmt(deltaPct(nov.reach, dez.reach))} • Interações ${deltaFmt(deltaPct(nov.interactions, dez.interactions))}</li>
      <li>Quando o volume cai (Dez), a prioridade vira <b>consistência + formatos de distribuição</b> (Reels/Stories) e <b>CTA</b> pra recuperar intenção.</li>
    </ul>
  `;

  plan.innerHTML = `
    <div style="font-weight:850;">O que melhorar para o próximo mês (plano prático)</div>
    <ul>
      <li><b>1) Distribuição:</b> aumentar Reels/Stories com gancho nos 2 primeiros segundos + rotina (3 a 5x/sem).</li>
      <li><b>2) CTA que converte:</b> em todo conteúdo forte, 1 CTA de intenção (visitar perfil / responder story / salvar / comentar).</li>
      <li><b>3) Replicar o que já provou:</b> pegar os dias de pico e transformar em séries (mesmo tema, novo ângulo).</li>
      <li><b>4) Ritmo:</b> manter frequência mínima constante (queda de volume derruba tudo, inclusive seguidores).</li>
    </ul>
  `;
}

/* =========================
   Sidebar Botões (mostrar 1 mês por vez) + Comparativo
   - inicial: OUTUBRO (2025-10)
========================= */
function setupSidebarMonths(initialKey="2025-10"){
  const btns = Array.from(document.querySelectorAll(".sideBtn[data-month]"));
  const sections = Array.from(document.querySelectorAll(".monthSection[data-month]"));
  const compare = document.getElementById("comparativo");
  if(!btns.length) return;

  function showMonth(key){
    // esconde meses
    sections.forEach(s => { s.style.display = "none"; });

    // esconde comparativo
    if(compare) compare.style.display = "none";

    // mostra selecionado
    if(key === "compare"){
      if(compare) compare.style.display = "block";
    } else {
      const target = sections.find(s => s.dataset.month === key);
      if(target) target.style.display = "block";
    }

    // ativa botão
    btns.forEach(b => b.classList.toggle("active", b.dataset.month === key));

    // topo
    try{ window.scrollTo({ top: 0, behavior: "smooth" }); }catch(e){}
  }

  btns.forEach(b=>{
    b.addEventListener("click", ()=> showMonth(b.dataset.month));
  });

  showMonth(initialKey);
}

/* =========================
   INIT
========================= */
renderMonths();
renderComparativo();
setupSidebarMonths("2025-10"); // inicial Outubro
