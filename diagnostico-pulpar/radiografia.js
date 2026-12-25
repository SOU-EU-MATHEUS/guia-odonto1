/* Radiografia periapical desenhada por código. Mesmo motor do Simulador de Dentista,
   com achados a mais, definidos em p.achados: ligamento, cone, lesionMM, reabsEm e resto 'resina'. */
const RX=(()=>{
  const cache={};
  const MM=9.5; // px por mm no filme
  const clampv=(x,a,b)=>Math.max(a,Math.min(b,x));
  function mul(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  const g=v=>{v=clampv(v|0,0,255);return `rgb(${v},${v},${v})`};

  // anatomia (mm). x positivo = distal. L = comprimento radicular a partir da JCE.
  function ttype(n){
    const q=Math.floor(n/10),u=n%10,up=q===1||q===2;
    if(q>=5){const DD={1:{k:'inc',W:4.2,cv:3,H:5,roots:[{x:0,L:8,w:3,c:.2}]},2:{k:'inc',W:4.6,cv:3.2,H:5.3,roots:[{x:0,L:9,w:3,c:.3}]},3:{k:'can',W:5.6,cv:4,H:6,roots:[{x:0,L:11,w:3.8,c:.4}]},
      4:{k:'mol',W:7.6,cv:6,H:5,trunk:1.3,roots:[{x:-2.3,L:7.2,w:1.8,c:-1.4},{x:2.4,L:6.8,w:1.8,c:1.4}]},5:{k:'mol',W:9.6,cv:7.2,H:5.5,trunk:1.4,roots:[{x:-3,L:8,w:2,c:-1.7},{x:3.1,L:7.6,w:2,c:1.9}]}}[u];
      return {...DD,up:q===5||q===6,u,n,dec:true};}
    const T={
      1:up?{k:'inc',W:8.5,cv:6.4,H:10.5,roots:[{x:0,L:13,w:6.2,c:.2}]}:{k:'inc',W:5.4,cv:3.6,H:9,roots:[{x:0,L:12.5,w:3.9,c:.2}]},
      2:up?{k:'inc',W:6.6,cv:4.8,H:9,roots:[{x:0,L:13,w:4.8,c:.9}]}:{k:'inc',W:5.9,cv:3.9,H:9.5,roots:[{x:0,L:14,w:4.1,c:.4}]},
      3:up?{k:'can',W:7.6,cv:5.4,H:10,roots:[{x:0,L:17,w:5.6,c:.8}]}:{k:'can',W:6.9,cv:5.2,H:11,roots:[{x:0,L:16,w:5.3,c:.6}]},
      4:up?{k:'pre',W:7,cv:4.9,H:8.5,trunk:4,roots:[{x:-.7,L:13.5,w:3.3,c:.5},{x:.8,L:13,w:3.1,c:.8,ghost:1}]}:{k:'pre',W:7,cv:5,H:8.5,roots:[{x:0,L:14,w:5,c:.7}]},
      5:up?{k:'pre',W:6.8,cv:4.8,H:7.8,roots:[{x:0,L:14,w:4.8,c:.8}]}:{k:'pre',W:7.1,cv:5,H:8,roots:[{x:0,L:14.5,w:5,c:.9}]},
      6:up?{k:'mol',W:10,cv:7.9,H:7.2,trunk:4,roots:[{x:-2.6,L:12.5,w:3.5,c:1.1},{x:2.6,L:12,w:3.3,c:.6},{x:.1,L:13.5,w:4.2,c:.2,ghost:1}]}:{k:'mol',W:11,cv:8.9,H:7.5,trunk:3,roots:[{x:-2.7,L:14,w:4.2,c:1.5},{x:2.8,L:13,w:4,c:.8}]},
      7:up?{k:'mol',W:9,cv:7.4,H:7,trunk:4.5,roots:[{x:-2,L:12,w:3.4,c:1.4},{x:2.2,L:11.5,w:3.2,c:1},{x:0,L:13,w:4,c:.4,ghost:1}]}:{k:'mol',W:10.5,cv:8.4,H:7,trunk:3.5,roots:[{x:-2.2,L:13,w:4,c:1.8},{x:2.4,L:12.5,w:3.8,c:1.2}]},
      8:up?{k:'mol',W:8.5,cv:6.8,H:6.5,trunk:5,roots:[{x:0,L:11,w:5.5,c:1.6}]}:{k:'mol',W:10,cv:8,H:7,trunk:4,roots:[{x:-1.6,L:11.5,w:4,c:2.2},{x:1.8,L:11,w:3.8,c:1.8}]},
    }[u];
    return {...T,up,u,n};
  }
  function crownPts(t,inset=0,top=0){
    const W=t.W-2*inset,H=t.H,cv=t.cv,Y=f=>top+(H-top)*f;
    const hc=(t.k==='inc'||t.k==='can')?0.22:0.38;
    let occ;
    if(t.k==='mol') occ=[[-W*.3,Y(0)],[-W*.12,Y(.07)],[W*.02,Y(.12)],[W*.16,Y(.05)],[W*.32,Y(0)]];
    else if(t.k==='pre') occ=[[-W*.24,Y(.1)],[0,Y(0)],[W*.24,Y(.1)]];
    else if(t.k==='can') occ=[[-W*.28,Y(.2)],[0,Y(0)],[W*.28,Y(.2)]];
    else occ=[[-W*.36,Y(.01)],[W*.36,Y(.01)]];
    const hb=inset>0?H+1.6:H+.4;
    return [[-cv/2,hb],[-cv/2*1.02,H],[-W/2*.96,Y(hc+.28)],[-W/2,Y(hc)],[-W/2*.93,Y(.1)],...occ,[W/2*.93,Y(.1)],[W/2,Y(hc)],[W/2*.96,Y(hc+.28)],[cv/2*1.02,H],[cv/2,hb]];
  }
  function residualPts(t){const H=t.H,cv=t.cv;return [[-cv/2,H+1.2],[-cv/2*1.02,H-.5],[-cv*.3,H-1.4],[-cv*.1,H-.4],[cv*.12,H-1.8],[cv*.33,H-.7],[cv/2*1.02,H-1.1],[cv/2,H+1.2]]}
  function pulpPts(t,ps){
    const H=t.H,cv=t.cv;
    if(t.k==='mol'){const w=cv*.29*ps,roof=H-2.4*ps-.4,horn=H-3.4*ps-.3,floor=H+(t.trunk||3)*.55;
      return [[-w,floor-.3],[-w*1.05,roof+.6],[-w*.8,horn],[-w*.45,roof+.1],[0,roof+.3],[w*.45,roof+.1],[w*.8,horn],[w*1.05,roof+.6],[w,floor-.3],[w*.4,floor-.6],[-w*.4,floor-.6]];}
    const w=cv*.17*ps,horn=H-(t.k==='inc'?4:3.5)*Math.min(1.2,ps);
    return [[-w*.6,H+1],[-w,H-1],[-w*.7,horn+.6],[0,horn],[w*.7,horn+.6],[w,H-1],[w*.6,H+1]];
  }
  function roofY(t,ps){return t.k==='mol'?t.H-3.4*ps-.3:t.H-(t.k==='inc'?4:3.5)*Math.min(1.2,ps)}
  function rootPts(t,r,dil,wMul=1,endShort=0,yStart=null){
    const y0=yStart!=null?yStart:t.H+(t.trunk?t.trunk*.6:0);
    const len=Math.max(2,t.H+r.L-y0);
    const center=s=>{let x=r.x+r.c*Math.pow(s,2.2),y=y0+len*s;
      if(dil&&s>.62){const k=(s-.62)/.38;x+=dil*Math.pow(k,1.3);y=y0+len*(.62+(s-.62)*.5);}
      return [x,y];};
    const width=s=>Math.max(.18,r.w*wMul*(1-.7*Math.pow(s,1.3)));
    const sMax=clampv(1-endShort/len,.3,1);
    const N=28,A=[],B=[];
    const nrm=s=>{const a=center(Math.max(0,s-.01)),b=center(Math.min(1,s+.01));let dx=b[0]-a[0],dy=b[1]-a[1];const m=Math.hypot(dx,dy)||1;return [dx/m,dy/m]};
    for(let i=0;i<=N;i++){const s=i/N*sMax,[x,y]=center(s),[dx,dy]=nrm(s),w=width(s)/2;A.push([x-dy*w,y+dx*w]);B.push([x+dy*w,y-dx*w]);}
    const [ax,ay]=center(sMax),[dx,dy]=nrm(sMax);
    const tip=[ax+dx*width(sMax)*.5,ay+dy*width(sMax)*.5];
    return {poly:[...A,tip,...B.reverse()],center,width,sMax,nrm};
  }
  function mk(inst){const t=inst.t,cs=Math.cos(inst.rot),sn=Math.sin(inst.rot);
    return (x,y)=>{const X=x*inst.side*MM,Y=(y-t.H)*MM*inst.dir;return [inst.cx+X*cs-Y*sn,inst.cy+X*sn+Y*cs]}}
  function sp(pts,tf,closed=true){
    const P=pts.map(p=>tf(p[0],p[1])),path=new Path2D(),n=P.length,at=i=>closed?P[(i+n)%n]:P[clampv(i,0,n-1)];
    path.moveTo(P[0][0],P[0][1]);
    for(let i=0;i<(closed?n:n-1);i++){const p0=at(i-1),p1=at(i),p2=at(i+1),p3=at(i+2);
      path.bezierCurveTo(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,p2[0],p2[1]);}
    if(closed) path.closePath();
    return path;
  }
  function geom(inst){
    const t=inst.t,tf=mk(inst);
    const e=t.dec?.8:t.k==='mol'?1.8:t.k==='pre'?1.4:1.0,si=t.dec?.5:t.k==='mol'?1.1:t.k==='pre'?.9:.7;
    const ps=inst.calc?.45:(inst.ps||1)*(t.dec?1.25:1);
    let di=-1,best=-99;t.roots.forEach((r,i)=>{if(!r.ghost&&r.x>=best){best=r.x;di=i}});
    const roots=t.roots.map((r,i)=>{const dil=(inst.dil&&i===di)?inst.dil:0;const R=rootPts(t,r,dil);return {r,R,dil,ghost:!!r.ghost,path:sp(R.poly,tf)}});
    const floorY=t.k==='mol'?t.H+(t.trunk||3)*.55:t.H;
    const canals=roots.filter(o=>!o.ghost).map(o=>{const C=rootPts(t,o.r,o.dil,inst.calc?.09:.28*ps,.45,t.k==='mol'?floorY-.6:t.H-.8);return {C,path:sp(C.poly,tf),o}});
    return {t,tf,e,si,ps,roots,canals,
      crown:sp(inst.residual?residualPts(t):crownPts(t),tf),
      dentin:inst.residual?null:sp(crownPts(t,si,e),tf),
      trunk:t.trunk?sp([[-t.cv/2,t.H-.2],[t.cv/2,t.H-.2],[t.cv/2*.92,t.H+t.trunk],[0,t.H+t.trunk+.3],[-t.cv/2*.92,t.H+t.trunk]],tf):null,
      pulp:sp(pulpPts(t,ps),tf)};
  }
  function apexOf(G,o){const R=o.R;return G.tf(...R.center(R.sMax))}
  function rxTooth(p){return p.diag==='estetica'?(p.tooth===11?14:24):p.tooth}

  function neighbors(p){
    const n=rxTooth(p),t0=ttype(n),ant=t0.u<=3,Wf=ant?300:400,d=p.diag,out=[];
    const sideOf=nn=>{const qq=Math.floor(nn/10);return [2,3,6,7].includes(qq)?1:-1};const side=sideOf(n);
    const ok=x=>Math.abs(x-Wf/2)<=Wf/2-30;
    if(d==='siso'){const cx7=Wf/2-side*55;if(ok(cx7))out.push(n-1);const x2=cx7-side*(ttype(n-2).W/2+ttype(n-1).W/2-.25)*MM;if(ok(x2))out.push(n-2);return out}
    const spf=d==='ortoCaso'?.74:1;let cur=n,x=Wf/2,W=t0.W;
    for(let k=0;k<3;k++){const u=cur%10,qq=Math.floor(cur/10);const nn=u>1?cur-1:{1:21,2:11,3:41,4:31,5:61,6:51,7:81,8:71}[qq];const tn=ttype(nn);x=x-side*(W/2+tn.W/2-.25)*MM*spf;if(!ok(x))break;out.push(nn);cur=nn;W=tn.W;}
    cur=n;x=Wf/2;W=t0.W;
    for(let k=0;k<3;k++){const u=cur%10,qq=Math.floor(cur/10);let nn;if(qq>=5){if(u>=5)nn=(qq-4)*10+6;else nn=cur+1;}else{if(u>=7)break;nn=cur+1;}const tn=ttype(nn);x=x+side*(W/2+tn.W/2-.25)*MM*spf;if(!ok(x))break;out.push(nn);cur=nn;W=tn.W;if(qq>=5&&nn<50)break;}
    return out;
  }
  function build(p){
    const rnd=mul(p.id*9973+p.tooth*31+7);
    const n=rxTooth(p),t0=ttype(n),q=Math.floor(n/10);
    const ant=t0.u<=3,Wf=ant?300:400,Hf=ant?400:300;
    const lower=!t0.up,dir=lower?1:-1;
    const cej=lower?(ant?150:112):(ant?Hf-150:Hf-112);
    const sideOf=nn=>{const qq=Math.floor(nn/10);return [2,3,6,7].includes(qq)?1:-1};
    const age=p.idade||35, d=p.diag, f=p.flags||{};
    const psAge=age<25?1.25:age>55?.72:1;
    const insts=[];
    const add=(nn,cx,extra={})=>{const o={n:nn,t:ttype(nn),cx,cy:cej+(rnd()-.5)*5,side:sideOf(nn),dir,rot:(rnd()-.5)*.05,ps:psAge,...extra};insts.push(o);return o};
    const siso=d==='siso';
    const side=sideOf(n);
    let main;
    if(siso){
      const cx7=Wf/2-side*55;
      const m7=add(n-1,cx7);
      add(n-2,cx7-side*(ttype(n-2).W/2+m7.t.W/2-.25)*MM);
      main=add(n,cx7+side*102,{main:true,cy:cej+8,rot:-side*.72});
    } else {
      main=add(n,Wf/2+(rnd()-.5)*14,{main:true});
      const dMes=-side;
      let cur=n,x=main.cx,W=t0.W;
      const spf=d==='ortoCaso'?.74:1,xr=()=>d==='ortoCaso'?{rot:(rnd()-.5)*.3,cy:cej+(rnd()-.5)*14}:{};
      for(let k=0;k<3;k++){const u=cur%10,qq=Math.floor(cur/10);const nn=u>1?cur-1:{1:21,2:11,3:41,4:31,5:61,6:51,7:81,8:71}[qq];const tn=ttype(nn);x=x+dMes*(W/2+tn.W/2-.25)*MM*spf;if(x<-80||x>Wf+80)break;add(nn,x,xr());cur=nn;W=tn.W;}
      cur=n;x=main.cx;W=t0.W;
      for(let k=0;k<3;k++){const u=cur%10,qq=Math.floor(cur/10);let nn;if(qq>=5){if(u>=5)nn=(qq-4)*10+6;else nn=cur+1;}else{if(u>=8)break;nn=cur+1;}const tn=ttype(nn);x=x+side*(W/2+tn.W/2-.25)*MM*spf;if(x<-80||x>Wf+80)break;add(nn,x,xr());cur=nn;W=tn.W;if(qq>=5&&nn<50)break;}
      if(d==='ortoCaso'){main.rot+=(rnd()-.5)*.25;}
    }
    // configuração da patologia
    main.dil=f.dilacerada?3.2:0; main.calc=!!f.calcificado;
    if(d==='ausencia') main.missing=true;
    if(d==='infTroca') main.t={...main.t,roots:main.t.roots.map(r=>({...r,L:r.L*.35}))};
    if(d==='infCarie') main.caries={type:'prox',depth:.5,lbl:'Cárie ocluso-distal em dentina no decíduo, distante da polpa'};
    if(d==='infPulpo') main.caries={type:'occ',depth:1.08,cav:true};
    // germes dos permanentes sob os decíduos
    insts.filter(o=>o.t.dec).forEach(o=>{const qq=Math.floor(o.n/10),u=o.n%10,perm=(qq-4)*10+u,tp=ttype(perm);
      const gt={...tp,trunk:null,roots:tp.roots.filter(r=>!r.ghost).slice(0,1).map(r=>({...r,x:0,c:0,L:u<=3?3.5:1.6,w:r.w*1.05}))};
      const erupt=d==='infTroca'&&o===main;
      const occ=o.cy+dir*(erupt?-.3:(o.t.trunk?o.t.trunk+4.2:6.5))*MM;
      insts.push({n:perm,t:gt,cx:o.cx+(erupt?o.side*1.4*MM:(rnd()-.5)*6),cy:occ+dir*gt.H*MM,side:o.side,dir,rot:(rnd()-.5)*.08,ps:1.5,germ:true,erupt});});
    const marks=[];
    let lossMM=1.3+rnd()*.5+(age>50?1:0);
    if(d==='perio') lossMM=4.6+rnd()*1.2;
    if(d==='pulpIrrev') main.caries={type:'occ',depth:1.08,cav:true};
    if(d==='profunda') main.caries={type:'occ',depth:.86};
    if(d==='reversivel') main.caries={type:'occ',depth:.42};
    if(d==='necrose'){main.resto=ant?'comp':'amal';main.sec=true;main.lesion=true;}
    if(d==='condenado'){main.residual=true;}
    if(d==='fraturaVertical'){main.endo=true;main.resto='core';main.jhalo=true;}
    if(d==='endoFalha'||d==='limaFraturada'){main.endo=true;main.endoShort=true;main.resto='amal';main.lesion=true;if(d==='limaFraturada')main.file=true;}
    if(d==='cistoGrande'){main.resto='amal';main.sec=true;main.lesion=true;main.bigLesion=true;}
    if(d==='reabsInterna'){main.reabs=true;}
    if((d==='checkup'||d==='estetica')&&f.cariesOculta){main.caries={type:'prox',depth:.55};}
    if(d==='fraturaAnterior'){main.fxCrown=true;main.rootFx=!!f.rootFx;}
    // achados definidos pelo caso
    Object.assign(main,p.achados||{});
    // distratores em vizinhos
    insts.forEach(o=>{if(o===main||o.germ)return;const r=rnd();if(!f.oldRestos&&(o.t.k==='mol'||o.t.k==='pre')){if(r<.25)o.resto='amal';else if(r<.3){o.resto='core';o.endo=true;}} if(d==='perio')o.calculus=true;});
    (f.oldRestos||[]).forEach(r=>{const o=insts.find(o=>o.n===r.n&&!o.germ&&o!==main);if(o){o.resto=r.endo?'core':'amal';o.endo=!!r.endo;o.oldLbl=true;}});
    if(f.calculo&&d!=='perio') main.calculus=true;
    if(d==='perio') main.calculus=true;
    if(d==='estetica'&&f.cariesOculta){const nb=insts.find(o=>o.n===n+1&&!o.germ);if(nb){nb.caries={type:'prox',depth:.4,mesial:true,lbl:`Cárie interproximal na mesial do ${nb.n}`};nb.resto=null;nb.endo=false;}}
    if(f.outrasCaries&&f.otherTeeth)f.otherTeeth.forEach(ot=>{const o=insts.find(o=>o.n===ot.n&&!o.germ&&o!==main);if(!o)return;o.resto=null;o.endo=false;
      o.caries=ot.f==='oclusal'?{type:'occ',depth:.4,lbl:`Cárie oclusal em dentina no ${ot.n}`}:{type:'prox',depth:.4,mesial:ot.f==='mesial',lbl:`Cárie na ${ot.f} do ${ot.n} (confere com o exame clínico)`};});

    const N=Wf*Hf;
    const mark=(pt,r,label)=>marks.push({x:pt[0],y:pt[1],r,label});
    const G=new Map();insts.forEach(o=>G.set(o,geom(o)));
    const mg=G.get(main);
    const mc=document.createElement('canvas');mc.width=Wf;mc.height=Hf;const m=mc.getContext('2d',{willReadFrequently:true});
    const M=fn=>{m.globalCompositeOperation='source-over';m.clearRect(0,0,Wf,Hf);m.fillStyle='#fff';m.strokeStyle='#fff';m.lineJoin='round';m.lineCap='round';fn(m);m.globalCompositeOperation='source-over';const d=m.getImageData(0,0,Wf,Hf).data,o=new Float32Array(N);for(let i=0;i<N;i++)o[i]=d[i*4+3]/255;return o};
    const blur=(src,r,passes=2)=>{let a=Float32Array.from(src);if(r<=0)return a;r=Math.max(1,Math.round(r));const t=new Float32Array(N);
      for(let p=0;p<passes;p++){
        for(let y=0;y<Hf;y++){let s=0;const o=y*Wf;for(let k=-r;k<=r;k++)s+=a[o+clampv(k,0,Wf-1)];for(let x=0;x<Wf;x++){t[o+x]=s/(2*r+1);s+=a[o+clampv(x+r+1,0,Wf-1)]-a[o+clampv(x-r,0,Wf-1)];}}
        for(let x=0;x<Wf;x++){let s=0;for(let k=-r;k<=r;k++)s+=t[clampv(k,0,Hf-1)*Wf+x];for(let y=0;y<Hf;y++){a[y*Wf+x]=s/(2*r+1);s+=t[clampv(y+r+1,0,Hf-1)*Wf+x]-t[clampv(y-r,0,Hf-1)*Wf+x];}}
      }return a};
    const mkNoise=sc=>{const gw=Math.ceil(Wf/sc)+2,gh=Math.ceil(Hf/sc)+2,gr=new Float32Array(gw*gh);for(let i=0;i<gr.length;i++)gr[i]=rnd();
      return (x,y)=>{const fx=x/sc,fy=y/sc,ix=Math.floor(fx),iy=Math.floor(fy);let tx=fx-ix,ty=fy-iy;tx=tx*tx*(3-2*tx);ty=ty*ty*(3-2*ty);
        const a=gr[iy*gw+ix],b=gr[iy*gw+ix+1],c=gr[(iy+1)*gw+ix],e=gr[(iy+1)*gw+ix+1];return (a*(1-tx)+b*tx)*(1-ty)+(c*(1-tx)+e*tx)*ty}};
    const Dt=new Float32Array(N),Dr=new Float32Array(N),C=new Float32Array(N),Lz=new Float32Array(N),Bx=new Float32Array(N),Rad=new Float32Array(N);
    const addTo=(dst,src,k)=>{for(let i=0;i<N;i++)dst[i]+=src[i]*k};
    const maxTo=(dst,src,k=1)=>{for(let i=0;i<N;i++){const v=src[i]*k;if(v>dst[i])dst[i]=v}};

    // --- osso ---
    const seed=rnd()*10,noiseC=[...Array(80)].map(()=>rnd());
    const bell=xx=>{const v=Math.max(0,1-Math.abs(xx-main.cx)/(t0.W*MM*.8));return v*v*(3-2*v)};
    const crestAt=xx=>{let y=cej+dir*(lossMM*MM+3*Math.sin(xx/37+seed));if(d==='perio')y+=dir*(noiseC[Math.floor(Math.abs(xx)/10)%80]-.5)*9;if(main.missing)y+=dir*bell(xx)*(f.poorBone?3.6:1.2)*MM;if(d==='sensib')y+=dir*bell(xx)*1.4*MM;return y};
    const bonePath=new Path2D(),crestL=new Path2D();
    bonePath.moveTo(-5,crestAt(-5));crestL.moveTo(-5,crestAt(-5));
    for(let xx=0;xx<=Wf+6;xx+=6){bonePath.lineTo(xx,crestAt(xx));crestL.lineTo(xx,crestAt(xx));}
    bonePath.lineTo(Wf+6,lower?Hf+6:-6);bonePath.lineTo(-6,lower?Hf+6:-6);bonePath.closePath();
    const Bm=blur(M(c=>c.fill(bonePath)),2,2);
    const allSolid=blur(M(c=>{insts.forEach(o=>{if(o.missing)return;const Gm=G.get(o);c.fill(Gm.crown);if(Gm.trunk)c.fill(Gm.trunk);Gm.roots.forEach(r=>{if(!r.ghost)c.fill(r.path)})})}),1,1);
    const n1=mkNoise(lower?8:5.5),n2=mkNoise(lower?3.6:2.6),n3=mkNoise(40),n4=mkNoise(1.7);
    const Db=new Float32Array(N);
    const dens=lower?(ant?.42:.36):.39;
    for(let y=0;y<Hf;y++)for(let xx=0;xx<Wf;xx++){const i=y*Wf+xx;if(Bm[i]<=0)continue;
      const r1=1-Math.abs(2*n1(xx,y)-1),r2=1-Math.abs(2*n2(xx,y)-1);
      let tex=dens+.2*Math.pow(r1,4)+.16*Math.pow(r2,3)+.07*(n4(xx,y)-.5)+.1*(n3(xx,y)-.5);
      const dist=dir*(y-crestAt(xx));tex*=.62+.38*clampv(dist/(1.6*MM),0,1);
      Db[i]=tex*Bm[i];}
    // lâmina dura / ligamento
    const rootPaths=[];insts.forEach(o=>{if(o.missing||o.germ)return;const Gm=G.get(o);if(Gm.trunk)rootPaths.push(Gm.trunk);Gm.roots.forEach(r=>{if(!r.ghost)rootPaths.push(r.path)})});
    const ring=w=>M(c=>{c.lineWidth=w;rootPaths.forEach(p=>c.stroke(p));c.globalCompositeOperation='destination-out';rootPaths.forEach(p=>c.fill(p));});
    const PDL=blur(ring(d==='perio'?5.4:4.4),1,1),LD=blur(ring(8.6),1,1);
    for(let i=0;i<N;i++){const ld=Math.max(0,LD[i]-PDL[i]);Db[i]=Db[i]*(1-.62*PDL[i]*Bm[i])+.36*ld*Bm[i];}
    // crista cortical
    const crestM=blur(M(c=>{c.lineWidth=2;c.stroke(crestL)}),1,1);for(let i=0;i<N;i++)Db[i]+=.2*crestM[i]*Bm[i]*(1-allSolid[i]);

    // --- reparos anatômicos e patologia óssea ---
    const mainApices=mg.roots.filter(r=>!r.ghost).map(r=>apexOf(mg,r));
    const apexY=lower?Math.max(...mainApices.map(a=>a[1])):Math.min(...mainApices.map(a=>a[1]));
    const radiol=(msk,k)=>{for(let i=0;i<N;i++)Db[i]*=1-k*msk[i]};
    const opaq=(msk,k)=>{for(let i=0;i<N;i++)Db[i]+=k*msk[i]*Bm[i]};
    if(lower&&!ant&&!siso){const cy=apexY+4.5*MM;if(cy<Hf+12){radiol(blur(M(c=>{c.beginPath();c.moveTo(-5,cy-12);c.lineTo(Wf+5,cy-10);c.lineTo(Wf+5,cy+14);c.lineTo(-5,cy+13);c.fill()}),3),.42);
      opaq(blur(M(c=>{c.lineWidth=1.6;c.beginPath();c.moveTo(-5,cy-12);c.lineTo(Wf+5,cy-10);c.moveTo(-5,cy+13);c.lineTo(Wf+5,cy+14);c.stroke()}),1,1),.26);
      if(cy<Hf-8)mark([Wf*.2,cy],14,'Canal mandibular (anatomia normal)');}}
    if(lower&&(t0.u===4||t0.u===5)){const pmx=mainApices[0][0]+side*2.6*MM,pmy=apexY+2*MM;radiol(blur(M(c=>{c.beginPath();c.ellipse(pmx,pmy,2.2*MM,1.9*MM,0,0,6.29);c.fill()}),4),.62);mark([pmx,pmy],24,'Forame mentoniano: anatomia normal, não confundir com lesão');}
    if(!lower&&!ant){const fy=xx=>apexY-1.7*MM+7*Math.sin(xx/45+seed)+(main.missing?bell(xx)*(f.poorBone?3.2:1.2)*MM:0);
      radiol(blur(M(c=>{c.beginPath();c.moveTo(-5,-5);for(let xx=-5;xx<=Wf+5;xx+=6)c.lineTo(xx,fy(xx));c.lineTo(Wf+5,-5);c.fill()}),3),.72);
      opaq(blur(M(c=>{c.lineWidth=2;c.beginPath();for(let xx=-5;xx<=Wf+5;xx+=6)xx>-5?c.lineTo(xx,fy(xx)):c.moveTo(xx,fy(xx));c.stroke()}),1,1),.4);
      mark([Wf*.18,fy(Wf*.18)],16,'Assoalho do seio maxilar');}
    if(!lower&&ant){const c1=insts.find(o=>o.t.u===1&&insts.some(z=>z!==o&&z.t.u===1));const ny=apexY-7*MM;
      radiol(blur(M(c=>{c.fillRect(-5,-5,Wf+10,ny+5)}),4),.75);opaq(blur(M(c=>{c.lineWidth=2;c.beginPath();c.moveTo(-5,ny+4);c.quadraticCurveTo(Wf/2,ny-8,Wf+5,ny+4);c.stroke()}),1,1),.4);
      if(c1){const mx=c1.cx-c1.side*(c1.t.W/2)*MM;radiol(blur(M(c=>{c.lineWidth=1.3;c.beginPath();c.moveTo(mx,cej-2*MM);c.lineTo(mx+3,ny);c.stroke()}),1,1),.35);
        radiol(blur(M(c=>{c.beginPath();c.ellipse(mx,apexY-.8*MM,2*MM,2.9*MM,0,0,6.29);c.fill()}),4),.6);mark([mx,apexY-.8*MM],28,'Forame incisivo e sutura palatina mediana (anatomia normal)');}}
    if(lower&&ant){const c1=insts.find(o=>o.t.u===1&&insts.some(z=>z!==o&&z.t.u===1));if(c1){const mx=c1.cx-c1.side*(c1.t.W/2)*MM,ly=apexY+3.2*MM;if(ly<Hf-10){
      opaq(blur(M(c=>{c.lineWidth=3;c.beginPath();c.arc(mx,ly,1.7*MM,0,6.29);c.stroke()}),1,1),.35);radiol(blur(M(c=>{c.beginPath();c.arc(mx,ly,.7*MM,0,6.29);c.fill()}),1,1),.7);mark([mx,ly],18,'Forame lingual (anatomia normal)');}}}
    let canalBand=null;
    if(siso){
      const ex=side>0?Wf:0;
      opaq(blur(M(c=>{c.beginPath();c.moveTo(ex-side*75,Hf+5);c.lineTo(ex-side*25,-5);c.lineTo(ex+side*5,-5);c.lineTo(ex+side*5,Hf+5);c.fill()}),8),.22);
      opaq(blur(M(c=>{c.lineWidth=3;c.beginPath();c.moveTo(ex-side*100,Hf+5);c.quadraticCurveTo(ex-side*60,Hf*.5,ex-side*30,crestAt(ex)-10);c.stroke()}),1,1),.3);
      mark([ex-side*55,Hf*.45],18,'Borda anterior do ramo / linha oblíqua externa');
      const ax=mainApices.map(a=>a[0]),aMin=Math.min(...ax),aMax=Math.max(...ax);
      const cy0=f.superpos?apexY-6:apexY+3.4*MM,slope=.1*side,yc=xx=>cy0+slope*(xx-main.cx);
      canalBand=new Path2D();canalBand.moveTo(-5,yc(-5)-13);canalBand.lineTo(Wf+5,yc(Wf+5)-13);canalBand.lineTo(Wf+5,yc(Wf+5)+13);canalBand.lineTo(-5,yc(-5)+13);canalBand.closePath();
      radiol(blur(M(c=>c.fill(canalBand)),2),.45);
      opaq(blur(M(c=>{c.lineWidth=1.6;const seg=(a,b,off)=>{c.beginPath();c.moveTo(a,yc(a)+off);c.lineTo(b,yc(b)+off);c.stroke()};
        if(f.superpos){seg(-5,aMin-8,-13);seg(aMax+8,Wf+5,-13);seg(-5,Wf+5,13);}else{seg(-5,Wf+5,-13);seg(-5,Wf+5,13);}}),1,1),.34);
      mark([(aMin+aMax)/2,yc((aMin+aMax)/2)+14],22,f.superpos?'Ápices sobre o canal mandibular: interrupção da linha radiopaca e escurecimento da raiz (sinais de risco)':'Canal mandibular distante dos ápices');
      const fol=sp(crownPts(main.t,-1.7,-1.7),mg.tf);
      radiol(blur(M(c=>c.fill(fol)),2),.9);opaq(blur(M(c=>{c.lineWidth=1.4;c.stroke(fol)}),1,1),.32);
      mark(mg.tf(0,main.t.H*.3),26,'Espaço pericoronário (folículo) de siso mesioangular impactado contra o 2º molar');
    }
    if(main.lesion){mg.roots.filter(r=>!r.ghost).forEach((r,i)=>{if(main.t.k==='mol'&&i>0&&(main.lesionMM||rnd()<.4))return;const [ax,ay]=apexOf(mg,r);if(main.bigLesion&&i>0)return;const rr=(main.lesionMM||(main.bigLesion?6.8+rnd()*.8:2.2+rnd()*1.1))*MM;
      radiol(blur(M(c=>{c.beginPath();c.ellipse(ax,ay+dir*rr*.25,rr,rr*.85,rnd()*.5,0,6.29);c.fill()}),3),.86);mark([ax,ay+dir*rr*.25],main.bigLesion?rr*.7:rr+4,main.bigLesion?'Lesão radiolúcida extensa com halo cortical: compatível com cisto periapical':'Lesão radiolúcida periapical com perda da lâmina dura');
      if(main.bigLesion)opaq(blur(M(c=>{c.lineWidth=3;c.beginPath();c.ellipse(ax,ay+dir*rr*.25,rr*1.02,rr*.87,0,0,6.29);c.stroke()}),1,1),.3);});}
    if(main.ligamento){const rs=mg.roots.filter(r=>!r.ghost);
      radiol(blur(M(c=>{c.lineWidth=main.ligamento;rs.forEach(r=>c.stroke(r.path));c.globalCompositeOperation='destination-out';rs.forEach(r=>c.fill(r.path));if(mg.trunk)c.fill(mg.trunk);c.fill(mg.crown)}),1,1),.8);
      const a=apexOf(mg,rs[0]);mark(a,18,'Espaço do ligamento periodontal aumentado');}
    if(main.cone){const r=mg.roots.filter(o=>!o.ghost)[0],[ax,ay]=apexOf(mg,r),x0=ax+side*30,y0=cej-dir*8;
      addTo(Dr,blur(M(c=>{c.lineWidth=5;c.beginPath();c.moveTo(x0,y0);c.bezierCurveTo(x0+side*10,y0+dir*45,ax+side*38,ay-dir*30,ax+side*4,ay+dir*3);c.stroke()}),1,1),2.6);
      mark([ax+side*26,ay-dir*26],18,'Cone de guta-percha colocado na fístula: a ponta mostra de onde vem o pus');}
    if(main.jhalo){const r=mg.roots.filter(o=>!o.ghost).sort((a,b)=>a.r.x-b.r.x)[0],R=r.R,pts=[];
      for(let s=.3;s<=R.sMax+.001;s+=.05){const [cx,cy]=R.center(s),[dx,dy]=R.nrm(s),w=R.width(s)/2+.8;pts.push([cx+dy*w,cy-dx*w]);}
      const [ax,ay]=R.center(R.sMax),[dx,dy]=R.nrm(R.sMax);pts.push([ax+dx*1.3,ay+dy*1.3]);
      for(let s=R.sMax;s>=.72;s-=.06){const [cx,cy]=R.center(s),[dx2,dy2]=R.nrm(s),w=R.width(s)/2+.8;pts.push([cx-dy2*w,cy+dx2*w]);}
      const jp=sp(pts,mg.tf,false);radiol(blur(M(c=>{c.lineWidth=1.5*MM;c.stroke(jp)}),3),.82);
      mark(mg.tf(...R.center(.75)),30,'Radiolucidez em "J" (halo) ao longo da raiz: sugere fratura radicular vertical');}
    if(main.residual&&main.t.trunk){const t=main.t,fz=sp([[-t.cv*.3,t.H+t.trunk-.2],[t.cv*.3,t.H+t.trunk-.2],[t.cv*.12,t.H+t.trunk+2.8],[-t.cv*.12,t.H+t.trunk+2.8]],mg.tf);radiol(blur(M(c=>c.fill(fz)),3),.75);mark(mg.tf(0,t.H+t.trunk+1),18,'Rarefação óssea na região de furca');}
    if(d==='perio') mark([main.cx+side*(t0.W/2+.4)*MM,crestAt(main.cx+side*(t0.W/2)*MM)],14,`Perda óssea horizontal: crista a ~${lossMM.toFixed(0)} mm da JCE`);

    // germes: cripta/folículo
    let gm=false;insts.filter(o=>o.germ).forEach(o=>{const Gm=G.get(o);const fol=sp(crownPts(o.t,-1.1,-1.1),Gm.tf);radiol(blur(M(c=>c.fill(fol)),2),.85);opaq(blur(M(c=>{c.lineWidth=1.4;c.stroke(fol)}),1,1),.3);
      if(!gm){gm=true;mark(Gm.tf(0,o.t.H*.4),20,o.erupt?'Incisivo permanente em erupção por lingual; raiz do decíduo quase toda reabsorvida':'Germe do dente permanente sucessor (normal na dentição mista)');}});
    if(main.missing) mark([main.cx,crestAt(main.cx)+dir*2*MM],26,f.poorBone?'Área edêntula com reabsorção óssea acentuada (precisa de enxerto)':'Área edêntula com rebordo ósseo adequado para implante');
    if(d==='sensib') mark([main.cx+side*(t0.cv/2)*MM,crestAt(main.cx)],14,'Leve perda óssea na crista (recessão gengival); sem cárie');
    if(d==='ortoCaso') mark([main.cx,cej-dir*3*MM],30,'Apinhamento: coroas sobrepostas e giroversões');
    // --- dentes: espessura projetada ---
    for(const o of insts){if(o.missing)continue;const Gm=G.get(o),t=o.t;
      const solid=M(c=>{c.fill(Gm.crown);if(Gm.trunk)c.fill(Gm.trunk);Gm.roots.forEach(r=>{if(!r.ghost)c.fill(r.path)})});
      const s1=blur(solid,1,1),sb=blur(solid,Math.max(5,t.cv*MM*.3),2),tv=.94+rnd()*.12;
      for(let i=0;i<N;i++){if(s1[i]<=0)continue;const th=.35+.65*Math.pow(clampv(sb[i]*1.7-.35,0,1),.85);Dt[i]+=1.12*tv*th*s1[i];}
      Gm.roots.forEach(r=>{if(r.ghost){const gm=blur(M(c=>c.fill(r.path)),6);addTo(Dt,gm,.32);}});
      if(!o.residual){const en=blur(M(c=>{c.fill(Gm.crown);c.globalCompositeOperation='destination-out';c.fill(Gm.dentin)}),1,2);for(let i=0;i<N;i++)Dt[i]+=.95*Math.sqrt(en[i]);}
      const pm=M(c=>{if(o.residual){c.save();const cl=new Path2D();cl.addPath(Gm.crown);if(Gm.trunk)cl.addPath(Gm.trunk);c.clip(cl);c.fill(Gm.pulp);c.restore();}else c.fill(Gm.pulp);Gm.canals.forEach(cn=>c.fill(cn.path))});
      const pb=blur(pm,1,2);const pk=o.calc?.35:.78;for(let i=0;i<N;i++)Dt[i]-=pk*pb[i];
      if(o.calc){const [sx,sy]=Gm.tf(0,t.H-.6);addTo(Dr,blur(M(c=>{c.beginPath();c.ellipse(sx,sy,3,2.2,0,0,6.29);c.fill()}),1,1),.6);}
      if(o===main&&o.calc) mark(Gm.tf(0,t.H+3),20,'Câmara pulpar reduzida e canais atrésicos/calcificados (nódulo pulpar)');
      if(o===main&&o.dil){const r=Gm.roots.find(r=>r.dil);if(r) mark(Gm.tf(...r.R.center(.88)),22,'Dilaceração radicular no terço apical');}
      if(o===main&&o.reabs){const r0=Gm.roots.find(r=>!r.ghost);if(r0){const [cx,cy]=r0.R.center(o.reabsEm||.42),w=r0.R.width(o.reabsEm||.42);const [px,py]=Gm.tf(cx,cy);const rm=blur(M(c=>{c.beginPath();c.ellipse(px,py,Math.max(w*.5,1.6)*MM,2.4*MM,o.rot,0,6.29);c.fill()}),2,2);for(let i=0;i<N;i++)Dt[i]-=.85*rm[i];mark([px,py],24,`Alargamento oval do canal no terço ${o.reabsEm<.33?'cervical':'médio'}: reabsorção interna`);}}
    }
    // --- sobreposições: cáries, restaurações, fraturas ---
    for(const o of insts){if(o.missing)continue;const Gm=G.get(o),t=o.t,tf=Gm.tf,isM=o===main;
      if(o.caries){const cr=o.caries;let cm;
        if(cr.type==='occ'){const e=Gm.e,rf=roofY(t,Gm.ps),yb=e+cr.depth*(rf-e),x0=t.W*.03;
          const pts=[[x0-.6,-.3],[x0+.6,-.3],[x0+1,e],[x0+2.1,e+.35*(yb-e)],[x0+1.5,yb],[x0,yb+.5],[x0-1.5,yb],[x0-2.1,e+.35*(yb-e)],[x0-1,e]];
          cm=M(c=>{c.save();c.clip(Gm.crown);c.fill(sp(pts,tf));c.restore()});
          if(!isM&&cr.lbl)mark(tf(x0,(e+yb)/2),16,cr.lbl);
          if(isM){const lbl=cr.lbl?cr.lbl:cr.depth>=1?'Cárie oclusal profunda em comunicação com a câmara pulpar':cr.depth>.7?'Cárie profunda próxima ao corno pulpar (dentina remanescente fina)':'Cárie oclusal em dentina, distante da polpa';mark(tf(x0,(e+yb)/2),18,lbl);}
        } else {const s=cr.mesial?-1:1,hy=t.H*.38,W=t.W,dd=1.2+cr.depth*2.6;
          cm=M(c=>{c.save();c.clip(Gm.crown);c.fill(sp([[s*(W/2+.2),hy-1.2],[s*(W/2+.2),hy+1.2],[s*(W/2-1.1),hy]],tf));c.fill(sp([[s*(W/2-.9),hy-1.1],[s*(W/2-.9-dd),hy+.2],[s*(W/2-.9),hy+1.5]],tf));c.restore()});
          mark(tf(s*(W/2-1),hy),14,cr.lbl?cr.lbl:cr.mesial?'Cárie interproximal na face mesial do vizinho':'Cárie interproximal (esmalte e dentina) na face distal');}
        maxTo(C,blur(cm,2,2),1);}
      if(o.resto==='amal'&&!o.residual){const W=t.W,H=t.H,j=()=>(rnd()-.5)*.35;
        if(o.sec){maxTo(C,blur(M(c=>{c.save();c.clip(Gm.crown);c.fill(sp([[-W*.2,2.6],[W*.26,2.5],[W*.2,4.3],[-W*.15,4.3]],tf));c.restore()}),2,2),.9);if(isM)mark(tf(0,3.7),16,'Restauração metálica com cárie secundária sob o assoalho');}
        addTo(Dr,blur(M(c=>c.fill(sp([[-W*.24+j(),-.3],[W/2+.25,-.3],[W/2+.25,H*.6],[W*.3,H*.64+j()],[W*.24+j(),2.9],[-W*.2+j(),3+j()]],tf))),1,1),3.2);}
      if(o.resto==='resina'){const W=t.W,H=t.H;addTo(Dr,blur(M(c=>c.fill(sp([[W*.02,.6],[W/2+.1,.4],[W/2+.1,H*.5],[W*.28,H*.52],[W*.05,3]],tf))),1,1),.75);if(isM)mark(tf(W*.3,2.2),14,'Restauração de resina recente, bem adaptada');}
      if(o.resto==='comp'){const W=t.W,H=t.H;addTo(Dr,blur(M(c=>c.fill(sp([[-W/2-.05,-.2],[-W*.05,-.2],[-W*.15,H*.36],[-W/2-.05,H*.46]],tf))),1,1),.55);
        maxTo(C,blur(M(c=>{c.lineWidth=2.2;c.stroke(sp([[-W*.05,-.2],[-W*.15,H*.36],[-W/2-.05,H*.46]],tf,false))}),1,1),.8);
        if(isM) mark(tf(-W*.25,H*.2),16,'Restauração em resina com margem infiltrada');}
      if(o.endo){const sh=o.endoShort;Gm.roots.filter(r=>!r.ghost).forEach(r=>{const Cc=rootPts(t,r.r,r.dil,sh?.36:.3,sh?3.2+rnd()*.8:1,t.k==='mol'?t.H+(t.trunk||3)*.3:t.H-1);const fm=blur(M(c=>c.fill(sp(Cc.poly,tf))),1,1);if(sh){const vn=mkNoise(3);for(let yy=0;yy<Hf;yy++)for(let xx=0;xx<Wf;xx++){const i=yy*Wf+xx;if(fm[i]>0)fm[i]*=.55+.45*vn(xx,yy);}}addTo(Dr,fm,sh?1.9:2.4);});
        if(o.file&&isM){const r0=Gm.roots.filter(r=>!r.ghost)[0];if(r0){const pp=[];for(let s=.66;s<=.9;s+=.04)pp.push(r0.R.center(s));addTo(Dr,blur(M(c=>{c.lineWidth=.32*MM;c.stroke(sp(pp,tf,false))}),1,1),3.6);mark(tf(...r0.R.center(.78)),16,'Fragmento de lima fraturada no terço apical (radiopaco, fino e contínuo)');}}
        if(sh&&isM){const r0=Gm.roots.filter(r=>!r.ghost)[0];if(r0)mark(tf(...r0.R.center(.8)),20,'Obturação curta (~3 mm aquém do ápice) e com falhas de condensação: canal mal tratado');}
        const big=o.resto==='core'&&Gm.roots.filter(r=>!r.ghost).sort((a,b)=>b.r.w-a.r.w)[0];if(big){const R=big.R,pp=[];for(let s=0;s<=.42;s+=.07)pp.push(R.center(s));addTo(Dr,blur(M(c=>{c.lineWidth=1.3*MM;c.stroke(sp(pp,tf,false))}),1,1),2.6);}
        if(o.resto==='core'){const W=t.W,H=t.H;addTo(Dr,blur(M(c=>c.fill(sp([[-W*.36,-.3],[W*.36,-.3],[W*.33,H*.8],[t.cv*.3,H+.8],[-t.cv*.3,H+.8],[-W*.33,H*.8]],tf))),1,1),3.2);}
        if(isM&&o.resto==='core') mark(tf(0,t.H+4),18,'Tratamento endodôntico prévio com retentor intrarradicular e núcleo metálico');
        if(o.oldLbl) mark(tf(0,t.H*.5),16,`Restauração antiga com canal no ${o.n} (satisfatória)`);}
      else if(o.oldLbl&&o.resto==='amal') mark(tf(0,t.H*.3),14,`Restauração antiga no ${o.n}, sem sinais de cárie`);
      if(o.residual){maxTo(C,blur(M(c=>{c.save();c.clip(Gm.crown);c.fill(sp([[-t.cv*.45,t.H-2],[t.cv*.45,t.H-2],[t.cv*.3,t.H+.9],[-t.cv*.3,t.H+.9]],tf));c.restore()}),2,2),.9);
        if(isM) mark(tf(0,t.H-.3),22,'Destruição coronária total: raiz residual com cárie abaixo da crista óssea');}
      if(o.fxCrown){const W=t.W,H=t.H;maxTo(C,M(c=>c.fill(sp([[-W/2-.3,-1.2],[-W*.08,-1.2],[-W*.14,-.2],[-W/2-.3,H*.33]],tf))),1);mark(tf(-W*.28,H*.1),18,'Fratura do ângulo incisal (esmalte e dentina)');}
      if(o.rootFx){const r=Gm.roots[0].R,[cx,cy]=r.center(.5),[dx,dy]=r.nrm(.5),w=r.width(.5)/2+.5;const a2=tf(cx+dy*w,cy-dx*w+.4),b2=tf(cx-dy*w,cy+dx*w-.4);
        maxTo(C,blur(M(c=>{c.lineWidth=.45*MM;c.beginPath();c.moveTo(...a2);c.lineTo(...b2);c.stroke()}),1,1),.95);mark(tf(cx,cy),20,'Linha de fratura radicular horizontal no terço médio');}
      if(o.calculus){[-1,1].forEach(s=>{if(rnd()<.35)return;const y0=t.H+.6+rnd()*.8,xx=s*(t.cv/2+.05);addTo(Dr,blur(M(c=>c.fill(sp([[xx,y0-.5],[xx+s*.7,y0+.2],[xx,y0+1]],tf))),1,1),.9);});
        if(o===main) mark(tf(t.cv/2+.4,t.H+1),12,'Cálculo subgengival (espículas radiopacas)');}
    }
    if(siso&&f.superpos&&canalBand){const dk=blur(M(c=>{c.save();c.clip(canalBand);mg.roots.forEach(r=>c.fill(r.path));c.restore()}),1,1);for(let i=0;i<N;i++)Dt[i]*=1-.32*dk[i];}

    // --- formação da imagem ---
    const nS=mkNoise(60),nG=mkNoise(1.3);
    const D=new Float32Array(N);
    for(let y=0;y<Hf;y++)for(let xx=0;xx<Wf;xx++){const i=y*Wf+xx;
      const soft=.42+.07*(nS(xx,y)-.5);
      D[i]=soft+Db[i]+Math.max(0,Dt[i])*(1-.82*C[i])+Dr[i];}
    const Db2=blur(D,1,1);
    const c=document.createElement('canvas');c.width=Wf;c.height=Hf;const x=c.getContext('2d');
    const im=x.createImageData(Wf,Hf),dd=im.data;
    const expo=.93+rnd()*.12,rad=14;
    for(let y=0;y<Hf;y++)for(let xx=0;xx<Wf;xx++){const i=y*Wf+xx;
      const B=1-Math.exp(-expo*Db2[i]);
      let v=clampv((B-.2)/.77,0,1);v=Math.pow(v,1.08);
      const dx=xx/Wf-.5,dy=y/Hf-.5;
      let o=255*v+(nG(xx,y)-.5)*10+(rnd()-.5)*9-(dx*dx+dy*dy)*26+6;
      o=clampv(o,4,252);
      let al=255;const cx2=xx<rad?rad:xx>Wf-1-rad?Wf-1-rad:xx,cy2=y<rad?rad:y>Hf-1-rad?Hf-1-rad:y;const dr=Math.hypot(xx-cx2,y-cy2);if(dr>rad)al=0;else if(dr>rad-1)al=Math.round(255*(rad-dr));
      dd[i*4]=o;dd[i*4+1]=o;dd[i*4+2]=Math.min(255,o*1.015+1);dd[i*4+3]=al;}
    x.putImageData(im,0,0);
    const px=Wf-20,py=20;x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=2;x.beginPath();x.arc(px,py,5,0,6.29);x.stroke();x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.arc(px+1,py+1,3.5,0,6.29);x.fill();
    return {url:c.toDataURL('image/png'),w:Wf,h:Hf,marks,tooth:n};
  }
  function get(p){const key=p.id+'|'+p.diag+'|'+p.tooth;if(!cache[key])cache[key]=build(p);return cache[key];}
  return {get,rxTooth,neighbors};
})();
