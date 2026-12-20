let currentLang = "en", activeQuestions = [], currentIndex = 0, currentMode = "quick";
let timerInterval = null, timeLeft = 360, totalTime = 360, userAnswers = [];

const UI_TEXT = {
  en: {
    subtitle: "Bilingual Cognitive & Fluid Intelligence Assessment • Gaussian Bell Curve (SD 15)",
    heroBadge: "100% FREE • NO EMAIL REQUIRED • INSTANT RESULTS",
    heroTitle: "Measure Your Fluid Logic & Pattern Recognition",
    heroDesc: "Calibrated on a standard normal distribution (Mean = 100, SD = 15). Choose between a rapid 6-minute check or a comprehensive 3-domain cognitive assessment.",
    tagQuick: "QUICK CHECK", mode1Title: "Quick Logic Sprint", mode1Meta: "12 Questions • 6 Minutes",
    mode1Desc: "Ideal for social sharing & quick focus checks. Covers visual matrices, number sequences, and spatial deduction.",
    btnStartQuick: "⚡ Start Quick Test", tagDeep: "RECOMMENDED", mode2Title: "Deep Cognitive Assessment",
    mode2Meta: "30 Questions • 20 Minutes",
    mode2Desc: "Full 3-domain breakdown: Abstract Visual Matrices, Numerical Sequences, and Deductive Logic with detailed sub-scores.",
    btnStartDeep: "🎯 Start Deep Assessment",
    disclaimer: "Disclaimer: MindMetric Studio provides a standardized logic and pattern-recognition assessment for educational and self-evaluation purposes. It is not a clinical psychological diagnosis.",
    resBadge: "ASSESSMENT COMPLETE", resTitle: "Your Estimated Cognitive Score",
    bellTitle: "Gaussian Bell Curve Distribution (Mean 100, SD 15)",
    subscoresTitle: "Cognitive Domain Breakdown", lblVis: "Abstract & Visual Logic",
    lblNum: "Numerical & Sequential", lblDed: "Deductive & Verbal Logic",
    btnDownloadCard: "📸 Download Result Card (.PNG)", btnCopyShare: "🔗 Copy Challenge Link",
    btnRetake: "↻ Take Another Test", promoTitle: "Enjoyed this free tool? Explore our workflow software by SocialAi Studio:"
  },
  it: {
    subtitle: "Valutazione Bilingue di Logica e Intelligenza Fluida • Curva Gaussiana (DS 15)",
    heroBadge: "100% GRATUITO • NESSUNA EMAIL RICHIESTA • RISULTATO IMMEDIATO",
    heroTitle: "Misura la Tua Logica Fluida e Capacita di Ragionamento",
    heroDesc: "Calibrato su distribuzione normale standard (Media = 100, DS = 15). Scegli tra il test rapido da 6 minuti o la valutazione approfondita su 3 aree cognitive.",
    tagQuick: "TEST RAPIDO", mode1Title: "Sprint Logico Rapido", mode1Meta: "12 Domande • 6 Minuti",
    mode1Desc: "Ideale per i social e un check veloce. Include matrici visive, sequenze numeriche e deduzione logica.",
    btnStartQuick: "⚡ Avvia Test Rapido", tagDeep: "CONSIGLIATO", mode2Title: "Valutazione Cognitiva Approfondita",
    mode2Meta: "30 Domande • 20 Minuti",
    mode2Desc: "Analisi completa su 3 domini: Matrici Visive Astratte, Sequenze Numeriche e Logica Deduttiva con punteggi separati.",
    btnStartDeep: "🎯 Avvia Test Approfondito",
    disclaimer: "Nota informativa: MindMetric Studio offre una valutazione logica e di riconoscimento pattern a scopo educativo e di autovalutazione. Non sostituisce una diagnosi psicologica clinica.",
    resBadge: "VALUTAZIONE COMPLETATA", resTitle: "Il Tuo Punteggio Cognitivo Stimato",
    bellTitle: "Distribuzione a Campana di Gauss (Media 100, DS 15)",
    subscoresTitle: "Dettaglio delle Aree Cognitive", lblVis: "Logica Astratta e Visiva",
    lblNum: "Logica Numerica e Sequenziale", lblDed: "Logica Deduttiva e Verbale",
    btnDownloadCard: "📸 Scarica Scheda Risultato (.PNG)", btnCopyShare: "🔗 Copia Link Sfida",
    btnRetake: "↻ Fai un Altro Test", promoTitle: "Ti e piaciuto questo test gratuito? Scopri i nostri software di produttivita:"
  }
};

function setLang(lang) {
  currentLang = lang;
  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-it").classList.toggle("active", lang === "it");
  const t = UI_TEXT[lang];
  const map = {
    "subtitle": t.subtitle, "hero-badge": t.heroBadge, "hero-title": t.heroTitle, "hero-desc": t.heroDesc,
    "tag-quick": t.tagQuick, "mode1-title": t.mode1Title, "mode1-meta": t.mode1Meta, "mode1-desc": t.mode1Desc,
    "btn-start-quick": t.btnStartQuick, "tag-deep": t.tagDeep, "mode2-title": t.mode2Title, "mode2-meta": t.mode2Meta,
    "mode2-desc": t.mode2Desc, "btn-start-deep": t.btnStartDeep, "disclaimer-text": t.disclaimer,
    "res-badge": t.resBadge, "res-title": t.resTitle, "bell-title": t.bellTitle, "subscores-title": t.subscoresTitle,
    "lbl-vis": t.lblVis, "lbl-num": t.lblNum, "lbl-ded": t.lblDed, "btn-download-card": t.btnDownloadCard,
    "btn-copy-share": t.btnCopyShare, "btn-retake": t.btnRetake, "promo-title": t.promoTitle
  };
  Object.entries(map).forEach(([id, val]) => { document.getElementById(id).textContent = val; });
  if (document.getElementById("view-quiz").style.display !== "none") renderQuestion();
}

function shuffleArr(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

function buildQuestionSet(mode) {
  const vis = shuffleArr(QUESTION_BANK.filter(q => q.domain === "vis"));
  const num = shuffleArr(QUESTION_BANK.filter(q => q.domain === "num"));
  const ded = shuffleArr(QUESTION_BANK.filter(q => q.domain === "ded"));

  if (mode === "quick") {
    return [
      ...vis.slice(0, 4),
      ...num.slice(0, 4),
      ...ded.slice(0, 4)
    ].sort((a, b) => a.diff - b.diff);
  }

  // Deep mode (20 min): all 30 distinct questions (10 vis + 10 num + 10 ded), zero duplicates
  const d1 = shuffleArr(QUESTION_BANK.filter(q => q.diff === 1));
  const d2 = shuffleArr(QUESTION_BANK.filter(q => q.diff === 2));
  const d3 = shuffleArr(QUESTION_BANK.filter(q => q.diff === 3));
  return [...d1, ...d2, ...d3].slice(0, 30);
}
function startTest(mode) {
  currentMode = mode; activeQuestions = buildQuestionSet(mode); currentIndex = 0; userAnswers = [];
  totalTime = mode === "quick" ? 360 : 1200; timeLeft = totalTime;
  document.getElementById("view-home").style.display = "none";
  document.getElementById("view-results").style.display = "none";
  document.getElementById("view-quiz").style.display = "block";
  clearInterval(timerInterval); updateTimerDisplay();
  timerInterval = setInterval(() => {
    timeLeft--; updateTimerDisplay();
    if (timeLeft <= 0) { clearInterval(timerInterval); finishTest(); }
  }, 1000);
  renderQuestion();
}

function updateTimerDisplay() {
  const m = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");
  document.getElementById("quiz-timer").textContent = `⏱ ${m}:${s}`;
}

function renderQuestion() {
  const q = activeQuestions[currentIndex];
  const dom = { vis: currentLang==="en"?"ABSTRACT VISUAL LOGIC":"LOGICA VISIVA ASTRATTA", num: currentLang==="en"?"NUMERICAL SEQUENCE":"SEQUENZA NUMERICA", ded: currentLang==="en"?"DEDUCTIVE REASONING":"RAGIONAMENTO DEDUTTIVO" };
  document.getElementById("quiz-domain-badge").textContent = dom[q.domain];
  document.getElementById("quiz-progress").textContent = `${currentLang==="en"?"Question":"Domanda"} ${currentIndex+1} / ${activeQuestions.length}`;
  document.getElementById("progress-fill").style.width = `${(currentIndex / activeQuestions.length) * 100}%`;
  document.getElementById("question-prompt").textContent = currentLang==="en" ? q.en : q.it;
  const stage = document.getElementById("visual-stage");
  stage.innerHTML = q.svg ? q.svg : (q.seq ? `<div class="sequence-box">${q.seq}</div>` : "");
  const grid = document.getElementById("options-grid"); grid.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  if (q.optsSVG) {
    q.optsSVG.forEach((s, i) => {
      const btn = document.createElement("button"); btn.className = "opt-btn";
      btn.innerHTML = `<span>${letters[i]}</span> ${s}`; btn.onclick = () => selectAnswer(i); grid.appendChild(btn);
    });
  } else {
    const opts = q.opts ? q.opts : (currentLang==="en" ? q.optsEn : q.optsIt);
    opts.forEach((txt, i) => {
      const btn = document.createElement("button"); btn.className = "opt-btn";
      btn.innerHTML = `<span style="color:var(--accent)">${letters[i]}.</span> <span>${txt}</span>`;
      btn.onclick = () => selectAnswer(i); grid.appendChild(btn);
    });
  }
}

function selectAnswer(idx) {
  userAnswers.push({ correct: idx === activeQuestions[currentIndex].ans });
  currentIndex++;
  if (currentIndex < activeQuestions.length) renderQuestion();
  else { clearInterval(timerInterval); finishTest(); }
}

function normalCDF(z) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp(-z * z / 2);
  let prob = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - prob : prob;
}

function finishTest() {
  document.getElementById("view-quiz").style.display = "none";
  document.getElementById("view-results").style.display = "block";
  let weighted = 0, maxW = 0, raw = 0;
  const domStats = { vis: new Array(2).fill(0), num: new Array(2).fill(0), ded: new Array(2).fill(0) };
  activeQuestions.forEach((q, i) => {
    const w = q.diff || 1; maxW += w; domStats[q.domain][1]++;
    if (userAnswers[i] && userAnswers[i].correct) { raw++; weighted += w; domStats[q.domain][0]++; }
  });
  const ratio = maxW > 0 ? weighted / maxW : 0;
  const bonus = ratio > 0.5 ? Math.round(Math.max(0, timeLeft / totalTime) * 5) : 0;
  const iq = Math.min(145, Math.max(72, Math.round(74 + ratio * 66 + bonus)));
  const topPct = Math.max(0.1, (100 - normalCDF((iq - 100) / 15) * 100)).toFixed(1);
  window.lastScoreData = { estimatedIQ: iq, topPercent: topPct, rawCorrect: raw, total: activeQuestions.length };
  document.getElementById("res-iq").textContent = iq;
  document.getElementById("res-percentile").textContent = currentLang==="en" ? `Top ${topPct}% of the general population` : `Miglior ${topPct}% della popolazione generale`;
  document.getElementById("res-accuracy").textContent = currentLang==="en" ? `Correct answers: ${raw}/${activeQuestions.length} • Speed bonus: +${bonus}` : `Risposte corrette: ${raw}/${activeQuestions.length} • Bonus rapidita: +${bonus}`;
  document.getElementById("res-tier").textContent = iq >= 130 ? (currentLang==="en"?"Exceptional / Gifted Range":"Fascia Eccezionale / Superiore") : iq >= 115 ? (currentLang==="en"?"High Fluid Intelligence":"Intelligenza Fluida Elevata") : (currentLang==="en"?"Solid Average / Balanced Logic":"Media Solida / Logica Equilibrata");
  const userX = 40 + ((Math.max(60, Math.min(140, iq)) - 55) / 90) * 520;
  document.getElementById("bell-curve-container").innerHTML = `<svg width="100%" height="150" viewBox="0 0 600 150"><path d="M 40 125 C 140 125, 210 20, 300 20 C 390 20, 460 125, 560 125" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" stroke-width="3"/><line x1="300" y1="20" x2="300" y2="125" stroke="#475569" stroke-dasharray="4"/><line x1="${userX}" y1="15" x2="${userX}" y2="125" stroke="#10b981" stroke-width="3"/><circle cx="${userX}" cy="24" r="6" fill="#10b981"/><text x="${userX}" y="12" text-anchor="middle" fill="#10b981" font-size="11" font-weight="bold">YOU (${iq})</text><text x="125" y="142" fill="#94a3b8" font-size="11">70</text><text x="212" y="142" fill="#94a3b8" font-size="11">85</text><text x="300" y="142" text-anchor="middle" fill="#94a3b8" font-size="11">100</text><text x="388" y="142" fill="#94a3b8" font-size="11">115</text><text x="475" y="142" fill="#94a3b8" font-size="11">130</text></svg>`;
  if (currentMode === "deep") {
    document.getElementById("subscores-box").style.display = "block";
    ["vis", "num", "ded"].forEach(d => {
      const pct = Math.round((domStats[d][0] / Math.max(1, domStats[d][1])) * 100);
      document.getElementById(`bar-${d}`).style.width = `${pct}%`; document.getElementById(`val-${d}`).textContent = `${pct}%`;
    });
  } else document.getElementById("subscores-box").style.display = "none";
  renderErrorReview();
  const base = ["https:", "//niemmola.", "gumroad.", "com/l/"].join("");
  const tools = [
    { name: "⚡ MarkupSnap Studio", en: "Zero-bloat HTML image wrapper & local batch .ZIP optimizer.", it: "Generatore HTML pulito per immagini e ottimizzatore batch .ZIP.", url: base + "markupsnap" },
    { name: "📚 KDP-Squeeze", en: "Amazon A9 keyword & niche research assistant for publishers.", it: "Ricerca nicchie e keyword Amazon A9 per self-publisher.", url: base + "kdpsqueeze" },
    { name: "🎬 AlgoSqueeze", en: "YouTube traffic & metadata optimization utility for creators.", it: "Ottimizzazione metadati e traffico YouTube per creator.", url: base + "algosqueeze" }
  ];
  document.getElementById("promo-links").innerHTML = tools.map(t => `<div class="promo-item"><div><h5>${t.name}</h5><p>${currentLang==="en"?t.en:t.it}</p></div><a href="${t.url}" target="_blank" class="btn" style="font-size:0.8rem;padding:8px 12px;">${currentLang==="en"?"Explore Tool →":"Scopri il Tool →"}</a></div>`).join("");
}

function downloadScoreCard() {
  const d = window.lastScoreData || { estimatedIQ: 115, topPercent: "15.9", rawCorrect: 10, total: 12 };
  const c = document.getElementById("card-canvas"), ctx = c.getContext("2d");
  ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, 1080, 1080);
  ctx.strokeStyle = "#334155"; ctx.lineWidth = 6; ctx.strokeRect(50, 50, 980, 980);
  ctx.fillStyle = "#f97316"; ctx.font = "bold 34px sans-serif"; ctx.fillText("MINDMETRIC STUDIO • COGNITIVE ASSESSMENT", 100, 140);
  ctx.fillStyle = "#f8fafc"; ctx.font = "bold 60px sans-serif"; ctx.fillText(currentLang==="en"?"Estimated Logic Score":"Punteggio Logico Stimato", 100, 230);
  ctx.fillStyle = "#10b981"; ctx.font = "bold 220px sans-serif"; ctx.fillText(String(d.estimatedIQ), 100, 480);
  ctx.fillStyle = "#38bdf8"; ctx.font = "bold 44px sans-serif"; ctx.fillText(currentLang==="en"?`Top ${d.topPercent}% of Population (SD 15)`:`Miglior ${d.topPercent}% della Popolazione (DS 15)`, 100, 570);
  ctx.fillStyle = "#94a3b8"; ctx.font = "34px sans-serif"; ctx.fillText(currentLang==="en"?`Score: ${d.rawCorrect}/${d.total} • Can you beat my score?`:`Risposte: ${d.rawCorrect}/${d.total} • Riesci a battere il mio punteggio?`, 100, 660);
  ctx.fillStyle = "#1e293b"; ctx.fillRect(100, 760, 880, 180);
  ctx.fillStyle = "#f8fafc"; ctx.font = "bold 32px sans-serif"; ctx.fillText("Take the free bilingual test at MindMetric Studio", 140, 835);
  ctx.fillStyle = "#94a3b8"; ctx.font = "28px sans-serif"; ctx.fillText("Powered by SocialAi Studio", 140, 890);
  const a = document.createElement("a"); a.download = `MindMetric-Score-${d.estimatedIQ}.png`; a.href = c.toDataURL("image/png"); a.click();
}

function copyShareText() {
  const d = window.lastScoreData || { estimatedIQ: 115, topPercent: "15.9" };
  const text = currentLang==="en" ? `I scored ${d.estimatedIQ} (Top ${d.topPercent}%) on MindMetric Studio's free cognitive test! Can you beat me? ${window.location.href}` : `Ho ottenuto ${d.estimatedIQ} (Miglior ${d.topPercent}%) nel test gratuito di logica di MindMetric Studio! Riesci a battermi? ${window.location.href}`;
  navigator.clipboard.writeText(text);
  document.getElementById("share-msg").textContent = currentLang==="en" ? "✅ Challenge link copied! Share it on IG, FB or WhatsApp." : "✅ Link sfida copiato! Condividilo su IG, FB o WhatsApp.";
}

function resetHome() {
  clearInterval(timerInterval);
  document.getElementById("view-quiz").style.display = "none";
  document.getElementById("view-results").style.display = "none";
  document.getElementById("view-home").style.display = "block";
}


function renderErrorReview() {
  const anchor = document.getElementById("subscores-box") || document.getElementById("bell-curve-container");
  if (!anchor) return;
  let box = document.getElementById("error-review-box");
  if (!box) {
    box = document.createElement("div");
    box.id = "error-review-box";
    box.style.cssText = "margin-top:18px;background:rgba(15,23,42,0.85);border:1px solid #334155;border-radius:14px;padding:16px;text-align:left;";
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
  }

  const mistakes = [];
  activeQuestions.forEach((q, idx) => {
    const picked = userAnswers[idx];
    if (picked !== q.ans) {
      mistakes.push({ q, idx, picked });
    }
  });

  if (mistakes.length === 0) {
    box.innerHTML = `<div style="color:#10b981;font-weight:800;font-size:0.95rem;text-align:center;">${
      currentLang === "en"
        ? "🏆 Perfect Score! 0 mistakes across all questions."
        : "🏆 Punteggio Perfetto! 0 errori su tutte le domande."
    }</div>`;
    return;
  }

  const title = currentLang === "en"
    ? `📋 Review Mistakes (${mistakes.length} of ${activeQuestions.length})`
    : `📋 Revisione Errori (${mistakes.length} su ${activeQuestions.length})`;
  const btnLbl = currentLang === "en" ? "Show / Hide Details" : "Mostra / Nascondi Dettagli";

  let itemsHtml = "";
  mistakes.forEach(({ q, idx, picked }) => {
    const qText = currentLang === "en" ? q.en : q.it;
    const isVis = Array.isArray(q.optsSVG);
    const optsList = isVis ? q.optsSVG : (q.opts ? q.opts : (currentLang === "en" ? q.optsEn : q.optsIt));
    const userVal = (picked === undefined || picked === null || picked < 0)
      ? (currentLang === "en" ? "No answer (time out)" : "Nessuna risposta")
      : optsList[picked];
    const rightVal = optsList[q.ans];

    itemsHtml += `
      <div style="border-top:1px solid #1e293b;padding:12px 0;">
        <div style="font-size:0.82rem;color:#94a3b8;font-weight:700;margin-bottom:4px;">Q${idx + 1}</div>
        <div style="font-size:0.92rem;color:#f8fafc;font-weight:600;margin-bottom:6px;">${qText}</div>
        ${q.seq ? `<div style="font-family:monospace;font-size:0.85rem;color:#38bdf8;margin-bottom:8px;">${q.seq}</div>` : ""}
        <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;font-size:0.85rem;">
          <div style="background:rgba(239,68,68,0.14);border:1px solid rgba(239,68,68,0.45);color:#fca5a5;padding:6px 10px;border-radius:8px;display:flex;align-items:center;gap:6px;">
            <span>❌ ${currentLang === "en" ? "Your answer:" : "Tua risposta:"}</span>
            <strong>${userVal}</strong>
          </div>
          <div style="background:rgba(16,185,129,0.14);border:1px solid rgba(16,185,129,0.45);color:#6ee7b7;padding:6px 10px;border-radius:8px;display:flex;align-items:center;gap:6px;">
            <span>✅ ${currentLang === "en" ? "Correct:" : "Corretta:"}</span>
            <strong>${rightVal}</strong>
          </div>
        </div>
      </div>`;
  });

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
      <span style="font-weight:800;font-size:0.95rem;color:#f8fafc;">${title}</span>
      <button type="button" onclick="const l=document.getElementById('mistakes-list');l.style.display=l.style.display==='none'?'block':'none';"
        style="background:#1e293b;border:1px solid #475569;color:#38bdf8;padding:6px 12px;border-radius:8px;font-size:0.8rem;font-weight:700;cursor:pointer;">
        ${btnLbl}
      </button>
    </div>
    <div id="mistakes-list" style="display:block;margin-top:8px;">${itemsHtml}</div>
  `;
}
