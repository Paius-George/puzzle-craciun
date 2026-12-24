// Each level is a height map: rows go from back to front, columns from left to right. 0 = empty ground.
// key = the word inside a level's flag. h = height map, rows back to front.
const L=[
{t:'Bradul',pts:100,look:'tree',up:26,key:'nevoie',k:1,note:'Reconstruiește volumul din plan și din cele două fațade. Apasă pe plan ca să pui cuburi.',won:'Următorul brad vreau să îl împodobim în apartament, doar noi doi.',h:[[1,1,1],[1,3,1],[1,1,1]]},
{t:'Orașul',pts:200,look:'town',up:8,key:'ai',k:.8,note:'Aceeași regulă, dar acum contează și volumul: exact 20 de cuburi.',won:'Sper să ajungem să vizităm orice temă ai avut la meditații la arhitectură.',h:[[1,4,1,1],[3,0,0,1],[1,0,0,2],[1,1,3,1]]},
{t:'Garajul',pts:300,look:'car',up:46,key:'când',k:1,note:'Nu-ți spun ce e. O să-ți dai seama pe parcurs.',won:'E92, cu brad cu tot',h:[[1,1,1,1,1,1],[1,2,2,2,1,1],[1,2,2,2,1,1],[1,1,1,1,1,1]]}
];
const rows=h=>h.map(r=>Math.max(...r)),cols=h=>h[0].map((_,c)=>Math.max(...h.map(r=>r[c]))),sum=h=>h.flat().reduce((a,b)=>a+b,0),same=(a,b)=>a.join()===b.join();
const A=34.64,B=20;
function axon(l,h,done){
  const R=h.length,C=h[0].length,H=Math.max(...l.h.flat()),Z=40*l.k,p=(c,r,z)=>((c-r)*A).toFixed(1)+','+((c+r)*B-z*Z).toFixed(1),
  look=done?l.look:'',car=look==='car',poly=(f,...q)=>`<polygon points="${q.join(' ')}" fill="${f}" stroke="var(--line)" stroke-width="1.7" stroke-linejoin="round"/>`,
  // Colours of the top, right and left faces: plain model first, then the solved looks.
  [top,side,front]={'':['var(--top)','var(--side)','var(--top)'],tree:['#fff','#3d9c70','#5cbc8c'],town:['#fff','#e58a76','#f8a992'],car:['#4a8be0','#1d4c94','#2f69bd']}[look],up=l.up;
  const face=(m,x,y)=>`<g transform="matrix(${m} 0 ${-Z} ${x} ${y})">`,pane=z=>`<rect x=".3" y="${z+.28}" width=".4" height=".46" fill="#ffd261" stroke="#5a2413" stroke-width="1"/>`,
  windows=(c,r,n)=>{let a='';for(let z=0;z<n;z++)a+=pane(z);return face(A+' '+B,(c-r-1)*A,(c+r+1)*B)+a+'</g>'+face(-A+' '+B,(c+1-r)*A,(c+1+r)*B)+a+'</g>'},
  star=(x,y,q)=>`<path transform="translate(${x} ${y}) scale(${q})" d="M0-10 2.9-3.6 9.8-2.9 4.6 1.7 6.1 8.5 0 5 -6.1 8.5-4.6 1.7-9.8-2.9-2.9-3.6Z" fill="#ffd261" stroke="var(--line)" stroke-width="1.2" stroke-linejoin="round"/>`;
  let s=`<svg viewBox="${-R*A-8} ${-H*Z-up} ${(R+C)*A+16} ${(R+C)*B+H*Z+up+12}" role="img" aria-label="Volumul în axonometrie"><defs><pattern id="ht" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V6" stroke="var(--line)" stroke-width="1.1"/></pattern></defs>`;
  l.h.forEach((q,r)=>q.forEach((v,c)=>{if(v)s+=`<polygon points="${p(c,r,0)} ${p(c+1,r,0)} ${p(c+1,r+1,0)} ${p(c,r+1,0)}" fill="var(--pale)" stroke="var(--soft)" stroke-width="1"/>`}));
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){const n=h[r][c];if(!n)continue;
    for(let z=0;z<n;z++){const f=[p(c,r+1,z),p(c+1,r+1,z),p(c+1,r+1,z+1),p(c,r+1,z+1)];
      s+=poly(front,...f)+(look?'':poly('url(#ht)',...f))+poly(side,p(c+1,r+1,z),p(c+1,r,z),p(c+1,r,z+1),p(c+1,r+1,z+1))}
    if(look==='town')s+=windows(c,r,n);
    s+=poly(top,p(c,r,n),p(c+1,r,n),p(c+1,r+1,n),p(c,r+1,n))}
  if(car){
    // Faces: L(r) is the plane facing the viewer's left at row r, P(c) the one facing right at column c.
    const L=r=>`<g transform="matrix(${A} ${B} 0 ${-Z} ${-r*A} ${r*B})">`,P=c=>`<g transform="matrix(${-A} ${B} 0 ${-Z} ${c*A} ${c*B})">`,
    box=(x,y,w,h,f,q=.06)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
    s+=L(3)+box(1.14,1.2,1.3,.62,'#111')+box(2.56,1.2,1.3,.62,'#111')+'</g>'+P(4)+box(1.12,1.18,1.76,.66,'#111')+'</g>';
    s+=L(4)+[1.1,4.9].map(u=>`<ellipse cx="${u}" cy=".2" rx=".5" ry=".5" fill="#111"/><ellipse cx="${u}" cy=".2" rx=".3" ry=".3" fill="#cfcfca"/><ellipse cx="${u}" cy=".2" rx=".09" ry=".09" fill="#111"/>`).join('')+'</g>';
    s+=P(6)+box(1.5,.42,.44,.36,'#111',.12)+box(2.06,.42,.44,.36,'#111',.12)+box(.7,.1,2.6,.16,'#111')+[.5,3.5].map(u=>`<ellipse cx="${u}" cy=".64" rx=".32" ry=".2" fill="#111"/><ellipse cx="${u}" cy=".64" rx=".22" ry=".13" fill="#fff"/>`).join('')+'</g>'}
  if(look==='tree'){
    const ball=(x,y,z,f)=>{const [a,b]=p(x,y,z).split(',');return `<circle cx="${a}" cy="${b}" r="5" fill="${f}" stroke="var(--line)" stroke-width="1.2"/>`};
    s+=ball(.5,3,.5,'#d8322a')+ball(1.5,3,.5,'#ffd261')+ball(2.5,3,.5,'#d8322a')+ball(3,2.5,.5,'#ffd261')+ball(3,1.5,.5,'#d8322a')+ball(3,.5,.5,'#ffd261')+ball(1.5,2,2.5,'#d8322a')+ball(2,1.5,1.6,'#ffd261');
    const [x,y]=p(1.5,1.5,3).split(',');s+=star(x,y-12,1.5)}
  if(car){const [x,y]=p(2.5,2,2).split(',').map(Number),tri=(b,t,w)=>`<path d="M${x-w} ${y-b}L${x} ${y-t}L${x+w} ${y-b}Q${x} ${y-b+9} ${x-w} ${y-b}Z" fill="#2f9e62" stroke="var(--line)" stroke-width="1.7" stroke-linejoin="round"/>`;
    s+=`<path d="M${x-4} ${y+3}v-14h8v14z" fill="#7a4526" stroke="var(--line)" stroke-width="1.2"/>`+tri(8,46,27)+tri(28,62,21)+tri(46,78,15)+star(x,y-80,.9)}
  return s+'</svg>'}
// Current silhouette is hatched; anything above the target outline is orange.
function elev(l,now,want,id){
  const n=want.length,H=Math.max(...l.h.flat()),u=30,Z=u*l.k;
  let s=`<svg viewBox="-2 -2 ${n*u+4} ${H*Z+4}" preserveAspectRatio="xMinYMax meet" aria-hidden="true"><defs><pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V5" stroke="var(--ink)" stroke-width="1"/></pattern></defs>`,d=`M0 ${H*Z}`;
  now.forEach((v,i)=>{const g=Math.min(v,want[i]);s+=`<rect x="${i*u}" y="${(H-g)*Z}" width="${u}" height="${g*Z}" fill="url(#${id})"/>`;if(v>g)s+=`<rect x="${i*u}" y="${(H-v)*Z}" width="${u}" height="${(v-g)*Z}" fill="var(--hi)"/>`});
  want.forEach((v,i)=>d+=`V${(H-v)*Z}H${(i+1)*u}`);
  return s+`<path d="${d}V${H*Z}Z" fill="none" stroke="var(--ink)" stroke-width="2.2"/></svg>`}
function check(l,h){const f=same(cols(h),cols(l.h)),d=same(rows(h),rows(l.h)),n=sum(h),N=sum(l.h),full=l.h.every((q,r)=>q.every((v,c)=>!v===!h[r][c]));return{f,d,n,N,full,ok:f&&d&&n===N&&full}}
// Gift box in the same axonometry, with a face; the lid lifts when open.
function box(open){
  const p=(x,y,z)=>[(x-y)*A,(x+y)*B-z*40],at=(...a)=>p(...a).map(n=>n.toFixed(1)).join(' '),q=(f,...a)=>`<path d="M${a.join('L')}Z" fill="${f}"/>`,PK='#ff8fab',DK='#f0668a',up=open?1.55:0,z=2.05+up,e=-.16,f=3.16,top=z+.66,
  plane=(y,s)=>`<g transform="matrix(${A} ${B} 0 -40 ${-y*A} ${y*B})">${s}</g>`,side=(x,s)=>`<g transform="matrix(${-A} ${B} 0 -40 ${x*A} ${x*B})">${s}</g>`,
  hearts=[[.55,.5],[1.5,.95],[2.45,.5],[.55,1.5],[2.45,1.5]].map(h=>`<path transform="translate(${h[0]} ${h[1]}) scale(.021 -.021)" d="${HEARTP}" fill="#ffc3d2"/>`).join(''),
  bow=`<path d="M0 0C-10-30-50-40-54-18-57 2-22 8 0 0ZM0 0C10-30 50-40 54-18 57 2 22 8 0 0Z" fill="${PK}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M-10-7Q-26-22-40-17M10-7Q26-22 40-17" fill="none" stroke="${DK}" stroke-width="2.4" stroke-linecap="round"/><path d="M-5 3Q-16 16-27 18L-19 24-14 32Q-2 20 3 5ZM5 3Q16 16 27 18L19 24 14 32Q2 20-3 5Z" fill="${DK}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><ellipse cy="-3" rx="9.5" ry="8.5" fill="${PK}" stroke="${INK}" stroke-width="2.2"/>`,
  smile=[.95,2.05].map(u=>open?`<path d="M${u-.2} 1.08Q${u} 1.42 ${u+.2} 1.08" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`:`<ellipse cx="${u}" cy="1.15" rx=".13" ry=".18" fill="${INK}"/><circle cx="${u+.05}" cy="1.23" r=".05" fill="#fff"/>`).join('')+`<path d="M1.330 .92Q1.500 ${open?.5:.7} 1.670 .92${open?'Z':''}" fill="${open?DK:'none'}" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx=".58" cy=".84" rx=".2" ry=".12" fill="#ff9db5"/><ellipse cx="2.42" cy=".84" rx=".2" ry=".12" fill="#ff9db5"/>`;
  let s=`<svg viewBox="-122 ${open?-226:-160} 244 ${open?362:296}" role="img" aria-label="${open?'Cutia deschisă':'Cutia închisă'}"><ellipse cy="66" rx="106" ry="58" fill="${INK}" opacity=".12"/>`;
  s+=solid(p,0,0,0,3,3,2.05,[open?'#b8456c':'#fff','#fff','#ffe1e9'],11,side(3,hearts))+plane(3,smile);
  if(open)s+=[[-34,-30,1.2,'#ffd261'],[4,-46,1.6,'#ff7f9f'],[36,-26,1.1,'#a9e3c6'],[-8,-14,.9,'#c9b8f2']].map((h,i)=>`<g transform="translate(${h[0]} ${h[1]})"><g class="float" style="animation-delay:${-i*.6}s"><path transform="scale(${h[2]})" d="${HEARTP}" fill="${h[3]}" stroke="${INK}" stroke-width="1.6"/></g></g>`).join('');
  s+=`<g class="lid">`+solid(p,e,e,z,f,f,top,['#fff5f8','#fff','#ffe1e9'],11,q(PK,at(1.18,f,z),at(1.82,f,z),at(1.82,f,top),at(1.18,f,top))+q(DK,at(f,1.82,z),at(f,1.18,z),at(f,1.18,top),at(f,1.82,top))+q(PK,at(1.18,e,top),at(1.82,e,top),at(1.82,f,top),at(1.18,f,top))+q(PK,at(e,1.18,top),at(f,1.18,top),at(f,1.82,top),at(e,1.82,top)));
  return s+`<g transform="translate(0 ${60-top*40-2})">${bow}</g></g></svg>`}
