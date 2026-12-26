/* La "yo virtual": figura dibujada con medidas ajustables. Lienzo de 300 x 640. */
const PIELES=['#fbe3d3','#f3cdb2','#e6b48f','#cf9468','#a86d45','#7c4a2d','#54301d'];
const PELOS=['#1d1512','#3d2417','#6b3f22','#9c6636','#d9ad68','#b2452a','#9b9490','#e58fa6'];
const PEINADOS={flequillo:'Semirrecogido con flequillo',rodete:'Rodete',suelto:'Suelto largo',corto:'Corto',cola:'Cola de caballo',rulos:'Rulos'};
const AV0={piel:1,pelo:1,peinado:'flequillo',hombros:50,cintura:50,cadera:50,contextura:50,busto:50,base:'avatar'};
const osc=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
function medidas(a){
  const q=(v,min,max)=>min+(max-min)*v/100, g=q(a.contextura,-4,10);
  return {sh:q(a.hombros,35,49)+g*.5, wa:q(a.cintura,20,36)+g, hi:q(a.cadera,33,50)+g, g, bu:q(a.busto,-1,7)+g*.4};
}
function figura(a){
  const {sh,wa,hi,g,bu}=medidas(a), P=PIELES[a.piel]||PIELES[1], H=PELOS[a.pelo]||PELOS[1], S=osc(P,.86), c=150;
  const lado=(s)=>{ const x=v=>c+s*v;
    return {
      pierna:`M${x(hi)} 288C${x(hi+2)} 335 ${x(hi-9+g*.4)} 385 ${x(hi-14+g*.3)} 428C${x(hi-9+g*.4)} 465 ${x(hi-16)} 520 ${x(hi-23)} 578L${x(hi-22)} 592Q${x(hi-14)} 607 ${x(hi-20)} 612Q${x(hi-30)} 616 ${x(hi-37)} 608L${x(hi-35)} 578C${x(hi-39-g*.3)} 520 ${x(hi-40-g*.3)} 470 ${x(hi-34-g*.2)} 428C${x(5)} 390 ${x(2)} 340 ${x(0)} 304L${x(0)} 280Z`,
      brazo:`M${x(sh-13)} 124C${x(sh+3)} 124 ${x(sh+8)} 136 ${x(sh+9+g*.3)} 156C${x(sh+12+g*.3)} 185 ${x(sh+17)} 205 ${x(sh+20)} 226C${x(sh+26)} 250 ${x(sh+28)} 275 ${x(sh+29)} 300Q${x(sh+35)} 316 ${x(sh+29)} 332Q${x(sh+23)} 338 ${x(sh+20)} 326L${x(sh+19)} 302C${x(sh+14)} 275 ${x(sh+7)} 250 ${x(sh+3-g*.2)} 228C${x(sh-3-g*.2)} 205 ${x(sh-8)} 180 ${x(sh-12)} 158Z`
    }};
  const d=lado(1), z=lado(-1);
  const torso=`M${c-10} 96L${c-10} 108C${c-14} 118 ${c-sh+12} 119 ${c-sh+3} 127C${c-sh-2} 138 ${c-sh+6} 152 ${c-sh+9-bu} 172C${c-sh+9-bu*.6} 190 ${c-wa} 204 ${c-wa} 224C${c-wa} 246 ${c-hi} 262 ${c-hi} 290L${c} 308L${c+hi} 290C${c+hi} 262 ${c+wa} 246 ${c+wa} 224C${c+wa} 204 ${c+sh-9+bu*.6} 190 ${c+sh-9+bu} 172C${c+sh-6} 152 ${c+sh+2} 138 ${c+sh-3} 127C${c+sh-12} 119 ${c+14} 118 ${c+10} 108L${c+10} 96Z`;
  const malla=`M${c-sh+15} 118L${c-sh+10} 172L${c-70} 172L${c-70} 262L${c-hi-4} 270Q${c-16} 285 ${c-9} 309L${c+9} 309Q${c+16} 285 ${c+hi+4} 270L${c+70} 262L${c+70} 172L${c+sh-10} 172L${c+sh-15} 118L${c+sh-22} 118Q${c+16} 158 ${c} 158Q${c-16} 158 ${c-sh+22} 118Z`;
  const u='f'+Math.random().toString(36).slice(2,8);
  const atras={flequillo:`<path d="M122 56C108 92 104 134 110 188Q118 178 122 190Q136 160 141 118L159 118Q164 160 178 190Q182 178 190 188C196 134 192 92 178 56Z" fill="${osc(H,.85)}"/><path d="M116 110Q112 150 117 178M184 110Q188 150 183 178" fill="none" stroke="${osc(H,.65)}" stroke-width="1.5"/>`,
    rodete:`<circle cx="150" cy="23" r="15" fill="${H}"/><path d="M137 27Q150 35 163 27" fill="none" stroke="${osc(H,.7)}" stroke-width="2"/>`,
    suelto:`<path d="M121 62C113 100 112 140 119 172Q134 164 140 120L160 120Q166 164 181 172C188 140 187 100 179 62Z" fill="${osc(H,.85)}"/>`,
    corto:`<path d="M121 60C117 84 121 98 128 102L172 102C179 98 183 84 179 60Z" fill="${osc(H,.85)}"/>`,
    cola:`<path d="M166 38C200 40 194 92 200 130Q184 124 178 98C174 74 176 60 164 52Z" fill="${osc(H,.85)}"/>`,
    rulos:[[121,62,15],[116,82,15],[121,102,14],[179,62,15],[184,82,15],[179,102,14],[132,40,15],[168,40,15],[150,34,17]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${H}"/>`).join('')}[a.peinado]||'';
  return `<defs><clipPath id="${u}t"><path d="${torso}"/></clipPath><clipPath id="${u}c"><ellipse cx="150" cy="67" rx="25" ry="33"/></clipPath></defs>
  <ellipse cx="150" cy="613" rx="62" ry="8" fill="#000" opacity=".14"/>
  ${atras}
  <path d="${z.pierna}" fill="${P}"/><path d="${d.pierna}" fill="${S}"/>
  ${[-1,1].map(s=>`<path d="M${c+s*(hi-37)} 594Q${c+s*(hi-28)} 602 ${c+s*(hi-19)} 594Q${c+s*(hi-12)} 608 ${c+s*(hi-20)} 614Q${c+s*(hi-30)} 618 ${c+s*(hi-38)} 611Z" fill="#f0a9a4"/>`).join('')}
  <path d="${z.brazo}" fill="${P}"/><path d="${d.brazo}" fill="${S}"/>
  <path d="${torso}" fill="${P}"/>
  <g clip-path="url(#${u}t)"><path d="M140 100Q150 116 162 106L162 118Q150 122 140 112Z" fill="${S}"/>
    <path d="${malla}" fill="#7a1a3c"/><path d="M158 100C176 160 166 210 172 320L230 320L230 100Z" fill="#000" opacity=".12"/></g>
  <circle cx="125" cy="70" r="4.5" fill="${P}"/><circle cx="175" cy="70" r="4.5" fill="${S}"/>
  <ellipse cx="150" cy="67" rx="25" ry="33" fill="${P}"/>
  <g clip-path="url(#${u}c)"><path d="M164 30Q172 70 158 102L180 102V30Z" fill="${S}" opacity=".55"/></g>
  <path d="M${123} 64C120 38 134 29 150 29S180 38 177 64C172 56 168 50 163 45C152 53 134 52 129 54Q125 58 123 64Z" fill="${H}"/>
  ${a.peinado==='flequillo'?`<path d="M126 50Q150 38 174 50L172 60L167 56L163 60L158 56L153 60L148 56L143 60L138 56L133 60L128 57Z" fill="${H}"/><path d="M125 56C120 76 126 88 122 106M175 56C180 76 174 88 178 106" fill="none" stroke="${H}" stroke-width="2.6" stroke-linecap="round"/>`:''}
  <path d="M135 61q5-3 9 0M156 61q5-3 9 0" fill="none" stroke="${osc(H,.8)}" stroke-width="1.8" stroke-linecap="round"/>
  <ellipse cx="140" cy="68" rx="2.5" ry="3" fill="#2a1712"/><ellipse cx="160" cy="68" rx="2.5" ry="3" fill="#2a1712"/>
  <path d="M136.500 66q3.500-3 7 0M156.500 66q3.500-3 7 0" fill="none" stroke="#2a1712" stroke-width="1.300" stroke-linecap="round"/>
  <path d="M150 70l-2 8q2 2 4 .5" fill="none" stroke="${osc(P,.72)}" stroke-width="1.300" stroke-linecap="round"/>
  <path d="M143 85q3.500-2.500 7-.8q3.500-1.700 7 .8q-7 6.500-14 0Z" fill="#b8434a"/>
  <circle cx="134" cy="78" r="4.500" fill="#e8706a" opacity=".22"/><circle cx="166" cy="78" r="4.500" fill="#e8706a" opacity=".22"/>`;
}

/* Recorte de fondo en el navegador. La foto original nunca sale del dispositivo. */
function quitarFondo(orig, alfa, W, H, tol, semillas){
  /* semillas null: parte de los bordes. Con [x,y]: parte de ese punto. */
  const N=W*H, Y=new Float32Array(N), B=new Float32Array(N), R=new Float32Array(N);
  for(let i=0,j=0;i<N;i++,j+=4){const r=orig[j],g=orig[j+1],b=orig[j+2],y=.3*r+.59*g+.11*b;Y[i]=y*.55;B[i]=(b-y)*1.1;R[i]=(r-y)*1.3}
  const cola=new Int32Array(N), visto=new Uint8Array(N); let q=0, pal=[];
  const borde=[];
  if(semillas) borde.push(semillas[1]*W+semillas[0]);
  else { for(let x=0;x<W;x++) borde.push(x,(H-1)*W+x); for(let y=0;y<H;y++) borde.push(y*W,y*W+W-1); }
  const cub=new Map();
  for(const i of borde){const k=(Y[i]>>4)+','+(B[i]>>4)+','+(R[i]>>4);const c=cub.get(k)||[0,0,0,0];c[0]++;c[1]+=Y[i];c[2]+=B[i];c[3]+=R[i];cub.set(k,c)}
  for(const c of cub.values()) if(c[0]>=borde.length*.03) pal.push([c[1]/c[0],c[2]/c[0],c[3]/c[0]]);
  if(!pal.length) return;
  const t2=tol*tol, l2=(tol*.35+2)**2;
  const cerca=i=>{for(const p of pal){const a=Y[i]-p[0],b=B[i]-p[1],c=R[i]-p[2];if(a*a+b*b+c*c<t2)return true}return false};
  const suave=(i,j)=>{const a=Y[i]-Y[j],b=B[i]-B[j],c=R[i]-R[j];return a*a+b*b+c*c<l2};
  for(const i of borde) if(!visto[i]&&(orig[i*4+3]<20||cerca(i))){visto[i]=1;cola[q++]=i}
  for(let h=0;h<q;h++){const i=cola[h],x=i%W;
    for(const j of [x?i-1:-1,x<W-1?i+1:-1,i-W,i+W]) if(j>=0&&j<N&&!visto[j]&&(orig[j*4+3]<20||cerca(j)&&suave(i,j))){visto[j]=1;cola[q++]=j}}
  for(let i=0;i<N;i++) if(visto[i]) alfa[i]=0;
  if(!semillas){ /* saca manchitas sueltas */
    const g=new Int32Array(N), tam=[0]; let n=0;
    for(let s=0;s<N;s++) if(alfa[s]&&!g[s]){n++;q=0;cola[q++]=s;g[s]=n;
      for(let h=0;h<q;h++){const i=cola[h],x=i%W;for(const j of [x?i-1:-1,x<W-1?i+1:-1,i-W,i+W]) if(j>=0&&j<N&&alfa[j]&&!g[j]){g[j]=n;cola[q++]=j}} tam[n]=q}
    const max=Math.max(...tam); for(let i=0;i<N;i++) if(g[i]&&tam[g[i]]<max*.04) alfa[i]=0;
  }
}
/* Bordes suaves: come un píxel y promedia */
function suavizar(alfa,W,H){
  const o=new Uint8ClampedArray(alfa.length);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!alfa[i])continue;let s=0,n=0;
    for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const X=x+a,Y=y+b;n++;if(X>=0&&Y>=0&&X<W&&Y<H)s+=alfa[Y*W+X]}
    const m=s/n;o[i]=Math.min(alfa[i],Math.max(0,(m-90)*255/165))}
  return o;
}
