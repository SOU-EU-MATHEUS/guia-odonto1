/* Motor da consulta: entrada e fila, perguntas, testes, diagnóstico, conduta e laudo. */
(() => {
  const $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg');
  const CHAVE = 'diagnostico-pulpar-v1', MAX_PERG = 5;
  const GUIA = /github\.io$|^localhost$|^127\./.test(location.hostname) ? '../index.html' : 'https://sou-eu-matheus.github.io/guia-odonto1/';
  const semAnim = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const lerDados = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch { return {}; } };
  let dados = lerDados();
  const guardar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch { /* sem armazenamento, o jogo segue */ } };
  let S = null, quadro = 0;

  const embaralha = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const minus = s => s[0].toLowerCase() + s.slice(1);
  /* varia um pouco a duração para o número não ser decorado */
  const varia = v => Array.isArray(v) && v[1] >= 30 ? [v[0], v[1] + Math.round(Math.random() * 14 - 6)] : v;

  /* ---------- molduras em pixel, como no Simulador de Dentista ---------- */
  (() => {
    const fr = (o, f, hi, sh) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='15' height='15' shape-rendering='crispEdges'><rect x='2' y='2' width='11' height='11' fill='${f}'/><path fill='${hi}' d='M2 1h11v1H2zM1 2h1v11H1z'/><path fill='${sh}' d='M2 13h11v1H2zM13 2h1v11h-1z'/><path fill='${o}' d='M2 0h11v1H2zM1 1h1v1H1zM13 1h1v1h-1zM0 2h1v11H0zM14 2h1v11h-1zM1 13h1v1H1zM13 13h1v1h-1zM2 14h11v1H2z'/></svg>`)}")`;
    const r = document.documentElement.style, n = '#1c2b4a';
    for (const [k, ...c] of [['win', n, '#fffbef', '#ffffff', '#e9dfc4'], ['paper', n, '#ffffff', '#ffffff', '#dfe6ef'], ['blue', n, '#2f7fd6', '#7cc0ff', '#2a6cb8'], ['dark', '#0d1426', '#24365e', '#3d5a92', '#17244a'],
      ['btn', n, '#ffd84a', '#fff1a8', '#e0a21c'], ['btn2', n, '#f4f7fb', '#ffffff', '#c9d3e0'], ['green', n, '#7fdc98', '#c4f7d0', '#3fae62'], ['red', n, '#ff9c92', '#ffd0ca', '#d9574c'], ['gray', '#6b7488', '#d3d8e0', '#e8ebf0', '#b3bac6']])
      r.setProperty('--fr-' + k, fr(...c));
  })();

  /* ---------- entrada e fila ---------- */
  /* A fila fica salva. Quem é chamado vai para o fim, então um caso só volta depois de todos os outros. */
  function fila() {
    const ids = CASOS.map(c => c.id), salva = (dados.fila || []).filter(id => ids.includes(id));
    const novos = embaralha(CASOS.filter(c => !salva.includes(c.id))).sort((a, b) => !!dados[a.id] - !!dados[b.id] || a.nivel - b.nivel).map(c => c.id);
    return novos.concat(salva);
  }
  function entrada() {
    cancelAnimationFrame(quadro); S = null;
    document.body.classList.remove('consulta');
    const feitos = CASOS.filter(c => dados[c.id]);
    const media = feitos.length ? Math.round(feitos.reduce((a, c) => a + dados[c.id].melhor, 0) / feitos.length) : 0;
    app.innerHTML = `<main class="win entrada"><img class="px" src="img/tooth.png" alt="" width="72" height="72"><h1>Diagnóstico Pulpar</h1>
        <p>Escute a queixa, escolha as perguntas, faça os testes e feche o diagnóstico da polpa.</p>
        <button class="bt p" data-a="proximo">Chamar paciente</button>
        <div class="linha"><button class="bt" data-a="tradutor">Frases do paciente</button><button class="bt" data-a="desempenho">Meu desempenho</button></div>
        <p class="legenda">${feitos.length ? `${feitos.length} de ${CASOS.length} casos atendidos, média ${media}` : `${CASOS.length} casos na fila`}</p></main>
      <p class="fonte">Casos fictícios para estudo, com base no Guia Clínico e na terminologia da AAE. Na clínica, confirme sempre com o professor.</p>`;
    scrollTo(0, 0);
  }

  function abrir(id) {
    const c = CASOS.find(x => x.id === id);
    const t = k => { const v = c.t[k]; return { ...v, s: varia(v.s), x: varia(v.x) }; };
    S = { c, fase: 0, viu: {}, perg: [], testes: [], teste: null, resp: {}, ordem: {}, curva: { frio: t('frio'), calor: t('calor') }, fala: c.queixa };
    tela(); scrollTo(0, 0);
  }

  /* ---------- pergunta de múltipla escolha com correção na hora ---------- */
  function quiz(id, titulo, ops) {
    S.ordem[id] ??= embaralha(ops.map((_, i) => i));
    const r = S.resp[id], certo = ops[0][1].replace(/^Isso\. /, '');
    return `<section class="quiz" data-q="${id}"><h3>${titulo}</h3><div class="ops">${S.ordem[id].map(i => `<button class="op ${r === undefined ? '' : i === 0 ? 'certa' : i === r ? 'errada' : ''}" data-a="resp" data-q="${id}" data-v="${i}" ${r === undefined ? '' : 'disabled'}>${ops[i][0]}</button>`).join('')}</div>
      ${r === undefined ? '' : r === 0 ? `<p class="nota bom" role="status"><b>Certo.</b> ${certo}</p>` : `<p class="nota mau" role="status"><b>Não é essa.</b> ${ops[r][1]}</p><p class="nota bom"><b>${ops[0][0]}.</b> ${certo}</p>`}</section>`;
  }

  const dente = c => c.culpado || c.dente;
  const listaDe = (mapa, certa) => [certa, ...Object.keys(mapa).filter(k => k !== certa)];
  const opsPolpa = c => listaDe(POLPA, c.polpa).map((k, i) => [POLPA[k][0], i ? (c.naoe[k] || `${POLPA[k][0]} pede ${POLPA[k][1]}. Não é o que os testes mostraram.`) : `É o quadro com ${POLPA[k][1]}.`]);
  const opsPeri = c => listaDe(PERIAPICE, c.peri).map((k, i) => [PERIAPICE[k][0], i ? `Esse quadro pede ${PERIAPICE[k][1]}.` : `O quadro é ${PERIAPICE[k][1]}.`]);
  const opsFrio = c => listaDe(RESPOSTA_FRIO, c.t.frio.r).map((k, i) => [RESPOSTA_FRIO[k][0], (i ? 'Esse registro seria para outra resposta. ' : (c.t.frio.nota ? c.t.frio.nota + ' ' : '')) + RESPOSTA_FRIO[k][1]]);
  const PRIMEIRO = [
    ['Em um dente sadio: o vizinho ou o do outro lado', 'O paciente aprende o que é uma resposta normal, e você ganha um controle para comparar.'],
    ['Direto no dente da queixa', 'Sem controle você não sabe se a resposta é exagerada, normal ou ausente para esta pessoa.'],
    ['Na gengiva, ao lado do dente', 'O gelo na gengiva dói e não testa a polpa. Aplique na coroa, com o dente seco.']
  ];

  /* ---------- consulta ---------- */
  function tela() {
    document.body.classList.add('consulta');
    const pos = ['.lado', '#passo'].map(s => $(s)?.scrollTop || 0);
    const c = S.c, F = ['Queixa', 'Testes', 'Polpa', 'Conduta', 'Laudo'];
    app.innerHTML = `
      <header class="win dark cab"><div class="topo"><h1 class="marca">Diagnóstico Pulpar</h1><button class="bt" data-a="entrada">Início</button></div>
        <ol class="passos">${F.map((f, i) => `<li class="${i === S.fase ? 'a' : i < S.fase ? 'f' : ''}" ${i === S.fase ? 'aria-current="step"' : ''}>${f}</li>`).join('')}</ol></header>
      <main class="palco ${S.fase ? '' : 'ouvindo'}"><div class="lado">
        <section class="win" id="pac"><h3>${c.nome}, ${c.idade} anos</h3><p class="fala" id="fala">"${S.fala}"</p></section>
        ${S.fase < 4 ? `<section class="win pr"><div class="tit"><h2>Prontuário</h2></div>${prontuario()}</section>${S.perg.length ? respostas() : ''}` : ''}</div>
        <section class="win" id="passo">${[perguntas, testes, diagnostico, conduta, laudo][S.fase]()}</section></main>`;
    ['.lado', '#passo'].forEach((s, i) => { $(s).scrollTop = pos[i]; });
    if (S.fase === 1 && S.teste && S.curva[S.teste]) desenhaCurva(S.teste);
  }

  function prontuario() {
    const c = S.c, L = [['Queixa', `Paciente aponta o ${c.dente}.`]];
    if (c.id === 'idoso') L[0][1] = 'Revisão. Quer segunda opinião sobre canal no 24.';
    if (S.resp.trad !== undefined) L.push(['História da dor', c.trad.o[0][0] + '.']);
    if (S.fase > 0) L.push(['Exame clínico', c.insp]);
    if (S.resp.frio !== undefined) L.push(['Teste de frio', RESPOSTA_FRIO[c.t.frio.r][0] + '.']);
    for (const k of S.testes) {
      if (k === 'rx') { if (S.resp.rx !== undefined) L.push(['Radiografia', c.rxo[0][0] + '.']); }
      else if (k === 'calor') L.push(['Teste de calor', textoCalor(c)]);
      else if (k !== 'frio') L.push([TESTES[k], c.t[k]]);
    }
    if (S.resp.polpa !== undefined) L.push(['Diagnóstico pulpar', POLPA[c.polpa][0] + '.']);
    if (S.resp.peri !== undefined) L.push(['Diagnóstico periapical', PERIAPICE[c.peri][0] + '.']);
    return `<ul class="pront">${L.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ul>`;
  }

  function perguntas() {
    const c = S.c, resta = MAX_PERG - S.perg.length;
    if (!S.fechou) return `<div class="tit"><h2>O que você quer perguntar?</h2><span>${!resta ? 'Perguntas usadas' : resta === 1 ? 'Resta 1' : `Restam ${resta}`}</span></div>
      <div class="grade">${Object.entries(PERGUNTAS).map(([k, t]) => { const u = S.perg.includes(k); return `<button class="op ${u ? 'usada' : ''}" data-a="perg" data-v="${k}" ${u || !resta ? 'disabled' : ''}>${t}${u ? '<span class="so-leitor"> (já perguntada)</span>' : ''}</button>`; }).join('')}</div>
      ${S.perg.length >= 3 ? `<div class="pe"><button class="bt ${resta ? 'y' : 'p'}" data-a="fechar">${resta ? 'Já sei o suficiente' : 'Passar para o prontuário'}</button></div>` : `<p class="legenda" style="margin-top:10px">Você tem ${MAX_PERG} perguntas. Escolha as que mudam o diagnóstico.</p>`}`;
    return `<div class="tit"><h2>Passe para o prontuário</h2></div><p class="legenda">Uma frase que ajuda no diagnóstico:</p><p class="fala" style="margin:0 0 12px">"${c.trad.fala}"</p>
      ${quiz('trad', 'Como você escreve isso em termo clínico?', c.trad.o)}
      ${S.resp.trad !== undefined ? '<div class="pe"><button class="bt p" data-a="fase" data-v="1">Examinar a boca</button></div>' : ''}`;
  }
  const respostas = () => `<section class="win re" aria-live="polite"><div class="tit"><h2>Respostas do paciente</h2></div><ul class="conv">${S.perg.map(k => `<li><p>${PERGUNTAS[k]}</p><p class="fala">"${S.c.resp[k]}"</p></li>`).join('')}</ul></section>`;

  function boca(n, v) { const b = DES.cima(n, v); return `<p class="legenda">Dente ${n}</p><div class="boca ${b ? '' : 'um'}">${DES.frente(n, v)}${b}</div>`; }

  function testes() {
    const c = S.c;
    if (S.teste) return umTeste(S.teste);
    return `<div class="tit"><h2>Exame e testes</h2><span>${S.testes.length} feitos</span></div>
      <div class="par"><div>${boca(c.dente, c.vis)}${c.vis2 ? boca(c.culpado, c.vis2) : ''}<p class="nota" style="margin-bottom:12px">${c.insp}</p></div>
      <div><h3 style="margin-bottom:8px">Qual teste você faz agora?</h3>
      <div class="grade">${Object.entries(TESTES).map(([k, t]) => `<button class="op ${S.testes.includes(k) ? 'feito' : ''}" data-a="teste" data-v="${k}">${t}${S.testes.includes(k) ? ' (feito)' : ''}</button>`).join('')}</div>
      <div class="pe"><button class="bt p" data-a="fase" data-v="2" ${S.testes.length < 2 ? 'disabled' : ''}>Fechar o diagnóstico</button></div>
      ${S.testes.length < 2 ? '<p class="legenda" style="text-align:right;margin-top:4px">Faça pelo menos 2 testes.</p>' : ''}</div></div>`;
  }

  const voltar = '<div class="pe"><button class="bt p" data-a="voltar">Voltar aos testes</button></div>';
  /* no computador, a imagem fica à esquerda e a decisão à direita */
  const par = (a, b) => `<div class="par"><div>${a}</div><div>${b}</div></div>`;
  const espera = e => `<p class="nota">Repare quanto tempo a dor continua depois de tirar o ${e}.</p><div class="pe"><button class="bt" data-a="pular">Pular a espera</button></div>`;
  function umTeste(k) {
    const c = S.c, tit = `<div class="tit"><h2>${TESTES[k]}</h2></div>`;
    if (k === 'frio') {
      const q1 = quiz('onde', 'Onde você encosta o gelo primeiro?', PRIMEIRO);
      if (S.resp.onde === undefined) return tit + q1;
      if (!S.viu.frio) return tit + q1 + '<div class="pe"><button class="bt p" data-a="aplicar" data-v="frio">Aplicar o gelo</button></div>';
      return tit + par(painelCurva('frio'), S.anim ? espera('gelo') : quiz('frio', 'Como você registra essa resposta?', opsFrio(c)) + (S.resp.frio !== undefined ? voltar : ''));
    }
    if (k === 'calor') return tit + par(painelCurva('calor'), S.anim ? espera('calor') : `<p class="nota">${textoCalor(c)}</p>${voltar}`);
    if (k === 'rx') {
      const pronto = S.resp.rx !== undefined;
      return tit + par(`<div class="duo">${filme(c.dente, c.rx, pronto)}${c.rx2 ? filme(c.culpado, c.rx2, pronto) : ''}</div>`, quiz('rx', 'O que você vê no filme?', c.rxo) + (pronto ? voltar : ''));
    }
    return tit + par(boca(c.dente, c.vis) + (c.vis2 ? boca(c.culpado, c.vis2) : ''), `<p class="nota" role="status">${c.t[k]}</p>` + voltar);
  }

  function textoCalor(c) {
    const v = S.curva.calor.x || S.curva.calor.s, n = dente(c);
    return !v[0] ? `Sem resposta ao calor no ${n}.` : v[1] >= 20 ? `Dor forte no ${n}, que durou cerca de ${v[1]} s depois de tirar o calor.` : `Resposta leve e breve no ${n}, que passou em ${v[1]} s.`;
  }

  /* ---------- radiografia ---------- */
  function filme(n, cfg, marcar) {
    const c = S.c, i = CASOS.indexOf(c);
    const f = RX.get({ id: 40 + i * 7 + n, tooth: n, idade: c.idade, diag: cfg.diag || 'caso', flags: { oldRestos: [] }, achados: cfg.achados });
    return `<div><p class="legenda">Periapical do ${n}</p><div class="film ${f.h > f.w ? 'alto' : ''}"><div><img src="${f.url}" alt="Radiografia periapical do dente ${n}">${marcar ? f.marks.map((m, j) => `<i data-n="${j + 1}" style="left:${m.x / f.w * 100}%;top:${m.y / f.h * 100}%;width:${m.r * 2 / f.w * 100}%;aspect-ratio:1"></i>`).join('') : ''}</div></div>
      ${marcar && f.marks.length ? `<ol class="marcas">${f.marks.map(m => `<li>${m.label}</li>`).join('')}</ol>` : ''}</div>`;
  }

  /* ---------- curva da dor ---------- */
  const EST = 3; /* segundos com o estímulo encostado */
  function dor(v, t) {
    if (v === 'alivia') return t < 0 ? 8 : t < 1.5 ? 8 - t / 1.5 * 7 : t < 14 ? 1 : t < 24 ? 1 + (t - 14) / 10 * 7 : 8;
    const [p, d] = v; if (!p || t < 0) return 0;
    if (t < 1.2) return p * t / 1.2;
    if (t <= EST) return p;
    const u = (t - EST) / d;
    return u >= 1 ? 0 : p * (d >= 20 ? 1 - Math.pow(u, 3) : 1 - u);
  }
  const series = k => { const C = S.curva[k], c = S.c; return C.x ? [['Controle', C.c, '#7fdc98'], [String(c.dente), C.s, '#7cc0ff'], [String(c.culpado), C.x, '#ff8a7e']] : [['Controle (dente sadio)', C.c, '#7fdc98'], [String(c.dente), C.s, '#ff8a7e']]; };
  const fimDe = v => v === 'alivia' ? 28 : EST + v[1] + 3;
  const eixo = k => Math.max(14, ...series(k).map(s => fimDe(s[1])));
  function painelCurva(k) {
    const X = eixo(k), px = t => 34 + t / X * 356, passo = X > 30 ? 10 : 5;
    let g = `<rect x="34" y="12" width="${px(EST) - 34}" height="128" fill="#3d5a92" opacity=".6"/>`;
    for (let t = EST; t <= X; t += passo) g += `<path d="M${px(t)} 12V140" stroke="#2b3d66"/><text x="${px(t)}" y="156" fill="#c6d3ea" font-size="12" text-anchor="middle">${t - EST}s</text>`;
    return `<div class="curva" id="curva"><div class="t"><span id="cq"></span><span id="ct"></span></div>${S.anim ? '<p class="cf" id="cf">"Pode ir."</p>' : ''}
      <svg viewBox="0 0 400 176" role="img" aria-label="Gráfico da intensidade da dor ao longo do tempo"><g font-family="M PLUS Rounded 1c,sans-serif" font-weight="700">${g}
        <path d="M34 12V140H392" fill="none" stroke="#c6d3ea" stroke-width="2"/><text x="6" y="22" fill="#c6d3ea" font-size="12">Dor</text>
        <text x="213" y="172" fill="#c6d3ea" font-size="12" text-anchor="middle">tempo depois de tirar o ${k === 'frio' ? 'gelo' : 'calor'}</text></g>
        ${series(k).map((s, i) => `<polyline id="cl${i}" fill="none" stroke="${s[2]}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" ${i === 1 && series(k).length === 3 ? 'stroke-dasharray="7 9"' : ''}/>`).join('')}</svg>
      <div class="leg">${series(k).map(s => `<span><i style="background:${s[2]}"></i>${s[0]}</span>`).join('')}</div></div>`;
  }
  function traca(k, i, ate) {
    const X = eixo(k), v = series(k)[i][1], P = [];
    for (let t = 0; t <= ate + .001; t += .2) P.push(`${(34 + t / X * 356).toFixed(1)},${(138 - dor(v, t) / 10 * 120).toFixed(1)}`);
    $('#cl' + i)?.setAttribute('points', P.join(' '));
  }
  function desenhaCurva(k) {
    if (!$('#curva') || S.anim) return;
    series(k).forEach((s, i) => traca(k, i, eixo(k)));
    $('#cq').textContent = 'Resposta completa';
    const u = series(k).at(-1)[1];
    $('#ct').textContent = u === 'alivia' ? 'Alívio passageiro' : u[0] ? `Durou ${u[1]} s` : 'Sem resposta';
  }
  function animar(k) {
    S.anim = true; S.viu[k] = true; tela();
    const se = series(k), falas = S.curva[k].fala, C = S.curva[k];
    let i = 0, ini = null;
    const real = v => v === 'alivia' ? 6500 : v[1] >= 20 ? 8000 : 2400;
    /* o último dente testado é o culpado: é dele a sequência de falas */
    const falaDe = (i, f) => i === se.length - 1 ? falas[Math.min(falas.length - 1, Math.floor(f * falas.length))] : i ? C.falaDente : C.falaControle;
    const passo = agora => {
      if (!S || !S.anim) return;
      ini ??= agora;
      const [nome, v] = se[i], f = Math.min(1, (agora - ini) / real(v)), T = fimDe(v), t = f * T;
      traca(k, i, t);
      const d = dor(v, t), pac = $('#pac');
      $('#cq').textContent = i ? `Dente ${nome}` : 'Dente controle';
      $('#ct').textContent = t < EST ? (k === 'frio' ? 'Gelo encostado' : 'Calor encostado') : `${Math.round(t - EST)} s depois`;
      pac?.classList.toggle('ai', d >= 6);
      const fl = falaDe(i, f);
      if (fl && fl !== S.fala) { S.fala = fl; $('#fala').textContent = $('#cf').textContent = `"${fl}"`; }
      if (f >= 1) { i++; ini = null; if (i >= se.length) return fimAnim(k); }
      quadro = requestAnimationFrame(passo);
    };
    if (semAnim) return fimAnim(k);
    S.fala = 'Pode ir.'; $('#fala').textContent = '"Pode ir."';
    quadro = requestAnimationFrame(passo);
  }
  function fimAnim(k) { cancelAnimationFrame(quadro); S.anim = false; S.fala = S.curva[k].fala.at(-1); feito(k); tela(); }
  const feito = k => { if (!S.testes.includes(k)) S.testes.push(k); };

  /* ---------- diagnóstico, conduta e laudo ---------- */
  function diagnostico() {
    const c = S.c;
    return `<div class="tit"><h2>Diagnóstico</h2><span>Dente ${S.resp.polpa !== undefined || !c.culpado ? dente(c) : '?'}</span></div>
      <div class="par"><div>${quiz('polpa', c.culpado ? 'Como está a polpa do dente que causa a dor?' : `Como está a polpa do ${c.dente}?`, opsPolpa(c))}</div>
      <div>${S.resp.polpa !== undefined ? quiz('peri', 'E o periápice?', opsPeri(c)) : ''}</div></div>
      ${S.resp.peri !== undefined ? '<div class="pe"><button class="bt p" data-a="fase" data-v="3">Decidir a conduta</button></div>' : ''}`;
  }
  function conduta() {
    return `<div class="tit"><h2>Conduta</h2><span>Dente ${dente(S.c)}</span></div>${quiz('cond', 'O que você faz agora?', S.c.cond)}
      ${S.resp.cond !== undefined ? '<div class="pe"><button class="bt p" data-a="fase" data-v="4">Ver o laudo</button></div>' : ''}`;
  }

  function notas() {
    const c = S.c, r = S.resp, parte = (l, feitos, tot) => Math.round(l.filter(x => feitos.includes(x)).length / l.length * tot);
    return [
      ['Perguntas que mudam o diagnóstico', parte(c.ess, S.perg, 10), 10], ['Queixa em termo clínico', r.trad === 0 ? 10 : 0, 10],
      ['Dente controle antes do suspeito', r.onde === 0 ? 10 : 0, 10], ['Leitura do teste de frio', r.frio === 0 ? 15 : 0, 15],
      ['Testes necessários', parte(c.testes, S.testes, 10), 10], ['Leitura da radiografia', r.rx === 0 ? 10 : 0, 10],
      ['Diagnóstico pulpar', r.polpa === 0 ? 20 : 0, 20], ['Diagnóstico periapical', r.peri === 0 ? 5 : 0, 5], ['Conduta', r.cond === 0 ? 10 : 0, 10]];
  }
  function salvarNota() {
    const c = S.c, n = notas().reduce((a, x) => a + x[1], 0), d = dados[c.id] || { melhor: 0, vezes: 0, acertos: 0 };
    dados[c.id] = { melhor: Math.max(d.melhor, n), vezes: d.vezes + 1, acertos: d.acertos + (S.resp.polpa === 0 ? 1 : 0) };
    guardar();
  }
  function laudo() {
    const c = S.c, N = notas(), tot = N.reduce((a, x) => a + x[1], 0);
    const pq = c.ess.filter(k => !S.perg.includes(k)), tq = c.testes.filter(k => !S.testes.includes(k));
    const conf = Object.entries(c.naoe);
    return `<div class="tit"><h2>Laudo</h2><span>Dente ${dente(c)}</span></div>
      <div class="nota-final"><strong>${tot}</strong><p>${tot >= 90 ? 'Diagnóstico de especialista.' : tot >= 70 ? 'Muito bom. Veja abaixo onde faltou ponto.' : S.resp.polpa === 0 ? 'Você acertou a polpa. Falta firmar o caminho até ela.' : 'Leia o porquê com calma. Este caso volta no fim da fila.'}</p></div>
      <div class="dx">${DES.corte(dente(c), c.corte)}<div><h3>${POLPA[c.polpa][0]}</h3>${c.extra ? `<p><b>${c.extra}</b></p>` : ''}<p>Periápice: ${minus(PERIAPICE[c.peri][0])}.</p><p><b>Conduta:</b> ${minus(c.cond[0][0])}.</p></div></div>
      <div class="par"><div><div class="sec"><h3>Por que é esse</h3><ul>${c.porque.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="sec"><h3>Por que não é outro</h3><ul>${conf.map(([k, t]) => `<li><b>${POLPA[k][0]}:</b> ${t}</li>`).join('')}</ul></div>
      <div class="sec"><h3>Como explicar ao paciente</h3><p class="fala" style="margin:4px 2px">"${c.leigo}"</p></div></div>
      <div>      ${pq.length || tq.length ? `<div class="sec"><h3>O que faltou investigar</h3><ul>${pq.map(k => `<li>Perguntar: ${PERGUNTAS[k]} <i>"${c.resp[k]}"</i></li>`).join('')}${tq.map(k => `<li>Fazer: ${TESTES[k]}</li>`).join('')}</ul></div>` : ''}
      <div class="sec"><h3>Seus pontos</h3><ul class="pts">${N.map(([t, p, m]) => `<li><span>${t}</span><b class="${p === m ? 'c' : p ? '' : 'z'}">${p}/${m}</b></li>`).join('')}</ul></div>
      <p class="sec"><a href="${GUIA}#${c.guia}" target="_blank" rel="noopener">Estudar no Guia Clínico</a></p></div></div>
      <div class="pe"><button class="bt p" data-a="proximo">Próximo paciente</button></div>`;
  }

  /* ---------- janelas ---------- */
  function abrirDlg(t, h) { dlg.innerHTML = `<div class="win"><div class="tit"><h2>${t}</h2><button class="bt" data-a="fecharDlg">Fechar</button></div>${h}</div>`; dlg.showModal(); dlg.scrollTop = 0; }
  const tradutor = () => abrirDlg('Frases do paciente', `<div class="trad">${TRADUTOR.map(([a, b, c]) => `<div><b>${a}</b><span>${b}</span><small>Pense em: ${minus(c)}</small></div>`).join('')}</div>`);
  function desempenho() {
    const g = {};
    for (const c of CASOS) { const d = dados[c.id]; if (d) { const x = g[c.polpa] ??= [0, 0]; x[0] += d.acertos; x[1] += d.vezes; } }
    abrirDlg('Meu desempenho', Object.keys(g).length ? `<p style="margin-bottom:6px">Quantas vezes você acertou o estado da polpa:</p>${Object.keys(POLPA).filter(k => g[k]).map(k => `<div class="stat"><span>${POLPA[k][0]}</span><span>${g[k][0]} de ${g[k][1]}</span><meter min="0" max="${g[k][1]}" low="${g[k][1] * .5}" high="${g[k][1] * .8}" optimum="${g[k][1]}" value="${g[k][0]}"></meter></div>`).join('')}` : '<p>Atenda o primeiro paciente e seus acertos aparecem aqui, separados por diagnóstico.</p>');
  }

  /* ---------- toques ---------- */
  const rola = s => requestAnimationFrame(() => { const e = $(s); if (s === '#passo' && e) e.scrollTop = 0; if (e) e.scrollIntoView({ block: s === '#passo' ? 'start' : 'nearest', behavior: semAnim ? 'auto' : 'smooth' }); });
  const acoes = {
    entrada, tradutor, desempenho,
    fecharDlg: () => dlg.close(),
    proximo() {
      const [id, ...resto] = fila();
      dados.fila = [...resto, id]; guardar();
      abrir(id);
    },
    perg(v) { S.perg.push(v); tela(); rola('.conv li:last-child'); },
    fechar() { S.fechou = true; tela(); rola('[data-q=trad]'); },
    resp(v, b) { const q = b.dataset.q; if (S.resp[q] !== undefined) return; S.resp[q] = +v; if (q === 'rx') feito('rx'); tela(); rola(`[data-q=${q}] .nota:last-child`); },
    fase(v) { S.fase = +v; S.teste = null; if (S.fase === 4) { S.fala = 'Então, o que eu tenho?'; salvarNota(); } tela(); $('.lado').scrollTop = 0; rola('#passo'); },
    teste(v) { S.teste = v; if (v === 'calor' && !S.viu.calor) { animar('calor'); } else { if (v !== 'frio' && v !== 'calor' && v !== 'rx') feito(v); tela(); } rola('#passo'); },
    aplicar(v) { animar(v); rola('#curva'); },
    pular() { fimAnim(S.teste); },
    voltar() { S.teste = null; tela(); rola('#passo'); }
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) acoes[b.dataset.a](b.dataset.v, b); });
  /* teclado: número escolhe a opção, Enter segue para a próxima etapa */
  document.addEventListener('keydown', e => {
    if (dlg.open || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (/^\d$/.test(e.key)) document.querySelectorAll('#passo .op')[(+e.key + 9) % 10]?.click();
    else if (e.key === 'Enter' && !e.target.closest('button,a')) { e.preventDefault(); ($('#app .bt.p:not(:disabled)') || $('#passo .pe .bt:not(:disabled)'))?.click(); }
  });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  entrada();
})();
