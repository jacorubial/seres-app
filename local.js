/* Guardado en el propio dispositivo (IndexedDB). Se usa cuando la app corre fuera de Claude. */
const Local=(()=>{
  const abrir=new Promise((ok,no)=>{const r=indexedDB.open('seres',1);r.onupgradeneeded=()=>r.result.createObjectStore('d');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
  abrir.catch(()=>{});
  const tx=async(modo,fn)=>{const d=await abrir;return new Promise((ok,no)=>{const t=d.transaction('d',modo),r=fn(t.objectStore('d'));t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>no(t.error?.name==='QuotaExceededError'?{code:'quota_exceeded'}:t.error)})};
  const todo=async()=>{const [k,v]=await Promise.all([tx('readonly',s=>s.getAllKeys()),tx('readonly',s=>s.getAll())]);return k.map((x,i)=>[x,v[i]])};
  const subs=[], avisar=k=>subs.forEach(s=>k.startsWith(s.p)&&s.f());
  const md={fromCache:false,hasPendingWrites:false};
  const doc=p=>({
    async set(v){await tx('readwrite',s=>s.put(v,p));avisar(p)},
    async delete(){await tx('readwrite',s=>s.delete(p));avisar(p)},
    onSnapshot(f,mal){const g=()=>tx('readonly',s=>s.get(p)).then(v=>f({exists:!!v,data:()=>v,metadata:md})).catch(mal);subs.push({p,f:g});g()}});
  return {
    probar:()=>abrir, doc,
    col:k=>({doc:i=>doc(k+'/'+i),onSnapshot(f,mal){const p=k+'/',g=()=>todo().then(a=>f({docs:a.filter(([x])=>x.startsWith(p)).map(([x,v])=>({id:x.slice(p.length),data:()=>v})),metadata:md})).catch(mal);subs.push({p,f:g});g()}}),
    assets:{upload:b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok({id:r.result});r.onerror=()=>no(r.error);r.readAsDataURL(b)}),delete:async()=>{}},
    async exportar(){return JSON.stringify({app:'seres',version:1,datos:await todo()})},
    async importar(t){const j=JSON.parse(t);if(j.app!=='seres'||!Array.isArray(j.datos)||!j.datos.every(d=>Array.isArray(d)&&/^(avatar|foto|(clases|ejercicios|prendas|looks)\/[\w-]+)$/.test(d[0])&&d[1]&&typeof d[1]==='object'))throw Error('formato');
      await tx('readwrite',s=>{j.datos.forEach(([k,v])=>s.put(v,k))});subs.forEach(s=>s.f());return j.datos.length}
  };
})();
