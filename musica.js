/* Música de fondo: la canción que elija la persona (queda solo en su dispositivo)
   o un ritmo house original generado con Web Audio. */
const Musica=(()=>{
  let ctx, sal, reloj, paso=0, prox=0, audio, url, nombre='', on=false, vol=.5;
  try{vol=+(localStorage.getItem('serena-vol')??.5)}catch{}
  const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('serena-musica',1);r.onupgradeneeded=()=>r.result.createObjectStore('m');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
  const tx=async(modo,fn)=>{const d=await idb();return new Promise((ok,no)=>{const r=fn(d.transaction('m',modo).objectStore('m'));r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})};
  const poner=(buf,tipo,n)=>{if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob([buf],{type:tipo}));audio=new Audio(url);audio.loop=true;audio.volume=vol;nombre=n};
  const listo=tx('readonly',s=>s.get('cancion')).then(c=>{if(c)poner(c.buf,c.tipo,c.nombre)}).catch(()=>{});
  const nota=(f,t,d,tipo,g,corte)=>{const o=ctx.createOscillator(),a=ctx.createGain(),l=ctx.createBiquadFilter();o.type=tipo;o.frequency.value=f;l.type='lowpass';l.frequency.value=corte;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.008);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(l).connect(a).connect(sal);o.start(t);o.stop(t+d+.05)};
  let ruido; const golpe=(t,d,g,hz)=>{const b=ctx.createBufferSource(),f=ctx.createBiquadFilter(),a=ctx.createGain();b.buffer=ruido;f.type='highpass';f.frequency.value=hz;a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+d);b.connect(f).connect(a).connect(sal);b.start(t,Math.random()*.5,d+.05)};
  const bombo=t=>{const o=ctx.createOscillator(),a=ctx.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(44,t+.12);a.gain.setValueAtTime(.8,t);a.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(a).connect(sal);o.start(t);o.stop(t+.35)};
  const AC=[[53,60,63,68],[49,56,60,65],[56,60,63,67],[51,58,61,65]], hz=m=>440*2**((m-69)/12);
  const tocar=(s,t)=>{const c=AC[(s>>4)%4],p=s%16;
    if(p%4===0)bombo(t); if(p%4===2)golpe(t,.07,.16,7500); if(p%2)golpe(t,.03,.05,9000); if(p===4||p===12)golpe(t,.16,.28,1500);
    if([0,3,6,10,13].includes(p))nota(hz(c[0]-12-(p===10?-12:0)),t,.22,'sawtooth',.26,420);
    if([2,5,11].includes(p)&&s%128>=32)c.slice(1).forEach(n=>nota(hz(n+12),t,.3,'triangle',.11,2600));
    if(p===0)c.slice(1).forEach(n=>nota(hz(n),t,1.9,'sawtooth',.022,900));};
  const ritmo=()=>{ctx??=new (window.AudioContext||window.webkitAudioContext)();
    if(!sal){sal=ctx.createGain();sal.connect(ctx.destination);ruido=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
    sal.gain.value=vol*.8; const r=ctx.resume(); prox=ctx.currentTime+.06; clearInterval(reloj);
    reloj=setInterval(()=>{if(prox<ctx.currentTime)prox=ctx.currentTime+.05;while(prox<ctx.currentTime+.2){tocar(paso++,prox);prox+=60/114/4}},40);return r};
  const parar=()=>{clearInterval(reloj);audio?.pause();ctx?.suspend();on=false};
  return {listo, get on(){return on}, get nombre(){return nombre}, get vol(){return vol},
    async alternar(){if(on){parar();return} on=true;try{await(audio?audio.play():ritmo())}catch(e){on=false;throw e}},
    volumen(v){vol=+v;if(audio)audio.volume=vol;if(sal)sal.gain.value=vol*.8;try{localStorage.setItem('serena-vol',vol)}catch{}},
    async elegir(f){const buf=await f.arrayBuffer();parar();poner(buf,f.type,f.name.replace(/\.\w+$/,''));on=true;const p=audio.play().catch(()=>{on=false});
      let guardada=true;try{await tx('readwrite',s=>s.put({buf,tipo:f.type,nombre},'cancion'))}catch{guardada=false} await p;return guardada},
    async quitar(){parar();audio=null;nombre='';try{await tx('readwrite',s=>s.delete('cancion'))}catch{}}
  };
})();
