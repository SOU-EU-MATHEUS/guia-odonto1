/* Bandejas por procedimento: desenhos próprios em SVG + lista de itens de cada página.
   ITENS: id -> [nome, desenho (viewBox 0 0 100 130)]   KITS: caminho da página -> grupos de itens
   Para mudar uma bandeja, edite só o KITS no fim do arquivo. */
const BANDEJAS=(()=>{
/* ---------- peças básicas ---------- */
const M='url(#bMt)',K='url(#bKn)',G='url(#bGl)';
const w=(d,s=4)=>`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#5f686c" stroke-width="${s}"/><path d="${d}" stroke="#c3cbcf" stroke-width="${s*.68}"/><path d="${d}" stroke="#fff" stroke-width="${s*.24}" transform="translate(${-s*.1} 0)"/></g>`;
const r=(x,y,a,b,f,rx=2,e='')=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${rx}" fill="${f}" ${e}/>`;
const c=(x,y,R,f,e='')=>`<circle cx="${x}" cy="${y}" r="${R}" fill="${f}" ${e}/>`;
const p=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const O='stroke="#5f686c" stroke-width="1"';
const cab=(a,b,l=11,x=50)=>r(x-l/2,a,l,b-a,M,l/2.6,O)+r(x-l/2,a+7,l,Math.max(0,b-a-14),K,0)+r(x-l/2,a+4,l,1.4,'#6b7478',0)+r(x-l/2,b-5.4,l,1.4,'#6b7478',0);
const um=t=>cab(56,126)+t;                                   /* uma ponta */
const duplo=(t,t2)=>t+`<g transform="rotate(180 50 65)">${t2||t}</g>`+cab(44,86);  /* duas pontas */
const tx=(s,x,y,z,f='#fff',L=0)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="middle" font-family="Figtree,Arial,sans-serif" font-weight="700" ${L&&s.length*z*.62>L?`textLength="${L}" lengthAdjust="spacingAndGlyphs"`:''}>${s}</text>`;
const cil=(x,y,a,b,f,rx=4)=>r(x,y,a,b,f,rx)+r(x,y,a,b,G,rx);
const rot=(s,y,h,f,x=26,a=48,tc='#fff')=>r(x,y,a,h,f,1)+s.split('|').map((l,i,A)=>tx(l,x+a/2,y+h/2+4-(A.length-1)*5.5+i*11,11,tc,a-5)).join('');
const frasco=(s,cor,corpo='#f4f1ea',tampa='#3d4a52')=>cil(38,8,24,20,tampa,3)+p('M40 28h20v6q14 4 14 16v66q0 8-8 8H34q-8 0-8-8V50q0-12 14-16z',corpo,'stroke="#8d8d86" stroke-width=".8"')+rot(s,62,38,cor)+p('M40 28h20v6q14 4 14 16v66q0 8-8 8H34q-8 0-8-8V50q0-12 14-16z',G);
const gotas=(s,cor,corpo='#24282c')=>p('M47 6h6l3 16H44z','#e9ecec','stroke="#999" stroke-width=".6"')+cil(37,22,26,18,'#1b1e21',3)+cil(29,40,42,84,corpo,8)+rot(s,64,34,cor,29,42);
const pote=(s,cor,tampa='#e8e4db',tc='#fff')=>cil(18,40,64,16,tampa,4)+cil(21,56,58,56,'#f8f6f0',7)+rot(s,66,32,cor,21,58,tc);
const seringa=(s,cor,ponta='M48 14h4l2 16h-8z',corE='#fff')=>p(ponta,'#dfe4e6','stroke="#7b8488" stroke-width=".8"')+cil(41,28,18,8,'#cfd6d9',2)+cil(31,35,38,56,cor,5)+rot(s,46,34,cor,31,38)+r(20,90,60,6,cor,3)+r(45,96,10,20,'#e3e6e6',1,'stroke="#999" stroke-width=".5"')+r(34,116,32,7,corE,3,'stroke="#999" stroke-width=".6"');
const tubo=(s,cor)=>cil(42,6,16,14,'#f3f3ef',3)+p('M36 20h28l8 92H28z',cor)+p('M36 20h28l8 92H28z',G)+r(25,110,50,12,cor,1)+r(25,110,50,12,'rgba(0,0,0,.18)',1)+s.split('|').map((l,i)=>tx(l,50,60+i*13,12,'#fff',33)).join('');
const leque=(cor,pt)=>[-24,-12,0,12,24].map((a,i)=>`<g transform="rotate(${a} 50 122)">${p('M48.8 118L46 24h8L51.2 118z',cor,'stroke="rgba(0,0,0,.25)" stroke-width=".5"')}${r(46,16,8,10,pt[i],1.5)}</g>`).join('');
const lima=(x,cor,h=0)=>cil(x-5,h+14,10,30,cor,4)+r(x-5,h+22,10,1.5,'rgba(0,0,0,.25)',0)+r(x-5,h+30,10,1.5,'rgba(0,0,0,.25)',0)+r(x-3.6,h+48,7.2,4,'#e2533f',1.5)+w(`M${x} ${h+44}L${x} ${h+104}`,2)+Array.from({length:9},(_,i)=>`<path d="M${x-1.6} ${h+62+i*4.6}l3.2-2.6" stroke="#4d565a" stroke-width=".9"/>`).join('');
const broca=(x,ponta,anel='#d9b24a')=>w(`M${x} 122L${x} 48`,5)+r(x-2.6,74,5.2,5,anel,0)+ponta;
const pinA='#c98f2d';
const alca=(x)=>`<ellipse cx="${x}" cy="112" rx="10" ry="12" fill="none" stroke="#5f686c" stroke-width="5"/><ellipse cx="${x}" cy="112" rx="10" ry="12" fill="none" stroke="#d5dcdf" stroke-width="3"/>`;
const tes=(b)=>w('M36 101L54 48',5)+w('M64 101L46 48',5)+alca(32)+alca(68)+b+c(50,58,3,'#8a9397',O);
const ali=(bico,extra='')=>w('M47 50C32 66 33 98 38 124',9)+w('M53 50C68 66 67 98 62 124',9)+extra+bico+c(50,48,7.5,M,O)+c(50,48,2.2,'#5f686c');
const arcD='M14 104C14 40 30 16 50 16S86 40 86 104L68 104C68 62 60 40 50 40S32 62 32 104Z';
const furos=[[23,92],[24,76],[27,60],[34,42],[44,30],[56,30],[66,42],[73,60],[76,76],[77,92]].map(a=>c(a[0],a[1],2.4,'#4f585c')).join('');
const dente='M30 30C36 22 44 30 50 28S64 22 70 30C76 42 70 56 67 68C65 84 64 104 58 104S55 82 50 82S47 104 42 104S35 84 33 68C30 56 24 42 30 30Z';
const coroa='M26 44C32 30 42 40 50 36S68 30 74 44C80 62 72 78 70 92Q50 100 30 92C28 78 20 62 26 44Z';
const peca=(cb,cor='#dfe5e7')=>p('M44 40L58 40L64 124H40Z',cor,O)+p('M44 40L58 40L64 124H40Z',G)+[66,72,78,84,90].map(y=>r(41.5,y,20,1.6,'#8b9498',0)).join('')+cb;
const colh=(x,y,a,b)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${M}" ${O}/><ellipse cx="${x+.8}" cy="${y+1}" rx="${a*.66}" ry="${b*.68}" fill="#727c81"/><ellipse cx="${x-1}" cy="${y-1}" rx="${a*.3}" ry="${b*.36}" fill="#b9c2c6"/>`;
const tig=(cor,dentro)=>p('M10 52C12 98 30 112 50 112S88 98 90 52Z',cor,O)+p('M10 52C12 98 30 112 50 112S88 98 90 52Z',G)+`<ellipse cx="50" cy="52" rx="40" ry="13" fill="${dentro}" ${O}/>`;
const folha=(cor,l)=>r(20,18,60,96,cor,3,'stroke="#9a968c" stroke-width=".8"')+l;

/* ---------- itens ---------- */
const ITENS={
/* exame */
espelho:["Espelho",um(w('M50 58L50 44',4))+c(50,26,20,M,O)+c(50,26,16.5,'url(#bVd)')+p('M40 30L54 14','none','stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"')],
sonda:["Sonda exploradora",um(w('M50 58L50 42C50 30 68 32 68 18C68 6 52 4 38 12',3.4))],
pinca:["Pinça clínica",w('M46 124C38 96 38 66 45 42L62 10',6)+w('M54 124C62 96 62 70 56 46L66 14',6)+[74,79,84,89,94].map(y=>r(37.6,y,6,1.6,'#6b7478',0)+r(56.6,y,6,1.6,'#6b7478',0)).join('')+r(44,116,12,9,M,3,O)],
sondaperio:["Sonda milimetrada",um(w('M50 58L50 42L66 34',4)+w('M66 34L44 6',3.6)+p('M62.1 29l-3.1-4M55.8 21l-3.1-4M49.5 13l-2.4-3','none','stroke="#16191b" stroke-width="4"'))],
nabers:["Sonda de Nabers (furca)",um(w('M50 58L50 44C50 34 70 36 70 22C70 6 44 2 38 18',3.8)+p('M69.5 18C67.5 11 63 8.6 60 8M53 7.4C49 8 45 9.6 42.6 12','none','stroke="#16191b" stroke-width="3.8"'))],
ficha:["Ficha e caneta",folha('#fffdf8',r(38,12,24,10,M,3,O)+[36,46,56,66,76,86].map((y,i)=>r(28,y,i%2?34:44,3,'#b7b1a5',1)).join('')+`<g transform="rotate(28 76 90)">${cil(73,58,7,54,'#2f6db3',3)}${p('M73 112h7l-3.5 9z','#333')}</g>`)],
filme:["Radiografia",r(20,20,60,86,'#15181b',4,'stroke="#8c9396" stroke-width="1.5"')+r(25,25,50,76,'#3a4147',2)+`<g transform="translate(15 24) scale(.7)">${p(dente,'#cfd6d9')}${p('M44 44h12l-2 14 4 30-3 0-5-26-5 26-3 0 4-30z','#5b646a')}</g>`],
posicionador:["Posicionador de filme",`<circle cx="42" cy="38" r="26" fill="none" stroke="#2e7fbf" stroke-width="8"/>`+cil(62,34,7,74,'#e8ecee',2)+cil(34,98,40,9,'#2e7fbf',2)+r(28,82,6,34,'#f7f7f4',1,O)],
frio:["Teste de frio (spray)",cil(42,8,16,12,'#f1f1ee',3)+p('M34 32Q34 20 50 20T66 32Z','#c7d0d4',O)+cil(32,32,36,92,'#3b8fc4',4)+tx('FRIO',50,72,13,'#fff')+tx('-50°',50,90,12,'#dff1fb')],
/* anestesia */
carpule:["Seringa carpule",w('M50 2L50 22',1.4)+cil(45,20,10,10,'#e9b93b',2)+r(41,30,18,48,M,3,O)+r(45,34,10,38,'#e6f2f3',2,'stroke="#808a8e" stroke-width=".8"')+r(45,60,10,6,'#c24a3a',1)+r(26,78,48,7,M,3.5,O)+r(46.5,85,7,18,M,1,O)+`<circle cx="50" cy="113" r="10" fill="none" stroke="#5f686c" stroke-width="6"/><circle cx="50" cy="113" r="10" fill="none" stroke="#d5dcdf" stroke-width="3.8"/>`],
agulha:["Agulha gengival",`<g transform="translate(-16 0)">${p('M46 12h8l3 62H43z','#f4f4f1','stroke="#9a9a94" stroke-width=".9"')}${cil(41,74,18,20,'#e9b93b',3)}${cil(43,94,14,24,'#f4f4f1',3)}</g><g transform="translate(18 0)">${w('M50 26L50 74',1.6)}${cil(42,74,16,20,'#e9b93b',3)}${w('M50 94L50 106',1.6)}</g>`],
tubete:["Tubetes de anestésico",[30,70].map(x=>cil(x-9,16,18,10,'#cfd4d6',3)+r(x-6,26,12,6,'#e8ecec',0)+r(x-11,32,22,78,'#dff0f2',4,'stroke="#8aa0a4" stroke-width="1"')+r(x-11,94,22,12,'#b8473a',2)+r(x-11,48,22,28,'#f7f7f4',0)+r(x-11,48,22,5,'#b8473a',0)+tx('2%',x,69,11,'#444')+r(x-11,32,22,78,G,4)).join('')],
topico:["Anestésico tópico",pote('TÓPICO','#d0637c','#f3d5dc')],
/* consumo */
gaze:["Gaze",[8,4,0].map((d,i)=>r(16+d,34+d*1.6,62,62,i<2?'#e4e2db':'#fdfcf8',3,'stroke="#c4c0b4" stroke-width="1"')).join('')+r(16,34,62,62,'url(#bGz)',3)],
rolete:["Roletes de algodão",[[14,22],[38,34],[62,22]].map(a=>r(a[0],a[1],22,76,'#fbfaf6',10,'stroke="#c9c5ba" stroke-width="1.2"')+`<ellipse cx="${a[0]+11}" cy="${a[1]+9}" rx="8" ry="5" fill="#e6e3d9"/>`).join('')],
bolinha:["Bolinhas de algodão",[[34,78,20],[66,80,20],[50,48,21]].map(a=>c(a[0],a[1],a[2],'#fcfbf7','stroke="#cbc7bb" stroke-width="1.4"')+p(`M${a[0]-9} ${a[1]-3}q7-8 15-3M${a[0]-6} ${a[1]+6}q8 5 13-2`,'none','stroke="#dcd8cc" stroke-width="2"')).join('')],
sugador:["Sugador",`<path d="M40 124V46C40 20 68 14 72 34" fill="none" stroke="#6fa9cf" stroke-width="13" stroke-linecap="round"/><path d="M40 124V46C40 20 68 14 72 34" fill="none" stroke="#c9e4f4" stroke-width="8.5" stroke-linecap="round"/>`+cil(65,28,14,14,'#3f86b5',4)],
sugcir:["Sugador cirúrgico",w('M42 122L42 58C42 34 60 36 66 8',7)+r(35,74,14,42,M,4,O)+r(35,80,14,30,K,0)],
fio:["Fio dental",cil(24,46,52,66,'#3d9c86',10)+r(30,66,40,26,'#fff',3)+tx('FIO',50,84,14,'#2c7a68')+p('M62 46C62 20 34 30 38 10','none','stroke="#fff" stroke-width="3.4" stroke-linecap="round"')+p('M62 46C62 20 34 30 38 10','none','stroke="#b9c9c4" stroke-width="1"')],
vaselina:["Vaselina",pote('VASELINA','#d9a441','#f5e3b8')],
clorex:["Clorexidina",frasco('CLORE-|XIDINA','#2f8f8a','#cfe9ec')],
soro:["Soro fisiológico",frasco('SORO|0,9%','#3f7fb8','#e6f1f7','#dfe6ea')],
peroxido:["Álcool 70%",frasco('ÁLCOOL|70%','#5b7fa8','#eaf2f6','#dfe6ea')],
lixas:["Tira de lixa",`<g transform="rotate(14 50 65)">${r(26,10,14,110,'#b9835a',1)}${r(26,50,14,28,'#e9d9c4',0)}${r(56,10,14,110,'#8d9aa3',1)}${r(56,50,14,28,'#e3e8eb',0)}</g>`],
carbono:["Carbono e pinça Miller",tes(w('M49 52L46 22',4)+w('M51 52L54 22',4)+`<g transform="rotate(-6 50 18)">${r(22,6,56,20,'#2b4fa0',1)}${r(22,6,56,4,'#6e8bd0',1)}</g>`)],
/* isolamento */
lencol:["Lençol de borracha",p('M12 26L80 18L90 98L22 108Z','#2f9070','stroke="#1f6a52" stroke-width="1"')+p('M12 26L80 18L84 50L16 58Z','#49ab8a')+p('M22 108L90 98L88 88L60 92Z','#246f57')],
perfurador:["Perfurador de Ainsworth",ali(p('M44 46L30 22L38 14L54 40Z',M,O)+p('M52 42L62 22L74 24L60 50Z',M,O)+w('M38 20L52 18',4)+c(68,18,13,M,O)+[0,60,120,180,240,300].map((a,i)=>c(68+8*Math.cos(a*Math.PI/180),18+8*Math.sin(a*Math.PI/180),1.1+i*.28,'#3f484c')).join(''))],
portagrampo:["Pinça porta-grampo",ali(w('M46 44L36 24L42 6',6)+w('M54 44L64 24L58 6',6)+w('M42 6L36 3',3.4)+w('M58 6L64 3',3.4),`<path d="M37 80q4-5 8 0t8 0t9 0" fill="none" stroke="#6b7478" stroke-width="3"/>`)],
grampo:["Grampos",[[50,34,1],[50,92,.86]].map(a=>`<g transform="translate(${a[0]} ${a[1]}) scale(${a[2]})">${w('M-20 6C-20 -30 20 -30 20 6',7)}${p('M-32 2H-12L-6 10L-12 24L-20 16L-32 18Z',M,O)}${p('M32 2H12L6 10L12 24L20 16L32 18Z',M,O)}${c(-22,10,3,'#4f585c')}${c(22,10,3,'#4f585c')}</g>`).join('')],
arco:["Arco de Young",w('M18 16V92Q18 110 34 110H66Q82 110 82 92V16',6)+[[18,30,8],[18,56,8],[18,82,8],[82,30,92],[82,56,92],[82,82,92]].map(a=>w(`M${a[0]} ${a[1]}H${a[2]}`,3)).join('')+w('M50 110V120',3)],
tesoura:["Tesoura",tes(p('M46 56L43 10Q50 24 53 54Z',M,O)+p('M54 56L57 10Q50 24 47 54Z',M,O))],
/* dentística */
colher:["Colher de dentina",duplo(w('M50 46L50 34L42 22',4)+colh(40,14,7.5,9))],
espatula:["Espátula de resina",duplo(w('M50 46L50 32',4)+p('M46 33L43 8Q50 2 57 8L54 33Z',M,O),w('M50 46L50 30L44 22',4)+p('M40 24L36 8Q42 4 48 8L48 22Z',M,O))],
hollen:["Hollenback (escultura)",duplo(w('M50 46L50 34L42 26',4)+p('M42 28L34 16L44 3L50 18Z',M,O))],
condensador:["Condensador",duplo(w('M50 46L50 30L44 20',4)+r(37,7,14,13,M,2,O),w('M50 46L50 30L44 20',4)+r(40,9,8,11,M,2,O))],
espcimento:["Espátula 24 e placa",p('M34 26h54v84H34z','#cfe8ea','stroke="#7fa9ad" stroke-width="1.4"')+p('M38 30h46v10H38z','#eefafa')+c(64,84,9,'#f5efe0','stroke="#cfc6ae"')+`<g transform="rotate(-10 26 70)">${r(20,8,11,54,M,5,O)}${r(20.5,60,10,62,M,3,O)}${r(20.5,66,10,46,K,0)}</g>`],
acido:["Ácido fosfórico 37%",seringa('ÁCIDO|37%','#1f64c8','M49 14L51 14L54 30H46Z')+p('M49 14q-7-3-6-9q5-2 7 9z','#2f7be0')],
poliacri:["Ácido poliacrílico",gotas('POLIA-|CRÍLICO','#4a9ac0','#eef2f2')],
adesivo:["Adesivo",gotas('ADESIVO','#2c8c86')],
primer:["Primer",gotas('PRIMER','#7a5aa6')],
microbrush:["Microbrush",[[30,'#e05a8a',-8],[50,'#3f86d0',0],[70,'#57ab55',8]].map(a=>`<g transform="rotate(${a[2]} 50 120)">${r(a[0]-2.6,30,5.2,92,a[1],2.4)}${r(a[0]-1.4,16,2.8,16,a[1],1)}${c(a[0],13,5,'#fbfbf8',`stroke="${a[1]}" stroke-width="1.2"`)}</g>`).join('')],
resina:["Resina composta",cil(28,8,17,16,'#e0c08a',3)+cil(27,24,19,68,'#23282c',3)+tx('A2',36.5,62,12,'#f0d9a8')+cil(31,92,11,28,'#444c51',2)+cil(56,20,17,16,'#ead9bd',3)+cil(55,36,19,60,'#23282c',3)+tx('E',64.5,70,12,'#f4ead2')+cil(59,96,11,26,'#444c51',2)],
foto:["Fotopoli&shy;merizador",p('M22 12L30 8L46 36L38 42Z','#1c2023')+c(24,11,6,'#4aa8ff','opacity=".85"')+`<ellipse cx="42" cy="38" rx="22" ry="8" transform="rotate(-32 42 38)" fill="#f0862c" opacity=".88" stroke="#c4621a"/>`+p('M40 40L54 32L78 108Q80 122 68 122Q58 122 56 112Z','#f6f7f6','stroke="#9aa2a5" stroke-width="1"')+p('M56 64l8-4 4 13-8 4z','#33393d')],
matriz:["Matriz e porta-matriz",`<ellipse cx="50" cy="24" rx="22" ry="16" fill="none" stroke="#6b7478" stroke-width="9"/><ellipse cx="50" cy="22" rx="22" ry="16" fill="none" stroke="#e6ebed" stroke-width="6"/>`+r(42,38,16,20,M,2,O)+r(44,58,4,40,M,1,O)+r(52,58,4,40,M,1,O)+r(42,72,16,9,M,2,O)+r(43,97,14,24,M,3,O)+r(43,100,14,18,K,0)],
cunha:["Cunhas de madeira",[['#e9b93b',22,-10],['#4d9d58',42,4],['#d9793b',62,14]].map(a=>`<g transform="rotate(${a[2]} ${a[1]+8} 66)">${p(`M${a[1]} 104L${a[1]+7} 22L${a[1]+16} 104Z`,a[0],'stroke="rgba(0,0,0,.3)" stroke-width=".8"')}${p(`M${a[1]+7} 22L${a[1]+16} 104H${a[1]+10}Z`,'rgba(0,0,0,.15)')}</g>`).join('')],
poliester:["Matriz de poliéster",`<g transform="rotate(12 50 65)">${r(24,12,18,106,'#d8edf5',2,'stroke="#7fa6b5" stroke-width="1.2" opacity=".85"')}${r(56,12,18,106,'#d8edf5',2,'stroke="#7fa6b5" stroke-width="1.2" opacity=".85"')}${p('M28 18v60M60 18v60','none','stroke="#fff" stroke-width="3"')}</g>`],
alta:["Alta rotação",peca(p('M42 42Q38 22 46 14L64 14L60 40Z',M,O)+r(32,8,22,18,M,5,O)+w('M38 26L38 40',2.4)+r(36,38,4,8,'#b9b3a4',2))],
baixa:["Baixa rotação",peca(p('M44 42Q40 26 46 18L62 18L58 42Z',M,O)+r(34,10,20,17,M,4,O)+w('M42 27L42 38',3),'#bfc7cb')+r(39,98,26,26,'#4a5358',4)+r(39,98,26,26,G,4)],
brocas:["Brocas e pontas",broca(24,c(24,40,8,'#d8d2c4',O))+broca(50,p('M44 50L46 16Q50 11 54 16L56 50Z','#d8d2c4',O),'#c2453a')+broca(76,p('M71 50V24Q76 16 81 24V50Z',M,O)+p('M72 46l8-6M72 38l8-6M72 30l7-5','none','stroke="#4f585c" stroke-width="1.4"'),'#3f7fc0')],
endoz:["Brocas 1014 e Endo Z",broca(34,c(34,38,9,'#d8d2c4',O))+broca(66,p('M60 52L64 12Q66 9 68 12L72 52Z',M,O)+p('M62 48l8-6M63 38l7-5M64 28l5-4','none','stroke="#4f585c" stroke-width="1.4"'),'#d9b24a')],
zekrya:["Brocas 702 e Zekrya",broca(34,p('M29 52L31 24H37L39 52Z',M,O)+p('M30 46h8M30 40h8M31 34h6','none','stroke="#4f585c" stroke-width="1.4"'))+broca(66,p('M63 52L65 4H67L69 52Z',M,O)+p('M64 46l4-4M64 36l4-4M65 26l3-3','none','stroke="#4f585c" stroke-width="1.2"'),'#c2453a')],
esferica:["Broca esférica cirúrgica",broca(50,c(50,36,12,M,O)+p('M42 30L58 42M42 42L58 30M50 24V48','none','stroke="#4f585c" stroke-width="1.5"'))],
finas:["Diamantadas F e FF",broca(34,p('M29 52L32 14Q34 9 36 14L39 52Z','#d8d2c4',O),'#c2453a')+broca(66,p('M60 52Q58 26 66 14Q74 26 72 52Z','#d8d2c4',O),'#e9c93b')],
discos:["Discos de lixa",[[34,34,'#7a3b22'],[68,46,'#b8652f'],[34,76,'#e09a4a'],[68,92,'#f1cf8f']].map(a=>c(a[0],a[1],18,a[2],'stroke="rgba(0,0,0,.3)" stroke-width="1"')+c(a[0],a[1],5,M,O)).join('')],
borrachas:["Borrachas de polimento",broca(24,p('M17 52V32Q24 10 31 32V52Z','#5b6470',O))+broca(50,p('M41 50L43 28H57L59 50Z','#4f93c4',O))+broca(76,p('M69 52V32Q76 10 83 32V52Z','#ecc4cc',O))],
feltro:["Feltro e pasta diamantada",broca(26,r(12,30,28,20,'#f2efe6',4,'stroke="#b9b4a4"'))+`<g transform="translate(20 0)">${tubo('PASTA','#6b7fa8')}</g>`],
robinson:["Escova de Robinson",broca(50,r(41,40,18,14,M,3,O)+[42,45.5,49,52.5,56].map((x,i)=>p(`M${x} 40L${x-3+i*1.5} 12`,'none','stroke="#f6f4ec" stroke-width="3.4"')+p(`M${x+1.6} 40L${x-1.4+i*1.5} 13`,'none','stroke="#a8a493" stroke-width=".7"')).join(''))],
taca:["Taça de borracha",broca(50,p('M36 14H64Q63 40 57 52H43Q37 40 36 14Z','#e58a9a','stroke="#a5505f" stroke-width="1"')+`<ellipse cx="50" cy="14" rx="14" ry="5" fill="#b85d6e"/>`)],
pomes:["Pedra-pomes",pote('PEDRA-|POMES','#8d857a')],
profil:["Pasta profilática",pote('PASTA|PROFIL.','#3f9c8c','#d5ece6')],
civ:["Ionômero de vidro",cil(12,34,38,14,'#e9e4d8',3)+cil(14,48,34,66,'#faf8f2',5)+rot('CIV|PÓ',66,30,'#c97a3c',14,34)+`<g transform="translate(34 24) scale(.72)">${gotas('LÍQ.','#c97a3c','#f0eee8')}</g>`],
hidroxido:["Cimento de Ca(OH)₂",`<g transform="translate(-20 8) scale(.92)">${tubo('BASE','#c7a23c')}</g><g transform="translate(28 8) scale(.92)">${tubo('CAT.','#8b6fae')}</g>`],
hidropa:["Ca(OH)₂ P.A. (pó)",pote('Ca(OH)₂|P.A.','#5a7fa8')],
dappen:["Pote Dappen",p('M24 40H76L66 70L76 104H24L34 70Z','#d9eef1','stroke="#7fa4aa" stroke-width="1.4"')+`<ellipse cx="50" cy="40" rx="26" ry="8" fill="#f3fbfc" stroke="#7fa4aa"/><ellipse cx="50" cy="42" rx="16" ry="4.5" fill="#b9dbe0"/>`+p('M34 48L42 68L34 98','none','stroke="#fff" stroke-width="4" opacity=".8"')],
aplicahid:["Aplicador de Ca(OH)₂",duplo(w('M50 46L50 28L42 18',3)+c(41,14,5,M,O))],
centrix:["Seringa Centrix",p('M44 6L49 5L55 32H45Z','#e9a13b',O)+cil(40,32,20,40,'#e9eced',4)+r(24,72,52,8,'#d5dadb',4,O)+r(46,80,8,26,'#c3cacc',1,O)+r(34,106,32,9,'#d5dadb',4,O)],
escala:["Escala de cor",[-30,-15,0,15,30].map((a,i)=>`<g transform="rotate(${a} 50 128)">${r(46.5,48,7,60,M,2,O)}${p('M42 48V26Q42 14 50 14T58 26V48Q50 53 42 48Z',['#f7efdc','#f1e4c6','#ead7b0','#e0c897','#d3b67f'][i],'stroke="#a8946a" stroke-width=".8"')}</g>`).join('')],
guia:["Guia de silicone",p(arcD,'#7c6bb0','stroke="#55478a" stroke-width="1.2"')+p('M24 100C24 52 34 28 50 28S76 52 76 100','none','stroke="#a598d2" stroke-width="5"')],
oculos:["Óculos laranja",r(8,46,38,30,'#f08a2c',10,'opacity=".85" stroke="#333" stroke-width="3"')+r(54,46,38,30,'#f08a2c',10,'opacity=".85" stroke="#333" stroke-width="3"')+p('M46 56q4-5 8 0','none','stroke="#333" stroke-width="4"')+p('M16 52l12 0','none','stroke="#fff" stroke-width="3" opacity=".7"')],
/* clareamento */
afastador:["Afastador labial",`<path d="M34 20C6 40 6 90 34 110" fill="none" stroke="#8fc4d8" stroke-width="13" stroke-linecap="round"/><path d="M34 20C6 40 6 90 34 110" fill="none" stroke="#e4f5fb" stroke-width="7" stroke-linecap="round"/><path d="M66 20C94 40 94 90 66 110" fill="none" stroke="#8fc4d8" stroke-width="13" stroke-linecap="round"/><path d="M66 20C94 40 94 90 66 110" fill="none" stroke="#e4f5fb" stroke-width="7" stroke-linecap="round"/>`+p('M20 65H80','none','stroke="#8fc4d8" stroke-width="5"')],
barreira:["Barreira gengival",seringa('BARREIRA','#2c9ab0')],
gelclar:["Gel clareador",seringa('PH|35%','#c0392f')],
gelcas:["Gel clareador caseiro",seringa('PC|16%','#5a8fc7')],
dessens:["Dessensi&shy;bilizante",seringa('DESSEN.','#4f9d63')],
placa:["Moldeira de acetato",p(arcD,'#dcf0f7','stroke="#7fabbd" stroke-width="1.6"')+p('M24 100C24 52 34 28 50 28S76 52 76 100','none','stroke="#fff" stroke-width="5"')],
/* endodontia */
sondaendo:["Sonda endodôntica",duplo(w('M50 46L50 36L40 6',3))],
limask:["Limas K",lima(18,'#8a57b0')+lima(39,'#f2f2ee')+lima(61,'#e9c93b')+lima(82,'#c8392f')],
limah:["Limas Hedström",lima(18,'#3a70c0')+lima(39,'#3f9950')+lima(61,'#2a2d30')+lima(82,'#f2f2ee')],
tamborel:["Tamborel com limas",[[26,'#f2f2ee'],[42,'#e9c93b'],[58,'#c8392f'],[74,'#3a70c0']].map(a=>cil(a[0]-5,24,10,28,a[1],4)+r(a[0]-1,52,2,14,'#9aa3a7',0)).join('')+cil(12,64,76,48,'#2f78bd',8)+r(12,64,76,10,'#69a6dc',6)],
regua:["Régua endodôntica",r(34,8,32,114,M,3,O)+Array.from({length:19},(_,i)=>r(34,16+i*5.4,i%5?8:15,1.2,'#33393d',0)).join('')+c(56,16,3.4,'#5f686c')],
irrigacao:["Seringa e agulha 27G",w('M50 30L50 12L44 2',1.8)+cil(45,26,10,10,'#e08a2c',2)+r(38,36,24,52,'#eaf4f8',3,'stroke="#8299a3" stroke-width="1.2"')+r(39,58,22,29,'#bfe0ec',1)+[44,50,56,62,68,74,80].map(y=>r(38,y,8,1,'#4d5a60',0)).join('')+r(28,88,44,5,'#d9e3e7',2,O)+r(46,93,8,22,'#d9e3e7',1,O)+r(38,115,24,6,'#d9e3e7',2,O)],
naocl:["Hipoclorito (NaOCl)",frasco('NaOCl','#c98a1f','#7a4a22','#e9e4d8')],
edta:["EDTA 17%",frasco('EDTA|17%','#6a5aa0','#f1eff6')],
papel:["Cones de papel",leque('#fbfaf5',['#e9c93b','#c8392f','#3a70c0','#3f9950','#2a2d30'])],
guta:["Cones de guta-percha",leque('#e8795f',['#e9c93b','#c8392f','#3a70c0','#3f9950','#2a2d30'])],
espacador:["Espaçadores digitais",[[28,'#e9c93b'],[50,'#c8392f'],[72,'#3a70c0']].map(a=>cil(a[0]-7,14,14,34,a[1],5)+p(`M${a[0]-2} 48h4l-1.4 66h-1.2z`,'#c3cbcf','stroke="#5f686c" stroke-width=".7"')).join('')],
paiva:["Calcadores de Paiva",um(p('M46 58L48 8H52L54 58Z',M,O)+r(47.6,5,4.8,5,'#e9eef0',1,O))],
lamparina:["Lamparina",p('M50 4C60 20 60 32 50 38C40 32 40 20 50 4Z','#f39a2e')+p('M50 16C55 24 55 31 50 35C45 31 45 24 50 16Z','#ffe08a')+r(47,36,6,12,'#f3efe2',1)+r(38,46,24,10,M,2,O)+p('M34 56H66Q86 70 82 100Q80 116 66 116H34Q20 116 18 100Q14 70 34 56Z','#cfe6ee','stroke="#7fa4b0" stroke-width="1.3"')+p('M18 90H83Q82 116 66 116H34Q20 116 18 90Z','#7fb2d8')],
gates:["Gates-Glidden e Largo",[[28,'g'],[50,'g'],[72,'l']].map(a=>r(a[0]-4,88,8,34,M,2,O)+w(`M${a[0]} 88L${a[0]} 26`,2.4)+(a[1]==='g'?p(`M${a[0]} 6Q${a[0]+7} 18 ${a[0]} 30Q${a[0]-7} 18 ${a[0]} 6Z`,M,O):p(`M${a[0]-4} 44V14L${a[0]} 6L${a[0]+4} 14V44Z`,M,O)+p(`M${a[0]-3} 40l6-6M${a[0]-3} 30l6-6M${a[0]-3} 20l6-5`,'none','stroke="#4f585c" stroke-width="1.3"'))).join('')],
lentulo:["Lêntulo",r(46,84,8,38,M,2,O)+w('M50 84L50 62',2.4)+`<path d="M50 62q-8-3 0-6t0-6t0-6t0-6t0-6t0-6t0-6t0-6" fill="none" stroke="#5f686c" stroke-width="2.4"/><path d="M44 58q12-3 12-6M44 46q12-3 12-6M45 34q10-3 10-6M46 22q8-3 8-6" fill="none" stroke="#9aa3a7" stroke-width="2"/>`],
cimendo:["Cimento endodôntico",`<g transform="translate(-20 8) scale(.92)">${tubo('BASE','#a85a78')}</g><g transform="translate(28 8) scale(.92)">${tubo('CAT.','#7c8794')}</g>`],
provis:["Curativo provisório",pote('PROVI-|SÓRIO','#7a8f5a','#e4e9d8')],
otosporin:["Otosporin",gotas('OTOS-|PORIN','#b0573f','#f3f1ea')],
formo:["Formocresol",gotas('FORMO-|CRESOL','#7d3f2c','#6b3a1f')],
pmcc:["PMCC",gotas('PMCC','#8a5a2c','#6b3a1f')],
glicerina:["Glicerina",gotas('GLICE-|RINA','#6fa0b0','#eef2f2')],
eucal:["Eucaliptol",gotas('EUCA-|LIPTOL','#4d8f5a','#6b3a1f')],
mta:["Biocerâmico ou MTA",seringa('MTA','#5d6f86')],
iodo:["Pasta iodoformada",pote('IODOFÓR-|MIO','#c98f2d','#f3e2b4')],
zoe:["ZnO e eugenol",cil(12,34,38,14,'#e9e4d8',3)+cil(14,48,34,66,'#faf8f2',5)+rot('ZnO',66,30,'#5b8c84',14,34)+`<g transform="translate(34 24) scale(.72)">${gotas('EUG.','#5b8c84','#6b3a1f')}</g>`],
localiz:["Localizador apical",r(14,18,72,62,'#eceeed',8,O)+r(22,26,56,34,'#26343a',3)+[0,1,2,3,4,5].map(i=>r(28+i*8,52-i*4,5,4+i*4,i>4?'#e2533f':'#5fd08a',1)).join('')+c(50,70,5,'#3f86c5')+p('M30 80C30 110 14 100 18 122M70 80C70 104 86 100 82 122','none','stroke="#555" stroke-width="3"')],
/* periodontia */
gracey:["Curetas de Gracey",duplo(w('M50 46L50 36C50 26 38 28 40 16C41 7 54 4 60 12',4.4))],
foice:["Foice",duplo(w('M50 46L50 32L42 22',4.4)+p('M39 24Q38 6 62 4Q50 10 47 22Z',M,O))],
ultra:["Ultrassom",peca(p('M44 42L48 24H56L58 42Z',M,O)+w('M52 26C52 14 44 14 42 4',3.2),'#e6ecee')+r(40,104,24,20,'#3f86b5',3)],
evid:["Evidenciador de placa",gotas('EVIDEN-|CIADOR','#c0286e','#f6e3ec')],
escova:["Escova de dentes",`<g transform="rotate(8 50 65)">${r(45,44,10,80,'#3f9bc8',5)}${r(43,8,14,40,'#3f9bc8',5)}${[12,19,26,33].map(y=>r(52,y,16,6,y%2?'#fff':'#bfe3f2',1,'stroke="#9ab6c2" stroke-width=".6"')).join('')}</g>`],
pedra:["Pedra de afiar",`<g transform="rotate(-14 50 65)">${r(26,18,48,92,'#b9b3a6',4,'stroke="#827c6e" stroke-width="1"')}${r(26,18,14,92,'#d6d1c5',4)}</g>`],
flugel:["Flúor gel",frasco('FLÚOR|GEL','#d2608f','#fbe6ee')],
verniz:["Verniz fluoretado",tubo('VERNIZ|FLÚOR','#c98f2d')],
moldflu:["Moldeira de flúor",p(arcD,'#f6f4ee','stroke="#b5b0a2" stroke-width="1.4"')+p('M23 102C23 52 34 28 50 28S77 52 77 102','none','stroke="#e88fb2" stroke-width="9"')],
/* cirurgia */
bisturi:["Bisturi nº 3, lâmina 15",p('M45 44H55L57 122Q50 128 43 122Z',M,O)+[60,65,70,75,80].map(y=>r(44,y,12,1.8,'#6b7478',0)).join('')+p('M46 48V30Q44 12 54 4Q60 14 55 30V48Z','#edf2f4','stroke="#5f686c" stroke-width="1"')+p('M54 4Q60 14 55 30','none','stroke="#fff" stroke-width="1.6"')+r(49,30,2.6,14,'#7b8589',1)],
lamina11:["Bisturi com lâmina 11",p('M45 44H55L57 122Q50 128 43 122Z',M,O)+[60,65,70,75,80].map(y=>r(44,y,12,1.8,'#6b7478',0)).join('')+p('M46 48V26L55 2V48Z','#edf2f4','stroke="#5f686c" stroke-width="1"')+r(49,30,2.6,14,'#7b8589',1)],
molt:["Descolador de Molt",duplo(w('M50 46L50 32',5)+p('M50 36C38 28 38 10 50 4C62 10 62 28 50 36Z',M,O),w('M50 46L50 32',5)+p('M45 34L50 4L55 34Z',M,O))],
sindes:["Sindes&shy;mótomo",um(w('M50 58L50 38',5)+p('M50 42C42 30 44 14 52 4C58 16 58 32 50 42Z',M,O))],
minnesota:["Afastador de Minnesota",p('M34 8H62Q70 8 68 18L60 58L72 108Q74 122 62 122H44Q34 122 36 110L44 60L28 20Q26 8 34 8Z',M,O)+p('M38 14L52 58L46 112','none','stroke="#fff" stroke-width="3" opacity=".8"')],
alavanca:["Alavancas (elevadores)",[30,70].map((x,i)=>p(`M${x-11} 88Q${x-13} 74 ${x-4} 66H${x+4}Q${x+13} 74 ${x+11} 88L${x+7} 122Q${x} 127 ${x-7} 122Z`,M,O)+r(x-3,34,6,34,M,1,O)+(i?p(`M${x-3} 36L${x-16} 10L${x+3} 26Z`,M,O):p(`M${x-4.5} 36L${x-5} 10Q${x} 3 ${x+5} 10L${x+4.5} 36Z`,M,O)+r(x-1.6,12,3.2,20,'#8a9397',1.6))).join('')],
apical:["Alavanca apical (Heidbrink)",um(w('M50 58L50 32L36 8',3.6))],
forceps:["Fórceps do dente",ali(p('M46 46C30 34 36 14 47 4L49 10C43 20 44 32 52 42Z',M,O)+p('M54 46C70 34 64 14 53 4L51 10C57 20 56 32 48 42Z',M,O),[74,82,90,98,106].map(y=>r(33,y,7,1.8,'#7b8589',0)+r(60,y,7,1.8,'#7b8589',0)).join(''))],
lucas:["Cureta de Lucas",um(w('M50 58L50 40L42 26',5)+colh(40,16,10,12))],
limaosso:["Lima para osso",duplo(w('M50 46L50 36',5)+r(42,6,16,30,M,4,O)+[10,14,18,22,26,30].map(y=>r(43,y,14,1.5,'#4f585c',0)).join(''))],
goiva:["Alveolótomo (goiva)",ali(p('M46 46C36 34 38 14 48 6L49 40Z',M,O)+p('M54 46C64 34 62 14 52 6L51 40Z',M,O),w('M46 58C54 72 54 82 40 96',2.6)+w('M54 58C46 72 46 82 60 96',2.6))],
portaag:["Porta-agulha",tes(p('M45 56L46 24Q48 18 49.5 24V54Z',M,O)+p('M55 56L54 24Q52 18 50.5 24V54Z',M,O)+[26,31,36].map(y=>r(46,y,8,1.2,'#4f585c',0)).join(''))],
hemost:["Pinça hemostática",tes(p('M45 56L45 14Q48 5 49.6 14V54Z',M,O)+p('M55 56L55 14Q52 5 50.4 14V54Z',M,O)+[16,21,26,31,36,41].map(y=>r(45.6,y,8.8,1.1,'#4f585c',0)).join(''))],
adson:["Pinça Adson",p('M42 124C32 92 34 62 47 8L49 8V124Z',M,O)+p('M58 124C68 92 66 62 53 8L51 8V124Z',M,O)+[64,70,76,82,88].map(y=>r(37,y,9,1.8,'#6b7478',0)+r(54,y,9,1.8,'#6b7478',0)).join('')],
backhaus:["Backhaus",tes(w('M49 54C40 38 40 20 50 14',3.6)+w('M51 54C60 38 60 20 50 14',3.6))],
sutura:["Fio de sutura agulhado",r(16,56,68,56,'#f4f6f6',4,'stroke="#9aa5a9" stroke-width="1"')+r(16,56,68,13,'#2f6db3',3)+tx('SUTURA 4-0',50,66.5,10,'#fff',58)+w('M26 40A24 24 0 0 1 70 26',3)+p('M26 40C20 62 44 78 56 84S72 104 54 102S34 88 48 80','none','stroke="#2a2f63" stroke-width="2"')],
cuba:["Cuba com soro",tig(M,'#b9dcea')],
campo:["Campo estéril",p('M12 30L70 18L90 92L30 110Z','#5b9bc6','stroke="#3a7299" stroke-width="1"')+p('M12 30L70 18L75 38L17 50Z','#86bbdc')+c(54,72,12,'#3a7299')],
seringa20:["Seringa para irrigar",p('M47 6h6l2 16H45z','#e7eff2',O)+r(34,22,32,66,'#eaf4f8',4,'stroke="#8299a3" stroke-width="1.2"')+r(35,48,30,39,'#c3e2ee',1)+[32,40,48,56,64,72,80].map(y=>r(34,y,11,1.2,'#4d5a60',0)).join('')+r(22,88,56,5,'#d9e3e7',2,O)+r(45,93,10,22,'#d9e3e7',1,O)+r(35,115,30,6,'#d9e3e7',2,O)],
luvas:["Luvas estéreis",p('M30 122V84L16 60Q14 52 22 54L32 66L28 22Q30 14 36 22L41 54L42 14Q47 6 51 14L52 54L57 18Q63 12 66 20L63 58L72 34Q79 30 80 40L70 84V122Z','#eee6cf','stroke="#b0a580" stroke-width="1.4"')+r(30,112,40,10,'#dfd4b4',2)],
eugenol:["Pasta com eugenol",pote('EUGENOL','#9a6a3a','#ead7b8')],
hemostat:["Hemostático (esponja)",r(18,26,64,34,'#e7eef0',4,'stroke="#9fb0b5"')+tx('HEMOSTÁTICO',50,47,10,'#4a6a75',56)+[26,54].map(x=>r(x,72,22,30,'#f3dfc4',4,'stroke="#c9ab80"')+c(x+7,82,1.8,'#d2b48a')+c(x+14,92,2.2,'#d2b48a')+c(x+15,80,1.4,'#d2b48a')).join('')],
tranex:["Ácido tranexâmico",frasco('TRANEXÂ-|MICO','#a8434f','#f6ecec')],
punch:["Punch",cil(40,48,20,74,'#e9eced',6)+[62,70,78,86,94].map(y=>r(40,y,20,2,'#a9b2b5',0)).join('')+r(42,20,16,30,M,1,O)+`<ellipse cx="50" cy="20" rx="8" ry="3.4" fill="#4f585c"/>`],
formol:["Frasco com formol 10%",cil(24,18,52,18,'#c0392f',4)+r(27,36,46,78,'#e4f1f0',6,'stroke="#86a3a3" stroke-width="1.3"')+r(28,56,44,57,'#c5e2df',5)+`<ellipse cx="50" cy="103" rx="9" ry="5" fill="#c9736b"/>`+rot('FORMOL|10%',62,30,'#fbfbf8',30,40,'#a13127')],
/* prótese */
moldeira:["Moldeiras de estoque",p(arcD,M,O)+furos+r(42,2,16,16,M,3,O)],
gral:["Gral e espátula",`<g transform="rotate(24 72 40)">${r(66,0,13,40,'#eef1f1',5,O)}${r(69,38,7,34,'#3a4146',2)}</g>`+tig('#3d9c86','#2c7564')],
alginato:["Alginato",r(18,18,64,96,'#5f8fc4',5)+r(18,18,64,96,G,5)+r(18,18,64,10,'#456f9e',3)+tx('ALGINATO',50,62,13,'#fff',56)+c(50,86,13,'#dbe8f5')+p('M42 90q8-12 16 0','none','stroke="#5f8fc4" stroke-width="4"')],
silicone:["Silicone (massa e leve)",cil(8,52,44,14,'#5a4c96',4)+cil(10,66,40,46,'#8c7cc4',5)+tx('MASSA',30,94,11,'#fff',34)+`<g transform="translate(36 6) scale(.78)">${tubo('LEVE','#4aa37f')}</g>`],
cera:["Cera",[['#c96676',8],['#dd8592',4],['#eda5ae',0]].map(a=>r(20+a[1],24+a[1],52,80,a[0],3,'stroke="#b65767" stroke-width=".8"')).join('')],
zinco:["Pasta zincoenólica",`<g transform="translate(-20 8) scale(.92)">${tubo('ZnO','#c04a4a')}</g><g transform="translate(28 8) scale(.92)">${tubo('EUG.','#e0dcd2').replace(/#fff" text-anchor/g,'#7a3a3a" text-anchor')}</g>`],
individual:["Moldeira individual",p(arcD,'#e79aa2','stroke="#b5616c" stroke-width="1.4"')+r(42,2,16,16,'#e79aa2',3,'stroke="#b5616c"')],
evidpasta:["Evidenciador de contato",seringa('EVID.','#e6e2d6').replace(/fill="#fff" text-anchor/g,'fill="#555" text-anchor')],
armacao:["Armação ou prótese",p('M16 100C16 44 32 22 50 22S84 44 84 100L70 100C70 62 62 44 50 44S30 62 30 100Z',M,O)+p('M34 104C36 70 42 58 50 58S64 70 66 104Z',M,O)+[[19,88],[21,70],[79,70],[81,88]].map(a=>r(a[0]-6,a[1]-6,12,13,'#f4ead3',4,'stroke="#b9a877"')).join('')],
escalad:["Base de prova e cera",p('M16 104C16 44 32 22 50 22S84 44 84 104Z','#e9a2ab','stroke="#b5616c" stroke-width="1.2"')+p('M24 100C24 52 36 34 50 34S76 52 76 100','none','stroke="#c2505f" stroke-width="10"')],
maxicut:["Fresa Maxicut",r(47,70,6,52,M,1,O)+p('M38 72Q32 40 50 8Q68 40 62 72Z',M,O)+p('M38 62L60 42M37 52L58 32M40 40L54 24M62 62L40 42M63 52L42 32','none','stroke="#4f585c" stroke-width="1.6"')],
raaq:["Resina acrílica",cil(12,34,38,14,'#e9e4d8',3)+cil(14,48,34,66,'#fbf3e0',5)+rot('PÓ|66',66,30,'#c96a4a',14,34)+`<g transform="translate(34 24) scale(.72)">${gotas('LÍQ.','#c96a4a','#6b3a1f')}</g>`],
duralay:["Resina Duralay e pincel",cil(12,44,38,14,'#8a1f2a',3)+cil(14,58,34,56,'#d3414e',5)+tx('DURALAY',31,90,10,'#fff',30)+`<g transform="rotate(10 74 65)">${r(71,46,6,76,'#3a5f8a',3)}${r(70,36,8,12,M,1,O)}${p('M70 36Q70 20 74 12Q78 20 78 36Z','#5a3a24')}</g>`],
bastao:["Bastão para núcleo (Pinjet)",[34,50,66].map(x=>p(`M${x-4} 118V30L${x} 10L${x+4} 30V118Z`,'#e05262','stroke="#9a2f3d" stroke-width=".8"')).join('')],
cimprov:["Cimento provisório",`<g transform="translate(-20 8) scale(.92)">${tubo('BASE','#4f9d8c')}</g><g transform="translate(28 8) scale(.92)">${tubo('CAT.','#d3a04a')}</g>`],
cimdual:["Cimento resinoso dual",p('M48 4h4l3 26H45z','#e9b93b',O)+cil(32,30,17,58,'#f1efe8',4)+cil(51,30,17,58,'#4a555b',4)+tx('DUAL',50,64,12,'#c0392f')+r(24,88,52,6,'#d9dedf',2,O)+r(38,94,6,22,'#d9dedf',1)+r(56,94,6,22,'#d9dedf',1)+r(32,116,36,6,'#d9dedf',2,O)],
cimento:["Cimento definitivo",cil(12,34,38,14,'#e9e4d8',3)+cil(14,48,34,66,'#faf8f2',5)+rot('CIM.|PÓ',66,30,'#4a6f96',14,34)+`<g transform="translate(34 24) scale(.72)">${gotas('LÍQ.','#4a6f96','#6b3a1f')}</g>`],
pino:["Pinos de fibra de vidro",[[28,'#e9c93b',.85],[50,'#c8392f',1],[72,'#3a70c0',1.15]].map(a=>p(`M${a[0]-5*a[2]} 116V60L${a[0]-2} 12H${a[0]+2}L${a[0]+5*a[2]} 60V116Z`,'#f5f0de','stroke="#b9ae88" stroke-width="1"')+r(a[0]-5*a[2],100,10*a[2],7,a[1],0)).join('')],
silano:["Silano",gotas('SILANO','#5a6fa8')],
provcoroa:["Coroa provisória",p(coroa,'#f6ecd2','stroke="#bda873" stroke-width="1.3"')+p('M34 50Q38 44 42 50','none','stroke="#fff" stroke-width="5" stroke-linecap="round"')],
fioretr:["Fio retrator",cil(26,40,48,72,'#e8ecee',8)+tx('FIO 00',50,82,12,'#444',40)+p('M50 40C46 22 66 26 62 8','none','stroke="#3a62a8" stroke-width="4" stroke-dasharray="3 1.4"')],
espessim:["Espessímetro",w('M50 56L28 22L44 8',5)+w('M50 56L72 22L56 8',5)+w('M50 56L34 118',6)+w('M50 56L66 118',6)+p('M32 108Q50 116 68 108L70 118Q50 127 30 118Z',M,O)+c(50,56,5,M,O)],
espelhomao:["Espelho de mão",r(44,74,12,50,'#c4674a',6)+c(50,42,34,'#c4674a')+c(50,42,28,'url(#bVd)')+p('M34 50L58 22','none','stroke="#fff" stroke-width="5" opacity=".75" stroke-linecap="round"')],
/* odontopediatria */
acetato:["Coroas de acetato",p(coroa,'#dcf0f7','stroke="#7fabbd" stroke-width="1.6" opacity=".92"')+p('M36 52Q40 46 44 52L42 76','none','stroke="#fff" stroke-width="5" stroke-linecap="round"')],
coroaaco:["Coroas de aço",p(coroa,M,O)+p('M36 52Q40 46 44 52L42 76','none','stroke="#fff" stroke-width="4" stroke-linecap="round"')],
selante:["Selante",seringa('SELANTE','#d98a2c','M48 18L45 4L48 3L54 30H46Z')],
abridor:["Abridor de boca",p('M14 44H86L74 96H26Z','#5a93b8','stroke="#356885" stroke-width="1.4"')+[30,42,54,66].map(x=>r(x,44,5,52,'#7fb2d2',1)).join('')+p('M80 92C92 104 84 116 70 120','none','stroke="#fff" stroke-width="3"')],
/* trauma */
fioconten:["Fio para contenção",`<g fill="none" stroke="#5f686c" stroke-width="4">${c(50,64,30,'none')}</g><circle cx="50" cy="64" r="30" fill="none" stroke="#dbe1e4" stroke-width="2.4"/><circle cx="50" cy="64" r="22" fill="none" stroke="#7b8589" stroke-width="3"/><circle cx="50" cy="64" r="22" fill="none" stroke="#e8edef" stroke-width="1.6"/>`+w('M80 64C84 40 92 30 86 14',2.6)],
};

/* ---------- bandejas ---------- */
const EX='espelho sonda pinca',AN='topico carpule agulha tubete',ISO='lencol perfurador portagrampo grampo arco fio tesoura';
const ANG={"Anestesia":'espelho pinca topico carpule agulha tubete gaze sugador'};
const RAD="Radiografia";
const RESINA={"Exame":EX+' sugador',"Anestesia":AN,"Isolamento absoluto":ISO,"Preparo":'alta baixa brocas colher clorex',"Adesão":'acido adesivo microbrush bolinha foto',"Restauração":'escala resina espatula condensador',"Ajuste e acabamento":'carbono finas lixas',"+Classe II":'matriz cunha',"+Cavidade profunda":'hidroxido aplicahid civ espcimento'};
const ACESSO='alta baixa endoz colher sondaendo';
const URG={"Exame":EX+' frio filme sugador',"Anestesia":AN,"Isolamento absoluto":ISO,"Abertura":ACESSO,"Hemostasia e curativo":'irrigacao soro naocl bolinha otosporin hidropa',"Selamento":'provis espatula carbono'};
const DREN={"Exame":EX+' frio filme sugador',"Anestesia":AN,"Isolamento absoluto":ISO,"Drenagem pelo canal":ACESSO+' limask irrigacao naocl',"Curativo":'hidropa bolinha provis',"+Drenagem por incisão":'lamina11 hemost seringa20 soro gaze'};
const CIR={"Campo e antissepsia":'luvas campo clorex',"Exame e anestesia":'espelho sonda pinca carpule agulha tubete',"Incisão e retalho":'bisturi molt minnesota'};
const SUT='portaag sutura adson tesoura gaze';
const PERCIR={...CIR,"Raspagem a céu aberto":'sondaperio gracey ultra',"Irrigação":'seringa20 soro sugcir',"Sutura":SUT};
const MOLD={"Moldagem":'moldeira cera alginato gral',"Limpeza":'espelho sugador gaze naocl'};
const KITS={
/* dentística */
"proc-dent-exame":{"Exame":EX,"Secar e limpar":'rolete gaze fio sugador',"Registro":'ficha filme posicionador'},
"proc-dent-protocolo":{"Exame":EX+' sugador',"Profilaxia":'baixa robinson pomes clorex',"Anestesia":AN,"Isolamento absoluto":ISO,"Preparo":'alta brocas colher',"Adesão":'acido adesivo microbrush bolinha foto',"Restauração":'escala resina espatula condensador',"Ajuste e acabamento":'carbono finas lixas',"+Classe II":'matriz cunha',"+Cavidade profunda":'hidroxido aplicahid civ espcimento'},
"proc-dent-isolamento":{"Isolamento absoluto":ISO+' vaselina',"Apoio":'espelho sonda pinca espatula sugador',"Para anestesiar":AN},
"proc-dent-adesao":{"Isolamento":ISO+' sugador',"Limpeza":'robinson pomes clorex',"Adesão":'acido adesivo microbrush bolinha foto oculos',"+Convencional de 3 passos ou autocondicionante":'primer'},
"proc-dent-protecao":{"Exame e remoção da cárie":EX+' colher baixa brocas',"Isolamento absoluto":ISO+' sugador',"Proteção":'soro bolinha hidroxido aplicahid civ espcimento',"Adesão":'acido adesivo microbrush foto',"+Exposição pulpar":'hidropa dappen mta'},
"proc-dent-resina":RESINA,
"proc-dent-classe4":{"Exame":EX+' sugador',"Anestesia":AN,"Isolamento absoluto":ISO,"Preparo":'alta brocas colher',"Adesão":'acido adesivo microbrush bolinha foto',"Estratificação":'escala guia poliester resina espatula',"Acabamento e polimento":'carbono finas lixas discos borrachas feltro'},
"proc-dent-civ":{"Exame":EX+' sugador',"Limpeza da cavidade":'colher clorex rolete',"Condicionamento":'poliacri microbrush bolinha',"Ionômero":'civ espcimento centrix espatula condensador',"Proteção e ajuste":'vaselina carbono',"+Proteger com adesivo":'adesivo foto'},
"proc-dent-acabamento":{"Exame":EX+' sugador',"Ajuste":'carbono',"Acabamento":'alta finas lixas discos',"Polimento":'baixa borrachas feltro'},
"proc-dent-clareamento":{"Exame":EX+' sugador',"Profilaxia e cor":'baixa robinson pomes escala',"Consultório":'afastador barreira foto gelclar microbrush oculos gaze dessens',"Caseiro":'moldeira alginato gral placa gelcas',"+Interno (dente desvitalizado)":'lencol grampo arco civ provis'},
"proc-dent-lcnc":{"Exame":EX+' sondaperio sugador',"Campo seco":'rolete afastador bolinha',"Dessensibilizar":'robinson pomes baixa dessens verniz microbrush',"+Restaurar":'escala acido adesivo foto resina espatula fioretr'},
/* endodontia */
"proc-endo-ficha":{"Exame":EX+' sondaperio',"Testes":'frio bolinha guta lamparina',"Campo seco":'rolete gaze sugador',"Registro":'filme posicionador ficha'},
"proc-endo-pulpites-reversivel":{"Exame":EX+' frio filme sugador',"Anestesia":AN,"Isolamento absoluto":ISO,"Remoção da cárie":'alta baixa brocas colher',"Capeamento":'soro bolinha hidropa hidroxido aplicahid civ espcimento',"Restauração":'acido adesivo microbrush resina espatula foto carbono',"+Biocerâmico":'mta'},
"proc-endo-pulpites-sintomatica":URG,"proc-endo-urgencia":URG,"proc-emerod-pulp":URG,
"proc-endo-periapice-aaa":DREN,"proc-emerod-abs":DREN,
"proc-endo-abertura":{"Exame":EX+' filme sugador',"Anestesia":AN,"Isolamento absoluto":ISO,"Abertura":ACESSO,"Irrigação":'irrigacao naocl clorex',"Selamento":'bolinha provis espatula'},
"proc-endo-passos":{"Exame":EX+' filme sugador',"Anestesia":'clorex '+AN,"Isolamento absoluto":ISO,"Abertura":ACESSO,"Odontometria e preparo":'limask limah tamborel regua gates',"Irrigação":'irrigacao naocl edta',"Obturação":'papel guta espacador cimendo espcimento paiva lamparina',"Selamento":'bolinha provis',"+Mais de uma sessão":'hidropa lentulo',"+Se tiver":'localiz'},
"proc-endo-medicacao":{"Exame":EX+' sugador',"Isolamento absoluto":ISO,"Limpar e secar o canal":'irrigacao naocl edta papel',"Medicação":'hidropa soro espcimento limask lentulo',"Selamento":'bolinha provis espatula',"+Necrose":'pmcc glicerina formo'},
"proc-endo-obturacao":{"Exame":EX+' filme sugador',"Isolamento absoluto":ISO,"Irrigação final":'irrigacao naocl edta limask papel',"Cone e cimento":'guta regua cimendo espcimento',"Condensação lateral":'espacador paiva lamparina',"Selamento":'bolinha provis espatula'},
"proc-endo-retrat":{"Exame":EX+' filme sugador',"Anestesia":AN,"Isolamento absoluto":ISO,"Remover a restauração":'alta endoz sondaendo',"Remover a guta":'paiva lamparina baixa gates limask limah',"Irrigação e medida":'irrigacao naocl edta regua papel',"Medicação e selamento":'hidropa bolinha provis',"+Guta que não sai":'eucal',"+Coroa ou pino":'ultra'},
/* periodontia */
"proc-perio-exame":{"Exame periodontal":'espelho sondaperio nabers sonda pinca',"Índice de placa":'evid microbrush',"Apoio":'gaze sugador ficha filme'},
"proc-perio-descont":{"Exame":EX+' sugador',"Evidenciar e orientar":'evid microbrush escova fio espelhomao',"Raspar":'gracey ultra',"Polir":'baixa robinson taca profil dappen',"Flúor":'rolete moldflu flugel'},
"proc-perio-rasub":{"Exame periodontal":'espelho sonda pinca sondaperio nabers',"Anestesia":AN,"Raspagem":'gracey pedra ultra',"Irrigação e hemostasia":'seringa20 soro cuba gaze sugador',"+Cálculo supragengival grosseiro":'foice'},
"proc-perio-passos":{"Exame periodontal":'espelho sonda pinca sondaperio nabers',"Biofilme":'evid escova fio',"Anestesia":AN,"Raspagem":'foice gracey ultra pedra',"Irrigação e polimento":'seringa20 soro gaze sugador baixa taca profil'},
"proc-perio-cirurgias":{...PERCIR,"+Osteotomia (aumento de coroa)":'alta esferica limaosso'},
"proc-perio-plastica":{...PERCIR,"+Área doadora no palato":'hemostat'},
/* cirurgia */
"proc-exo-paramentacao":{"Campo e antissepsia":'luvas campo backhaus clorex cuba pinca gaze',"Anestesia":'carpule agulha tubete',"Incisão e retalho":'bisturi molt minnesota',"Extração":'alavanca forceps',"Alvéolo":'lucas limaosso goiva seringa20 soro sugcir',"Sutura":'portaag sutura adson tesoura'},
"proc-exo-alveolar":{"Campo e antissepsia":'luvas campo clorex',"Exame e anestesia":EX+' '+AN,"Extração":'sindes alavanca forceps',"Alvéolo":'lucas seringa20 soro sugcir',"Sutura":SUT,"+Osso irregular":'limaosso goiva'},
"proc-exo-cirurgica":{...CIR,"Osso e odontossecção":'alta esferica zekrya seringa20 soro sugcir',"Extração":'alavanca forceps',"Alvéolo":'lucas limaosso goiva',"Sutura":SUT},
"proc-exo-raizes":{"Campo e antissepsia":'luvas campo clorex',"Exame e anestesia":EX+' '+AN,"Raiz":'sindes apical alavanca forceps limah',"Alvéolo":'lucas seringa20 soro sugcir',"Sutura":SUT,"+Técnica aberta":'bisturi molt minnesota alta esferica goiva'},
"proc-exo-incisoes":{...CIR,"Hemostasia e irrigação":'hemost seringa20 soro sugcir',"Sutura":SUT},
/* prótese */
"proc-prot-pprg-moldagem":{...MOLD,"+Extremo livre (funcional)":'individual zinco silicone espcimento lamparina'},
"proc-prot-pprg-prova":{"Exame":EX+' sugador',"Prova":'armacao evidpasta microbrush',"Ajuste":'baixa alta brocas espessim carbono gaze'},
"proc-prot-pprg-instalacao":{"Exame":EX+' sugador',"Registro e cor":'escalad cera lamparina espatula escala',"Instalação":'armacao zinco evidpasta espcimento',"Ajuste":'carbono baixa maxicut borrachas',"Orientação":'espelhomao escova'},
"proc-prot-fixag-fixa":{"Exame":EX+' sondaperio sugador',"Anestesia":AN,"Preparo":'guia silicone alta brocas finas matriz',"Margem gengival":'fioretr espatula',"Provisório":'raaq dappen vaselina cimprov carbono'},
"proc-prot-fixag-preparo":{"Exame":EX+' sondaperio sugador',"Anestesia":AN,"Preparo":'guia alta brocas finas matriz',"Conferir":'espessim',"Margem gengival":'fioretr espatula'},
"proc-prot-fixag-provisorio":{"Exame":EX+' sugador',"Molde prévio":'moldeira alginato gral silicone',"Resina":'raaq dappen espcimento vaselina',"Acabamento":'baixa maxicut discos borrachas espessim',"Cimentação":'cimprov carbono fio',"+Outras técnicas":'acetato provcoroa'},
"proc-prot-fixag-raaq":{"Exame":EX+' sugador',"Molde prévio":'moldeira alginato gral silicone',"Resina":'raaq dappen espcimento vaselina',"Acabamento":'baixa maxicut discos borrachas espessim',"Cimentação":'cimprov carbono fio'},
"proc-prot-fixag-nucleo":{"Exame":EX+' filme sugador',"Desobturação":'paiva lamparina baixa gates regua',"Modelagem":'vaselina bastao duralay dappen papel',"Preparo":'alta brocas',"Prova e cimentação":'evidpasta cimento espcimento carbono',"Selar entre consultas":'bolinha provis'},
"proc-prot-fixag-pino":{"Exame":EX+' filme sugador',"Isolamento absoluto":ISO,"Desobturação":'baixa gates regua pino',"Limpar pino e canal":'peroxido silano irrigacao soro papel',"Adesão e cimentação":'acido adesivo microbrush cimdual foto',"Núcleo":'resina espatula alta brocas'},
/* emergências */
"proc-emerod-peri":{"Exame":EX+' filme sugador',"Irrigação":'seringa20 soro clorex cuba gaze',"Remover tecido solto":'gracey',"+Dor à manipulação":AN},
"proc-emerod-alv":{"Exame":EX+' filme sugador',"Anestesia":AN,"Limpeza do alvéolo":'seringa20 soro cuba lucas gaze',"Curativo":'eugenol'},
"proc-emerod-hem":{"Exame":EX+' sugcir',"Compressão":'gaze soro cuba',"Anestesia":AN,"Sutura":'portaag sutura adson tesoura',"+Se não parar":'hemostat tranex hemost'},
"proc-emerod-trauma":{"Exame":EX+' filme frio sugador',"Anestesia":AN,"Limpeza":'soro seringa20 gaze',"Contenção":'fioconten acido adesivo microbrush resina espatula foto carbono',"+Corte em tecido mole":'portaag sutura adson tesoura'},
/* anestesia */
"ped-anestinf":{"Anestesia":'espelho pinca topico carpule agulha tubete',"Apoio":'gaze rolete sugador abridor'},
/* odontopediatria */
"ped-pulpar-pulpotomia":{"Exame":EX+' filme sugador',"Anestesia":AN,"Isolamento absoluto":ISO,"Acesso":'alta baixa endoz colher',"Hemostasia":'soro irrigacao bolinha',"Medicação":'hidropa dappen hidroxido aplicahid',"Restauração":'civ espcimento espatula carbono',"+Outros agentes":'mta formo'},
"ped-pulpar-pulpectomia":{"Exame":EX+' filme sugador',"Anestesia":AN,"Isolamento absoluto":ISO+' clorex',"Acesso":'alta baixa endoz sondaendo',"Instrumentação":'limask tamborel regua',"Irrigação":'irrigacao naocl edta papel',"Obturação":'hidropa zoe iodo espcimento lentulo bolinha',"Restauração":'civ espatula carbono',"+Sem tempo de instrumentar":'otosporin pmcc'},
"ped-restaur-civ":{"Exame":EX+' filme sugador',"Anestesia":AN,"Isolamento absoluto":ISO,"Remoção da cárie":'colher baixa brocas',"Ionômero":'poliacri civ espcimento centrix condensador vaselina',"Ajuste":'carbono',"+Classe II":'matriz cunha',"+Cavidade profunda":'hidroxido aplicahid',"+Se usar resina":'acido adesivo microbrush resina espatula foto'},
"ped-restaur-art":{"Exame":EX,"Isolamento relativo":'rolete bolinha gaze',"Remoção da cárie":'colher',"Ionômero":'poliacri microbrush civ espcimento espatula condensador vaselina',"Ajuste":'carbono hollen'},
"ped-restaur-selante":{"Exame":EX+' sugador',"Profilaxia":'baixa robinson pomes',"Isolamento absoluto":ISO,"Selante resinoso":'acido selante foto bolinha',"Checar":'carbono',"+Selante ionomérico":'rolete poliacri civ espcimento vaselina'},
"ped-restaur-acetato":{"Exame":EX+' sugador',"Anestesia":AN,"Isolamento absoluto":ISO,"Remoção da cárie":'colher baixa brocas',"Coroa":'acetato',"Adesão e resina":'acido adesivo microbrush escala resina espatula foto',"Acabamento":'carbono finas discos lixas'},
"ped-restaur-coroas":{"Exame":EX+' sugador',"Coroa de aço":'coroaaco espessim',"Cimentação":'civ espcimento rolete gaze fio carbono',"+Com preparo":AN+' alta brocas',"+Pino intrarradicular":'pino'},
"ped-exodec-tecnica":{"Exame e anestesia":EX+' '+AN,"Extração":'sindes alavanca forceps',"Irrigação e hemostasia":'seringa20 soro sugcir gaze',"+Lesão no alvéolo":'lucas',"+Perda precoce (suturar)":'portaag sutura adson tesoura'},
"ped-exodec-odontossec":{"Exame e anestesia":EX+' '+AN,"Odontossecção":'alta zekrya seringa20 soro sugcir',"Extração":'sindes alavanca forceps',"Sutura":SUT,"+Anquilose":'bisturi molt esferica'},
"ped-exodec-ulectomia":{"Exame e anestesia":EX+' '+AN,"Remoção do tecido":'bisturi sindes adson tesoura',"Hemostasia":'soro gaze sugador'},
"ped-prevencao-fluor":{"Exame":EX+' sugador',"Profilaxia":'baixa robinson profil',"Isolamento relativo":'rolete gaze',"Flúor em gel":'moldflu flugel',"+Quem não sabe cuspir":'verniz microbrush'},
/* lesões e radiologia */
"lesoes-biopsia":{"Campo e antissepsia":'luvas campo clorex',"Exame e anestesia":'espelho pinca carpule agulha tubete',"Remoção da peça":'bisturi adson tesoura',"Hemostasia":'gaze soro sugcir',"Sutura":'portaag sutura',"Envio":'formol ficha',"+Biópsia por punção":'punch'},
};
/* técnicas anestésicas: a mesma bandeja, com a agulha de cada uma */
const TEC={supra:'curta',asp:'curta',asm:'curta',asa:'longa',naso:'curta',palmaior:'curta',nai:'longa',lingual:'longa',bucal:'longa',mentoniano:'curta',gowgates:'longa',akinosi:'longa'};

/* ---------- montagem ---------- */
const DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="bMt"><stop offset="0" stop-color="#858e92"/><stop offset=".22" stop-color="#f4f7f8"/><stop offset=".5" stop-color="#b9c2c6"/><stop offset=".74" stop-color="#e6ebed"/><stop offset="1" stop-color="#737c80"/></linearGradient><linearGradient id="bGl"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset=".25" stop-color="#fff" stop-opacity=".42"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient><linearGradient id="bVd" x2="1" y2="1"><stop offset="0" stop-color="#f3fafc"/><stop offset=".5" stop-color="#b4cbd4"/><stop offset="1" stop-color="#e4eff3"/></linearGradient><pattern id="bKn" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H3M0 0V3" stroke="#4f585c" stroke-width=".8" opacity=".6"/></pattern><pattern id="bGz" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0H5M0 0V5" stroke="#d2cec2" stroke-width=".9"/></pattern></defs></svg>';
const KIT=new Set(["Exame","Anestesia","Isolamento absoluto","Isolamento","Exame e anestesia","Campo e antissepsia","Exame periodontal"]);
const desenho=id=>{const i=ITENS[id];if(!i)throw Error('item sem desenho: '+id);return `<svg viewBox="${i[2]?i[2]==='xl'?'0 0 270 120':'0 0 130 110':'0 0 100 130'}" aria-hidden="true">${i[1]}</svg>`};
const item=(x,nome)=>{const [id,n]=x.split('=');return `<li${ITENS[id]&&ITENS[id][2]?` class="${ITENS[id][2]}"`:''}>${desenho(id)}<span>${n?n.replace(/_/g,' '):nome||ITENS[id][0]}</span></li>`};
const quadro=q=>`<figure class="bdj qd" aria-label="${q.t}"><figcaption><b>${q.t}</b>${q.s?`<span>${q.s}</span>`:''}</figcaption><div class="tray">${Object.entries(q.g).map(([g,l])=>`<section><h3>${g}</h3><ul>${l.trim().split(/\s+/).map(i=>item(i)).join('')}</ul></section>`).join('')}</div></figure>`;
const html=chave=>{
 const nome={};let k=KITS[chave];const t=chave.match(/^anest-tecnicas-(?:.*-)?(\w+)$/);
 if(!k&&t&&TEC[t[1]]){k=ANG;nome.agulha='Agulha '+TEC[t[1]]}
 const Q=BANDEJAS.QUADROS[chave],qd=Q?[].concat(Q).map(quadro).join(''):'';if(!k)return qd&&DEFS+qd;
 const vistos=new Set(),sim=[],se=[];
 const grupos=Object.entries(k).map(([g,l])=>[g,l.trim().split(/\s+/).filter(i=>i[0]==='!'||!vistos.has(i)&&vistos.add(i)).map(i=>i.replace('!',''))]).filter(g=>g[1].length);
 const cheia=vistos.size>18;   /* bandeja grande: os kits de sempre viram um quadro menor */
 for(const [g,ids] of grupos){const op=g[0]==='+',t=`<h3>${op?g.slice(1):g}</h3>`;
  if(cheia&&KIT.has(g)&&ids.length>2)sim.push(`<section class="kit">${t}<div>${ids.map(i=>desenho(i)).join('')}</div><p>${ids.map((i,n)=>{const x=nome[i]||ITENS[i][0];return n&&!/^(Adson|Molt|Minnesota)/.test(x)?x[0].toLowerCase()+x.slice(1):x}).join(', ')}</p></section>`);
  else (op?se:sim).push(`<section${op?' class="op"':''}>${t}<ul>${ids.map(i=>item(i,nome[i])).join('')}</ul></section>`)}
 return `${DEFS}<figure class="bdj" aria-label="Bandeja do procedimento"><figcaption><b>Bandeja</b><span>O que separar antes de começar</span></figcaption><div class="tray">${sim.join('')}</div>${se.length?`<p class="sq">Só se o caso pedir</p><div class="tray ex">${se.join('')}</div>`:''}</figure>`+qd};
return {ITENS,KITS,TEC,html,QUADROS:{},_:{M,K,G,O,w,r,c,p,tx,cil,rot,frasco,gotas,pote,seringa,tubo,ali,um,duplo,peca,colh,folha,cab,dente,arcD,furos,EX,AN,ISO,ACESSO,KIT}};
})();
