/* Quadros de imagens das páginas sem procedimento (prótese, ortodontia...) e bandejas complementares.
   Usa as peças de desenho de bandejas.js. Desenho largo: viewBox 0 0 130 110. */
(()=>{
const {M,K,G,O,w,r,c,p,tx,cil,rot,frasco,gotas,pote,seringa,tubo,ali,um,peca,arcD,cab,folha,dente,EX,AN,ISO,ACESSO}=BANDEJAS._;
const I=BANDEJAS.ITENS,T=BANDEJAS.KITS,Q=BANDEJAS.QUADROS;
const N=(id,nome,d)=>I[id]=[nome,d],W=(id,nome,d)=>I[id]=[nome,d,'w'];
const DT='#f6ecd4',DS='#b9a273',GE='#e59a98',AC='#e8848f',GS='#efe3bd';
const lin=(d,s,l,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const seta=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">${lin('M-10 0H8M2 -5L8 0L2 5','#c0392f',2.6)}</g>`;

/* ---------- arcadas vistas por oclusal ---------- */
const CR='M20 90C20 48 34 15 65 15S110 48 110 90';
const PERM=[10.5,8.5,9,9,9,14,13],DEC=[8.5,7.5,8.5,11,13];
const pos=(ws,vao,a,b)=>{const R=[];let th=0,x0=0,y0=-b,s=0,alvo=0;const at=d=>{while(s<d&&th<1.62){th+=.004;const x=a*Math.sin(th),y=-b*Math.cos(th);s+=Math.hypot(x-x0,y-y0);x0=x;y0=y}return[x0,y0,Math.atan2(b*Math.sin(th),a*Math.cos(th))*180/Math.PI]};
 ws.forEach((W0,i)=>{alvo+=(vao[i]||0)+W0/2;R.push([...at(alvo),W0]);alvo+=W0/2});return R};
const dentes=(falta,{ws=PERM,vao={},a=42,b=74,cy=91,cor=DT,st=DS}={})=>{let h='';pos(ws,vao,a,b).forEach(([x,y,t,l],i)=>['d','e'].forEach(l2=>{if(falta.includes(l2+(i+1)))return;const s=l2==='d'?1:-1,m=ws.length-i<=2,al=i<2?6.4:i===2?8:m?12.5:10.5;
 h+=`<g transform="translate(${65+s*x} ${cy+y}) rotate(${s*t})">${r(-l/2+.4,-al/2,l-.8,al,cor,m?3.6:3.2,`stroke="${st}" stroke-width=".9"`)}${i>2?lin(`M${-l*.24} 0H${l*.24}${m?`M0 ${-al*.24}V${al*.24}`:''}`,st,1):''}</g>`}));return h};
const boca=(sup,falta='',meio='',por='')=>(sup?p(CR+'Z','#f2c3be'):p('M36 92C36 62 46 42 65 42S94 62 94 92Z','#cf7f7f'))+lin(CR,GE,19)+meio+dentes(falta)+por;
const mold=(borda,massa,marcas='',cabo=M)=>r(56,-1,18,14,cabo,3,O)+lin(CR,'#5f686c',31)+lin(CR,'#cfd6d9',28.5)+(borda?lin(CR,borda,27):'')+(massa?lin(CR,massa,20):'')+marcas;
const E67='d6 d7 e6 e7';
W('kI','Classe I: extremo livre dos dois lados',boca(1,E67));
W('kII','Classe II: extremo livre de um lado',boca(1,'d6 d7'));
W('kIII','Classe III: espaço entre dentes',boca(1,'d5 d6'));
W('kIV','Classe IV: anterior, cruza a linha média',boca(1,'d1 d2 e1 e2'));
/* conectores */
const met=(d,e='')=>p(d,'#c5cdd1',`stroke="#5f686c" stroke-width="1.2" ${e}`);
W('cPal','Barra palatina simples',boca(1,'d5 d6',met('M29 58Q65 48 101 58L103 74Q65 64 27 74Z')));
W('cDup','Barra dupla (anteroposterior)',boca(1,E67,met('M30 88C31 58 42 32 65 32S99 58 100 88ZM42 77H88C87 60 79 44 65 44S43 60 42 77Z','fill-rule="evenodd"')));
W('cU','Em U (ferradura)',boca(1,'d1 d2 e1 e2',lin('M33 82C34 54 46 31 65 31S96 54 97 82','#5f686c',16)+lin('M33 82C34 54 46 31 65 31S96 54 97 82','#c5cdd1',13.6)));
W('cTot','Placa total',boca(1,E67+' d5 e5',met('M25 92C25 54 40 25 65 25S105 54 105 92Q65 84 25 92Z')));
const LB='M37 86C38 60 48 38 65 38S92 60 93 86',LK='M31 82C32 52 44 27 65 27S98 52 99 82';
W('cLin','Barra lingual',boca(0,E67,'',w(LB,6)));
W('cLinD','Barra lingual dupla (Kennedy)',boca(0,E67,'',w(LB,6)+w(LK,3)));
W('cPla','Placa lingual',boca(0,E67,'',lin('M35 84C36 56 46 32 65 32S94 56 95 84','#5f686c',13)+lin('M35 84C36 56 46 32 65 32S94 56 95 84','#c5cdd1',10.8)));
W('ppr','PPR no arco',boca(1,'d5 d6 e6 e7',met('M29 56Q65 46 101 56L103 74Q65 64 27 74Z'),lin('M23 88C22 78 23 70 25 63',AC,17)+lin('M106 74C105 66 103 58 101 51',AC,15)+dentes('d1 d2 d3 d4 d7 e1 e2 e3 e4 e5')));
/* moldagens */
W('mProva','1. Provar a moldeira: 3 a 4 mm de folga',`<g>${mold('','')}</g>`+lin(CR,GE,17)+dentes(''));
W('mCera','2. Cera utilidade na borda',r(56,-1,18,14,M,3,O)+lin(CR,'#c96676',33)+lin(CR,'#eda5ae',30)+lin(CR,'#cfd6d9',24)+pos([14,14,14,14,14],{},42,74).flatMap(([x,y])=>[1,-1].map(s=>c(65+s*x,91+y,2.2,'#4f585c'))).join(''));
W('mAlg','3. Alginato na moldeira',mold('','#8fb7dd',lin('M24 78C27 48 40 22 65 22','#d5e6f6',4,'opacity=".8"')));
W('mMolde','4. Molde: sem bolha e sem rasgo',mold('','#8fb7dd',dentes('',{cor:'#5b88b5',st:'#416a94'})));
W('mDesinf','5. Lavar e borrifar hipoclorito 1%',`<g transform="translate(-1 20) scale(.75)">${mold('','#8fb7dd',dentes('',{cor:'#5b88b5',st:'#416a94'}))}</g>`+cil(100,34,24,50,'#c98a1f',5)+r(106,18,12,17,'#f1f1ee',2,O)+r(96,12,24,9,'#3d4a52',3)+tx('1%',112,64,11)+[[90,10],[84,16],[90,20],[80,8]].map(a=>c(a[0],a[1],1.9,'#6fb0d8')).join(''));
W('mGesso','6. Vazar e separar após 45 min',p('M12 100V60C16 20 40 4 65 4S114 20 118 60V100Z','#e3d3a0','stroke="#b59f63" stroke-width="1.2"')+p('M36 100C36 62 46 42 65 42S94 62 94 100Z','#d3c08a')+dentes('',{cor:GS,st:'#a8935a'}));
W('mMassa','Silicone: massa',mold('','#8c7cc4',dentes('',{cor:'#6d5da8',st:'#54478a'})));
W('mLeve','Silicone: massa e leve',mold('','#8c7cc4',lin(CR,'#59b58d',13)+dentes('',{cor:'#3f9470',st:'#2f7257'})));
const MI=(b,m)=>r(56,-1,18,14,AC,3,'stroke="#b5616c"')+lin(CR,'#b5616c',31)+lin(CR,AC,28.5)+(b?lin(CR,b,28.5)+lin(CR,AC,21):'')+m;
W('mInd','1. Moldeira individual',MI('',lin(CR,'#f3b3ba',12)));
W('mGod','2. Godiva na borda (selado periférico)',MI('#7a4a2e',lin(CR,'#f3b3ba',12)));
W('mZinc','3. Pasta zincoenólica ou elastômero',MI('#7a4a2e',lin(CR,'#f0e6d8',19)+lin('M24 78C27 48 40 22 65 22','#fff',4)));
W('mModel','Modelo de estudo delineado',p('M12 100V60C16 20 40 4 65 4S114 20 118 60V100Z','#e3d3a0','stroke="#b59f63" stroke-width="1.2"')+p('M36 100C36 62 46 42 65 42S94 62 94 100Z','#d3c08a')+dentes(E67,{cor:GS,st:'#a8935a'})+lin('M29 66Q65 56 101 66M29 80Q65 70 101 80','#c0392f',2.4));

/* ---------- dente de lado: grampos ---------- */
const CRO='M38 26C44 14 55 23 65 19S88 14 92 26C101 44 93 64 86 84H44C37 64 29 44 38 26Z';
const lado=(m,eq=1)=>p(CRO,DT,`stroke="${DS}" stroke-width="1.3"`)+p('M46 30Q52 24 56 32L52 58','none','stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"')+p('M0 82Q30 74 46 80Q65 88 84 80Q100 74 130 82V110H0Z',GE)+(eq?lin('M32 50Q65 60 98 50','#8a7a55',1.4,'stroke-dasharray="3 3"'):'')+m;
W('gAk','Circunferencial (Akers)',lado(w('M97 20V80',5)+w('M97 34C88 44 62 46 40 66',5)+p('M80 14H100V24H84Z',M,O)));
const par=(x)=>`<g transform="translate(${x} 18) scale(.72)">${p(CRO,DT,`stroke="${DS}" stroke-width="1.5"`)}</g>`;
W('gGem','Geminado',par(-6)+par(42)+p('M0 82Q30 76 65 82T130 82V110H0Z',GE)+w('M65 26V80',5)+w('M65 40C54 46 42 50 28 64',4.4)+w('M65 40C76 46 88 50 102 64',4.4)+p('M54 28H76V36H54Z',M,O));
W('gMDL','MDL (anteriores)',p('M44 88C38 60 40 26 48 14Q65 8 82 14C90 26 92 60 86 88Z',DT,`stroke="${DS}" stroke-width="1.3"`)+p('M0 86Q40 76 65 88Q90 76 130 86V110H0Z',GE)+p('M41 62C40 44 42 34 46 30L52 44Q65 58 78 44L84 30C88 34 90 44 89 62Q65 84 41 62Z',M,O)+w('M65 72V104',6));
W('gMeio','Meio a meio (vista oclusal)',c(65,54,29,DT,`stroke="${DS}" stroke-width="1.4"`)+lin('M65 40V68M56 54H74',DS,2)+w('M104 54H92C92 34 78 20 58 22',5)+w('M26 54H38C38 74 52 88 72 86',5));
W('gT','Barra em T (Roach)',lado(w('M65 108V68',5)+w('M48 66Q65 72 82 66',5.4)));
W('gI','Barra em I',lado(w('M65 108V62',5.4)));
W('gRPI','RPI: apoio mesial, placa e barra I',lado(w('M65 108V62',5.4)+p('M26 12H52V21H36V74H28Z',M,O)+p('M91 34L99 34L93 76H86Z',M,O)));
W('gPart','Partes: apoio, retenção, oposição',lado(w('M97 26V104',5.4)+lin('M97 34C88 44 62 46 40 66','#5f686c',7)+lin('M97 34C88 44 62 46 40 66','#e0a23a',5)+lin('M97 34C80 34 58 30 36 38','#5f686c',6,'opacity=".9"')+lin('M97 34C80 34 58 30 36 38','#5e9fc9',4)+p('M78 13H101V25H83Z','#c0392f',O)+tx('apoio',58,11,10,'#c0392f')+tx('retenção',29,78,10,'#8a5b10')+tx('oposição',25,31,10,'#2a6a94')));
const nicho=(m)=>`<g transform="translate(-4 14) scale(.8)">${p(CRO,DT,`stroke="${DS}" stroke-width="1.4"`)}${m}</g>`+p('M0 82Q30 74 50 82Q70 86 86 80H130V110H0Z',GE);
W('nDento','Dentossuportada: nicho junto ao espaço',nicho(p('M74 12H96V28Q82 30 74 18Z','#c0392f'))+tx('espaço',104,66,11,'#7a4038'));
W('nLivre','Extremo livre: nicho longe do espaço',nicho(p('M34 12H56Q50 30 34 28Z','#c0392f'))+tx('espaço',104,66,11,'#7a4038'));
/* suporte */
const reb=p('M0 74Q65 66 130 74V110H0Z',GE),pil=x=>`<g transform="translate(${x} 34)">${p('M2 40L6 72H20L24 40Z','#e6d6ae',`stroke="${DS}"`)}${p('M1 4Q13 -4 25 4Q30 24 24 42H2Q-4 24 1 4Z',DT,`stroke="${DS}" stroke-width="1.2"`)}</g>`;
const sela=(x,l)=>p(`M${x} 58H${x+l}V74Q${x+l/2} 69 ${x} 74Z`,AC,'stroke="#b5616c"')+Array.from({length:Math.round(l/19)},(_,i)=>r(x+2+i*19,36,17,25,DT,5,`stroke="${DS}"`)).join('');
W('sDento','Dentossuportada',reb+pil(4)+pil(100)+sela(36,59)+seta(17,18,90)+seta(113,18,90));
W('sMisto','Dentomucossuportada',reb+pil(4)+sela(36,78)+seta(17,18,90)+seta(76,18,90));
W('sMuco','Mucossuportada',reb+sela(8,114)+seta(30,18,90)+seta(65,18,90)+seta(100,18,90));
/* delineamento */
N('delin','Delineador',r(14,112,72,10,M,3,O)+r(22,8,7,106,M,2,O)+r(22,12,50,7,M,3,O)+r(62,8,9,34,M,2,O)+w('M66.5 42V64',3)+p('M46 94H88L82 76H52Z','#e3d3a0','stroke="#b59f63"')+r(56,64,8,13,GS,3,'stroke="#a8935a"')+r(68,64,9,13,GS,3,'stroke="#a8935a"')+r(42,94,50,8,'#4f585c',2)+c(67,107,5,M,O));
N('calib','Calibradores 0,25, 0,50 e 0,75 mm',[[24,2,'25'],[50,4,'50'],[76,6,'75']].map(a=>r(a[0]-3,14,6,76,M,2,O)+p(`M${a[0]-3-a[1]*1.3} 88H${a[0]+3+a[1]*1.3}V95H${a[0]-3-a[1]*1.3}Z`,M,O)+tx('0,'+a[2],a[0],112,11,'#33393d')).join(''));
W('dEq','Equador protético',lado(lin('M32 50Q65 60 98 50','#c0392f',3.4)+r(100,2,4,74,'#33393d',1),0));
W('dGuia','Planos guia nas proximais',par(-10)+par(48)+p('M0 82Q65 74 130 82V110H0Z',GE)+lin('M58 38V74M72 38V74','#c0392f',4)+seta(65,14,90));
W('dRet','Calibrar a retenção',lado(w('M98 2V66',4)+p('M88 64H102V70H88Z',M,O),1));

/* ---------- prótese fixa ---------- */
const term=(d,ex='')=>p('M34 8Q65 0 96 8Q104 40 96 72L90 108H40L34 72Q26 40 34 8Z','#fff','opacity=".55"')+lin('M34 8Q65 0 96 8Q104 40 96 74M34 8Q26 40 34 74',DS,1.4,'stroke-dasharray="4 3"')+p(d,'#ecd9a8',`stroke="#a98f52" stroke-width="1.6"`)+p('M61 40Q65 32 69 40L67 110H63Z','#e08a86')+ex;
W('tOmb','Ombro (90°)',term('M50 24Q65 18 80 24L83 74H97L90 110H40L33 74H47Z'));
W('tOmbB','Ombro biselado',term('M50 24Q65 18 80 24L83 70H91L98 80L90 110H40L32 80L39 70H47Z'));
W('tCha','Chanfrado',term('M50 24Q65 18 80 24L82 58Q84 74 97 75L90 110H40L33 75Q46 74 48 58Z'));
W('tChe','Chanferete',term('M45 22Q65 16 85 22L89 64Q90 74 97 76L90 110H40L33 76Q40 74 41 64Z'));
W('tSub','Subgengival: 0,5 a 1 mm no sulco',term('M50 24Q65 18 80 24L82 58Q84 74 97 75L90 110H40L33 75Q46 74 48 58Z',p('M0 66Q24 58 30 62Q32 72 36 88L40 110H0ZM130 66Q106 58 100 62Q98 72 94 88L90 110H130Z',GE)));
const pont=(d)=>p('M10 110C14 78 38 66 65 66S116 78 120 110Z',GE)+p(d,DT,`stroke="${DS}" stroke-width="1.4"`)+tx('V',12,40,12,'#7a6a4a')+tx('L',118,40,12,'#7a6a4a');
W('pPla','Plano inclinado: anterior',pont('M40 8Q62 0 84 10Q92 28 84 42L44 74Q32 72 30 60Q30 28 40 8Z'));
W('pHig','Higiênico (bala): posterior inferior',pont('M38 8Q65 2 92 8Q98 34 65 58Q32 34 38 8Z'));
W('pSelM','Sela modificada: contato só vestibular',pont('M36 8Q65 0 92 10Q98 34 88 50L66 66Q44 66 32 80Q22 60 36 8Z'));
W('pSel','Sela: evitar, acumula placa',pont('M36 8Q65 0 94 8Q106 50 104 84Q90 66 65 66T26 84Q24 50 36 8Z')+lin('M106 8L122 24M122 8L106 24','#c0392f',4));
I.ppfP=['Pilar, retentor, pôntico e conector',p('M0 76Q135 64 270 76V120H0Z',GE)+[30,196].map(x=>p(`M${x+6} 62L${x+14} 116H${x+32}L${x+40} 62Z`,'#e6d6ae',`stroke="${DS}"`)+p(`M${x} 16Q${x+23} 6 ${x+46} 16Q${x+54} 46 ${x+44} 72H${x+2}Q${x-8} 46 ${x} 16Z`,'#dfe5e8','stroke="#6b7478" stroke-width="1.4"')+p(`M${x+10} 72L${x+12} 30Q${x+23} 24 ${x+34} 30L${x+36} 72Z`,'#ecd9a8',`stroke="#a98f52"`)).join('')+p('M106 16Q135 4 164 16Q172 44 156 62Q135 74 114 62Q98 44 106 16Z',DT,`stroke="${DS}" stroke-width="1.4"`)+r(78,32,26,15,M,4,O)+r(166,32,26,15,M,4,O)+tx('retentor',53,22,11,'#33393d')+tx('pilar',53,56,11,'#6b5420')+tx('pôntico',135,40,12,'#6b5420')+tx('conector',91,62,10.5,'#33393d')+tx('retentor',219,22,11,'#33393d')+tx('pilar',219,56,11,'#6b5420'),'xl'];

/* ---------- ortodontia ---------- */
const MO='M2 0H32Q37 12 33 20Q29 30 24 23Q17 15 10 23Q5 30 1 20Q-3 12 2 0Z';
const ms=(x,y)=>`<g transform="translate(${x} ${y})">${p('M4 2L6 -20Q10 -24 13 -4H21Q24 -24 28 -20L30 2Z','#e9dab2',`stroke="${DS}"`)}${p(MO,DT,`stroke="${DS}" stroke-width="1.3"`)}${lin('M17 2V13',DS,1.3)}</g>`;
const mi=(x,y)=>`<g transform="translate(${x} ${y}) scale(1 -1)">${p('M4 2L6 -20Q10 -24 13 -4H21Q24 -24 28 -20L30 2Z','#e9dab2',`stroke="${DS}"`)}${p(MO,DT,`stroke="${DS}" stroke-width="1.3"`)}${lin('M17 2V15','#c0392f',2.4)}</g>`;
const inc=(x,y,a,b=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(1 ${b})">${p('M-4.5 -2L-2 -20H2L4.5 -2Z','#e9dab2',`stroke="${DS}"`)}${p('M-5 -3H5Q6 12 2 25H-1Q-5 12 -5 -3Z',DT,`stroke="${DS}" stroke-width="1.2"`)}</g>`;
const gen='<g>'+r(0,0,130,24,GE,0)+r(0,86,130,24,GE,0)+'</g>',GX=r(0,0,130,26,GE,0,'opacity=".82"')+r(0,84,130,26,GE,0,'opacity=".82"');
const angle=(lx,i)=>ms(22,28)+mi(lx,82)+i+GX+lin('M50 34V80','#2a6a94',1.6,'stroke-dasharray="3 3"');
W('aI','Classe I: cúspide MV no sulco',angle(33,inc(109,30,-6)+inc(104,80,6,-1)));
W('aII1','Classe II, divisão 1: superiores para vestibular',angle(16,inc(104,28,-32)+inc(92,80,4,-1)));
W('aII2','Classe II, divisão 2: superiores para palatino',angle(16,inc(108,34,16)+inc(94,80,0,-1)));
W('aIII','Classe III: molar inferior para mesial',angle(50,inc(98,30,-4)+inc(113,78,4,-1)));
const FR=[10,9,9,10,12],fila=(y,sup,off=()=>0)=>{let h='';[1,-1].forEach(s=>{let x=0;FR.forEach((l,i)=>{const X=65+s*(x+l/2);x+=l+.4;const al=i>2?20:24,d=off(i);h+=r(X-l/2,sup?y-al+d:y-d,l,al,DT,3.4,`stroke="${DS}" stroke-width="1.1"`)})});return h};
const GF=(a=30,b=84)=>p(`M4 6H126V${a}Q65 ${a+8} 4 ${a}Z`,GE)+p(`M4 106H126V${b}Q65 ${b-8} 4 ${b}Z`,GE);
W('oNor','Normal',GF()+fila(58,0)+fila(58,1,i=>i<3?4:1));
W('oAb','Mordida aberta anterior',GF()+fila(58,0,i=>i<3?-9:0)+fila(56,1,i=>i<3?-9:1));
W('oPro','Sobremordida profunda',GF(28,82)+fila(58,0,i=>i<3?2:0)+fila(56,1,i=>i<3?20:2));
const cd=(x,y,f)=>`<g transform="translate(${x} ${y}) scale(1 ${f})">${p('M-9 -26L-5 -4H5L9 -26Z','#e9dab2',`stroke="${DS}"`)}${p('M-12 -6H12Q16 10 9 18Q4 12 0 11Q-4 12 -9 18Q-16 10 -12 -6Z',DT,`stroke="${DS}" stroke-width="1.3"`)}</g>`;
const cruz=(a,b,m)=>p('M2 6H128V24Q100 26 88 36Q65 14 42 36Q30 26 2 24Z',GE)+p('M2 106H128V90Q100 88 90 82Q65 100 40 82Q30 88 2 90Z',GE)+cd(28,78,-1)+cd(102,78,-1)+cd(a,40,1)+cd(b,40,1)+(m||'');
W('oCn','Posterior normal',cruz(23,107));
W('oCr','Mordida cruzada posterior',cruz(23,91,seta(112,48,180)));
W('oBr','Brodie: superiores por fora',cruz(13,117));
W('dcR','Plano reto: o mais comum',ms(48,28)+mi(48,82)+GX+lin('M47 24V88','#c0392f',2.4));
W('dcM','Degrau mesial: favorece Classe I',ms(42,28)+mi(56,82)+GX+lin('M41 24V55H55V88','#c0392f',2.4));
W('dcD','Degrau distal: tende à Classe II',ms(56,28)+mi(42,82)+GX+lin('M55 24V55H41V88','#c0392f',2.4));
const dec=(sup,vao,marca='')=>(sup?p(CR+'Z','#f2c3be'):p('M36 92C36 62 46 42 65 42S94 62 94 92Z','#cf7f7f'))+lin(CR,GE,19)+dentes('',{ws:DEC,vao})+marca;
const mk=(vao,i)=>{const P=pos(DEC.flatMap((l,j)=>j===i?[vao[i],l]:[l]),{},42,74)[i];return [1,-1].map(s=>`<g transform="translate(${65+s*P[0]} ${91+P[1]})">${c(0,0,5.6,'none','stroke="#c0392f" stroke-width="2.4"')}</g>`).join('')};
W('dPs','Primata superior: mesial do canino',dec(1,{2:5},mk({2:5},2)));
W('dPi','Primata inferior: distal do canino',dec(0,{3:5},mk({3:5},3)));
W('dB1','Baume tipo I: com diastemas',dec(1,{1:2.6,2:2.6,3:2.6,4:1.5}));
W('dB2','Baume tipo II: sem diastemas',dec(1,{}));
W('eMes','Supranumerário (mesiodens)',p('M4 6H126V30Q65 38 4 30Z',GE)+[34,82].map(x=>r(x,26,16,40,DT,5,`stroke="${DS}"`)).join('')+[[16,16],[100,16]].map(a=>r(a[0],28,a[1],32,DT,5,`stroke="${DS}"`)).join('')+p('M58 28H74Q75 44 66 58Q57 44 58 28Z','#f0d79a','stroke="#c0392f" stroke-width="2"'));
W('eAge','Agenesia: falta o dente e o germe',p('M4 6H126V30Q65 38 4 30Z',GE)+[[14,18],[34,17],[82,17],[101,18]].map(a=>r(a[0],27,a[1],38,DT,5,`stroke="${DS}"`)).join('')+r(55,30,22,34,'none',5,'stroke="#c0392f" stroke-width="2" stroke-dasharray="4 3"'));
W('eAnq','Anquilose: dente em infraoclusão',p('M0 106H130V72Q65 64 0 72Z',GE)+[[10,0],[82,0]].map(a=>`<g transform="translate(${a[0]} 78) scale(1.1 -1.4)">${p(MO,DT,`stroke="${DS}"`)}</g>`).join('')+`<g transform="translate(47 92) scale(1 -1.2)">${p(MO,'#f0d79a','stroke="#c0392f" stroke-width="1.6"')}</g>`+seta(65,38,90));
/* aparelhos */
const bnd=(i)=>{const P=pos(PERM,{},42,74)[i];return [1,-1].map(s=>`<g transform="translate(${65+s*P[0]} ${91+P[1]}) rotate(${s*P[2]})">${r(-P[3]/2-1,-7.6,P[3]+2,15.2,'none',4,'stroke="#5f686c" stroke-width="4.4"')}${r(-P[3]/2-1,-7.6,P[3]+2,15.2,'none',4,'stroke="#d5dcdf" stroke-width="2.6"')}</g>`).join('')};
W('apGr','Grade palatina',boca(1,'',w('M32 66C36 48 44 38 50 36H80C86 38 94 48 98 66',3)+['50','58','66','74'].map(x=>w(`M${x} 36V46Q${+x+3} 50 ${+x+6} 46V36`,2.6)).join(''),bnd(5)));
W('apEs','Esporão',boca(1,'',w('M32 66C36 48 44 38 50 36H80C86 38 94 48 98 66',3)+[52,58,64,70,76].map(x=>w(`M${x} 36V46`,3)).join(''),bnd(5)));
const paraf=r(52,48,26,16,M,3,O)+r(62,46,6,20,'#4f585c',1)+c(65,56,2.4,'#e9eef0');
W('apHy','Disjuntor (expansão rápida)',boca(1,'',w('M52 52L38 42',4)+w('M78 52L92 42',4)+w('M52 60L34 68',4)+w('M78 60L96 68',4)+paraf,bnd(5)+bnd(3)));
W('apEx','Placa expansora (expansão lenta)',boca(1,'',p('M27 90C27 54 42 26 65 26S103 54 103 90Q65 80 27 90Z',AC,'stroke="#b5616c"')+lin('M65 26V84','#fff',2)+paraf,w('M36 24Q65 0 94 24',2.4)));
W('apAL','Banda-alça',p('M0 106H130V78Q65 70 0 78Z',GE)+`<g transform="translate(76 86) scale(1.35 -1.75)">${p(MO,DT,`stroke="${DS}"`)}</g>`+`<g transform="translate(4 86) scale(.82 -1.6)">${p(MO,DT,`stroke="${DS}"`)}</g>`+p('M76 58H121Q123 68 120 78H77Q74 68 76 58Z',M,O)+w('M78 64C60 60 44 60 36 64V74C46 78 62 76 78 74',4)+tx('espaço',54,54,10.5,'#7a4038'));
W('apLi','Arco lingual',boca(0,'d5 e5','',w('M33 68C35 46 46 28 65 28S95 46 97 68',3.4)+bnd(5)));
W('apRe','Removível com dentes',boca(1,'d4 d5 e4 e5',p('M27 90C27 54 42 26 65 26S103 54 103 90Q65 78 27 90Z',AC,'stroke="#b5616c"'),lin('M102 52C101 47 99 43 97 39',AC,15)+lin('M28 52C29 47 31 43 33 39',AC,15)+dentes('d1 d2 d3 d6 d7 e1 e2 e3 e6 e7')));
/* endodontia: raízes e canais */
const CAN='#c94f46',raiz=(d,f)=>p('M34 40Q28 20 38 10Q50 16 65 10Q80 16 92 10Q102 20 96 40Z',DT,`stroke="${DS}" stroke-width="1.3"`)+p(d,'#ecdcb4',`stroke="${DS}" stroke-width="1.3"`)+p('M44 40Q44 26 52 28Q65 32 78 28Q86 26 86 40Z',CAN)+f;
W('r1','Uma raiz',p('M50 40Q46 20 54 8H76Q84 20 80 40Z',DT,`stroke="${DS}" stroke-width="1.3"`)+p('M50 40H80Q78 76 66 104H62Q52 76 50 40Z','#ecdcb4',`stroke="${DS}" stroke-width="1.3"`)+p('M60 24Q65 18 70 24L66 98H64Z',CAN));
W('r2','Duas raízes: M (MV e ML) e D',raiz('M34 40H96Q98 76 88 104H82Q74 80 65 56Q56 80 48 104H42Q32 76 34 40Z',lin('M46 38Q42 68 45 98M52 38Q52 64 46 96M82 38Q88 68 85 98',CAN,2.6)));
W('r3','Três raízes: MV, DV e P',raiz('M34 40H96Q104 74 98 100H92Q82 78 78 58L69 106H61L52 58Q48 78 38 100H32Q26 74 34 40Z',lin('M44 38Q36 68 36 94M86 38Q94 68 94 94',CAN,2.6)+lin('M65 38V100',CAN,3.4)));
const cur=(d)=>p('M50 34Q46 18 54 8H76Q84 18 80 34Z',DT,`stroke="${DS}"`)+lin(d,DS,25)+lin(d,'#ecdcb4',22.5)+lin(d,CAN,3);
W('c1','Classe I: até 25°, lima 15',cur('M65 38V66Q66 82 70 96'));
W('c2','Classe II: 26 a 40°, lima 10',cur('M65 38V60Q68 80 82 94'));
W('c3','Classe III: 41 a 90°, lima 08 ou 06',cur('M65 38V58Q68 78 96 82'));

/* ---------- fórceps por ponta ativa ---------- */
const bico=(a,b)=>ali(p(a,M,O)+p(b,M,O),[74,82,90,98,106].map(y=>r(33,y,7,1.8,'#7b8589',0)+r(60,y,7,1.8,'#7b8589',0)).join(''));
const B1='M46 46C30 34 36 14 47 4L49 10C43 20 44 32 52 42Z',B2='M54 46C70 34 64 14 53 4L51 10C57 20 56 32 48 42Z';
const P1='M46 46C26 36 26 16 40 6L48 14L45 20C42 28 45 34 52 42Z',P2='M54 46C74 36 74 16 60 6L52 14L55 20C58 28 55 34 48 42Z',R2='M54 46C74 36 72 14 58 6L52 8C60 20 57 32 48 42Z';
N('fo1','1',bico(B1,B2));N('fo150','150',bico(B1,B2));N('fo18','18',bico(P1,R2));N('fo17','17',bico(P1,P2));
N('fo16','16',bico('M46 46C22 38 20 14 48 8L49 13C32 18 34 32 52 42Z','M54 46C78 38 80 14 52 8L51 13C68 18 66 32 48 42Z'));
N('fo69','69',bico('M46 46C38 34 42 14 48.5 2L49.5 8C46 20 47 32 52 42Z','M54 46C62 34 58 14 51.5 2L50.5 8C54 20 53 32 48 42Z'));

/* ---------- itens novos ---------- */
N('gesso','Gesso',r(18,18,64,96,'#e8dcb4',5)+r(18,18,64,96,G,5)+r(18,18,64,10,'#b59f63',3)+tx('GESSO',50,72,15,'#6b5420',52));
N('godiva','Godiva em bastão',[30,50,70].map((x,i)=>cil(x-7,20+i*4,14,88,['#7a4a2e','#4d8a5a','#a33f3f'][i],3)).join(''));
N('saco','Saco plástico úmido',p('M20 30H80L84 116H16Z','#dff0f7','stroke="#8ab0c0" stroke-width="1.4"')+r(20,24,60,9,'#5e9fc9',2)+`<g transform="translate(26 50) scale(.48)">${p(arcD,'#8fb7dd','stroke="#5b88b5" stroke-width="2"')}</g>`+p('M28 42L26 104','none','stroke="#fff" stroke-width="4"'));
N('separador','Separador elástico',[[34,40],[66,58],[40,88]].map(a=>c(a[0],a[1],13,'none','stroke="#2f6db3" stroke-width="7"')+c(a[0],a[1],14,'none','stroke="#8fbce6" stroke-width="1.6"')).join(''));
N('banda','Bandas ortodônticas',[[50,34],[50,88]].map(a=>`<ellipse cx="${a[0]}" cy="${a[1]+14}" rx="28" ry="9" fill="#737c80"/>`+p(`M22 ${a[1]-6}V${a[1]+14}A28 9 0 0 0 78 ${a[1]+14}V${a[1]-6}A28 9 0 0 1 22 ${a[1]-6}Z`,M,O)+`<ellipse cx="50" cy="${a[1]-6}" rx="28" ry="9" fill="#8d979b" ${O}/>`).join(''));
N('adapt','Calcador de banda',um(w('M50 58L50 30',6)+r(41,10,18,20,M,3,O)+[14,18,22,26].map(y=>r(43,y,14,1.4,'#4f585c',0)).join('')));
N('alicate','Alicate ortodôntico (139)',ali(p('M46 46L42 10L48 6L50 42Z',M,O)+p('M54 46L60 24L53 6L50 42Z',M,O)));
N('pastad','Creme dental',tubo('1.100|ppm F','#3f9bc8'));
N('gelo','Gelo',p('M24 34Q50 24 76 34L84 100Q50 116 16 100Z','#8fc4e4','stroke="#4d8fb8" stroke-width="1.4"')+r(38,18,24,14,'#2f6db3',4)+[[34,56],[54,50],[42,78],[62,74]].map(a=>r(a[0],a[1],15,15,'#e8f6fd',3,'stroke="#a5d0e8"')).join(''));
N('receita','Receita e orientações',folha('#fffdf8',tx('Rx',32,38,15,'#a3583b')+[50,60,70,80].map((y,i)=>r(28,y,i%2?34:44,3,'#b7b1a5',1)).join('')+lin('M44 102q5-8 9 0t9-2t9 0','#2f6db3',1.8)));
N('termo','Termo de consenti&shy;mento',folha('#fffdf8',tx('TCLE',50,38,14,'#5b8c84')+[50,58,66,74].map((y,i)=>r(28,y,i%2?38:44,3,'#b7b1a5',1)).join('')+c(33,92,4,'none','stroke="#5b8c84" stroke-width="2"')+lin('M44 98H72','#777',1.4)));
N('esfigmo','Aparelho de pressão',r(12,12,76,44,'#33547a',7)+r(12,12,76,44,G,7)+r(20,26,28,16,'#24405f',2)+lin('M60 56C62 74 46 72 40 84M72 56C78 78 70 84 70 92','#33393d',3.4)+c(36,98,17,M,O)+c(36,98,12.5,'#fff')+lin('M36 98L43 90','#c0392f',2)+`<ellipse cx="72" cy="104" rx="12" ry="16" fill="#33393d"/>`);
N('glico','Glicosímetro',r(28,16,44,84,'#e9eced',12,O)+r(34,26,32,28,'#26343a',3)+tx('98',50,46,17,'#7fe0a4')+c(50,72,8,'#3f86c5')+r(45,100,10,22,'#fff',1,O)+r(45,114,10,8,'#c0392f',1));
/* biossegurança */
N('gorro','Gorro',p('M12 84Q8 24 50 22T88 84Q50 74 12 84Z','#8ec3de','stroke="#4d8fb8" stroke-width="1.4"')+p('M10 82Q50 70 90 82V92Q50 80 10 92Z','#6baccb')+lin('M32 34Q26 52 28 70M50 28V68M68 34Q74 52 72 70','#b8dcee',2.4));
N('mascara','Máscara PFF2/N95',lin('M20 58C-2 40 6 24 24 36M80 58C102 40 94 24 76 36','#d5d2c6',3)+p('M18 50Q50 14 82 50Q86 82 50 104Q14 82 18 50Z','#fbfaf6','stroke="#b5b0a2" stroke-width="1.4"')+lin('M50 32V103M24 60Q50 50 76 60','#d8d4c8',2)+r(38,33,24,4,'#9aa3a7',2)+tx('PFF2',50,80,11,'#777'));
N('oculosp','Óculos de proteção',r(8,46,38,30,'#d9eef6',10,'stroke="#4f7f96" stroke-width="3"')+r(54,46,38,30,'#d9eef6',10,'stroke="#4f7f96" stroke-width="3"')+p('M46 56q4-5 8 0','none','stroke="#4f7f96" stroke-width="4"')+p('M16 53l12 0','none','stroke="#fff" stroke-width="4"'));
N('shield','Face shield',r(16,18,68,14,'#4f93c4',6)+p('M18 32H82L78 108Q50 122 22 108Z','#d9eef6','stroke="#7fabbd" stroke-width="1.6" opacity=".9"')+p('M28 42L30 92','none','stroke="#fff" stroke-width="6"'));
N('jaleco','Jaleco',p('M36 14L50 24L64 14L86 28L92 84L78 86L76 54V120H24V54L22 86L8 84L14 28Z','#fbfbf8','stroke="#a9b2b5" stroke-width="1.5"')+lin('M50 24V120M36 14L44 44L50 34L56 44L64 14','#a9b2b5',1.5)+r(58,76,14,16,'none',1,'stroke="#a9b2b5" stroke-width="1.3"')+[56,72,88,104].map(y=>c(46,y,1.8,'#a9b2b5')).join(''));
N('sapato','Sapato fechado',p('M12 60Q30 66 42 50L62 72Q88 76 90 94H12Z','#fbfbf8','stroke="#a9b2b5" stroke-width="1.6"')+r(10,92,82,9,'#c5ccd0',4)+lin('M46 60L54 54M54 68L62 62','#a9b2b5',2));
N('babador','Babador',lin('M24 36Q50 -6 76 36','#9aa3a7',3)+r(18,32,64,80,'#8ec3de',4,'stroke="#4d8fb8" stroke-width="1.2"')+[48,64,80,96].map(y=>lin(`M22 ${y}H78`,'#b8dcee',2)).join('')+r(19,30,10,9,M,2,O)+r(71,30,10,9,M,2,O));
N('pvc','Filme de PVC',`<g transform="rotate(-12 50 65)">${cil(14,34,72,26,'#cfe8f2',10)}${p('M18 56H82V108Q50 100 18 108Z','#e6f4fa','stroke="#9cc3d2" opacity=".9"')}<ellipse cx="16" cy="47" rx="5" ry="12" fill="#b98a5a"/></g>`);
N('deterg','Detergente enzimático',frasco('ENZI-|MÁTICO','#4f9d63','#dff0e2'));
N('alcool','Álcool 70%',frasco('ÁLCOOL|70%','#5b7fa8','#eaf2f6'));
N('papelgrau','Papel grau cirúrgico',r(22,14,56,102,'#d6ebf5',3,'stroke="#8ab0c0" stroke-width="1.4"')+r(22,14,56,10,'#5e9fc9',2)+r(22,108,56,8,'#5e9fc9',2)+`<g transform="translate(31 28) scale(.38 .6)">${I.espelho[1]}</g><g transform="translate(38 28) scale(.38 .6)" >${I.sonda[1]}</g>`);
N('autoclave','Autoclave',r(10,28,80,76,'#eceeed',8,O)+c(42,66,25,M,O)+c(42,66,18,'#8d979b')+c(42,66,5,'#4f585c')+r(72,42,12,16,'#26343a',2)+c(78,72,4,'#5fd08a')+c(78,84,4,'#e2533f'));
N('lubri','Lubrificante de canetas',cil(42,8,16,12,'#f1f1ee',3)+cil(32,30,36,92,'#6b8f4f',4)+p('M34 32Q34 20 50 20T66 32Z','#c7d0d4',O)+tx('ÓLEO',50,78,12));
N('descarte','Coletor de perfuro&shy;cortante',p('M20 40H80L76 116H24Z','#f0c93b','stroke="#a98a1c" stroke-width="1.4"')+r(16,28,68,14,'#c0392f',3)+r(38,22,24,8,'#33393d',2)+c(50,78,15,'none','stroke="#33393d" stroke-width="2.4"')+tx('!',50,86,22,'#33393d'));
N('sabao','Água e sabão',cil(28,46,44,72,'#e9f4f0',8)+r(45,28,10,18,'#cfd6d9',1,O)+p('M40 18H64Q70 18 70 26H40Z','#cfd6d9',O)+rot('SABÃO',66,28,'#4aa39a',28,44));
N('luvaproc','Luvas',I.luvas[1].replace('#eee6cf','#bfd9ec').replace('#dfd4b4','#a3c6de').replace('#b0a580','#6f9dbb'));
/* radiologia */
N('sensor','Sensor ou filme',r(26,22,48,62,'#33393d',8,O)+r(33,30,34,46,'#566066',4)+lin('M50 84C50 108 72 100 72 124','#33393d',5));
N('avental','Avental de chumbo',p('M34 12Q50 24 66 12L82 26L76 50L84 118H16L24 50L18 26Z','#4a6d8c','stroke="#2c475f" stroke-width="1.5"')+r(22,62,56,6,'#2c475f',1)+tx('Pb',50,96,17,'#cfe0ee'));
N('tireoide','Protetor de tireoide',p('M14 40Q50 62 86 40L88 58Q74 92 50 98Q26 92 12 58Z','#4a6d8c','stroke="#2c475f" stroke-width="1.5"')+tx('Pb',50,80,14,'#cfe0ee'));
N('dosim','Dosímetro',r(28,30,44,64,'#f1efe6',6,O)+r(42,16,16,18,M,3,O)+r(36,44,28,18,'#e9b93b',2)+tx('DOSE',50,84,11,'#555'));
/* emergências médicas */
N('o2','Oxigênio e máscara',cil(12,34,30,88,'#4f9d63',10)+r(21,20,12,14,M,2,O)+c(27,16,6,M,O)+tx('O₂',27,84,14)+lin('M33 26C60 14 78 24 72 46','#a5c8d6',3.4)+p('M58 52Q74 40 90 52Q96 82 74 96Q52 82 58 52Z','#d9eef6','stroke="#7fabbd" stroke-width="1.8" opacity=".92"'));
N('adren','Adrenalina 1 mg/mL e seringa',p('M22 48Q22 38 28 36V22Q31 14 34 22V36Q40 38 40 48V110H22Z','#c98f4a','stroke="#8a5a20" stroke-width="1.3"')+r(22,62,18,28,'#fff',0)+tx('ADR',31,80,9,'#c0392f',15)+`<g transform="translate(34 16) scale(.72 .84)">${I.seringa20[1]}</g>`);
N('salb','Salbutamol (bombinha)',cil(38,12,26,46,'#dfe5e8',5)+p('M32 44H70V98H50V118H16V98Q32 98 32 84Z','#3f86c5','stroke="#265a8a" stroke-width="1.4"')+r(38,62,26,16,'#fff',2)+tx('SALB.',51,74,9,'#265a8a',22));
N('acucar','Açúcar ou suco',r(12,48,34,52,'#fff',3,'stroke="#b7b1a5" stroke-width="1.3"')+tx('AÇÚCAR',29,78,9,'#c0392f',28)+p('M54 40H90L85 112H59Z','#f0a23a','stroke="#b06f16" stroke-width="1.3"')+r(52,34,40,8,'#f6ead0',2)+lin('M76 34L84 12','#c0392f',4));
const cart=(s,f)=>r(20,28,60,78,'#e3e7e8',6,O)+[42,60,78].flatMap(y=>[36,64].map(x=>c(x,y,7.5,f,'stroke="rgba(0,0,0,.25)"'))).join('')+tx(s,50,101,11,'#333',54);
N('nitrato','Nitrato sublingual',cart('NITRATO','#f0c0b8'));N('aas','AAS',cart('AAS','#fff'));
N('antih','Anti-histamínico',cart('ANTI-H1','#c5e0b8'));
N('amonia','Amônia aromática',p('M40 20H60V34L66 44V112H34V44L40 34Z','#dfe9ec','stroke="#8299a3" stroke-width="1.3"')+rot('AMÔNIA',62,24,'#8a5aa0',34,32)+lin('M36 12q4-6 8 0M56 12q4-6 8 0','#8a5aa0',2.4));
N('dea','DEA',r(12,28,76,78,'#d8402f',9,'stroke="#8f2418" stroke-width="1.4"')+r(36,18,28,12,'#8f2418',4)+p('M50 88C20 66 28 44 42 46Q50 48 50 56Q50 48 58 46C72 44 80 66 50 88Z','#fff')+p('M53 50L42 68H49L46 82L59 63H51Z','#d8402f'));
N('samu','SAMU 192',r(26,10,48,110,'#2a2f33',9,O)+r(31,22,38,82,'#eaf2f5',2)+tx('SAMU',50,54,12,'#c0392f')+tx('192',50,80,19,'#c0392f')+c(50,112,3.4,'#8d979b'));
N('ambu','Bolsa-válvula-máscara',`<ellipse cx="38" cy="60" rx="26" ry="38" fill="#5e9fc9" stroke="#33658a" stroke-width="1.5"/>`+lin('M20 46H56M16 60H60M20 74H56','#8fc0e0',2.4)+r(56,54,14,12,'#dfe5e8',2,O)+p('M70 44Q92 46 92 60T70 76Z','#d9eef6','stroke="#7fabbd" stroke-width="1.8"'));

/* ---------- bandejas novas ---------- */
const ENDO=T['proc-endo-passos'],ANG={"Anestesia":'espelho pinca topico carpule agulha tubete gaze sugador'};
T["proc-prot-pprg-moldagem"]={"Exame":EX+' sugador gaze',"Estudo":'moldeira cera alginato gral',"Trabalho (dentossuportada)":'!moldeira !alginato silicone',"Extremo livre (classes I e II)":'individual godiva lamparina zinco espcimento',"Desinfetar e vazar":'naocl=Hipoclorito_1% saco gesso'};
T["proc-prot-pprg-plan"]={"Exame":EX+' sondaperio',"Registro":'ficha filme escala',"Modelos de estudo":'moldeira alginato gral gesso'};
T["proc-prot-pprg-delineamento"]={"Delineamento":'delin calib'};
T["proc-endo-diag"]={...T["proc-endo-ficha"],"Testes":'frio bolinha'};
T["proc-endo-pulpites-assintomatica"]=ENDO;
T["proc-endo-periapice-paa"]={"Exame":EX+' frio filme sugador',"Traumática":'carbono alta finas',"Bacteriana: tratamento de canal":ACESSO.replace('alta ','')+' limask irrigacao naocl',"Isolamento e anestesia":AN+' '+ISO,"Medicação":'hidropa bolinha provis'};
T["proc-endo-periapice-cronica"]={"Exame":EX+' frio filme sugador',"Rastrear a fístula":'guta=Cone_de_guta-percha',"Isolamento absoluto":ISO,"Tratamento de canal":ACESSO+' limask regua irrigacao naocl',"Medicação":'hidropa bolinha provis'};
T["proc-endo-endoperio"]={"Exame periodontal":'espelho sonda pinca sondaperio nabers',"Vitalidade e imagem":'frio bolinha filme guta',"Endo":'lencol grampo arco limask irrigacao naocl',"Perio":'gracey ultra seringa20 soro'};
T["proc-exo-pre"]={"Avaliação":'esfigmo ficha filme termo',"Exame":EX,"+Diabético":'glico'};
T["proc-exo-posop"]={"Entregar e orientar":'gaze gelo receita escova clorex=Clorexidina_(após_24_h)',"+Se complicar":'seringa20 soro sutura portaag hemostat tranex'};
T["anest-tecnicas-complem"]={...ANG,"Agulha":'!agulha=Agulha_curta_ou_extracurta'};
T["ped-pulpar-diagp"]={"Exame":EX+' sondaperio',"Imagem e registro":'filme posicionador ficha',"Apoio":'rolete gaze sugador'};
T["ped-exodec-indic"]={"Avaliação":'ficha filme termo=Autorização_dos_pais',"Exame":EX};
T["ped-exodec-posopex"]={"Entregar e orientar":'gaze gelo receita',"+Avulsão do permanente":'soro fioconten sutura portaag'};
T["ped-prevencao-higiene"]={"Higiene bucal":'escova pastad fio'};
T["clin-bio-epi"]={"EPI da clínica":'gorro mascara oculosp jaleco luvaproc sapato',"+Opcional":'shield'};
T["clin-bio-box"]={"Superfícies e barreiras":'alcool pvc gaze',"Operador":'gorro mascara oculosp jaleco luvaproc',"Paciente":'babador !gorro !oculosp clorex',"Ao terminar":'deterg descarte'};
T["clin-bio-instr"]={"Lavar":'deterg luvaproc=Luva_grossa_de_borracha escova=Escova_de_limpeza',"Embalar e esterilizar":'papelgrau autoclave',"Canetas":'alta=Canetas lubri alcool',"Moldagens e próteses":'moldeira=Moldagem naocl=Hipoclorito_1% saco clorex'};
T["clin-bio-acidente"]={"Na hora":'sabao soro',"Depois":'ficha=Notificação_(CAT)'};
T["clin-radio-tecnicas"]={"Imagem":'sensor posicionador pvc',"Proteção do paciente":'avental tireoide'};
T["clin-radio-clark"]={"Duas tomadas":'sensor posicionador',"Proteção do paciente":'avental tireoide'};
T["clin-radio-protecao"]={"Paciente":'avental tireoide posicionador sensor',"Operador":'dosim',"Biossegurança":'pvc alcool'};
const EM={sincope:'o2 esfigmo samu',hipogli:'acucar glico samu',asma:'salb o2 samu',anafilaxia:'samu adren o2 esfigmo',angina:'o2 nitrato aas esfigmo samu dea',convulsao:'o2 samu',rcp:'samu dea ambu',basico:'o2 esfigmo ambu dea samu'};
for(const k in EM)T['clin-emerg-'+k]={"Ter à mão":EM[k]};
T['clin-emerg-sincope']["+Se houver"]='amonia';T['clin-emerg-asma']["+Se grave"]='adren';T['clin-emerg-anafilaxia']["+Alergia leve (pele)"]='antih';
T["proc-emerod-alergia"]={"Ter à mão":'o2 esfigmo adren antih samu'};
const ORT={"Exame":EX+' sugador',"Separar e adaptar a banda":'separador banda adapt alicate',"Moldagem":'moldeira alginato gral gesso',"Cimentação":'civ espcimento rolete gaze'};
T["proc-orto-mantenedores"]=ORT;T["proc-orto-habitos"]=ORT;

/* odontopediatria: mantenedores e adequação do meio */
const SES={"Exame":EX+' filme sugador',"1ª sessão: separar":'separador fio',"Provar a banda":'banda adapt alicate',"Moldar com a banda":'moldeira alginato gral gesso',"Cimentar":'robinson pomes baixa rolete civ espcimento gaze',"Conferir":'carbono'};
T["ped-manten-banda"]={...SES,"+Extração no mesmo dia":AN+' forceps'};
T["ped-manten-arco"]={...SES,"Moldar com a banda":'moldeira=Moldeiras_dos_dois_arcos alginato gral cera=Cera_para_registro gesso'};
T["ped-restaur-planejamento"]={"Exame":EX+' filme sugador',"Selar cavidades com CIV":'colher rolete poliacri microbrush civ espcimento espatula vaselina carbono',"Orientar":'escova pastad fio'};

/* ---------- quadros ---------- */
const q=(t,s,g)=>({t,s,g});
Q["proc-prot-pprg-moldagem"]=[q('Moldagem de estudo','Passo a passo em imagens',{"Alginato":'mProva mCera mAlg mMolde mDesinf mGesso'}),q('Moldagem de trabalho','Conforme o suporte',{"Dentossuportada: alginato ou silicone":'mMolde=Alginato mMassa mLeve',"Extremo livre: moldagem funcional":'mInd mGod mZinc',"Para o laboratório":'mModel mGesso=Modelo_de_trabalho'})];
Q["proc-prot-pprg-plan"]=q('Suporte da prótese','Quem recebe a carga',{"Tipos":'sDento sMisto sMuco'});
Q["proc-prot-pprg-ppr"]=[q('Classes de Kennedy','Onde falta dente',{"Vista oclusal":'kI kII kIII kIV'}),q('A prótese pronta','Conector, base, dentes e grampos',{"Componentes":'ppr gPart'})];
Q["proc-prot-pprg-sequencia"]=q('Sequência em imagens','Consulta a consulta',{"Planejar":'ficha=1._Exame_e_preparo_geral moldeira=2._Moldagem_de_estudo delin=2._Delinear brocas=3._Nichos_e_planos_guia',"Construir":'silicone=4._Moldagem_de_trabalho armacao=5._Prova_da_armação escalad=6._Registro escala=6._Cor_dos_dentes',"Entregar":'carbono=7._Prova_dos_dentes_e_oclusão espelhomao=8._Instalação_e_orientação evidpasta=9._Controles'});
Q["proc-prot-pprg-delineamento"]=q('O que marcar no modelo','',{"Delineamento":'dEq dRet dGuia'});
Q["proc-prot-pprg-conectores"]=q('Conectores em imagens','',{"Maxila":'cPal cDup cU cTot',"Mandíbula":'cLin cLinD cPla'});
Q["proc-prot-pprg-grampos"]=q('Grampos em imagens','Linha tracejada: equador protético',{"Partes":'gPart nDento nLivre',"Circunferenciais":'gAk gGem gMDL gMeio',"Por ação de ponta (barra)":'gT gI gRPI'});
Q["proc-prot-fixag-terminos"]=q('Términos em imagens','Corte do preparo; tracejado é a coroa original',{"Tipos":'tOmb tOmbB tCha tChe tSub'});
Q["proc-prot-fixag-ppf"]=q('Prótese fixa em imagens','',{"Partes":'ppfP',"Pônticos em corte (V vestibular, L lingual)":'pPla pHig pSelM pSel'});
Q["proc-orto-angle"]=q('Classes de Angle em imagens','Azul: cúspide MV superior. Vermelho: sulco vestibular inferior',{"Relação molar (frente à direita)":'aI aII1 aII2 aIII',"Outras alterações":'oCr oAb oPro'});
Q["proc-orto-classifs"]=q('Alterações em imagens','',{"Transversais":'oCn oCr oBr',"Verticais":'oNor oAb oPro'});
Q["proc-orto-decidua"]=q('Dentição decídua em imagens','',{"Plano terminal (frente à direita)":'dcR dcM dcD',"Espaços primatas":'dPs dPi',"Arco de Baume":'dB1 dB2'});
Q["proc-orto-etiologia"]=q('Alterações dentárias em imagens','',{"Número e erupção":'eMes eAge eAnq'});
Q["proc-orto-habitos"]=q('Aparelhos em imagens','',{"Mordida aberta anterior":'oAb apGr apEs',"Mordida cruzada posterior":'oCr apEx apHy'});
Q["proc-orto-mantenedores"]=q('Mantenedores em imagens','',{"Tipos":'apAL apLi apRe'});
Q["proc-endo-fases"]=q('Fases em imagens','',{"Diagnóstico e acesso":'filme=1._Diagnóstico endoz=2._Abertura_coronária naocl=3._Desinfecção_inicial regua=4._Odontometria',"Canal":'limask=5._Preparo hidropa=6._Medicação guta=7._Obturação',"Final":'resina=8._Restauração ficha=9._Proservação'});
Q["proc-endo-morfologia"]=q('Raízes e curvaturas em imagens','',{"Número de raízes":'r1 r2 r3',"Curvatura":'c1 c2 c3'});
Q["proc-dent-instr"]=q('Instrumentais em imagens','',{"Exame":EX,"Remover cárie":'colher alta baixa brocas',"Inserir e esculpir":'espatula condensador hollen espcimento',"Matriz e ajuste":'matriz cunha carbono finas'});
Q["proc-endo-instrumental"]=q('Instrumental em imagens','',{"Isolamento":ISO,"Acesso":'sondaendo endoz',"Limas e medida":'limask limah tamborel regua gates',"Irrigar e secar":'irrigacao naocl edta papel',"Obturar":'guta espacador paiva cimendo'});
Q["proc-perio-instrumentos"]=q('Instrumentos em imagens','',{"Raspar":'foice gracey limaosso=Lima ultra',"Medir":'sondaperio nabers',"Afiar":'pedra'});
Q["proc-perio-curetas"]=q('Qual Gracey usar','',{"Por região":'gracey=1-2_a_5-6:_anteriores gracey=7-8_e_9-10:_faces_livres gracey=11-12:_mesial gracey=13-14:_distal'});
Q["proc-exo-instr"]=q('Mesa cirúrgica em imagens','',{"Cortar e descolar":'bisturi molt minnesota',"Extrair":'sindes alavanca apical forceps',"Alvéolo":'lucas limaosso goiva cuba sugcir',"Suturar":'portaag sutura adson tesoura hemost'});
Q["proc-exo-forceps"]=q('Fórceps em imagens','Compare a ponta ativa. O 1 é reto; o 150 e o 151 têm curva no perfil',{"Superiores":'fo1=1:_incisivos_e_caninos fo150=150:_até_pré-molares fo18=18R_e_18L:_molares',"Inferiores":'fo150=151:_até_pré-molares fo17=17:_molares fo16=16:_chifre_de_boi',"Raízes":'fo69=69:_raízes_e_fragmentos apical',"Outros":'sindes alavanca molt lucas'});
Q["ped-pulpar-agentes"]=q('Agentes em imagens','',{"Opções":'hidropa hidroxido mta formo iodo=Pasta_Guedes-Pinto naocl bolinha'});
W('bPer','1. Perda precoce do molar decíduo',p('M0 106H130V78Q65 70 0 78Z',GE)+`<g transform="translate(76 86) scale(1.35 -1.75)">${p(MO,DT,`stroke="${DS}"`)}</g><g transform="translate(4 86) scale(.82 -1.6)">${p(MO,DT,`stroke="${DS}"`)}</g>`+p('M44 104Q42 90 50 88Q56 94 62 88Q70 90 68 104Z','#f7f0dc','stroke="#c0392f" stroke-width="1.5" stroke-dasharray="3 2"')+tx('germe',56,72,10.5,'#7a4038'));
W('bBan','2. Banda no dente de apoio',p('M0 106H130V78Q65 70 0 78Z',GE)+`<g transform="translate(76 86) scale(1.35 -1.75)">${p(MO,DT,`stroke="${DS}"`)}</g><g transform="translate(4 86) scale(.82 -1.6)">${p(MO,DT,`stroke="${DS}"`)}</g>`+p('M76 58H121Q123 68 120 78H77Q74 68 76 58Z',M,O));
Q["ped-manten-banda"]=q('Banda-alça em imagens','Um dente perdido de um lado',{"Sequência":'bPer bBan apAL=3._Alça_encosta_no_dente_da_frente'});
Q["ped-manten-arco"]=q('Arco lingual em imagens','Perdas nos dois lados da mandíbula',{"Aparelho":'apLi=Arco_apoiado_nos_molares'});
})();
