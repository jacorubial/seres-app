{
const $=(s,r=document)=>r.querySelector(s), esc=v=>String(v??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const iso=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const fecha=s=>{const [a,m,d]=String(s).split('-').map(Number);return new Date(a,m-1,d)};
const dia=(s,o={weekday:'long',day:'numeric',month:'long'})=>fecha(s).toLocaleDateString('es-AR',o);
const CATS={remera:'Remeras y tops',vestido:'Vestidos',pantalon:'Pantalones',pollera:'Polleras y shorts',abrigo:'Abrigos',malla:'Mallas y bodies',calzado:'Calzado',accesorio:'Accesorios'};
const CAPA={calzado:1,malla:2,pantalon:3,pollera:4,remera:5,vestido:5,abrigo:7,accesorio:8};
const OCAS=['Dar clase','Todos los días','Salir','Elegante'];

/* ---------- Estado ---------- */
let S={
  danza:{f:{estilo:'m',edad:'3',nivel:'2',dur:60,foco:[],cuid:[],elem:[],grupo:''},cl:null},
  pilates:{f:{estilo:'',edad:'2',nivel:'1',dur:60,foco:[],cuid:[],elem:['r'],grupo:''},cl:null},
  puesto:[], cat:'', oca:'', dia:null, sem:0
};
const M={clases:new Map(),ejercicios:new Map(),prendas:new Map(),looks:new Map()};
let av={...AV0}, foto=null, sel=-1, busca='', grupoSel='', pila={danza:[],pilates:[]};
let base=null, assets=null, estado='conectando', cargado=false;
const local=()=>{try{localStorage.setItem('serena-borrador',JSON.stringify(S))}catch{}};
const toast=(t,ms=3200)=>{const e=$('#toast');e.textContent=t;e.classList.add('ve');salta();clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('ve'),ms)};
const aviso=t=>{const e=$('#aviso');e.hidden=!t;e.textContent=t||''};
const LOCAL=!window.claude?.use;
const SINP=LOCAL?'Este navegador no permite guardar. Si estás en modo privado, abrí la app en una ventana normal.':'Todavía no podés guardar: pedile a quien te compartió la app que te invite con permiso de Editor.';

/* ---------- Guardado privado por persona ---------- */
const conexion=(async()=>{
  if(LOCAL){await Local.probar();base=Local;assets=Local.assets;estado='ok';navigator.storage?.persist?.().catch(()=>{})}
  else{
  const [db,user,as]=await Promise.all(['db','user','assets'].map(n=>claude.use(n).catch(()=>null)));
  assets=as; const id=await user?.id?.(); if(!db||!id){estado='sin';return}
  base={col:k=>db.collection(`data/users/${id}/app/${k}`),doc:k=>db.doc(`data/users/${id}/${k}`)}; estado='ok';}
  const reloj=setTimeout(()=>aviso('No pude traer lo guardado todavía. Sigo intentando.'),10000);
  const mal=()=>{clearTimeout(reloj);aviso('Se cortó la conexión con lo guardado. Cerrá y volvé a abrir la app.')};
  for(const k in M) base.col(k).onSnapshot(s=>{
    M[k].clear(); s.docs.forEach(d=>M[k].set(d.id,{...d.data(),id:d.id}));
    if(!s.metadata.fromCache){clearTimeout(reloj);cargado=true;if($('#aviso').textContent.startsWith('No pude'))aviso('')}
    refrescar(k);
  },mal);
  base.doc('avatar').onSnapshot(s=>{if(s.exists&&!s.metadata.hasPendingWrites){av={...AV0,...s.data()};refrescar('avatar')}},mal);
  base.doc('foto').onSnapshot(s=>{foto=s.exists?s.data().src||null:null;refrescar('avatar')},mal);
})().catch(()=>{estado='sin'}).then(()=>{if(estado==='sin')aviso('Podés usar todo, pero en esta vista no se guarda nada al salir. '+SINP)});
const cola={};
const escribir=(clave,fn)=>cola[clave]=(cola[clave]||Promise.resolve()).then(async()=>{
  await conexion; if(!base){toast(SINP,6000);return false}
  try{await fn();return true}catch(e){toast(e?.code==='quota_exceeded'?'Se llenó el espacio. Borrá prendas o clases viejas.':e?.code==='invalid_argument'?SINP:'No se pudo guardar. Probá de nuevo.',6000);return false}});
const limpio=o=>JSON.parse(JSON.stringify(o));
const guardar=(k,o)=>{const d=limpio(o);delete d.id;delete d.tmp;M[k].set(o.id,o);return escribir(k+o.id,()=>base.col(k).doc(o.id).set(d))};
const borrar=(k,id)=>{M[k].delete(id);return escribir(k+id,()=>base.col(k).doc(id).delete())};
let tAv; const guardarAv=()=>{clearTimeout(tAv);tAv=setTimeout(()=>{const d={...av};escribir('avatar',()=>base.doc('avatar').set(d))},700)};
const refrescar=k=>{
  const v=vista(); grupos();
  if(v==='inicio'&&(k==='clases'||k==='avatar')) $('#prox')&&($('#prox').innerHTML=proximas());
  if(v==='clases'&&k==='clases'&&$('#sem')){$('#sem').innerHTML=semana();lista()}
  if(v==='ropero'&&$('#ropa')){ if(k==='prendas'){const x=$('#ropa').scrollLeft;pintaRopa();$('#ropa').scrollLeft=x;if(dedos.size||$('#ajus').contains(document.activeElement))soloCapas();else tela()} if(k==='looks')pintaLooks(); if(k==='avatar')tela() }
};
const grupos=()=>{$('#grupos').innerHTML=[...new Set([...M.clases.values()].map(c=>c.grupo).filter(Boolean))].map(g=>`<option value="${esc(g)}">`).join('')};
const dos=b=>{if(b.dataset.ok)return true;const t=b.textContent;b.dataset.ok=1;b.textContent='Tocá de nuevo para borrar';setTimeout(()=>{delete b.dataset.ok;b.textContent=t},3000);return false};

/* ---------- Inicio ---------- */
const ordena=a=>a.sort((x,y)=>((x.fecha||'9')+(x.hora||'')).localeCompare((y.fecha||'9')+(y.hora||'')));
const filaClase=c=>`<button type="button" data-a="abrir" data-id="${esc(c.id)}"><span class="dia">${c.fecha?fecha(c.fecha).getDate():'·'}<small>${c.fecha?esc(dia(c.fecha,{month:'short'})):'sin día'}</small></span><span><b>${esc(c.nombre)}</b><span class="sua">${esc([c.fecha&&dia(c.fecha,{weekday:'long'}),c.hora,c.grupo].filter(Boolean).join(', ')||NIVELES[c.f?.nivel]||'')}</span></span><span class="sua">${c.items.reduce((s,i)=>s+i.m,0)} min</span></button>`;
const proximas=()=>{const h=iso(),p=ordena([...M.clases.values()].filter(c=>c.fecha>=h)).slice(0,4);
  return p.length?p.map(filaClase).join(''):`<p class="sua">Todavía no hay clases con fecha. Armá una, ponele día y grupo, y aparece acá.</p>`};
const inicio=()=>`<section class="tapa"><h1 class="nom">Sere’s</h1>${escenaTulines()}<div class="lat"><a class="btn pri" href="#danza">Clase de danza</a><a class="btn blanco" href="#pilates">Clase de pilates</a></div></section>
${Juego.panel()}
<section class="band pila"><h2>Próximas clases</h2><div class="prox" id="prox">${proximas()}</div></section>
<section class="band guarda"><div class="mus"><h2>Música de fondo</h2><p id="cancion">${cancion()}</p>
<div class="fila"><span class="btn pri file">Elegir canción del celular<input type="file" id="archivo-musica" accept="audio/*" aria-label="Elegir canción del celular"></span><button type="button" class="txt" data-a="quitar-musica" ${Musica.nombre?'':'hidden'}>Volver al ritmo incluido</button></div>
<label>Volumen<input type="range" id="volumen" min="0" max="1" step=".05" value="${Musica.vol}"></label>
<p class="sua">La canción queda solo en este dispositivo. Se prende y se apaga con el botón de arriba, en cualquier pantalla.</p></div></section>${LOCAL?`<section class="band"><div class="mus"><h2>Copia de seguridad</h2><p>Todo se guarda solo en este celular. Descargá una copia cada tanto, y usala para pasar la app a otro teléfono.</p><div class="fila"><button type="button" class="pri" data-a="copia">Descargar copia</button><span class="btn file">Restaurar copia<input type="file" id="archivo-copia" accept=".json,application/json" aria-label="Restaurar copia de seguridad"></span></div></div></section>`:''}`;
const cancion=()=>Musica.nombre?`Suena <b>${esc(Musica.nombre)}</b>.`:'Suena un ritmo house incluido en la app. Para escuchar “Vogue”, elegí tu archivo de la canción.';
const pintaMusica=()=>{Juego.ritmo();$('#musica').setAttribute('aria-pressed',Musica.on);if($('#cancion')){$('#cancion').innerHTML=cancion();$('[data-a=quitar-musica]').hidden=!Musica.nombre}};

/* ---------- Armador ---------- */
const chips=(t,campo,ops)=>{const v=S[t].f[campo];return `<div class="chips">${Object.entries(ops).map(([k,n])=>`<button type="button" data-a="chip" data-c="${campo}" data-v="${k}" aria-pressed="${Array.isArray(v)?v.includes(k):String(v)===k}">${n}</button>`).join('')}</div>`};
const armador=t=>{const B=BANCO[t],f=S[t].f,d=t==='danza';
  return `<div class="arma"><section class="band pide pila"><h1>${d?'Clase de danza':'Clase de pilates'}</h1>
  <div class="lab">${d?'Estilo':'Con qué trabajás'}${chips(t,d?'estilo':'elem',B.estilos)}</div>
  <div class="lab">Edad${chips(t,'edad',{...B.edades})}</div>
  <div class="lab">Nivel${chips(t,'nivel',{1:'Inicial',2:'Intermedio',3:'Avanzado'})}</div>
  <div class="lab">Duración en minutos${chips(t,'dur',{30:'30',45:'45',60:'60',75:'75',90:'90'})}</div>
  <div class="lab">Objetivo, si querés priorizar algo${chips(t,'foco',B.focos)}</div>
  ${d?'':`<div class="lab">Cuidados del grupo${chips(t,'cuid',B.cuidados)}<span class="sua" style="font-weight:400">Saca los ejercicios que suelen desaconsejarse. No reemplaza la indicación médica de cada persona.</span></div>`}
  <label>Grupo<input id="f-grupo" list="grupos" autocomplete="off" value="${esc(f.grupo)}" placeholder="${d?'Contemporáneo martes':'Reformer mañana'}"></label>
  <button type="button" class="pri" data-a="armar">Armar clase nueva</button></section>
  <section class="band" id="clase"></section></div>`};
const nombreClase=(t,f)=>t==='danza'?`Danza ${BANCO.danza.estilos[f.estilo].toLowerCase()}, ${BANCO.danza.edades[f.edad].toLowerCase()}`:`Pilates ${f.elem.length===1?BANCO.pilates.estilos[f.elem[0]].toLowerCase():'con elementos'}, ${BANCO.pilates.edades[f.edad].toLowerCase()}`;
const conPropios=()=>[...M.ejercicios.values()];
const evitar=(g,id)=>g?[...M.clases.values()].filter(c=>c.grupo===g&&c.id!==id).sort((a,b)=>(b.fecha||b.creada||'').localeCompare(a.fecha||a.creada||'')).slice(0,2).flatMap(c=>c.items.map(i=>i.n)):[];
const armarNueva=t=>{const f=S[t].f;recuerda(t);S[t].cl={id:nid(),tipo:t,nombre:nombreClase(t,f),grupo:f.grupo,fecha:'',hora:'',notas:'',f:limpio(f),creada:iso(),items:armar(t,{...f,evitar:evitar(f.grupo)},conPropios())};local()};
const recuerda=t=>{if(S[t].cl){pila[t].push(JSON.stringify(S[t].cl));if(pila[t].length>40)pila[t].shift()}};
const pintaClase=()=>{const t=vista(),c=S[t]?.cl;if(!c||!$('#clase'))return;const B=BANCO[t],tot=c.items.reduce((s,i)=>s+i.m,0);let u=-1;
  $('#clase').innerHTML=`<div class="fila" style="justify-content:space-between"><p><span class="tot" id="tot">${tot} min</span></p><div class="fila"><button type="button" data-a="deshacer" ${pila[t].length?'':'disabled'}>Deshacer</button><button type="button" class="pri" data-a="vivo" ${c.items.length?'':'disabled'}>Dar la clase</button></div></div>
  <div class="barra" id="barra" style="margin-top:14px" aria-hidden="true">${barra(c)}</div>
  ${c.items.map((i,n)=>{const cab=i.fase!==u?`<div class="fase"><h2>${B.fases[i.fase]}</h2></div>`:'';u=i.fase;
    return cab+`<article class="ej"><div class="min"><input type="number" id="min-${n}" inputmode="numeric" min="1" max="90" value="${i.m}" data-min="${n}" aria-label="Minutos de ${esc(i.n)}"><small>min</small></div><div><h3>${esc(i.n)}</h3><p>${esc(i.d)}</p>${i.mu||i.e?`<p class="mu">${esc([i.e&&i.e!=='r'?B.estilos[i.e]:'',i.mu].filter(Boolean).join(', '))}</p>`:''}</div>
    <div class="acc"><button type="button" class="txt" data-a="cambiar" data-n="${n}">Cambiar</button><button type="button" class="txt" data-a="editar" data-n="${n}">Editar</button><button type="button" class="txt" data-a="subir" data-n="${n}" aria-label="Subir ${esc(i.n)}" ${n?'':'disabled'}>↑</button><button type="button" class="txt" data-a="bajar" data-n="${n}" aria-label="Bajar ${esc(i.n)}" ${n<c.items.length-1?'':'disabled'}>↓</button><button type="button" class="txt" data-a="sacar" data-n="${n}">Sacar</button></div></article>`}).join('')}
  <div class="fila" style="padding:16px 0 28px"><button type="button" class="lin" data-a="sumar">Sumar ejercicio</button></div>
  <div class="pila"><h2>Guardar</h2><label>Nombre<input id="c-nombre" data-c="nombre" value="${esc(c.nombre)}"></label><label>Grupo<input id="c-grupo" data-c="grupo" list="grupos" autocomplete="off" value="${esc(c.grupo)}"></label>
  <div class="dos"><label>Día<input type="date" id="c-fecha" data-c="fecha" value="${esc(c.fecha)}"></label><label>Hora<input type="time" id="c-hora" data-c="hora" value="${esc(c.hora)}"></label></div>
  <label>Notas y cómo salió<textarea id="c-notas" data-c="notas" placeholder="Qué repetir, quién necesita adaptación, qué música funcionó">${esc(c.notas)}</textarea></label>
  <div class="fila"><button type="button" class="pri" data-a="guardar-clase">${M.clases.has(c.id)?'Guardar cambios':'Guardar clase'}</button><button type="button" data-a="copiar">Copiar para WhatsApp</button></div></div>`};
const barra=c=>{const m={};c.items.forEach(i=>m[i.fase]=(m[i.fase]||0)+i.m);return Object.values(m).map(v=>`<i style="flex:${v}"></i>`).join('')};
const texto=c=>{let u=-1;return `*${c.nombre}*\n${[c.fecha&&dia(c.fecha),c.hora,c.grupo].filter(Boolean).join(', ')}\n`+c.items.map(i=>{const h=i.fase!==u?`\n*${BANCO[c.tipo].fases[i.fase]}*\n`:'';u=i.fase;return h+`${i.m} min: ${i.n}. ${i.d}${i.mu?` (${i.mu})`:''}`}).join('\n')+(c.notas?`\n\nNotas: ${c.notas}`:'')};
const abre=(html,cl='')=>{const d=$('#dlg');d.className=cl;d.innerHTML=html;if(!d.open)d.showModal()};
const cab=t=>`<div class="cab"><h2>${t}</h2><button type="button" class="txt" data-a="cerrar">Cerrar</button></div>`;
let edN=-1;
const formEj=(t,i)=>`<label>Nombre<input id="e-n" value="${esc(i?.n)}"></label><label>Cómo se hace<textarea id="e-d">${esc(i?.d)}</textarea></label><label>${t==='danza'?'Música':'Repeticiones y resorte'}<input id="e-mu" value="${esc(i?.mu)}"></label>
  <div class="dos"><label>Parte de la clase<select id="e-fase">${BANCO[t].fases.map((x,k)=>`<option value="${k}" ${k===(i?.fase??2)?'selected':''}>${x}</option>`).join('')}</select></label><label>Minutos<input id="e-m" type="number" min="1" max="90" value="${i?.m||(t==='danza'?6:3)}"></label></div>
  <label class="fila" style="display:flex;min-height:44px"><input type="checkbox" id="e-b" style="width:22px;height:22px" ${i?'':'checked'}>Guardar en mi banco para otras clases</label>`;
const dlgSumar=t=>{edN=-1;abre(`<div class="pila">${cab('Sumar ejercicio')}<label>Buscar en el banco<input id="b-q" type="search" autocomplete="off" placeholder="equilibrio, piernas, giros"></label><div class="elige" id="b-l"></div><h3>O escribí uno tuyo</h3>${formEj(t)}<button type="button" class="pri" data-a="ej-ok">Sumar</button></div>`);buscarBanco('')};
const buscarBanco=q=>{const t=vista(),f=S[t].f,n=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');q=n(q);
  const r=conPropios().filter(p=>p.tipo===t).concat(BANCO[t].lista).filter(x=>q?n([x.n,x.d,...x.fo.map(o=>BANCO[t].focos[o]||''),BANCO[t].fases[x.fase]].join(' ')).includes(q):sirve(t,x,f)).slice(0,60);
  buscarBanco.r=r;$('#b-l').innerHTML=r.map((x,k)=>`<button type="button" data-a="del-banco" data-n="${k}">${esc(x.n)}<small>${BANCO[t].fases[x.fase]}${x.propio?', tuyo':x.e&&t==='pilates'?', '+BANCO.pilates.estilos[x.e].toLowerCase():''}</small></button>`).join('')||'<p class="sua">Nada con esa palabra. Escribilo abajo.</p>'};
const insertar=(t,it)=>{recuerda(t);const L=S[t].cl.items;let p=L.length;while(p&&L[p-1].fase>it.fase)p--;L.splice(p,0,it)};

/* ---------- Modo dar la clase ---------- */
let V=null;
const vivo=c=>{V={c,i:0,r:c.items[0].m*60,on:false,t:0};pintaVivo();clearInterval(vivo.t);vivo.t=setInterval(()=>{if(!V?.on)return;const s=Math.ceil((V.t-Date.now())/1000);if(s!==V.r){V.r=s;reloj()}},200)};
const mmss=r=>(r<0?'+':'')+Math.floor(Math.abs(r)/60)+':'+String(Math.abs(r)%60).padStart(2,'0');
const reloj=()=>{const e=$('.reloj');if(e){e.textContent=mmss(V.r);$('#pasado').textContent=V.r<=0?'Tiempo cumplido. Pasá al siguiente cuando quieras.':''}};
const pintaVivo=()=>{const {c,i}=V,x=c.items[i],s=c.items[i+1];
  abre(`<div class="cont"><div class="pila"><div class="cab"><b>${BANCO[c.tipo].fases[x.fase]}</b><button type="button" data-a="fin-vivo">Salir</button></div><div class="barra" aria-hidden="true">${c.items.map((y,k)=>`<i class="${k<=i?'ya':''}" style="flex:${y.m}"></i>`).join('')}</div></div>
  <div class="medio"><div class="acomp">${tulin({v:i%3,pose:['alto','passe','saluda'][i%3]})}</div><div class="reloj" role="timer">${mmss(V.r)}</div><p id="pasado" role="status"></p><h2>${esc(x.n)}</h2><p>${esc(x.d)}</p>${x.mu?`<p><b>${esc(x.mu)}</b></p>`:''}<p class="sig">${s?'Después: '+esc(s.n):'Es el último ejercicio'}</p></div>
  <div class="fila"><button type="button" data-a="v-ant" ${i?'':'disabled'}>Anterior</button><button type="button" class="pri" data-a="v-play">${V.on?'Pausar':'Empezar'}</button><button type="button" data-a="v-sig">${s?'Siguiente':'Terminar'}</button></div></div>`,'vivo');Juego.vestir();Juego.acompa(V.on);const ac=$('.acomp');ac.onclick=()=>Juego.mover(ac)};
const irVivo=n=>{V.i=n;V.r=V.c.items[n].m*60;V.t=Date.now()+V.r*1000;pintaVivo()};

/* ---------- Clases ---------- */
const lunes=()=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7+S.sem*7);return d};
const semana=()=>{const l=lunes(),hay=new Set([...M.clases.values()].map(c=>c.fecha));
  return `<div class="cab" style="display:flex;justify-content:space-between;align-items:center"><button type="button" data-a="sem" data-v="-1" aria-label="Semana anterior">←</button><b>${l.toLocaleDateString('es-AR',{month:'long',year:'numeric'})}</b><button type="button" data-a="sem" data-v="1" aria-label="Semana siguiente">→</button></div><div class="sem" style="margin-top:12px">${[...Array(7)].map((_,k)=>{const d=new Date(l);d.setDate(l.getDate()+k);const s=iso(d);return `<button type="button" data-a="dia" data-v="${s}" class="${hay.has(s)?'hay ':''}${s===iso()?'hoy':''}" aria-pressed="${S.dia===s}" aria-label="${dia(s)}${hay.has(s)?', con clases':''}">${d.toLocaleDateString('es-AR',{weekday:'short'}).slice(0,2)}<b>${d.getDate()}</b><i></i></button>`}).join('')}</div>`};
const clases=()=>`<section class="band" style="background:var(--rosa)"><h1 style="margin-bottom:18px">Mis clases</h1><div id="sem">${semana()}</div></section><section class="band pila"><label>Buscar<input type="search" id="q-clases" value="${esc(busca)}" placeholder="Nombre, grupo o ejercicio"></label><div class="scroll chips" id="g-clases"></div><div id="lista" class="pila"></div></section>`;
const lista=()=>{const gs=[...new Set([...M.clases.values()].map(c=>c.grupo).filter(Boolean))].sort();
  $('#g-clases').innerHTML=gs.length?['',...gs].map(g=>`<button type="button" data-a="grupo" data-v="${esc(g)}" aria-pressed="${g===grupoSel}">${esc(g||'Todos los grupos')}</button>`).join(''):'';
  const q=busca.toLowerCase(),r=[...M.clases.values()].filter(c=>(!grupoSel||c.grupo===grupoSel)&&(!S.dia||c.fecha===S.dia)&&(!q||[c.nombre,c.grupo,c.notas,...c.items.map(i=>i.n)].join(' ').toLowerCase().includes(q))).sort((a,b)=>((b.fecha||b.creada||'')+(b.hora||'')).localeCompare((a.fecha||a.creada||'')+(a.hora||'')));
  $('#lista').innerHTML=(S.dia?`<p><b>${esc(dia(S.dia))}</b></p>`:'')+(r.length?r.map(c=>`<div><div class="prox">${filaClase(c)}</div>${c.notas?`<p class="sua" style="padding-top:8px">${esc(c.notas)}</p>`:''}<div class="fila" style="justify-content:flex-end;gap:0"><button type="button" class="txt" data-a="dar" data-id="${esc(c.id)}">Dar la clase</button><button type="button" class="txt" data-a="duplicar" data-id="${esc(c.id)}">Duplicar</button><button type="button" class="txt ojo" data-a="borrar-clase" data-id="${esc(c.id)}">Borrar</button></div></div>`).join('')
   :`<p class="sua">${M.clases.size?'No hay clases con ese filtro.':'Acá van a quedar las clases que guardes, por día y por grupo.'}</p><div class="fila"><a class="btn pri" href="#danza">Armar de danza</a><a class="btn" href="#pilates">Armar de pilates</a></div>`)};

/* ---------- Ropero ---------- */
const sv=(w,h,b)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg>`);
const EJ=[
 {id:'ej-remera',nombre:'Remera de ejemplo',cat:'remera',ar:1,src:sv(200,200,'<path d="M62 6Q100 34 138 6L166 18L198 74L166 92L152 74Q146 120 152 192Q100 202 48 192Q54 120 48 74L34 92L2 74L34 18Z" fill="#fff7f0" stroke="#d9c3bb" stroke-width="2"/><path d="M62 6Q100 44 138 6" fill="none" stroke="#d9c3bb" stroke-width="5"/>')},
 {id:'ej-pantalon',nombre:'Palazzo de ejemplo',cat:'pantalon',ar:2.6,src:sv(200,520,'<path d="M42 4H158Q178 80 180 160L198 512H112L100 150L88 512H2L20 160Q22 80 42 4Z" fill="#2d3b66"/><path d="M42 4H158L161 26H39Z" fill="#212c50"/><path d="M58 40L46 500M142 40L154 500" stroke="#212c50" stroke-width="3"/>')},
 {id:'ej-pollera',nombre:'Pollera de ejemplo',cat:'pollera',ar:1,src:sv(200,200,'<path d="M62 4H138Q160 110 198 180Q150 200 100 192Q50 200 2 180Q40 110 62 4Z" fill="#c3a6b5"/><path d="M80 20L50 190M100 20V192M120 20L150 190" stroke="#a88798" stroke-width="3"/><path d="M62 4H138L141 20H59Z" fill="#8f6d80"/>')}
];
const prenda=id=>M.prendas.get(id)||EJ.find(e=>e.id===id), src=p=>p.src||p.tmp||(String(p.img).startsWith('data:image/')?p.img:'/_blob/'+encodeURIComponent(p.img));
const base0=()=>av.base==='foto'&&foto?'foto':'avatar';
const calce=p=>{const g=p.fit?.[base0()];if(g)return{...g};
  const {sh,hi}=medidas(av);let [w,y,h,x]={remera:[2*sh+62,116],vestido:[2*sh+62,116,300],pantalon:[2*hi+26,216,380],pollera:[2*hi+40,216],abrigo:[2*sh+84,112],malla:[2*sh+4,120,190],calzado:[84,572],accesorio:[62,40]}[p.cat]||[90,200];
  let s=1; if(h){w*=Math.min(1.25,Math.max(1,h/(w*p.ar)));s=Math.min(1.2,Math.max(.85,h/(w*p.ar)))}
  const alto=w*p.ar*s;return{x:x||150,y:p.cat==='calzado'?618-alto/2:y+alto/2,w,s,r:0}};
const capas=(L,marca)=>L.map((g,i)=>{const p=prenda(g.id);if(!p)return'';const h=g.w*p.ar*g.s;return `<g data-w="${i}" transform="translate(${+g.x} ${+g.y}) rotate(${+g.r})"><image x="${-g.w/2}" y="${-h/2}" width="${+g.w}" height="${h}" preserveAspectRatio="none" href="${esc(src(p))}"/>${marca&&i===sel?`<rect x="${-g.w/2}" y="${-h/2}" width="${+g.w}" height="${h}" rx="6" fill="none" stroke="#d12c1f" stroke-width="2" stroke-dasharray="6 5"/>`:''}</g>`}).join('');
const cuerpo=b=>b==='foto'&&foto?`<image class="foto" href="${esc(foto)}" width="300" height="640" preserveAspectRatio="xMidYMid slice"/>`:figura(av);
const tela=()=>{const t=$('#tela');if(!t)return;t.innerHTML=cuerpo(base0())+`<g id="capas">${capas(S.puesto,true)}</g>`;ajustes()};
const soloCapas=()=>{const e=$('#capas');if(e)e.innerHTML=capas(S.puesto,true)};
const ajustes=()=>{const g=S.puesto[sel],p=g&&prenda(g.id);$('#ajus').innerHTML=p?`<div class="cab" style="display:flex;justify-content:space-between;align-items:center"><b>${esc(p.nombre)}</b><button type="button" data-a="desvestir">Sacar</button></div>
 <div class="dos"><label>Tamaño<input type="range" id="a-w" data-g="w" min="20" max="330" value="${g.w}"></label><label>Largo<input type="range" id="a-s" data-g="s" min=".5" max="1.800" step=".01" value="${g.s}"></label><label>Giro<input type="range" id="a-r" data-g="r" min="-90" max="90" value="${g.r}"></label><div class="fila" style="gap:6px;flex-wrap:nowrap"><button type="button" data-a="capa" data-v="1" style="flex:1;padding:0 8px">Adelante</button><button type="button" data-a="capa" data-v="-1" style="flex:1;padding:0 8px">Atrás</button></div></div>`
 :`<p style="text-align:center;padding-bottom:6px">${S.puesto.length?'Tocá una prenda para moverla o ajustarla. Con dos dedos la agrandás.':'Tocá una prenda del ropero para ponértela.'}</p>`};
const ropero=()=>`<div class="rop"><section class="esc"><h1 style="position:absolute;clip-path:inset(50%)">Mi ropero virtual</h1><div class="ari izq"><button type="button" data-a="yo">Mi yo</button></div><div class="ari"><button type="button" data-a="sorpresa">Sorpresa</button><button type="button" data-a="look">Guardar</button><button type="button" data-a="vaciar">Vaciar</button></div><svg id="tela" viewBox="0 0 300 640" role="group" aria-label="Mi yo virtual con la ropa puesta"></svg></section>
 <section class="band ajus" id="ajus"></section>
 <section class="band pila arm"><div class="fila" style="justify-content:space-between"><h2>Mi ropero</h2><span class="btn pri file">Sumar ropa<input type="file" id="archivo-ropa" accept="image/*" multiple aria-label="Sumar fotos de ropa"></span></div>
 <div class="chips scroll" id="cats"></div><div class="scroll ropas" id="ropa"></div><h2>Mis looks</h2><div class="scroll ropas" id="looks"></div></section></div>`;
const pintaRopa=()=>{const reales=[...M.prendas.values()],L=(reales.length?reales:EJ);
  $('#cats').innerHTML=[['','Todo'],...Object.entries(CATS)].map(([k,n])=>`<button type="button" data-a="cat" data-v="${k}" aria-pressed="${S.cat===k}">${n}</button>`).join('')+OCAS.map(o=>`<button type="button" data-a="oca" data-v="${o}" aria-pressed="${S.oca===o}">${o}</button>`).join('');
  const r=L.filter(p=>(!S.cat||p.cat===S.cat)&&(!S.oca||p.ocas?.includes(S.oca)));
  $('#ropa').innerHTML=(r.map(p=>`<div class="pren"><button type="button" data-a="poner" data-id="${esc(p.id)}" aria-pressed="${S.puesto.some(g=>g.id===p.id)}" aria-label="Ponerme ${esc(p.nombre)}"><img src="${esc(src(p))}" alt="" loading="lazy"></button><p>${esc(p.nombre)}</p>${p.src?'':`<button type="button" class="txt" data-a="ed-prenda" data-id="${esc(p.id)}">Editar</button>`}</div>`).join('')||'<p class="sua">Nada en esta categoría todavía.</p>')+(reales.length?'':'<p class="sua" style="width:210px;white-space:normal">Estas tres son de ejemplo y se van cuando sumes la primera tuya. Sacale la foto estirada, sobre un fondo liso de otro color.</p>')};
const pintaLooks=()=>{const L=[...M.looks.values()].sort((a,b)=>(b.creado||0)-(a.creado||0));
  $('#looks').innerHTML=L.map(l=>`<div class="pren look"><button type="button" data-a="usar-look" data-id="${esc(l.id)}" aria-label="Ponerme el look ${esc(l.nombre)}"><svg viewBox="0 0 300 640" aria-hidden="true">${cuerpo(l.base)}${capas(l.capas)}</svg></button><p>${esc(l.nombre)}</p><button type="button" class="txt ojo" data-a="borrar-look" data-id="${esc(l.id)}">Borrar</button></div>`).join('')||'<p class="sua">Cuando una combinación te guste, tocá Guardar y queda acá.</p>'};
const vestir=(p,L=S.puesto)=>{const fuera={vestido:['vestido','remera','pantalon','pollera'],pantalon:['pantalon','pollera','vestido'],pollera:['pollera','pantalon','vestido'],remera:['remera','vestido'],accesorio:[]}[p.cat]||[p.cat];
  L=L.filter(g=>!fuera.includes(prenda(g.id)?.cat));let i=L.findIndex(g=>(CAPA[prenda(g.id)?.cat]||0)>CAPA[p.cat]);if(i<0)i=L.length;L.splice(i,0,{id:p.id,...calce(p)});S.puesto=L;return i};
let tFit; const recordar=()=>{local();const g=S.puesto[sel],p=g&&M.prendas.get(g.id);if(!p)return;p.fit={...p.fit,[base0()]:{x:g.x,y:g.y,w:g.w,s:g.s,r:g.r}};clearTimeout(tFit);tFit=setTimeout(()=>guardar('prendas',p),900)};
/* Mover con un dedo, agrandar y girar con dos */
const dedos=new Map();let ini=null;
const pt=e=>{const t=$('#tela'),m=t.getScreenCTM();return{x:(e.clientX-m.e)/m.a,y:(e.clientY-m.f)/m.d}};
const arranca=()=>{const g=S.puesto[sel],d=[...dedos.values()];ini=g&&{g:{...g},d,l:d[1]&&Math.hypot(d[0].x-d[1].x,d[0].y-d[1].y),a:d[1]&&Math.atan2(d[1].y-d[0].y,d[1].x-d[0].x)}};
const tocaTela=()=>{const t=$('#tela');
  t.onpointerdown=e=>{e.preventDefault();if(!dedos.size){const w=e.target.closest('[data-w]');const n=w?+w.dataset.w:-1;if(n!==sel){sel=n;soloCapas();ajustes()}}dedos.set(e.pointerId,pt(e));try{t.setPointerCapture(e.pointerId)}catch{}arranca()};
  t.onpointermove=e=>{if(!dedos.has(e.pointerId)||!ini)return;dedos.set(e.pointerId,pt(e));const g=S.puesto[sel],d=[...dedos.values()];if(!g)return;const k=Math.min(d.length,ini.d.length,2);if(!k)return;let dx=0,dy=0;for(let i=0;i<k;i++){dx+=(d[i].x-ini.d[i].x)/k;dy+=(d[i].y-ini.d[i].y)/k}
    g.x=Math.min(300,Math.max(0,ini.g.x+dx));g.y=Math.min(640,Math.max(0,ini.g.y+dy));
    if(k===2&&ini.l){g.w=Math.min(330,Math.max(20,ini.g.w*Math.hypot(d[0].x-d[1].x,d[0].y-d[1].y)/ini.l));let r=ini.g.r+(Math.atan2(d[1].y-d[0].y,d[1].x-d[0].x)-ini.a)*180/Math.PI;g.r=Math.round(((r+540)%360)-180)}soloCapas()};
  t.onpointerup=t.onpointercancel=e=>{if(!dedos.delete(e.pointerId))return;if(dedos.size)arranca();else{ini=null;if(sel>=0){ajustes();recordar()}}}};

const muestras=(k,L,n)=>`<div class="lab">${n}<div class="mues">${L.map((c,i)=>`<button type="button" data-a="yo-color" data-c="${k}" data-v="${i}" aria-pressed="${av[k]===i}" aria-label="${n} ${i+1}" style="background:${c}"></button>`).join('')}</div></div>`;
const dlgYo=()=>abre(`<div class="pila">${cab('Mi yo virtual')}<div class="chips"><button type="button" data-a="yo-base" data-v="avatar" aria-pressed="${base0()==='avatar'}">Dibujo</button><button type="button" data-a="yo-base" data-v="foto" aria-pressed="${base0()==='foto'}" ${foto?'':'disabled'}>Mi foto</button></div>
 <div class="fila"><span class="btn lin file">${foto?'Cambiar mi foto':'Usar una foto mía'}<input type="file" id="archivo-yo" accept="image/*" aria-label="Elegir foto de cuerpo entero"></span>${foto?'<button type="button" class="txt ojo" data-a="borrar-foto">Borrar foto</button>':''}</div><p class="sua">De frente, cuerpo entero, brazos apenas separados y ropa ajustada. ${LOCAL?'Se guarda solo en este dispositivo.':'Se guarda en tu espacio privado de la app.'}</p>
 <svg viewBox="40 0 220 640" style="height:240px;margin:auto" id="yo-ve">${figura(av)}</svg>${muestras('piel',PIELES,'Piel')}${muestras('pelo',PELOS,'Color de pelo')}
 <label>Peinado<select id="yo-peinado">${Object.entries(PEINADOS).map(([k,n])=>`<option value="${k}" ${av.peinado===k?'selected':''}>${n}</option>`).join('')}</select></label>
 <div class="dos">${Object.entries({hombros:'Hombros',busto:'Busto',cintura:'Cintura',cadera:'Cadera',contextura:'Contextura'}).map(([k,n])=>`<label>${n}<input type="range" id="yo-${k}" data-yo="${k}" min="0" max="100" value="${+av[k]}"></label>`).join('')}</div><button type="button" class="pri" data-a="cerrar">Listo</button></div>`);
const imagen=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);ok(i)};i.onerror=()=>{URL.revokeObjectURL(u);no()};i.src=u});
const lienzo=(w,h)=>Object.assign(document.createElement('canvas'),{width:Math.round(w),height:Math.round(h)});

/* ---------- Editor de recorte ---------- */
let R=null, fila=[], total=0;
const siguiente=async()=>{const f=fila.shift();if(!f){R=null;$('#dlg').close();return}
  let im;try{im=await imagen(f)}catch{toast('No pude abrir esa imagen. Probá con JPG o PNG.');return siguiente()}
  const k=Math.min(1,640/Math.max(im.naturalWidth,im.naturalHeight)),c=lienzo(im.naturalWidth*k,im.naturalHeight*k),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,c.width,c.height);
  const d=x.getImageData(0,0,c.width,c.height),alfa=new Uint8ClampedArray(c.width*c.height);for(let i=0;i<alfa.length;i++)alfa[i]=d.data[i*4+3];
  R={o:d.data,W:c.width,H:c.height,ori:alfa,alfa:alfa.slice(),tol:26,modo:'varita',radio:16,atras:[]};
  const n=total-fila.length;
  abre(`<div class="pila">${cab(total>1?`Prenda ${n} de ${total}`:'Nueva prenda')}<div class="lienzo"><canvas id="rec" width="${R.W}" height="${R.H}"></canvas></div>
  <label>Cuánto fondo quitar<input type="range" id="r-tol" min="0" max="80" value="26"></label>
  <div class="chips" id="r-modos">${[['varita','Quitar zona'],['goma','Borrar'],['volver','Recuperar']].map(([k,t])=>`<button type="button" data-a="r-modo" data-v="${k}" aria-pressed="${k==='varita'}">${t}</button>`).join('')}<button type="button" data-a="r-deshacer">Deshacer</button></div>
  <label id="r-pin" hidden>Tamaño del pincel<input type="range" id="r-radio" min="4" max="60" value="16"></label>
  <p class="sua">Si quedó fondo entre las mangas o las piernas, tocalo con Quitar zona.</p>${datosPrenda({cat:S.cat||'remera'})}
  <div class="fila"><button type="button" class="pri" data-a="r-guardar" style="flex:1">Guardar prenda</button>${total>1?'<button type="button" data-a="r-saltar">Saltear</button>':''}</div></div>`);
  $('#dlg').scrollTop=0;recorta();const cv=$('#rec');let pinta=false,ult;
  const pos=e=>{const b=cv.getBoundingClientRect();return[Math.floor((e.clientX-b.left)*R.W/b.width),Math.floor((e.clientY-b.top)*R.H/b.height)]};
  const trazo=p=>{const n=Math.max(1,Math.ceil(Math.hypot(p[0]-ult[0],p[1]-ult[1])/(R.radio/2)));for(let i=0;i<=n;i++){const X=ult[0]+(p[0]-ult[0])*i/n,Y=ult[1]+(p[1]-ult[1])*i/n,q=R.radio;for(let y=Math.max(0,Y-q|0);y<Math.min(R.H,Y+q);y++)for(let x=Math.max(0,X-q|0);x<Math.min(R.W,X+q);x++)if((x-X)**2+(y-Y)**2<q*q){const j=y*R.W+x;R.alfa[j]=R.modo==='goma'?0:R.ori[j]}}ult=p;verRec()};
  cv.onpointerdown=e=>{e.preventDefault();const p=pos(e);if(p[0]<0||p[1]<0||p[0]>=R.W||p[1]>=R.H)return;R.atras.push(R.alfa.slice());if(R.atras.length>15)R.atras.shift();if(R.modo==='varita'){quitarFondo(R.o,R.alfa,R.W,R.H,Math.max(8,R.tol),p);verRec();return}pinta=true;ult=p;try{cv.setPointerCapture(e.pointerId)}catch{}trazo(p)};
  cv.onpointermove=e=>{if(pinta)trazo(pos(e))};cv.onpointerup=cv.onpointercancel=()=>{pinta=false}};
const recorta=()=>{R.alfa=R.ori.slice();if(R.tol>0)quitarFondo(R.o,R.alfa,R.W,R.H,R.tol,null);verRec()};
const verRec=()=>{const x=$('#rec').getContext('2d'),s=suavizar(R.alfa,R.W,R.H),d=x.createImageData(R.W,R.H);d.data.set(R.o);for(let i=0;i<s.length;i++)d.data[i*4+3]=s[i];x.putImageData(d,0,0)};
const datosPrenda=p=>`<label>Nombre<input id="p-nombre" value="${esc(p.nombre)}" placeholder="Remera blanca"></label><label>Categoría<select id="p-cat">${Object.entries(CATS).map(([k,n])=>`<option value="${k}" ${p.cat===k?'selected':''}>${n}</option>`).join('')}</select></label><div class="lab">Para qué la usás<div class="chips" id="p-oca">${OCAS.map(o=>`<button type="button" data-a="tog" data-v="${o}" aria-pressed="${!!p.ocas?.includes(o)}">${o}</button>`).join('')}</div></div>`;
const leePrenda=()=>({nombre:$('#p-nombre').value.trim()||CATS[$('#p-cat').value],cat:$('#p-cat').value,ocas:[...document.querySelectorAll('#p-oca [aria-pressed=true]')].map(b=>b.dataset.v)});
const guardaPrenda=async b=>{const s=suavizar(R.alfa,R.W,R.H);let x0=R.W,y0=R.H,x1=-1,y1=-1;for(let y=0;y<R.H;y++)for(let x=0;x<R.W;x++)if(s[y*R.W+x]>30){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0){toast('No quedó nada de la prenda. Bajá el control o recuperá con el pincel.');return}
  b.disabled=true;b.textContent='Guardando…';const w=x1-x0+1,h=y1-y0+1,c=lienzo(w,h);c.getContext('2d').drawImage($('#rec'),x0,y0,w,h,0,0,w,h);
  let bl=await new Promise(r=>c.toBlob(r,'image/webp',.9));const p={id:nid(),...leePrenda(),ar:h/w,fit:{},tmp:URL.createObjectURL(bl)};
  await conexion;
  if(assets){try{p.img=(await assets.upload(bl)).id}catch(e){b.disabled=false;b.textContent='Guardar prenda';toast(e?.code==='unsupported_type'?e.message:'No se pudo subir la foto. Probá de nuevo.',6000);return}
    if(await guardar('prendas',p))toast('Prenda guardada')}
  else{M.prendas.set(p.id,p);toast(SINP,6000)}
  if(vista()==='ropero'){sel=vestir(p);local();pintaRopa();tela()} siguiente()};

/* ---------- Tulín, el asistente ---------- */
const salta=()=>{const t=$('#tulin');t.classList.remove('salta');void t.offsetWidth;t.classList.add('salta')};
let nCons=0;
const globo=()=>{const a=AYUDA[vista()];$('#globo').innerHTML=`<p>${a.c[nCons%a.c.length]}</p><div class="fila">${a.b.map(([k,n])=>k[0]==='#'?`<a class="btn" href="${k}">${n}</a>`:`<button type="button" data-a="${k}">${k==='musica'?(Musica.on?'Apagar música':'Prender música'):n}</button>`).join('')}</div><button type="button" class="txt" data-a="consejo">Otro consejo</button>`};
const abrirGlobo=v=>{$('#globo').hidden=!v;$('#tulin').setAttribute('aria-expanded',v);if(v)globo()};

/* ---------- Navegación ---------- */
const VISTAS={inicio,danza:()=>armador('danza'),pilates:()=>armador('pilates'),clases,ropero};
const vista=()=>{const h=location.hash.slice(1);return VISTAS[h]?h:'inicio'};
const pinta=(arriba=true)=>{const v=vista();nCons=0;abrirGlobo(false);document.querySelectorAll('header nav a').forEach(a=>a.hash==='#'+v?(a.setAttribute('aria-current','page'),a.append($('#tu-menu'))):a.removeAttribute('aria-current'));
  if(BANCO[v]&&!S[v].cl)armarNueva(v);$('#vista').innerHTML=VISTAS[v]();
  if(BANCO[v])pintaClase(); if(v==='clases')lista(); if(v==='ropero'){sel=-1;pintaRopa();pintaLooks();tela();tocaTela()} Juego.salir();if(v==='inicio')Juego.escena();if(arriba)scrollTo(0,0)};
const ir=h=>{if(location.hash==='#'+h)pinta();else location.hash=h};

const A={
  tulin(){const n=$('#globo').hidden;Juego.mover($('#tulin'));abrirGlobo(n)},
  baile(){Juego.baile()},lluvia(){Juego.lluvia()},vestuario(){Juego.vestuario()},sonidos(){Juego.sonidos()},
  consejo(){nCons++;salta();globo()},
  async copia(){try{const u=URL.createObjectURL(new Blob([await Local.exportar()],{type:'application/json'}));Object.assign(document.createElement('a'),{href:u,download:`seres-${iso()}.json`}).click();setTimeout(()=>URL.revokeObjectURL(u),60000);toast('Copia descargada. Contiene tus fotos: guardala en un lugar privado.',5000)}catch{toast('No se pudo armar la copia.')}},
  async musica(){try{await Musica.listo;await Musica.alternar()}catch{toast('No pude reproducir la música. Tocá otra vez.')}pintaMusica()},
  async 'quitar-musica'(){await Musica.quitar();pintaMusica()},
  cerrar(){fila=[];$('#dlg').close()},
  chip(b){const t=vista(),f=S[t].f,k=b.dataset.c,v=b.dataset.v;if(Array.isArray(f[k])){f[k]=f[k].includes(v)?f[k].filter(x=>x!==v):[...f[k],v];if(k==='elem'&&!f.elem.length)f.elem=['r']}else f[k]=v;
    b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',Array.isArray(f[k])?f[k].includes(x.dataset.v):String(f[k])===x.dataset.v));local()},
  armar(){const t=vista();armarNueva(t);pintaClase();if(innerWidth<860)$('#clase').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});else toast('Clase nueva lista')},
  deshacer(){const t=vista();if(pila[t].length){S[t].cl=JSON.parse(pila[t].pop());local();pintaClase()}},
  cambiar(b){const t=vista(),c=S[t].cl,n=+b.dataset.n,i=c.items[n],o=opciones(t,i.fase,{...c.f,evitar:evitar(c.grupo,c.id)},conPropios(),c.items.map(x=>x.n));if(!o.length){toast('No hay más opciones para esta parte con esos filtros.');return}recuerda(t);c.items[n]=pasar(t,o[0],i.m);local();pintaClase()},
  subir(b){mover(+b.dataset.n,-1)},bajar(b){mover(+b.dataset.n,1)},
  sacar(b){const t=vista();recuerda(t);S[t].cl.items.splice(+b.dataset.n,1);local();pintaClase();toast('Ejercicio afuera. Podés deshacer arriba.')},
  editar(b){const t=vista();edN=+b.dataset.n;abre(`<div class="pila">${cab('Editar ejercicio')}${formEj(t,S[t].cl.items[edN])}<button type="button" class="pri" data-a="ej-ok">Listo</button></div>`)},
  sumar(){dlgSumar(vista())},
  'del-banco'(b){const t=vista();insertar(t,pasar(t,buscarBanco.r[+b.dataset.n]));local();$('#dlg').close();pintaClase();toast('Sumado a la clase')},
  'ej-ok'(){const t=vista(),n=$('#e-n').value.trim();if(!n){toast('Ponele un nombre.');$('#e-n').focus();return}
    const it={n,d:$('#e-d').value.trim(),mu:$('#e-mu').value.trim(),fase:+$('#e-fase').value,m:Math.max(1,+$('#e-m').value||3)};
    if($('#e-b').checked)guardar('ejercicios',{id:nid(),tipo:t,propio:true,...it,fo:[],x:[],ed:S[t].f.edad,nv:''}).then(k=>k&&toast('Guardado en tu banco'));
    if(edN<0)insertar(t,it);else{recuerda(t);S[t].cl.items[edN]={...S[t].cl.items[edN],...it}}local();$('#dlg').close();pintaClase()},
  async 'guardar-clase'(b){const t=vista(),c=S[t].cl;b.disabled=true;if(await guardar('clases',limpio(c)))toast('Clase guardada');b.disabled=false;b.textContent='Guardar cambios';grupos()},
  async copiar(){try{await navigator.clipboard.writeText(texto(S[vista()].cl));toast('Copiada. Pegala en WhatsApp.')}catch{abre(`<div class="pila">${cab('Copiá el texto')}<textarea id="copia" rows="14" readonly>${esc(texto(S[vista()].cl))}</textarea></div>`);$('#copia').select()}},
  vivo(){vivo(limpio(S[vista()].cl))},
  dar(b){const c=M.clases.get(b.dataset.id);if(c?.items.length)vivo(limpio(c))},
  'fin-vivo'(){$('#dlg').close()},
  'v-play'(){V.on=!V.on;if(V.on)V.t=Date.now()+V.r*1000;$('[data-a=v-play]').textContent=V.on?'Pausar':'Seguir';Juego.acompa(V.on)},
  'v-ant'(){irVivo(V.i-1)},'v-sig'(){V.i<V.c.items.length-1?irVivo(V.i+1):($('#dlg').close(),Juego.festejo(),toast('¡Clase terminada! Aplausos para vos.'))},
  abrir(b){const c=limpio(M.clases.get(b.dataset.id));recuerda(c.tipo);S[c.tipo].cl=c;S[c.tipo].f={...S[c.tipo].f,...c.f,grupo:c.grupo};local();ir(c.tipo);requestAnimationFrame(()=>setTimeout(()=>innerWidth<860&&$('#clase')?.scrollIntoView(),60))},
  async duplicar(b){const c={...limpio(M.clases.get(b.dataset.id)),id:nid(),fecha:'',hora:'',notas:'',creada:iso()};c.nombre+=' (copia)';if(await guardar('clases',c))toast('Copia creada, sin fecha');lista()},
  'borrar-clase'(b){if(dos(b)){borrar('clases',b.dataset.id);$('#sem').innerHTML=semana();lista()}},
  sem(b){S.sem+=+b.dataset.v;S.dia=null;$('#sem').innerHTML=semana();lista()},
  dia(b){S.dia=S.dia===b.dataset.v?null:b.dataset.v;$('#sem').innerHTML=semana();lista()},
  grupo(b){grupoSel=b.dataset.v;lista()},
  yo(){dlgYo()},
  'yo-color'(b){av[b.dataset.c]=+b.dataset.v;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));yoVe()},
  'yo-base'(b){av.base=b.dataset.v;guardarAv();S.puesto=S.puesto.map(g=>({id:g.id,...calce(prenda(g.id)||{cat:'',ar:1})}));local();tela();dlgYo()},
  'borrar-foto'(b){if(!dos(b))return;foto=null;av.base='avatar';guardarAv();escribir('foto',()=>base.doc('foto').delete());tela();dlgYo()},
  poner(b){const id=b.dataset.id,i=S.puesto.findIndex(g=>g.id===id);if(i>=0){S.puesto.splice(i,1);sel=-1}else{const p=prenda(id);vestir(p);sel=S.puesto.findIndex(g=>g.id===id)}local();const s=$('#ropa').scrollLeft;pintaRopa();$('#ropa').scrollLeft=s;tela()},
  desvestir(){S.puesto.splice(sel,1);sel=-1;local();pintaRopa();tela()},
  vaciar(){S.puesto=[];sel=-1;local();pintaRopa();tela()},
  capa(b){const j=sel+ +b.dataset.v;if(j<0||j>=S.puesto.length)return;const L=S.puesto;[L[sel],L[j]]=[L[j],L[sel]];sel=j;local();soloCapas()},
  cat(b){S.cat=b.dataset.v;if(!S.cat)S.oca='';filtroRopa()},oca(b){S.oca=S.oca===b.dataset.v?'':b.dataset.v;filtroRopa()},
  tog(b){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')},
  sorpresa(){let L=[...M.prendas.values()];if(!L.length)L=EJ;if(S.oca)L=L.filter(p=>p.ocas?.includes(S.oca));const az=(...c)=>{const o=L.filter(p=>c.includes(p.cat));return o[Math.random()*o.length|0]};
    const ve=az('vestido'),ar=az('remera','malla'),ab=az('pantalon','pollera');const el=ve&&(!ar||!ab||Math.random()<.3)?[ve]:[ab,ar];el.push(az('calzado'),Math.random()<.4&&az('abrigo'),Math.random()<.5&&az('accesorio'));S.puesto=[];el.filter(Boolean).forEach(p=>vestir(p));sel=-1;local();pintaRopa();tela();if(!S.puesto.length)toast('No hay prendas con ese filtro.')},
  look(){if(!S.puesto.length){toast('Primero ponete alguna prenda.');return}abre(`<div class="pila">${cab('Guardar look')}<label>Nombre<input id="l-nombre" placeholder="Clase del martes"></label><button type="button" class="pri" data-a="look-ok">Guardar look</button></div>`)},
  async 'look-ok'(){const l={id:nid(),nombre:$('#l-nombre').value.trim()||'Look del '+dia(iso(),{day:'numeric',month:'long'}),capas:limpio(S.puesto),base:base0(),creado:Date.now()};$('#dlg').close();const p=guardar('looks',l);pintaLooks();if(await p)toast('Look guardado')},
  'usar-look'(b){const l=M.looks.get(b.dataset.id);S.puesto=limpio(l.capas).filter(g=>prenda(g.id));if(l.base!==base0()&&(l.base==='avatar'||foto)){av.base=l.base;guardarAv()}sel=-1;local();pintaRopa();tela();$('.esc').scrollIntoView({block:'nearest'})},
  'borrar-look'(b){if(dos(b)){borrar('looks',b.dataset.id);pintaLooks()}},
  'ed-prenda'(b){const p=M.prendas.get(b.dataset.id);abre(`<div class="pila">${cab('Editar prenda')}${datosPrenda(p)}<div class="fila"><button type="button" class="pri" data-a="p-ok" data-id="${esc(p.id)}">Guardar cambios</button><button type="button" class="txt ojo" data-a="p-borrar" data-id="${esc(p.id)}">Borrar prenda</button></div></div>`)},
  async 'p-ok'(b){const p=M.prendas.get(b.dataset.id),d=leePrenda();if(d.cat!==p.cat)p.fit={};Object.assign(p,d);$('#dlg').close();const q=guardar('prendas',p);pintaRopa();if(await q)toast('Cambios guardados')},
  async 'p-borrar'(b){if(!dos(b))return;const p=M.prendas.get(b.dataset.id);S.puesto=S.puesto.filter(g=>g.id!==p.id);sel=-1;local();$('#dlg').close();const q=borrar('prendas',p.id);pintaRopa();tela();if(await q&&p.img)assets?.delete(p.img).catch(()=>{})},
  'r-modo'(b){R.modo=b.dataset.v;document.querySelectorAll('[data-a=r-modo]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#r-pin').hidden=R.modo==='varita'},
  'r-deshacer'(){if(R.atras.length){R.alfa=R.atras.pop();verRec()}},
  'r-guardar'(b){guardaPrenda(b)},'r-saltar'(){siguiente()}
};
const mover=(n,d)=>{const t=vista(),L=S[t].cl.items;recuerda(t);if(L[n].fase!==L[n+d].fase)L[n].fase=L[n+d].fase;else [L[n],L[n+d]]=[L[n+d],L[n]];local();pintaClase()};
const filtroRopa=()=>{const s=$('#cats').scrollLeft;pintaRopa();$('#cats').scrollLeft=s};
const yoVe=()=>{$('#yo-ve').innerHTML=figura(av);guardarAv();tela()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!e.target.closest('#tulin')&&b?.dataset.a!=='consejo'&&!$('#globo').hidden)abrirGlobo(false);if(b&&!b.disabled)A[b.dataset.a]?.(b)});
document.addEventListener('input',e=>{const x=e.target,d=x.dataset;
  if(x.id==='volumen')Musica.volumen(x.value);
  else if(x.id==='f-grupo'){S[vista()].f.grupo=x.value.trim();local()}
  else if(d.min!==undefined){const c=S[vista()].cl;c.items[d.min].m=Math.min(90,Math.max(1,Math.round(+x.value)||1));$('#tot').textContent=c.items.reduce((s,i)=>s+i.m,0)+' min';$('#barra').innerHTML=barra(c);local()}
  else if(d.c&&x.closest('#clase')){S[vista()].cl[d.c]=x.value;local()}
  else if(x.id==='q-clases'){busca=x.value;lista()} else if(x.id==='b-q')buscarBanco(x.value)
  else if(d.g){S.puesto[sel][d.g]=+x.value;soloCapas()} else if(d.yo){av[d.yo]=+x.value;yoVe()}
  else if(x.id==='r-radio')R.radio=+x.value});
document.addEventListener('change',async e=>{const x=e.target;
  if(x.dataset.g)recordar();
  else if(x.id==='yo-peinado'){av.peinado=x.value;yoVe()}
  else if(x.id==='r-tol'){R.atras.push(R.alfa.slice());R.tol=+x.value;recorta()}
  else if(x.id==='archivo-musica'&&x.files[0]){try{const g=await Musica.elegir(x.files[0]);toast(!Musica.on?'La canción quedó lista. Tocá Música para escucharla.':g?'Canción lista y sonando':'Suena, pero no pude guardarla para la próxima vez.')}catch{toast('No pude abrir ese audio. Probá con MP3 o M4A.')}x.value='';pintaMusica()}
  else if(x.id==='archivo-copia'&&x.files[0]){try{await Local.importar(await x.files[0].text());toast('Copia restaurada')}catch{toast('Ese archivo no es una copia de la app.')}x.value=''}
  else if(x.id==='archivo-ropa'&&x.files.length){fila=[...x.files];total=fila.length;x.value='';siguiente()}
  else if(x.id==='archivo-yo'&&x.files[0]){try{const im=await imagen(x.files[0]),c=lienzo(480,1024),k=Math.max(480/im.naturalWidth,1024/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k,g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,480,1024);g.drawImage(im,(480-w)/2,(1024-h)/2,w,h);let q=.86,u;do{u=c.toDataURL('image/jpeg',q);q-=.1}while(u.length>230000&&q>.2);
      foto=u;av.base='foto';guardarAv();S.puesto=S.puesto.map(g=>({id:g.id,...calce(prenda(g.id)||{cat:'',ar:1})}));tela();dlgYo();if(await escribir('foto',()=>base.doc('foto').set({src:u})))toast('Foto guardada')}catch{toast('No pude abrir esa imagen. Probá con JPG o PNG.')}}});
$('#dlg').addEventListener('close',()=>{V=null;clearInterval(vivo.t);fila=[]});
addEventListener('hashchange',()=>pinta());
if(LOCAL&&'serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
Musica.listo.then(pintaMusica);
const arrancar=d=>{let b=d?.S;if(!b){try{b=JSON.parse(localStorage.getItem('serena-borrador'))}catch{}}if(b?.danza?.f&&b?.pilates?.f)S={...S,...b,dia:null,sem:0};pinta(false)};
$('#tulin').innerHTML=tulin({pose:'saluda'});$('#tu-menu').innerHTML=tulin({pose:'saluda'});$('#tu-logo').innerHTML=tulin();Juego.iniciar({tulin:$('#tulin'),toast,alMusica:()=>pintaMusica()});
window.claude?.hot?.snapshot?.(()=>({S}));
window.claude?.hot?.ready?window.claude.hot.ready(arrancar):arrancar(window.claude?.hot?.data);
}
