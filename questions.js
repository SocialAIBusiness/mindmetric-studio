function renderShape(shape, rot, fill, size=26) {
  const cx = 35, cy = 35;
  const f = fill ? "#38bdf8" : "none";
  const s = "#38bdf8";
  let el = "";
  if (shape === "circle") el = `<circle cx="${cx}" cy="${cy}" r="${size*0.7}" fill="${f}" stroke="${s}" stroke-width="3"/>`;
  if (shape === "square") el = `<rect x="${cx-size*0.65}" y="${cy-size*0.65}" width="${size*1.3}" height="${size*1.3}" fill="${f}" stroke="${s}" stroke-width="3"/>`;
  if (shape === "triangle") el = `<polygon points="${cx},${cy-size*0.8} ${cx-size*0.75},${cy+size*0.65} ${cx+size*0.75},${cy+size*0.65}" fill="${f}" stroke="${s}" stroke-width="3"/>`;
  if (shape === "arrow") el = `<path d="M35 14 L50 32 L41 32 L41 54 L29 54 L29 32 L20 32 Z" fill="${f}" stroke="${s}" stroke-width="2.5"/>`;
  if (shape === "cross") el = `<path d="M31 15 H39 V31 H55 V39 H39 V55 H31 V39 H15 V31 H31 Z" fill="${f}" stroke="${s}" stroke-width="2"/>`;
  return `<g transform="rotate(${rot} 35 35)">${el}</g>`;
}

function makeMatrixSVG(cells) {
  let out = `<svg width="230" height="230" viewBox="0 0 210 210">`;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const idx = r * 3 + c;
      out += `<g transform="translate(${c*70},${r*70})">`;
      out += `<rect x="4" y="4" width="62" height="62" rx="8" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>`;
      if (idx === 8) {
        out += `<text x="35" y="43" text-anchor="middle" fill="#f97316" font-size="24" font-weight="bold">?</text>`;
      } else {
        const cell = cells[idx];
        out += renderShape(cell[0], cell[1], cell[2], cell[3] || 24);
      }
      out += `</g>`;
    }
  }
  return out + `</svg>`;
}

function makeOptSVG(cell) {
  return `<svg width="64" height="64" viewBox="0 0 70 70">${renderShape(cell[0], cell[1], cell[2], cell[3] || 24)}</svg>`;
}

const QUESTION_BANK = [
  { id: 1, domain: "vis", diff: 1, en: "Which shape completes the 3x3 matrix?", it: "Quale figura completa la matrice 3x3?",
    svg: makeMatrixSVG([["circle",0,true],["square",0,true],["triangle",0,true],["circle",0,false],["square",0,false],["triangle",0,false],["circle",0,true],["square",0,true]]),
    optsSVG: [makeOptSVG(["triangle",0,true]),makeOptSVG(["triangle",0,false]),makeOptSVG(["circle",0,true]),makeOptSVG(["square",0,false])], ans: 0 },
  { id: 2, domain: "vis", diff: 1, en: "Follow the clockwise rotation across each row:", it: "Segui la rotazione oraria lungo ciascuna riga:",
    svg: makeMatrixSVG([["arrow",0,true],["arrow",90,true],["arrow",180,true],["arrow",90,false],["arrow",180,false],["arrow",270,false],["arrow",180,true],["arrow",270,true]]),
    optsSVG: [makeOptSVG(["arrow",90,true]),makeOptSVG(["arrow",0,true]),makeOptSVG(["arrow",0,false]),makeOptSVG(["arrow",180,true])], ans: 1 },
  { id: 3, domain: "vis", diff: 2, en: "Observe both shape progression and size scaling:", it: "Osserva sia la progressione delle forme sia la dimensione:",
    svg: makeMatrixSVG([["square",0,false,14],["square",0,false,20],["square",0,false,26],["circle",0,true,14],["circle",0,true,20],["circle",0,true,26],["triangle",0,false,14],["triangle",0,false,20]]),
    optsSVG: [makeOptSVG(["triangle",0,true,26]),makeOptSVG(["triangle",0,false,14]),makeOptSVG(["triangle",0,false,26]),makeOptSVG(["square",0,false,26])], ans: 2 },
  { id: 4, domain: "vis", diff: 2, en: "Each row and column contains one of each shape and fill:", it: "Ogni riga e colonna contiene una di ciascuna forma e riempimento:",
    svg: makeMatrixSVG([["cross",0,true],["circle",0,false],["square",0,true],["circle",0,true],["square",0,false],["cross",0,false],["square",0,false],["cross",0,true]]),
    optsSVG: [makeOptSVG(["circle",0,true]),makeOptSVG(["square",0,true]),makeOptSVG(["cross",0,false]),makeOptSVG(["circle",0,false])], ans: 3 },
  { id: 5, domain: "vis", diff: 3, en: "Identify the dual transformation (rotation + fill alternation):", it: "Individua la doppia trasformazione (rotazione + alternanza pieno/vuoto):",
    svg: makeMatrixSVG([["triangle",0,true],["triangle",90,false],["triangle",180,true],["arrow",90,false],["arrow",180,true],["arrow",270,false],["triangle",180,true],["triangle",270,false]]),
    optsSVG: [makeOptSVG(["triangle",0,true]),makeOptSVG(["triangle",0,false]),makeOptSVG(["triangle",90,true]),makeOptSVG(["arrow",0,true])], ans: 0 },
  { id: 6, domain: "num", diff: 1, en: "What number comes next in the sequence?", it: "Quale numero continua la sequenza?", seq: "2  -  6  -  12  -  20  -  30  -  ?", opts: ["38", "40", "42", "44"], ans: 2 },
  { id: 7, domain: "num", diff: 1, en: "Find the missing value in the alternating series:", it: "Trova il valore mancante nella serie alternata:", seq: "3  -  9  -  6  -  18  -  15  -  ?", opts: ["30", "45", "21", "36"], ans: 1 },
  { id: 8, domain: "num", diff: 2, en: "Complete the exponential pattern:", it: "Completa la progressione esponenziale:", seq: "1  -  4  -  27  -  256  -  ?", opts: ["625", "1024", "3125", "1296"], ans: 2 },
  { id: 9, domain: "num", diff: 2, en: "What number replaces the question mark?", it: "Quale numero sostituisce il punto interrogativo?", seq: "7  -  15  -  31  -  63  -  ?", opts: ["125", "127", "126", "129"], ans: 1 },
  { id: 10, domain: "num", diff: 3, en: "Solve the prime-offset sequence:", it: "Risolvi la sequenza basata sui numeri primi:", seq: "4  -  6  -  9  -  14  -  21  -  ?", opts: ["30", "32", "28", "34"], ans: 1 },
  { id: 11, domain: "ded", diff: 1, en: "If all Bloops are Razzies and all Razzies are Lazzies, then:", it: "Se tutti i Bloop sono Razzie e tutti i Razzie sono Lazzie, allora:", seq: "Bloops -> Razzies -> Lazzies",
    optsEn: ["All Lazzies are Bloops", "All Bloops are Lazzies", "No Bloops are Lazzies", "Some Razzies are not Lazzies"],
    optsIt: ["Tutti i Lazzie sono Bloop", "Tutti i Bloop sono Lazzie", "Nessun Bloop e Lazzie", "Alcuni Razzie non sono Lazzie"], ans: 1 },
  { id: 12, domain: "ded", diff: 2, en: "A bat and a ball cost £1.10 in total. The bat costs £1.00 more than the ball. How much does the ball cost?", it: "Una mazza e una palla costano £1.10 in totale. La mazza costa £1.00 in piu della palla. Quanto costa la palla?", seq: "Bat + Ball = £1.10  |  Bat = Ball + £1.00", opts: ["£0.10", "£0.05", "£0.01", "£0.15"], ans: 1 },
  { id: 13, domain: "ded", diff: 2, en: "If 5 machines take 5 minutes to make 5 widgets, how long would 100 machines take to make 100 widgets?", it: "Se 5 macchine impiegano 5 minuti per produrre 5 pezzi, quanto impiegano 100 macchine per produrre 100 pezzi?", seq: "5 machines -> 5 widgets = 5 min",
    optsEn: ["100 minutes", "20 minutes", "5 minutes", "1 minute"], optsIt: ["100 minuti", "20 minuti", "5 minuti", "1 minuto"], ans: 2 },
  { id: 14, domain: "ded", diff: 3, en: "Only one statement is TRUE. Which box contains the key?", it: "Solo una frase e VERA. Quale scatola contiene la chiave?", seq: "Box A: 'It is here' | Box B: 'It is not here' | Box C: 'It is not in A'",
    optsEn: ["Box A", "Box B", "Box C", "None of them"], optsIt: ["Scatola A", "Scatola B", "Scatola C", "Nessuna delle tre"], ans: 1 },
  { id: 15, domain: "ded", diff: 3, en: "A patch of lily pads doubles in size every day. If it takes 48 days to cover the entire lake, how many days to cover half?", it: "Una macchia di ninfee raddoppia ogni giorno. Se impiega 48 giorni a coprire tutto il lago, quanti giorni per coprirne meta?", seq: "Day N = 2 x Day (N-1)  |  Day 48 = 100%",
    optsEn: ["24 days", "47 days", "36 days", "46 days"], optsIt: ["24 giorni", "47 giorni", "36 giorni", "46 giorni"], ans: 1 }
];
