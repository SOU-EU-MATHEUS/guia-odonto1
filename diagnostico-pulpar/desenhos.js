/* Desenhos em SVG: vista clínica do dente (vest e oclusal) e corte mostrando a polpa. */
const DES = (() => {
  const N = '#1c2b4a', L = `stroke="${N}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const tipo = n => { const u = n % 10; return u <= 2 ? 'inc' : u === 3 ? 'can' : u <= 5 ? 'pre' : 'mol'; };
  const superior = n => n < 30;

  /* vista de frente: três dentes na gengiva, o do meio é o suspeito */
  function frente(n, v = {}) {
    const t = tipo(n), W = t === 'mol' ? 92 : t === 'pre' ? 66 : 74, H = t === 'mol' ? 74 : t === 'pre' ? 82 : 98, base = 128;
    const coroa = (cx, w, up = 0) => {
      const x = cx - w / 2, y = base - H - up, b = base + 8;
      const topo = t === 'mol' ? `Q${x + w * .06} ${y - 4} ${x + w * .24} ${y} Q${x + w * .38} ${y + 12} ${x + w * .5} ${y + 7} Q${x + w * .62} ${y + 12} ${x + w * .76} ${y} Q${x + w * .94} ${y - 4} ${x + w} ${y + 20}`
        : t === 'pre' ? `Q${x + w * .1} ${y + 8} ${x + w * .5} ${y - 3} Q${x + w * .9} ${y + 8} ${x + w} ${y + 24}`
        : `Q${x} ${y} ${x + w * .16} ${y} L${x + w * .84} ${y} Q${x + w} ${y} ${x + w} ${y + 18}`;
      return `M${x + w * .12} ${b} Q${x - 1} ${base - H * .4} ${x} ${y + 20} ${topo} Q${x + w + 1} ${base - H * .4} ${x + w * .88} ${b}Z`;
    };
    const cx = 160, up = v.alto ? 9 : 0, y0 = base - H - up;
    const cor = v.escuro ? '#b3aca6' : '#fffdf4';
    let s = '';
    for (const c of [cx - W - 1, cx + W + 1]) s += `<path d="${coroa(c, W - 4)}" fill="#fffdf4" ${L}/><path d="M${c - W * .28} ${base - H * .55}v${H * .26}" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
    if (v.recessao) s += `<path d="M${cx - W * .4} ${base - 4}h${W * .8}l-5 34h-${W * .8 - 10}z" fill="#f0d08c" ${L}/>`;
    s += `<path d="${coroa(cx, W - 4, up)}" fill="${cor}" ${L}/>`;
    if (!v.escuro) s += `<path d="M${cx - W * .3} ${base - H * .55 - up}v${H * .22}" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
    else s += `<path d="M${cx - W * .28} ${base - H * .5}v${H * .26}" stroke="#cfc9c4" stroke-width="7" stroke-linecap="round"/>`;
    if (v.rosa) s += `<ellipse cx="${cx}" cy="${base - 24}" rx="17" ry="14" fill="#f28fa4" opacity=".85"/><ellipse cx="${cx + 2}" cy="${base - 22}" rx="9" ry="7" fill="#e5607e" opacity=".7"/>`;
    if (v.resto) s += `<path d="M${cx - W * .1} ${y0 + 9}q${W * .1} 3 ${W * .22} 0l-4 21q-${W * .06} 5 -${W * .13} 0z" fill="#9aa3b2" ${L}/>`;
    if (v.resina) s += `<path d="M${cx + W * .06} ${y0 + 6}h${W * .3}l-3 20q-14 6 -${W * .24} 0z" fill="#f6e3b4" ${L} stroke-dasharray="4 5"/>`;
    if (v.contato) s += `<circle cx="${cx + W * .24}" cy="${y0 + 5}" r="7" fill="#d23b31" ${L}/>`;
    if (v.carie) { const k = v.carie, r = [0, 13, 20, 29][k], x = cx + (v.resto ? 20 : 4);
      s += `<path d="M${x - r} ${y0 + 1}q${r * .2} ${r * 1.1} ${r * .8} ${r * 1.15}q${r * .9} ${r * .1} ${r * 1.2} -${r * 1.1}q-${r} -8 -${r * 2} -${r * .05}z" fill="#6b3d22" ${L}/><path d="M${x - r * .4} ${y0 + r * .45}q${r * .4} ${r * .4} ${r * .8} 0" fill="none" stroke="#3a1e10" stroke-width="4" stroke-linecap="round"/>`;
      if (v.polipo) s += `<path d="M${x - 17} ${y0 + 16}q-6 -22 12 -23q20 -5 22 11q2 18 -14 20q-14 3 -20 -8z" fill="#e2475a" ${L}/><circle cx="${x - 4}" cy="${y0 + 3}" r="4" fill="#ff9aa6"/>`; }
    if (v.trinca) s += `<path d="M${cx + W * .3} ${y0 + 4}l-5 15 6 13-6 15 3 10" fill="none" stroke="#d23b31" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    /* gengiva por cima */
    const g = (c, w, d = 0) => `Q${c - w * .3} ${base - 6 + d} ${c} ${base - 4 + d} Q${c + w * .3} ${base - 6 + d} ${c + w / 2} ${base - 20}`;
    const d = v.recessao ? 26 : 0;
    s += `<path d="M-6 ${base - 14} L${cx - W * 1.5} ${base - 20} ${g(cx - W, W)} ${g(cx, W, d)} ${g(cx + W, W)} L326 ${base - 14} V214 H-6Z" fill="${v.edema ? '#ea7f86' : '#f4a3a3'}" ${L}/>`;
    s += `<path d="M10 172q70 12 140 2t160 0" fill="none" stroke="#e58a8d" stroke-width="4" stroke-linecap="round"/>`;
    if (v.edema) s += `<ellipse cx="${cx}" cy="168" rx="66" ry="28" fill="#d94a53" ${L}/><path d="M${cx - 36} 158q18 -10 38 -8" stroke="#f7a5a8" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    if (v.fistula) s += `<circle cx="${cx + 10}" cy="172" r="11" fill="#d23b31" ${L}/><circle cx="${cx + 10}" cy="171" r="4.5" fill="#fbe58a"/><path d="M${cx + 10} 180q5 9 0 13q-6 -3 0 -13z" fill="#fbe58a" stroke="${N}" stroke-width="2"/>`;
    const flip = superior(n) ? 'transform="translate(0 200) scale(1 -1)"' : '';
    return `<svg viewBox="0 0 320 200" role="img" aria-label="Vista de frente do dente ${n}"><rect width="320" height="200" fill="#5a2430"/><g ${flip}>${s}</g></svg>`;
  }

  /* vista de cima, só para pré-molar e molar */
  function cima(n, v = {}) {
    const t = tipo(n); if (t === 'inc' || t === 'can') return '';
    const m = t === 'mol';
    let s = m ? `<path d="M34 40Q36 18 60 22Q75 28 92 21Q118 16 124 42Q120 60 127 78Q132 108 108 118Q92 124 76 118Q58 126 40 116Q22 104 29 78Q36 60 34 40Z" fill="#fffdf4" ${L}/>`
      : `<path d="M44 46Q48 20 75 20Q102 20 106 46Q104 62 107 84Q104 118 75 120Q46 118 43 84Q46 62 44 46Z" fill="#fffdf4" ${L}/>`;
    s += m ? `<path d="M44 70Q60 64 76 70Q92 76 112 68M62 34Q66 52 66 67M92 34Q90 52 88 72M72 106Q74 88 76 70" fill="none" stroke="#c9b583" stroke-width="4" stroke-linecap="round"/>`
      : `<path d="M56 70Q75 64 94 70M56 70l-5 -8M94 70l5 -8M56 70l-5 8M94 70l5 8" fill="none" stroke="#c9b583" stroke-width="4" stroke-linecap="round"/>`;
    if (v.resto) s += m ? `<path d="M50 60q12 -6 24 -2q2 -14 14 -12q8 10 4 18q14 2 34 -4l2 24q-20 -2 -34 0q-4 14 -16 14q-8 -8 -4 -16q-12 2 -24 -2q-6 -10 0 -20z" fill="#9aa3b2" ${L}/><path d="M60 68q14 -4 26 -2" stroke="#d3d9e3" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : `<path d="M56 60q18 -5 38 0l10 -2v24l-10 -2q-20 5 -38 0q-5 -10 0 -20z" fill="#9aa3b2" ${L}/>`;
    if (v.resina) s += `<path d="M64 60q14 -4 30 0l11 -2v24l-11 -2q-16 5 -30 0q-5 -10 0 -20z" fill="#f6e3b4" ${L} stroke-dasharray="4 5"/>`;
    if (v.contato) s += `<circle cx="96" cy="70" r="8" fill="#d23b31" ${L}/>`;
    if (v.carie) { const r = [0, 13, 21, 31][v.carie], x = v.resto ? 98 : 76;
      s += `<path d="M${x - r} 70q2 -${r} ${r * .9} -${r * .9}q${r} -2 ${r * 1.1} ${r * .8}q2 ${r} -${r * .9} ${r}q-${r} 4 -${r * 1.1} -${r * .9}z" fill="#6b3d22" ${L}/><ellipse cx="${x}" cy="71" rx="${r * .5}" ry="${r * .42}" fill="#3a1e10"/>`;
      if (v.polipo) s += `<path d="M${x - 19} 72q-2 -20 18 -21q22 0 21 19q0 20 -20 20q-18 0 -19 -18z" fill="#e2475a" ${L}/><circle cx="${x - 6}" cy="63" r="4" fill="#ff9aa6"/>`; }
    if (v.trinca) s += `<path d="M126 62l-8 7 7 6-9 5 4 9" fill="none" stroke="#d23b31" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `<svg viewBox="0 0 156 140" role="img" aria-label="Vista de cima do dente ${n}"><rect width="156" height="140" fill="#f4a3a3"/>${s}</svg>`;
  }

  const COR = { normal: '#f59aa0', reversivel: '#f59aa0', sintomatica: '#c5161d', assintomatica: '#e0525e', necrose: '#4b403a', tratado: '#8b7768', calcificada: '#f59aa0' };
  /* corte do dente: o que está acontecendo por dentro */
  function corte(n, c) {
    const m = tipo(n) === 'mol', cor = COR[c.polpa];
    const fora = m ? 'M50 60Q48 30 70 34Q90 44 110 36Q132 44 150 34Q172 30 170 60Q170 90 160 112L158 140Q160 200 150 250Q144 266 134 250Q126 200 116 168Q110 158 104 168Q94 200 86 250Q76 266 70 250Q60 200 62 140L60 112Q50 90 50 60Z'
      : 'M72 56Q80 28 96 38Q110 48 124 38Q140 28 148 56Q152 86 140 114Q138 190 118 254Q110 266 102 254Q82 190 80 114Q68 86 72 56Z';
    const inc = 'M74 34Q110 24 146 34Q152 80 140 116Q138 190 118 254Q110 266 102 254Q82 190 80 116Q68 80 74 34Z';
    const anterior = tipo(n) === 'inc' || tipo(n) === 'can';
    const out = anterior ? inc : fora;
    const esm = m ? 'M60 112Q50 90 50 60Q48 30 70 34Q90 44 110 36Q132 44 150 34Q172 30 170 60Q170 90 160 112Q156 88 152 68Q146 54 136 58Q124 64 110 58Q96 64 84 58Q74 54 68 68Q64 88 60 112Z'
      : anterior ? 'M80 116Q68 80 74 34Q110 24 146 34Q152 80 140 116Q134 84 132 54Q110 46 88 54Q86 84 80 116Z'
      : 'M80 114Q68 86 72 56Q80 28 96 38Q110 48 124 38Q140 28 148 56Q152 86 140 114Q136 86 132 66Q122 58 110 64Q98 58 88 66Q84 86 80 114Z';
    const f = c.polpa === 'calcificada';
    const pol = m ? 'M82 100Q80 80 89 86Q98 96 110 96Q122 96 131 86Q140 80 138 100L138 128Q143 190 141 250L137 250Q130 190 120 146Q110 138 100 146Q90 190 83 250L79 250Q77 190 82 128Z'
      : f ? 'M107 104Q110 98 113 104Q113 170 111 252L109 252Q107 170 107 104Z'
      : 'M100 92Q103 74 110 80Q117 74 120 92Q123 130 119 180Q115 228 112 254L108 254Q105 228 101 180Q97 130 100 92Z';
    const ap = m ? [[78, 256], [142, 256]] : [[110, 260]];
    const gy = c.recessao ? 150 : 122;
    let s = `<rect x="0" y="${gy + 14}" width="220" height="190" fill="#e9d2a6"/>`;
    for (let i = 0; i < 26; i++) s += `<circle cx="${(i * 47) % 220}" cy="${gy + 26 + (i * 31) % 150}" r="${2 + i % 3}" fill="#d9bb84"/>`;
    s += `<rect x="0" y="${gy}" width="220" height="16" fill="#f08e93"/><path d="M0 ${gy}H220" stroke="${N}" stroke-width="3"/>`;
    for (const [x, y] of ap) {
      if (c.lesao) s += `<circle cx="${x}" cy="${y}" r="${12 + c.lesao * 4}" fill="#8d3a34" ${L}/><circle cx="${x}" cy="${y}" r="${6 + c.lesao * 3}" fill="#c96a5a"/>`;
      if (c.pus) s += `<circle cx="${x}" cy="${y}" r="20" fill="#d23b31" ${L}/><circle cx="${x}" cy="${y + 1}" r="13" fill="#fbe58a"/>`;
    }
    if (c.pus) s += `<path d="M156 262Q188 240 196 180" fill="none" stroke="#fbe58a" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 11"/><ellipse cx="194" cy="148" rx="20" ry="26" fill="#d23b31" ${L}/>`;
    if (c.fistula) s += `<path d="M126 262Q180 240 186 ${gy + 6}" fill="none" stroke="#fbe58a" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 11"/><circle cx="186" cy="${gy + 2}" r="9" fill="#d23b31" ${L}/>`;
    s += `<path d="${out}" fill="none" stroke="${c.ligamento ? '#e0483f' : '#f2b0a4'}" stroke-width="${c.ligamento ? 15 : 9}" clip-path="url(#raiz)"/>`;
    s += `<path d="${out}" fill="${c.escuro ? '#cdbda4' : '#f6dfa6'}" ${L}/><path d="${esm}" fill="${c.escuro ? '#c3beb9' : '#fffef8'}" ${L} stroke-width="2"/>`;
    s += `<path d="${pol}" fill="${cor}" stroke="${N}" stroke-width="2" stroke-linejoin="round"/>`;
    if (c.polpa === 'reversivel') s += m ? `<path d="M83 104Q80 80 89 86Q98 96 110 96Q122 96 131 86Q140 80 137 104Q110 112 83 104Z" fill="#e0352f"/>` : `<path d="M100 98Q103 74 110 80Q117 74 120 98Q110 104 100 98Z" fill="#e0352f"/>`;
    if (c.polpa === 'tratado') s += `<path d="M90 148Q84 184 82 212M130 148Q137 184 139 212" stroke="#f29a4b" stroke-width="6" stroke-linecap="round" fill="none"/>`;
    if (c.reabs) s += `<ellipse cx="110" cy="112" rx="18" ry="22" fill="#e0525e" stroke="${N}" stroke-width="2"/>`;
    const X = m || !anterior ? 110 : 110, fundo = [0, m ? 74 : 70, m ? 86 : 78, m ? 104 : 88][c.carie || 0];
    if (c.resto) s += `<path d="M${X - 22} 34h44l-4 36h-36z" fill="#9aa3b2" ${L}/>`;
    if (c.resina) s += `<path d="M${X} 36h30l-4 28h-22z" fill="#f2d793" ${L}/>`;
    if (c.carie) { const r = [0, 15, 20, 30][c.carie]; s += `<path d="M${X - r} 38Q${X - r * .9} ${fundo - 8} ${X} ${fundo}Q${X + r * .9} ${fundo - 8} ${X + r} 38Z" fill="#6b3d22" ${L}/>${c.polipo || c.carie === 3 ? `<path d="M${X - r + 5} 26Q${X - r * .6} ${fundo - 24} ${X} ${fundo - 22}Q${X + r * .6} ${fundo - 24} ${X + r - 5} 26Z" fill="#cfe9ff"/>` : ''}`; }
    if (c.polipo) s += `<path d="M96 104Q82 60 98 46Q110 32 124 48Q138 62 124 104Z" fill="#e2475a" ${L}/><circle cx="104" cy="58" r="5" fill="#ff9aa6"/>`;
    if (c.trinca) s += `<path d="M144 38l-6 16 7 12-9 14 4 12" fill="none" stroke="#d23b31" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (c.recessao) s += `<path d="M196 128h-46M172 142h-24" stroke="#2f7fd6" stroke-width="5" stroke-linecap="round"/><path d="M158 120l-10 8 10 8" fill="none" stroke="#2f7fd6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (c.polpa === 'sintomatica') s += `<path d="M30 70l12 6-8 8 14 6M190 70l-12 6 8 8-14 6" fill="none" stroke="#d23b31" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    const flip = superior(n) ? 'transform="translate(0 300) scale(1 -1)"' : '';
    return `<svg viewBox="0 0 220 300" role="img" aria-label="Corte do dente ${n}"><defs><clipPath id="raiz"><rect x="0" y="${gy + 16}" width="220" height="180"/></clipPath></defs><rect width="220" height="300" fill="#cfe9ff"/><g ${flip}>${s}</g></svg>`;
  }
  return { frente, cima, corte, tipo };
})();
