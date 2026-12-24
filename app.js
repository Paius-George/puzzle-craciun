const $=i=>document.getElementById(i),KEY='camera-craciun-2',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Keep words like "uită-te" on one line.
const glue=s=>String(s).replace(/-(?=\p{L})/gu,'-\u2060');
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),blank=l=>l.h.map(r=>r.map(()=>0));
// The fourth challenge is the painting on the easel (toys.js).
const PAINT=L.length,ALL=[...L,{t:'Șevaletul',pts:400,key:'sunt aici',won:'Ți-a ieșit'}];
// Both orders make a sentence, so both open the gift.
const ANSWERS=['când|ai|nevoie|sunt aici','sunt aici|când|ai|nevoie'],CODE='XMAS{când_ai_nevoie_sunt_aici}';
const fresh0=()=>({at:0,h:L.map(blank),painted:false,seen:ALL.map(()=>false),put:[],open:false,intro:false,found:[],figs:[],globed:false,all:false});
let S=fresh0(),past=[],mode=1,fresh=-1,later;
const good=d=>d&&ALL[d.at]&&Array.isArray(d.seen)&&d.seen.length===ALL.length&&Array.isArray(d.put)&&Array.isArray(d.found)&&Array.isArray(d.figs)&&d.put.every(i=>ALL[i])&&Array.isArray(d.h)&&d.h.length===L.length&&d.h.every((h,i)=>Array.isArray(h)&&h.length===L[i].h.length&&h.every((r,j)=>Array.isArray(r)&&r.length===L[i].h[j].length&&r.every(v=>Number.isInteger(v)&&v>=0&&v<9)));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const solved=i=>i===PAINT?S.painted:check(L[i],S.h[i]).ok,go=el=>el.scrollIntoView({behavior:calm?'auto':'smooth'});

/* ---------- views: room, game, gifts ---------- */
function view(v){for(const i of['room','game','gifts'])$(i).hidden=i!==v;$('back').hidden=v==='room';$('tally').hidden=v!=='room';if(v==='room')drawRoom();scrollTo(0,0)}
$('back').onclick=()=>{clearTimeout(later);view('room')};

/* ---------- levels ---------- */
function show(i){
  clearTimeout(later);S.at=i;past=[];fresh=-1;save();
  const l=L[i],C=l.h[0].length;
    $('sheet').style.setProperty('--c',C);$('plan').style.gridTemplateColumns=`repeat(${C},minmax(0,1fr))`;
    $('plan').innerHTML=l.h.flatMap((q,r)=>q.map((v,c)=>v?`<button id="c${r}-${c}" data-r="${r}" data-c="${c}"></button>`:'<i></i>')).join('');
  draw()}
function head(){
  const i=S.at,l=ALL[i],ok=solved(i),seen=S.seen[i];
  $('name').textContent=glue(ok?l.won:l.t);$('name').classList.toggle('say',ok&&l.won.length>30);
  $('note').textContent=ok?'Acum șterge geamul ca să vezi flagul.':l.note;
  $('note').hidden=seen;$('key').hidden=!seen;$('word').textContent=seen?`XMAS{${l.key.replace(' ','_')}}`:'';
  $('score').textContent=`${l.pts} p`;
  [...$('lights').children].forEach((b,k)=>b.classList.toggle('on',S.seen[k%4]));
  $('revisit').hidden=!seen;$('next').hidden=!ok;$('next').textContent=seen?'Înapoi în cameră':'Șterge geamul'}
function draw(){
  head();
  const l=L[S.at],h=S.h[S.at],k=check(l,h);
  $('vol').innerHTML=axon(l,h,k.ok);
  for(const [id,now,want,ok,name] of [['ff',cols(h),cols(l.h),k.f,'Din față'],['fd',rows(h).reverse(),rows(l.h).reverse(),k.d,'Din dreapta']]){
    $(id).firstElementChild.innerHTML=elev(l,now,want,'h'+id);$(id).className=ok?'ok':'';$(id).lastElementChild.textContent=ok?name+' ✓':name}
  for(const b of $('plan').querySelectorAll('button')){const r=+b.dataset.r,c=+b.dataset.c,v=h[r][c];b.textContent=v||'';b.className=(v?'up':'')+(fresh===r*10+c?' new':'');b.setAttribute('aria-label',`Rândul ${r+1}, coloana ${c+1}, înălțime ${v}`);b.disabled=k.ok}
  $('count').textContent=`${k.n} din ${k.N} cuburi`;
  $('msg').hidden=k.ok;$('msg').textContent=!k.ok&&k.f&&k.d&&k.full?(k.n>k.N?`Fațadele sunt bune, dar ai ${k.n-k.N} în plus.`:'Fațadele sunt bune, dar lipsește ceva.'):'';
  $('tools').hidden=k.ok;$('undo').disabled=!past.length}
// Let her look at the finished volume before the window comes up.
function finished(){const i=S.at;[0,2,4,5].forEach((n,k)=>setTimeout(()=>Music.on||Music.chime(n),k*140));$('vol').scrollIntoView({block:'nearest'});clearTimeout(later);later=setTimeout(()=>{if(S.at===i&&!S.seen[i]&&$('win').hidden)openWin(i)},L[i].won.length>30?5000:1900)} // a longer line gets time to be read
function set(r,c,v){const h=S.h[S.at],top=Math.max(...L[S.at].h.flat());v=Math.max(0,Math.min(top,v));if(v===h[r][c])return;past.push(JSON.stringify(h));h[r][c]=v;save();draw();if(solved(S.at))finished()}
$('plan').onclick=e=>{const b=e.target.closest('button');if(!b)return;const r=+b.dataset.r,c=+b.dataset.c;fresh=-1;set(r,c,S.h[S.at][r][c]+mode)};
const pick=m=>{mode=m;$('add').setAttribute('aria-pressed',m>0);$('sub').setAttribute('aria-pressed',m<0)};
$('add').onclick=()=>pick(1);$('sub').onclick=()=>pick(-1);
$('undo').onclick=()=>{if(past.length){S.h[S.at]=JSON.parse(past.pop());fresh=-1;save();draw()}};
$('wipe').onclick=()=>{if(!sum(S.h[S.at]))return;past.push(JSON.stringify(S.h[S.at]));S.h[S.at]=blank(L[S.at]);fresh=-1;save();draw()};
$('hint').onclick=()=>{const w=L[S.at].h,h=S.h[S.at];let best;w.forEach((q,r)=>q.forEach((v,c)=>{if(v!==h[r][c]&&(!best||v>best[2]))best=[r,c,v]}));if(best){fresh=best[0]*10+best[1];set(...best)}};
const forward=()=>{if(Toys.cur)Toys.close();view('room')};
$('next').onclick=()=>S.seen[S.at]?forward():openWin(S.at);
$('revisit').onclick=()=>openWin(S.at);

/* ---------- frosted window ---------- */
let W=null;
function openWin(i){
  clearTimeout(later);const g=TEXT.geamuri[i]||{text:''},cv=$('frost');
  $('scene').innerHTML=g.foto?`<img src="${esc(g.foto)}" alt="">`:i===PAINT?PAINTING:axon(L[i],L[i].h,true);
  $('scene').className=i===PAINT&&!g.foto?'art':'';$('wintext').textContent=glue(g.text);$('win').hidden=false;document.body.classList.add('locked');
  const b=$('frame').getBoundingClientRect(),w=cv.clientWidth,h=cv.clientHeight,r=Math.min(2,devicePixelRatio||1);
  cv.width=w*r;cv.height=h*r;const x=cv.getContext('2d');x.scale(r,r);cv.className='';
  W={i,x,w,h,n:14,cells:new Set(),last:null,done:false};
  // frost: pale ice, denser at the edges, with feathered crystals
  const f=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.15,w/2,h/2,Math.max(w,h)*.7);f.addColorStop(0,'#dcd6f5');f.addColorStop(1,'#fdf3f8');x.fillStyle=f;x.fillRect(0,0,w,h);
  let seed=7+i;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const fern=(a,c,ang,len,d)=>{if(len<5||d>4)return;const X=a+Math.cos(ang)*len,Y=c+Math.sin(ang)*len;x.lineWidth=Math.max(.5,2.2-d*.5);x.beginPath();x.moveTo(a,c);x.lineTo(X,Y);x.stroke();for(const t of [.35,.6,.85]){const px=a+(X-a)*t,py=c+(Y-c)*t;fern(px,py,ang+.8,len*.38*(1.3-t),d+1);fern(px,py,ang-.8,len*.38*(1.3-t),d+1)}};
  x.strokeStyle='rgba(255,255,255,.8)';
  for(let k=0;k<30;k++){const e=k%4,t=rnd(),p=e===0?[t*w,0,Math.PI/2]:e===1?[w,t*h,Math.PI]:e===2?[t*w,h,-Math.PI/2]:[0,t*h,0];fern(p[0],p[1],p[2]+(rnd()-.5)*1.1,h*(.16+rnd()*.24),0)}
  x.fillStyle='#5b2a41';x.textAlign='center';x.font=`600 ${Math.min(40,w/9)}px Caveat,cursive`;x.fillText('Șterge geamul cu degetul',w/2,h*.5);
  x.globalCompositeOperation='destination-out';x.lineCap=x.lineJoin='round';
  if(S.seen[i])reveal();else{$('winflag').textContent='';$('wipeall').hidden=false;$('winnext').hidden=true;$('wipeall').focus({preventScroll:true})}}
function rub(e){
  const b=$('frost').getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top,q=Math.max(46,W.w*.16),l=W.last||[X,Y],x=W.x;
  for(const [k,a] of [[1.25,.35],[1,.6],[.7,1]]){x.globalAlpha=a;x.lineWidth=q*k;x.beginPath();x.moveTo(...l);x.lineTo(X+.01,Y);x.stroke()}
  const n=W.n,st=Math.ceil(Math.hypot(X-l[0],Y-l[1])/10)||1;
  for(let s=0;s<=st;s++){const cx=l[0]+(X-l[0])*s/st,cy=l[1]+(Y-l[1])*s/st;for(let a=0;a<n;a++)for(let c=0;c<n;c++)if(Math.hypot((a+.5)*W.w/n-cx,(c+.5)*W.h/n-cy)<q*.55)W.cells.add(a*n+c)}
  W.last=[X,Y];if(W.cells.size>n*n*.62)reveal()}
function reveal(){
  if(!W||W.done)return;W.done=true;$('frost').classList.add('gone');const i=W.i,first=!S.seen[i];S.seen[i]=true;save();
  $('winflag').textContent=`XMAS{${ALL[i].key.replace(' ','_')}}`;$('wipeall').hidden=true;$('winnext').hidden=false;
  $('winnext').textContent=first?'Înapoi în cameră':'Închide';W.first=first;head();tiles();
  if(first&&!Music.on)[1,3,5].forEach((n,k)=>setTimeout(()=>Music.chime(n),k*160))}
const closeWin=()=>{$('win').hidden=true;document.body.classList.toggle('locked',!!Toys.cur);W=null};
{const f=$('frost');let down=false;
  f.onpointerdown=e=>{if(!W||W.done)return;down=true;W.last=null;try{f.setPointerCapture(e.pointerId)}catch{}rub(e)};
  f.onpointermove=e=>{if(down&&W&&!W.done)rub(e)};
  f.onpointerup=f.onpointercancel=()=>{down=false}}
$('wipeall').onclick=reveal;
$('winnext').onclick=()=>{const f=W.first;closeWin();if(f)forward()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('win').hidden&&W&&W.done)closeWin()});

/* ---------- redeem ---------- */
// Words appear in a mixed order so the sentence is not given away.
const MIX=[0,3,1,2];
function tiles(){
  $('phrase').innerHTML=S.put.map((i,k)=>`<button type="button" data-k="${k}" aria-label="Scoate ${ALL[i].key}">${ALL[i].key}</button>`).join('');
  $('tiles').innerHTML=MIX.map(i=>S.seen[i]?S.put.includes(i)?'':`<button type="button" data-i="${i}">${ALL[i].key}</button>`:`<button type="button" disabled>${ALL[i].t}</button>`).join('')}
$('tiles').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.put.push(+b.dataset.i);$('say').textContent='';Music.on||Music.chime(S.put.length);save();tiles()};
$('phrase').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.put.splice(+b.dataset.k,1);$('say').textContent='';save();tiles()};
$('lock').onsubmit=e=>{e.preventDefault();
  const miss=S.seen.filter(x=>!x).length;
  if(miss){$('say').textContent=miss===1?'Îți mai lipsește un flag.':`Îți mai lipsesc ${miss} flaguri.`;return}
  if(S.put.length<ALL.length){$('say').textContent='Folosește toate cuvintele.';return}
  if(ANSWERS.includes(S.put.map(i=>ALL[i].key).join('|'))){S.open=true;save();gift();head();burst();go($('gift'));return}
  $('say').textContent='Cuvintele sunt bune. Ordinea nu.';$('lock').classList.remove('no');void $('lock').offsetWidth;$('lock').classList.add('no')};
function gift(){
  $('gift').className=S.open?'open':'';$('lock').hidden=S.open;$('won').hidden=!S.open;$('box').innerHTML=box(S.open);tiles();
  $('globe').hidden=!S.open;if(S.open){if(location.hash!==OPENED)history.replaceState(null,'',OPENED)}}
const HEART='<svg viewBox="0 0 22 22"><path d="M11 20C-1 12 1 3 6 2.5 9 2.3 10.5 4 11 6 11.5 4 13 2.3 16 2.5 21 3 23 12 11 20Z" fill="COL"/></svg>';
function burst(){if(calm)return;const y=innerHeight*.35,x=innerWidth/2;
  for(let i=0;i<34;i++){const d=document.createElement('div');d.className='heart';d.style.left=x+'px';d.style.top=y+'px';d.innerHTML=HEART.replace('COL',['#ffd261','#ff9db5','#ff4f7d'][i%3]);document.body.append(d);
    const a=-Math.PI/2+(i/33-.5)*2.5,v=170+(i*61)%230,X=Math.cos(a)*v,Y=Math.sin(a)*v,s=.5+(i%4)*.28;
    d.animate([{transform:'translate(0,0) scale(0)',opacity:1},{transform:`translate(${X}px,${Y}px) scale(${s})`,opacity:1,offset:.35,easing:'ease-in'},{transform:`translate(${X*1.25}px,${Y+innerHeight*.75}px) scale(${s}) rotate(${(i%2?1:-1)*80}deg)`,opacity:0}],{duration:2300+(i%5)*260,easing:'cubic-bezier(.15,.7,.4,1)'}).onfinish=()=>d.remove()}}
$('code').textContent=CODE;
// The opened gift has its own link, because browsers may clear saved progress (Safari: after 7 days without a visit).
const OPENED='#deschis';
const unlockAll=()=>{S.h=L.map(l=>l.h.map(r=>[...r]));S.painted=true;S.seen=ALL.map(()=>true);S.put=[2,1,0,3];S.open=S.intro=true;save()};
$('claim').href=`https://wa.me/${TEXT.telefon}?text=`+encodeURIComponent(`Am capturat toate cele 4 flaguri. Vreau să revendic abonamentul AI: ${CODE}`);

/* ---------- sketchbook ---------- */
// Every page is a pencil sketch that draws itself, with one line from TEXT.caiet under it.
const Book=(()=>{
  const PAGES=[
    ['M58 112 128 42 146 60 76 130 52 136Z','M128 42 138 32Q148 26 156 34T156 50L146 60','M58 112 76 130','M118 52 136 70','M26 144Q56 124 84 142T148 140'],
    ['M100 12V28','M54 28H146V98H54Z','M70 98 52 142','M130 98 148 142','M100 98V134','M60 90Q78 58 96 76T140 50','M124 46a8 8 0 1 0 .1 0','M46 98H154'],
    ['M14 104C12 90 16 82 28 78L52 72C68 54 84 46 108 46 128 46 140 56 152 72L176 78C186 82 190 92 188 104H166M128 104H70M34 104H14','M52 104a18 18 0 1 0 .1 0','M148 104a18 18 0 1 0 .1 0','M62 72C74 60 88 53 104 53V73ZM110 53C124 54 132 62 140 73H110Z','M108 76V102','M8 124H194'],
    ['M22 132H178','M40 132V64H160V132','M32 64 100 22 168 64Z','M60 132V74','M80 132V74','M120 132V74','M140 132V74','M90 132V96H110V132','M100 40a7 7 0 1 0 .1 0'],
    ['M44 20H156V128H44Z','M54 30H146V118H54Z','M88 60a9 9 0 1 0 .1 0','M112 66a8 8 0 1 0 .1 0','M70 118Q70 80 88 80T102 102','M100 118Q98 84 112 84T132 118']
  ];
  // The business cat steps in beside the easel: black fur, white collar, striped tie, briefcase. Origin at the paws.
  const biz=()=>{const o='stroke="#120f18" stroke-width="1.6" stroke-linejoin="round"',b='#2b2834',eye=x=>`<circle cx="${x}" cy="-62" r="6" fill="#f3dc7c" ${o}/><circle cx="${x}" cy="-62" r="2.7" fill="#120f18"/><circle cx="${x+1.2}" cy="-63.4" r="1" fill="#fff"/>`;
    return `<g transform="translate(150 139)"><g class="biz"><path d="M-16-5C-34 2-43-8-37-17-33-22-27-17-30-12-29-8-22-9-15-14Z" fill="${b}" ${o}/><path d="M-21 0C-25-26-15-42 0-42S25-26 21 0Q0 4-21 0Z" fill="${b}" ${o}/><path d="M-7 1V-14M7 1V-14" fill="none" stroke="#120f18" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M-4-41H4L8-13 0-5-8-13Z" fill="#e5446d" ${o}/><path d="M-5.200-33 4.800-39 5.500-34-6-27ZM-6.600-22 6.300-29.500 7-24.500-7.500-16ZM-5-10 7.600-17.300 8-13 4.500-9.500-2-7Z" fill="#fff"/><path d="M-4.500-42.500H4.500L3-35.500H-3Z" fill="#c22d57" ${o}/><path d="M-1-43-17-45-13-33ZM1-43 17-45 13-33Z" fill="#fff" ${o}/>
    <path d="M-22-60-23-86-11-76Q0-79 11-76L23-86 22-60C22-48 11-43 0-43S-22-48-22-60Z" fill="${b}" ${o}/><path d="M-20-80-13.500-74-19.500-68ZM20-80 13.500-74 19.500-68Z" fill="#7d6070"/>${eye(-9.5)}${eye(9.5)}<path d="M-2.300-54.500H2.300L0-51.800Z" fill="#d98a98"/><path d="M0-51.800V-49.500M-4-48.500Q0-50.500 4-48.500" fill="none" stroke="#d9d3e0" stroke-width="1.3" stroke-linecap="round"/><path d="M-13-53-28-55M-13-51-28-49M13-53 28-55M13-51 28-49" fill="none" stroke="#8d8698" stroke-width="1"/>
    <path d="M23-17V-21H31V-17" fill="none" stroke="#5b2a41" stroke-width="2"/><rect x="16" y="-17" width="22" height="17" rx="3" fill="#c98a55" ${o}/><path d="M16-9.500H38" fill="none" stroke="#5b2a41" stroke-width="1.4"/><rect x="25" y="-11.500" width="4" height="4" rx="1" fill="#ffe08a" stroke="#5b2a41" stroke-width="1"/></g></g>`.replace(/\.(\d)00\b/g,'.$1')};
  let next=-1,busy=0;
  const page=i=>{$('page').innerHTML=i<0?'':`<svg viewBox="0 0 200 150" aria-hidden="true"><g ${i===1?'transform="translate(-22 16) scale(.88)"':''}>${PAGES[i%PAGES.length].map((d,k)=>`<path class="ink" d="${d}" pathLength="1" style="animation-delay:${(.25+k*.22).toFixed(2)}s"/>`).join('')}</g>${i===1?biz():''}</svg>`};
  $('book').onclick=()=>{const T=TEXT.caiet,now=Date.now();if(now-busy<700||!T.length)return;busy=now;next=(next+1)%T.length;const i=next,b=$('book');
    b.classList.add('open');b.classList.remove('turn');void b.offsetWidth;b.classList.add('turn');page(i);$('line').style.opacity=0;
    setTimeout(()=>{if(next!==i)return;$('line').textContent=glue(T[i]);$('line').style.opacity=1;$('count2').textContent=`${i+1} din ${T.length}`;if(i===T.length-1&&TEXT.final){$('end').textContent=TEXT.final;$('end').hidden=false}},calm?0:350);if(!Music.on)Music.chime(i)};
  return{reset(){next=-1;page(-1);$('book').className='';$('end').hidden=true;$('count2').textContent='';$('line').textContent='Mai e ceva. Deschide caietul.'}}})();

/* ---------- envelope, lights, music ---------- */
const label=()=>{$('sound').textContent=Music.on?'Oprește muzica':'Pornește muzica';$('sound').setAttribute('aria-pressed',Music.on)};
$('sound').onclick=()=>{Music.on?Music.stop():Music.play();label()};
function envelope(){$('hello').textContent=TEXT.nume?`Pentru ${TEXT.nume}`:'Pentru tine';$('intro').className='';$('intro').hidden=false;document.body.classList.add('locked')}
function unseal(){if($('intro').className)return;S.intro=true;save();Music.play();label();$('intro').className='out';document.body.classList.remove('locked');setTimeout(()=>$('intro').hidden=true,calm?0:2000)}
{const s=$('seal');let t;const off=()=>{clearTimeout(t);s.classList.remove('hold')};
  let t0=0;
  s.onpointerdown=e=>{t0=e.timeStamp;try{s.setPointerCapture(e.pointerId)}catch{}s.classList.add('hold');t=setTimeout(()=>{$('holdmsg').textContent='Acum dă-i drumul'},900)};
  // Opening on release keeps it inside a user gesture, so the music is allowed to start.
  s.onpointerup=e=>{off();if(t0&&e.timeStamp-t0>=700)unseal();t0=0};s.onpointercancel=()=>{off();t0=0};s.oncontextmenu=e=>e.preventDefault();
  s.onclick=e=>{if(e.detail===0)unseal()}}
$('lights').innerHTML=Array.from({length:18},()=>'<svg viewBox="0 0 40 34" aria-hidden="true"><path d="M0 3Q20 17 40 3"/><rect x="17" y="8" width="6" height="6"/><ellipse cx="20" cy="21" rx="5.5" ry="8"/></svg>').join('');
$('lights').onpointerdown=e=>{const b=e.target.closest('svg');if(!b)return;Music.chime([...$('lights').children].indexOf(b));b.classList.remove('ring');void b.getBoundingClientRect();b.classList.add('ring')};
$('snow').innerHTML=Array.from({length:26},(_,i)=>`<i style="left:${(i*37)%100}%;--s:${3+i%4}px;animation-duration:${11+(i*5)%12}s;animation-delay:${-(i*3.7)%20}s"></i>`).join('');
$('again').onclick=()=>{S=fresh0();history.replaceState(null,'',location.pathname+location.search);Book.reset();$('say').textContent='';$('holdmsg').textContent='Ține apăsat pe sigiliu';gift();S.at=0;draw();view('room');envelope()};

