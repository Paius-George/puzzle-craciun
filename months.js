// Twelve frames, one per month of TEXT.an. A frame opens on the 1st of its month.
// Shared photos are files: poze/luni/2027-01.jpg ... 2027-12.jpg (visible to everyone after a deploy).
// A photo picked on the page stays in that browser only, until it is added as a file.
const Months=(()=>{
  const NAMES=['ianuarie','februarie','martie','aprilie','mai','iunie','iulie','august','septembrie','octombrie','noiembrie','decembrie'],Y=TEXT.an;
  // Preview another month with ?luna=2027-03
  const q=/^(\d{4})-(\d\d)$/.exec(new URLSearchParams(location.search).get('luna')||''),now=q?new Date(+q[1],q[2]-1,1,12):new Date();
  const isOpen=i=>now>=new Date(Y,i,1),id=i=>`${Y}-${String(i+1).padStart(2,'0')}`,pics=Array(12).fill(null);
  const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('rame',1);r.onupgradeneeded=()=>r.result.createObjectStore('poze');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
  const run=async(mode,f)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction('poze',mode),r=f(t.objectStore('poze'));t.oncomplete=()=>{d.close();ok(r.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}})};
  const probe=u=>new Promise(ok=>{const m=new Image();m.onload=()=>ok(true);m.onerror=()=>ok(false);m.src=u});
  async function load(i){if(!isOpen(i))return;const u=`poze/luni/${id(i)}.jpg`;if(await probe(u)){pics[i]={url:u,shared:true};return}
    try{const b=await run('readonly',s=>s.get(id(i)));if(b)pics[i]={url:URL.createObjectURL(b),blob:b}}catch{}}
  const ready=Promise.all(NAMES.map((_,i)=>load(i)));
  // Shrink to 1600 px; redrawing also drops the location stored in the photo.
  async function shrink(file){const u=URL.createObjectURL(file);try{const m=new Image();m.src=u;await m.decode();const k=Math.min(1,1600/Math.max(m.naturalWidth,m.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(m.naturalWidth*k);c.height=Math.round(m.naturalHeight*k);c.getContext('2d').drawImage(m,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.86));if(!b)throw Error('encode');return b}finally{URL.revokeObjectURL(u)}}
  return{NAMES,Y,isOpen,pics,ready,id,
    current:()=>NAMES.findIndex((_,i)=>isOpen(i)&&!pics[i]),
    async put(i,file){const b=await shrink(file);let kept=true;try{await run('readwrite',s=>s.put(b,id(i)));navigator.storage?.persist?.()}catch{kept=false}pics[i]={url:URL.createObjectURL(b),blob:b};return kept},
    async send(i){const p=pics[i],f=new File([p.blob],`${id(i)}.jpg`,{type:'image/jpeg'});
      if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:`Poza noastră din ${NAMES[i]}`})}catch(e){if(e.name!=='AbortError')throw e}return}
      const a=document.createElement('a');a.href=p.url;a.download=f.name;a.click()}}})();
