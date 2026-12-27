/* Los bichitos se mueven, se dejan acariciar, se levantan con el dedo, bailan y juntan estrellas. */
const Juego=(()=>{
  const quieto=matchMedia('(prefers-reduced-motion:reduce)'), azar=a=>a[Math.random()*a.length|0], $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}, pon=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
  let J={n:0,acc:'',son:true,...lee('seres-juego',{})}, lado=lee('seres-lado',{der:false,y:null});
  let ops={}, flota, esc=null, bailando=false, musicaMia=false, ultimo=Date.now(), ctx, relojes=[];
  const guarda=()=>pon('seres-juego',J);

  /* Articulaciones: cada paso mueve todo el cuerpo, brazos, piernas y tutú por separado */
  const O={todo:'50% 92%',bi:'56px 100px',bd:'144px 100px',pi:'88px 160px',pd:'113px 160px',fal:'100px 135px'};
  const rot=(...g)=>g.map(x=>({transform:`rotate(${x}deg)`}));
  const PASOS={
    giro:{ms:1100,todo:['none','translateY(-7%) scaleX(1)','translateY(-9%) scaleX(-1)','translateY(-9%) scaleX(1)','translateY(-9%) scaleX(-1)','translateY(-5%) scaleX(1)','none'].map(transform=>({transform})),fal:['none','scale(1.12,.9)','scale(1.16,.85)','scale(1.12,.9)','none'].map(transform=>({transform})),pd:rot(0,-35,-35,-35,0)},
    salto:{ms:900,todo:['none','scale(1.08,.86)','translateY(-34%) scale(.96,1.05)','translateY(-36%)','scale(1.08,.88)','none'].map(transform=>({transform})),pi:rot(0,0,62,62,0,0),pd:rot(0,0,-62,-62,0,0),bi:rot(0,10,-45,-45,0,0),bd:rot(0,-10,45,45,0,0)},
    plie:{ms:1000,todo:['none','scale(1.07,.86)','none','scale(1.07,.86)','none'].map(transform=>({transform})),pi:rot(0,18,0,18,0),pd:rot(0,-18,0,-18,0),bi:rot(0,-40,0,-40,0),bd:rot(0,40,0,40,0)},
    meneo:{ms:1000,todo:rot(0,-11,11,-11,11,0),fal:rot(0,9,-9,9,-9,0),bi:rot(0,-25,10,-25,10,0),bd:rot(0,-10,25,-10,25,0)},
    ola:{ms:1100,todo:rot(0,5,-5,5,0),bi:rot(0,-55,0,-55,0),bd:rot(0,0,55,0,55,0)},
    patada:{ms:1000,todo:rot(0,7,7,0,-7,-7,0),pd:rot(0,-80,-80,0,0,0,0),pi:rot(0,0,0,0,80,80,0)},
    voltereta:{ms:1000,o:'50% 50%',todo:['none','scale(1.08,.86)','translateY(-32%) rotate(180deg)','translateY(-10%) rotate(360deg)','rotate(360deg)'].map(transform=>({transform}))},
    reverencia:{ms:1300,todo:['none','rotate(14deg) scaleY(.92)','rotate(14deg) scaleY(.92)','none'].map(transform=>({transform})),bi:rot(0,-50,-50,0),bd:rot(0,50,50,0),pi:rot(0,22,22,0)}
  };
  let ant='';
  const mover=(el,paso)=>{
    if(!el?.isConnected) return Promise.resolve();
    if(!paso){do paso=azar(Object.keys(PASOS)); while(paso===ant);ant=paso}
    const p=PASOS[paso], sv=el.querySelector('.tu'); if(!sv) return Promise.resolve();
    el._an?.forEach(a=>a.cancel());
    if(quieto.matches){el.classList.add('mimo');return new Promise(r=>setTimeout(()=>{el.classList.remove('mimo');r()},600))}
    const o={duration:p.ms,easing:'ease-in-out'};
    el._an=Object.keys(O).filter(k=>p[k]).map(k=>{const x=k==='todo'?sv:sv.querySelector('.'+k);if(!x)return;x.style.transformOrigin=k==='todo'&&p.o||O[k];return x.animate(p[k],o)}).filter(Boolean);
    return Promise.all(el._an.map(a=>a.finished)).catch(()=>{});
  };

  /* Campanitas */
  const NOTAS={'Tulín':[72,76,79],'Duri':[67,71,74],'Lila':[76,79,84]};
  const nota=(m,t=0,g=.09)=>{if(!J.son)return;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume();const s=ctx.currentTime+t;[1,2.76].forEach((q,i)=>{const o=ctx.createOscillator(),a=ctx.createGain();o.frequency.value=440*2**((m-69)/12)*q;a.gain.setValueAtTime(0,s);a.gain.linearRampToValueAtTime(g/(i*4+1),s+.01);a.gain.exponentialRampToValueAtTime(.0001,s+.5);o.connect(a).connect(ctx.destination);o.start(s);o.stop(s+.55)})}catch{}};
  const suena=el=>(NOTAS[el.dataset.nombre]||NOTAS['Tulín']).forEach((m,i)=>nota(m,i*.08));

  /* Estrellitas y corazones que saltan */
  const COR='<path d="M0 8C-14-2-8-11 0-4C8-11 14-2 0 8Z" fill="#d12c1f"/>';
  const chispas=(x,y,n=8,cor=false)=>{const capa=document.querySelector('dialog[open]')||document.body;
    for(let i=0;i<(quieto.matches?2:n);i++){const d=document.createElement('i');d.className='chispa';d.style.left=x+'px';d.style.top=y+'px';d.innerHTML=`<svg viewBox="-12 -12 24 24">${cor?COR:estrella(0,0,10,0,azar(['#ffd35c','#ffe9a8','#ffc3cc']))}</svg>`;capa.append(d);
      const a=cor?-Math.PI/2+(Math.random()-.5)*1.2:Math.random()*Math.PI*2,r=45+Math.random()*60,e=.6+Math.random()*.8;
      d.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r}px)) scale(${e}) rotate(${Math.random()*200-100}deg)`,opacity:1,offset:.65},{transform:`translate(calc(-50% + ${Math.cos(a)*r*1.1}px),calc(-50% + ${Math.sin(a)*r+(cor?-25:35)}px)) scale(0)`,opacity:0}],{duration:800+Math.random()*400,easing:'ease-out'}).onfinish=()=>d.remove()}};
  const centro=el=>{const b=el.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height*.4]};
  const FR={toque:['¡Y uno, y dos!','¡Mirá este paso!','¡Otra vez!','¡En punta!','¡Qué ritmo!','¡Ta-dá!'],mimo:['¡Ay, qué lindo!','¡Más mimos!','Mmm… no pares','¡Te quiero, Sere!'],sube:['¡Uiii!','¡Estoy volando!','¡Qué alto!'],cae:['¡Aterricé!','¡De nuevo!'],zz:['¡Me quedé dormido!']};
  const decir=(el,t)=>{if(el===flota)return;el.querySelector('.dice')?.remove();const d=document.createElement('span');d.className='dice';d.textContent=azar(FR[t]);el.append(d);clearTimeout(el._d);el._d=setTimeout(()=>d.remove(),1500)};
  const despierta=()=>{ultimo=Date.now();$$('.bicho.duerme').forEach(b=>{b.classList.remove('duerme');decir(b,'zz')})};

  /* Un solo gesto: toque = baila, frotar = mimo, llevar lejos = levantarlo */
  const gestos=el=>{let g=null;
    el.addEventListener('pointerdown',e=>{if(g)return;despierta();const b=el.getBoundingClientRect();g={id:e.pointerId,x:e.clientX,y:e.clientY,ux:e.clientX,uy:e.clientY,rec:0,modo:'',lim:Math.max(56,b.width*.62),cor:0};try{el.setPointerCapture(e.pointerId)}catch{}});
    el.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;g.rec+=Math.hypot(e.clientX-g.ux,e.clientY-g.uy);g.ux=e.clientX;g.uy=e.clientY;const dx=e.clientX-g.x,dy=e.clientY-g.y,l=Math.hypot(dx,dy);
      if(g.modo!=='sube'&&l>g.lim){g.modo='sube';el.classList.remove('mimo');el.classList.add('sube');decir(el,'sube');navigator.vibrate?.(15)}
      if(g.modo==='sube'){el.style.translate=`${dx}px ${dy}px`;return}
      if(!g.modo&&g.rec>36){g.modo='mimo';el.classList.add('mimo');decir(el,'mimo');nota(79);nota(84,.1)}
      if(g.modo==='mimo'&&g.rec-g.cor>55){g.cor=g.rec;chispas(e.clientX,e.clientY,1,true);navigator.vibrate?.(8)}});
    const fin=e=>{if(!g||e.pointerId!==g.id)return;const m=g.modo,dx=g.ux-g.x,dy=g.uy-g.y,canc=e.type==='pointercancel';g=null;el._mov=m||canc?Date.now():0;
      if(m==='mimo'){setTimeout(()=>el.classList.remove('mimo'),900)}
      else if(m==='sube'){el.classList.remove('sube');el.style.translate='';if(el===flota)posar(dx,dy);else{if(!quieto.matches)el.animate([{translate:`${dx}px ${dy}px`},{translate:'0 0',offset:.5,easing:'ease-out'},{translate:'0 -22px',offset:.7},{translate:'0 0',offset:.85},{translate:'0 -7px',offset:.93},{translate:'0 0'}],{duration:850,easing:'ease-in'});setTimeout(()=>{decir(el,'cae');chispas(...centro(el),6);nota(60)},420)}}
      else if(!canc&&el!==flota)toque(el)};
    el.addEventListener('pointerup',fin);el.addEventListener('pointercancel',fin);
    el.addEventListener('click',e=>{if(el._mov&&Date.now()-el._mov<400){e.stopPropagation();e.preventDefault()}});
    el.addEventListener('contextmenu',e=>e.preventDefault());
    if(el!==flota)el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();despierta();toque(el)}})};
  const toque=el=>{mover(el);suena(el);chispas(...centro(el));decir(el,'toque');navigator.vibrate?.(12)};

  /* Tulín flotante: se arrastra a cualquiera de los dos lados */
  const ubicar=()=>{document.body.classList.toggle('tu-der',!!lado.der);if(lado.y!=null)document.body.style.setProperty('--ty',Math.round(Math.min(innerHeight-330,Math.max(innerWidth<860?104:20,lado.y)))+'px')};
  const posar=(dx,dy)=>{const b=flota.getBoundingClientRect();lado={der:b.left+b.width/2+dx>innerWidth/2,y:innerHeight-b.bottom-dy};pon('seres-lado',lado);ubicar();chispas(...centro(flota),6)};

  /* Baile en grupo, al compás de la música */
  const COREO=['meneo','plie','ola','giro','patada','salto','ola','voltereta','giro','reverencia'];
  const pausa=ms=>new Promise(r=>setTimeout(r,ms));
  const boton=()=>{const b=document.querySelector('[data-a=baile]');if(b){b.textContent=bailando?'Parar el baile':'¡A bailar!';b.setAttribute('aria-pressed',bailando)}};
  const baile=async()=>{
    if(bailando){bailando=false;boton();if(musicaMia&&Musica.on)await Musica.alternar();musicaMia=false;ops.alMusica();return}
    bailando=true;boton();despierta();
    if(!Musica.on){try{await Musica.alternar();musicaMia=true}catch{}ops.alMusica()}
    const mia=esc;document.querySelector('.tapa')?.scrollIntoView({block:'nearest'});
    for(let i=0;bailando&&esc===mia&&mia;i++){const paso=COREO[i%COREO.length],B=$$('.bicho',mia),canon=i%5===2;ultimo=Date.now();
      B.forEach((b,k)=>setTimeout(()=>bailando&&mover(b,paso),canon?k*180:0));if(paso==='giro'||paso==='reverencia')B.forEach(b=>chispas(...centro(b),4));
      await pausa(60/114*4*1000*(canon?1:.75))}
    if(esc!==mia){bailando=false;musicaMia=false}};

  /* Estrellas que caen: se atrapan con el dedo o las busca un bichito */
  const PREMIOS=[[10,'flor','una flor'],[25,'lentes','lentes de estrella'],[50,'alas','alas']];
  const cuenta=()=>{const e=document.querySelector('#estrellas');if(!e)return;const p=PREMIOS.find(x=>x[0]>J.n);e.textContent=`${J.n} ${J.n===1?'estrella':'estrellas'}. ${p?`Con ${p[0]} ganan ${p[2]}.`:'¡Tienen todo el vestuario!'}`;const v=document.querySelector('[data-a=vestuario]');if(v)v.disabled=J.n<10};
  const gana=(x,y)=>{J.n++;chispas(x,y,9);nota(84);nota(91,.07);const p=PREMIOS.find(q=>q[0]===J.n);if(p){J.acc=p[1];vestir();festejo();ops.toast(`¡Ganaron ${p[2]}! Cambialo desde Vestuario.`,4500)}guarda();cuenta()};
  const cae=(x,desde=0)=>{if(!esc||$$('.cae',esc).length>9)return;const r=esc.getBoundingClientRect(),d=document.createElement('span');d.className='cae';d.innerHTML=`<svg viewBox="-12 -12 24 24" aria-hidden="true">${estrella(0,0,10)}</svg>`;d.style.left=x+'px';esc.append(d);
    const piso=r.height*.8,an=d.animate([{transform:`translateY(${desde}px)`},{transform:`translateY(${piso}px) rotate(300deg)`}],{duration:Math.max(700,(piso-desde)*(quieto.matches?14:9)),easing:'ease-in',fill:'forwards'});
    const toma=()=>{if(!d.isConnected)return;const b=d.getBoundingClientRect();d.remove();gana(b.left+b.width/2,b.top+b.height/2)};
    d.addEventListener('pointerdown',e=>{e.stopPropagation();despierta();toma()});
    an.onfinish=()=>{if(!d.isConnected||!esc)return;const B=$$('.bicho:not(.sube)',esc).map(b=>[b,b.offsetLeft+b.offsetWidth/2]).sort((a,b)=>Math.abs(a[1]-x)-Math.abs(b[1]-x))[0];if(!B||quieto.matches){d.remove();return}
      const dx=x-B[1];B[0].animate([{translate:'0 0'},{translate:`${dx/2}px -26px`},{translate:`${dx}px 0`,offset:.45},{translate:`${dx}px 0`,offset:.6},{translate:`${dx/2}px -20px`},{translate:'0 0'}],{duration:1100,easing:'ease-in-out'});setTimeout(()=>{if(d.isConnected){d.remove();mover(B[0],'plie');chispas(...centro(B[0]),4)}},500)}};
  const lluvia=()=>{despierta();for(let i=0;i<9;i++)setTimeout(()=>esc&&cae(esc.clientWidth*(.06+Math.random()*.88),-40),i*230)};
  const festejo=()=>{for(let i=0;i<6;i++)setTimeout(()=>chispas(innerWidth*(.15+Math.random()*.7),innerHeight*(.2+Math.random()*.4),9),i*160);[72,76,79,84].forEach((m,i)=>nota(m,i*.12));$$('.bicho,#tulin').forEach(b=>mover(b,'salto'))};

  /* Vestuario ganado */
  const ACC={flor:()=>`<g transform="translate(137 62)">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-9" rx="6.500" ry="8.500" transform="rotate(${a})" fill="#fff" stroke="#f0a9b4" stroke-width="1"/>`).join('')}<circle r="5.500" fill="#ffd35c"/></g>`,
    lentes:()=>`${estrella(82,86,17,0,'#7fd0d6')}${estrella(118,86,17,0,'#7fd0d6')}<path d="M96 84h8" stroke="#e79a2b" stroke-width="3"/>`};
  const ALAS='<path d="M62 104C20 60-2 86 8 112C14 130 40 134 62 122ZM138 104C180 60 202 86 192 112C186 130 160 134 138 122Z" fill="#fff" opacity=".9" stroke="#ffc3cc" stroke-width="3"/>';
  const vestir=()=>$$('#tulin .tu,.bicho .tu,.acomp .tu').forEach(s=>{s.querySelector('.acc').innerHTML=ACC[J.acc]?.()||'';s.querySelector('.alas').innerHTML=J.acc==='alas'?ALAS:''});
  const vestuario=()=>{const L=['',...PREMIOS.filter(p=>p[0]<=J.n).map(p=>p[1])];J.acc=L[(L.indexOf(J.acc)+1)%L.length];guarda();vestir();$$('.bicho').forEach(b=>mover(b,'giro'))};
  const sonidos=()=>{J.son=!J.son;guarda();const b=document.querySelector('[data-a=sonidos]');b.setAttribute('aria-pressed',J.son);if(J.son)nota(79)};

  /* Miran hacia donde está el dedo */
  let pend=false;
  document.addEventListener('pointermove',e=>{if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;$$('.bicho,#tulin').forEach(b=>{const [x,y]=centro(b),dx=e.clientX-x,dy=e.clientY-y,l=Math.hypot(dx,dy)||1,m=b.querySelector('.mira');if(m)m.style.transform=`translate(${dx/l*4}px,${dy/l*4}px)`})})},{passive:true});

  const escena=()=>{esc=document.querySelector('.esce');if(!esc)return;$$('.bicho',esc).forEach(gestos);vestir();cuenta();ritmo();ultimo=Date.now();
    esc.addEventListener('pointerdown',e=>{if(e.target.closest('.bicho,.cae'))return;const r=esc.getBoundingClientRect();esc._t=[e.clientX-r.left,e.clientY-r.top]});
    esc.addEventListener('click',e=>{if(e.target.closest('.bicho,.cae')||!esc?._t)return;despierta();cae(...esc._t);esc._t=null});
    if(!quieto.matches)$$('.bicho',esc).forEach((b,i)=>b.animate([{translate:'0 -340px'},{translate:'0 0',offset:.6,easing:'ease-out'},{translate:'0 -24px',offset:.8},{translate:'0 0'}],{duration:900,delay:i*140,fill:'backwards',easing:'ease-in'}));
    relojes=[setInterval(()=>{if(!esc||document.hidden||bailando)return;const B=$$('.bicho',esc);if(Date.now()-ultimo>40000){B.forEach(b=>b.classList.add('duerme'));return}const libres=B.filter(b=>!b.matches('.mimo,.sube,.duerme'));if(libres.length&&!quieto.matches)mover(azar(libres),azar(['plie','ola','meneo','giro']))},4200),
      setInterval(()=>{if(esc&&!document.hidden&&!bailando&&Date.now()-ultimo<40000)cae(esc.clientWidth*(.06+Math.random()*.88),-40)},7500)]};
  const salir=()=>{relojes.forEach(clearInterval);relojes=[];esc=null;if(bailando){bailando=false;musicaMia=false}};
  const ritmo=()=>document.body.classList.toggle('ritmo',Musica.on);
  let tAc;const acompa=on=>{clearInterval(tAc);if(on)tAc=setInterval(()=>{const a=document.querySelector('dialog[open] .acomp');a?mover(a):clearInterval(tAc)},4500)};
  const panel=()=>`<section class="juega"><p id="estrellas" aria-live="polite"></p><div class="scroll"><button type="button" class="pri" data-a="baile" aria-pressed="false">¡A bailar!</button><button type="button" data-a="lluvia">Lluvia de estrellas</button><button type="button" data-a="vestuario">Vestuario</button><button type="button" data-a="sonidos" aria-pressed="${J.son}">Campanitas</button></div></section>`;
  const iniciar=o=>{ops=o;flota=o.tulin;gestos(flota);vestir();ubicar();addEventListener('resize',ubicar)};
  return {iniciar,escena,salir,panel,mover,baile,lluvia,vestuario,sonidos,festejo,ritmo,acompa,vestir};
})();
