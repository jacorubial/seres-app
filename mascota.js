/* Tulín: la mascota original de Sere's. Un bichito de fieltro con rodete, tutú y zapatillas. */
const estrella=(x,y,r,g=0,c='#ffd35c')=>`<path transform="translate(${x} ${y}) rotate(${g}) scale(${r/10})" d="M0-10Q2-4.500 3-4L9.500-3.500Q10-2.500 5 1.500L6 8Q5.500 9 0 5.500Q-5.500 9-6 8L-5 1.500Q-10-2.500-9.500-3.500L-3-4Q-2-4.500 0-10Z" fill="${c}" stroke="#e79a2b" stroke-width="1" stroke-linejoin="round"/>`;
const TULES=[{c:'#d94f70',s:'#b83658',t:'#ffe3e6',u:'#ffc3cc',z:'#fff3ee'},{c:'#ef8354',s:'#d0653a',t:'#fff0dc',u:'#ffd9b3',z:'#fff3ee'},{c:'#9a78c8',s:'#7b5aab',t:'#f1e8ff',u:'#d9c6f5',z:'#fff3ee'}];
function tulin({v=0,pose='alto',est=true}={}){
  const k=TULES[v]||TULES[0], ln='stroke-linecap="round" stroke-linejoin="round" fill="none"';
  const pie=(x,y,g)=>`<g transform="translate(${x} ${y}) rotate(${g})"><path d="M-7-12Q0-16 7-12L6 4Q3 15 0 17Q-3 15-6 4Z" fill="${k.z}"/><path d="M-7-12L6-24M7-12L-6-24" stroke="${k.z}" stroke-width="3" ${ln}/></g>`;
  const patas=pose==='passe'
    ? `<g class="pi"><path d="M92 160L92 196" stroke="${k.c}" stroke-width="12" ${ln}/>${pie(92,206,0)}</g><g class="pd"><path d="M112 158L140 172L104 186" stroke="${k.s}" stroke-width="12" ${ln}/>${pie(101,187,70)}</g>`
    : `<g class="pi"><path d="M86 160L80 194" stroke="${k.c}" stroke-width="12" ${ln}/>${pie(79,205,8)}</g><g class="pd"><path d="M114 160L120 194" stroke="${k.c}" stroke-width="12" ${ln}/>${pie(121,205,-8)}</g>`;
  const brazos=pose==='saluda'
    ? `<g class="bi"><path d="M56 104Q32 112 28 130" stroke="${k.c}" stroke-width="12" ${ln}/></g><g class="bd mano"><path d="M144 98Q168 84 172 58" stroke="${k.c}" stroke-width="12" ${ln}/>${est?estrella(174,44,19,14):''}</g>`
    : `<g class="bi"><path d="M56 98Q24 72 62 34" stroke="${k.c}" stroke-width="12" ${ln}/></g><g class="bd"><path d="M144 98Q176 72 138 34" stroke="${k.c}" stroke-width="12" ${ln}/></g>${est?`<g class="est">${estrella(100,17,20,-6)}</g>`:''}`;
  return `<svg class="tu" viewBox="0 -8 200 234" aria-hidden="true"><g class="alas"></g>${patas}
  <path d="M100 42C136 42 152 76 150 112C149 146 130 164 100 164S51 146 50 112C48 76 64 42 100 42Z" fill="${k.c}"/>
  <path d="M118 45C144 56 152 84 150 112C149 146 130 164 104 164C136 140 140 88 118 45Z" fill="${k.s}" opacity=".55"/>
  <g class="fal"><path d="M30 146Q26 134 40 128Q100 112 160 128Q174 134 170 146Q160 158 150 149Q140 164 128 153Q115 169 100 155Q85 169 72 153Q60 164 50 149Q40 158 30 146Z" fill="${k.u}"/>
  <path d="M40 134Q38 124 50 121Q100 108 150 121Q162 124 160 134Q150 144 142 136Q130 149 118 139Q108 151 100 141Q92 151 82 139Q70 149 58 136Q50 144 40 134Z" fill="${k.t}"/></g>
  ${pose==='saluda'?'':`<circle cx="100" cy="40" r="13" fill="${k.s}"/>`}${pose==='saluda'?`<circle cx="100" cy="36" r="16" fill="${k.s}"/><path d="M92 32Q100 24 109 31" stroke="${k.c}" stroke-width="3" ${ln}/>`:''}
  <path d="M100 50Q84 40 82 50Q82 60 100 52Q118 60 118 50Q116 40 100 50Z" fill="${k.t}"/><circle cx="100" cy="51" r="4" fill="${k.u}"/>
  <g class="ojos"><g class="mira"><ellipse cx="82" cy="86" rx="6" ry="8" fill="#3a0a1d"/><ellipse cx="118" cy="86" rx="6" ry="8" fill="#3a0a1d"/><circle cx="84" cy="83" r="2.300" fill="#fff"/><circle cx="120" cy="83" r="2.300" fill="#fff"/></g></g><path class="feliz" d="M73 88Q82 77 91 88M109 88Q118 77 127 88" stroke="#3a0a1d" stroke-width="3.500" ${ln}/>
  <path d="M73 72Q79 66 86 69M127 72Q121 66 114 69" stroke="#3a0a1d" stroke-width="2.500" ${ln}/><path d="M92 97Q100 106 108 97" stroke="#3a0a1d" stroke-width="3" ${ln}/>
  <ellipse cx="70" cy="99" rx="7" ry="4.500" fill="${k.t}" opacity=".6"/><ellipse cx="130" cy="99" rx="7" ry="4.500" fill="${k.t}" opacity=".6"/><g class="acc"></g>${brazos}</svg>`;
}
const escenaTulines=()=>`<div class="esce" role="group" aria-label="Tulín, Duri y Lila en su escenario"><svg class="fondo" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M200-120L-10 270H410Z" fill="#fff" opacity=".28"/><ellipse cx="200" cy="268" rx="240" ry="52" fill="#5c0f2b"/><ellipse cx="200" cy="258" rx="225" ry="42" fill="#8c2b4c"/>${[[34,74,9,10],[366,60,11,-12],[72,20,6,0],[322,14,7,20],[18,160,6,-10],[384,150,7,8]].map(e=>estrella(...e)).join('')}</svg><div class="t2 bicho" role="button" tabindex="0" data-nombre="Duri" aria-label="Hacer bailar a Duri">${tulin({v:1,pose:'passe'})}</div><div class="t1 bicho" role="button" tabindex="0" data-nombre="Tulín" aria-label="Hacer bailar a Tulín">${tulin()}</div><div class="t3 bicho" role="button" tabindex="0" data-nombre="Lila" aria-label="Hacer bailar a Lila">${tulin({v:2,pose:'saluda'})}</div></div>`;

/* Asistente: consejos y accesos según la pantalla */
const AYUDA={
  inicio:{c:['¡Hola, Sere! ¿Armamos una clase o elegimos un look?','Poneles día y grupo a tus clases: te las muestro acá, en orden.','Tocanos y bailamos, acaricianos y nos ponemos contentos. ¡Hasta nos podés levantar!','¿Te tapo algo? Arrastrame y me voy al otro lado.'],b:[['#danza','Clase de danza'],['#pilates','Clase de pilates'],['musica','Música']]},
  danza:{c:['Elegí nivel y objetivo, y te reparto los minutos de la clase.','¿Un ejercicio no va con el grupo? Tocá Cambiar y busco otro parecido.','Si escribís el grupo, trato de no repetir lo que hicieron en las últimas dos clases.'],b:[['armar','Armar otra'],['sumar','Sumar ejercicio'],['vivo','Dar la clase']]},
  pilates:{c:['Marcá los cuidados del grupo y saco los ejercicios que suelen desaconsejarse.','Los resortes son orientativos: ajustalos a tu reformer y a cada persona.','Podés combinar reformer con banda, pelota o aro en la misma clase.'],b:[['armar','Armar otra'],['sumar','Sumar ejercicio'],['vivo','Dar la clase']]},
  clases:{c:['Tocá un día para ver solo esas clases.','Después de dar la clase, anotá cómo salió. Te va a servir la próxima.','¿Una clase funcionó? Duplicala para otro grupo.'],b:[['#danza','Nueva de danza'],['#pilates','Nueva de pilates']]},
  ropero:{c:['Sacá la foto con la prenda estirada, sobre un fondo liso de otro color.','Con dos dedos agrandás y girás la prenda. Yo me acuerdo de cómo te queda.','¿No sabés qué ponerte? Dejame elegir a mí.'],b:[['sorpresa','Elegí por mí'],['look','Guardar look'],['yo','Mi yo virtual']]}
};
