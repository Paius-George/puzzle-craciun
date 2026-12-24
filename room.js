// The room: one axonometric drawing. Every object is something she likes and opens a level or a toy.
const px3=(x,y,z=0)=>[(x-y)*A,(x+y)*B-z*40],pt=(...a)=>px3(...a).map(n=>n.toFixed(1)).join(','),INK='#5b2a41';
const pg=(f,...q)=>`<polygon points="${q.join(' ')}" fill="${f}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
const block=(x,y,z,X,Y,Z,t,l,r)=>pg(l,pt(x,Y,z),pt(X,Y,z),pt(X,Y,Z),pt(x,Y,Z))+pg(r,pt(X,Y,z),pt(X,y,z),pt(X,y,Z),pt(X,Y,Z))+pg(t,pt(x,y,Z),pt(X,y,Z),pt(X,Y,Z),pt(x,Y,Z));
// Drawing planes. onLeft: u runs along y on a wall facing right. onRight: u runs along x on a wall facing left. Both have v up.
const onLeft=(x,s)=>`<g transform="matrix(${-A} ${B} 0 -40 ${x*A} ${x*B})">${s}</g>`,onRight=(y,s)=>`<g transform="matrix(${A} ${B} 0 -40 ${-y*A} ${y*B})">${s}</g>`,flat=(x,y,z,s)=>`<g transform="matrix(${A} ${B} ${-A} ${B} ${px3(x,y,z).join(' ')})">${s}</g>`;
const rc=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${INK}" stroke-width="1.8" ${e}/>`,ci=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const nest=(svg,cx,by,w,h)=>svg.replace('<svg ',`<svg x="${cx-w/2}" y="${by-h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet" `);
const HEARTP='M0 9C-12 1-10-10-4.500-10-1.500-10 0-8 0-6 0-8 1.500-10 4.500-10 10-10 12 1 0 9Z'.replace(/\.500/g,'.5');
const starP='M0-10 2.9-3.6 9.8-2.9 4.6 1.7 6.1 8.5 0 5 -6.1 8.5-4.6 1.7-9.8-2.9-2.9-3.6Z';
const CATC='#f4efe6',CATD='#ded6c6';
// Her tomcat, drawn after his photos: black and white, white blaze and socks, pink nose, green eyes. Origin at the paws, about 60 x 74.
function cat(k=1,eyes='open'){
  const b='#1c1d22',o=`stroke="#07080a" stroke-width="1.3" stroke-linejoin="round"`,w='#f7f4ee';
  const eye=x=>eyes==='open'?ci(x,-47,4.1,'#c3d69b',o)+`<g class="pup">${ci(x,-47,2.5,'#07080a')}${ci(x+.9,-48,.8,'#fff')}</g>`:`<path d="M${x-4}-47q4 4 8 0" fill="none" stroke="${w}" stroke-width="1.5" stroke-linecap="round"/>`;
  const leg=x=>`<path d="M${x-5.5}-20V-3Q${x-5.5} 1 ${x} 1T${x+5.5}-3V-20Z" fill="${b}" ${o}/><path d="M${x-5.5}-11Q${x}-8.5 ${x+5.5}-11V-3Q${x+5.5} 1 ${x} 1T${x-5.5}-3Z" fill="${w}" ${o}/><path d="M${x-1.8}-1v-2.6M${x+1.8}-1v-2.6" stroke="#b9b2a6" stroke-width=".9"/>`;
  return `<g transform="scale(${k})"><path class="tail" d="M18-6C40-4 42-26 32-32 28-34 25-29 28-26 32-20 26-13 16-14Z" fill="${b}" ${o}/><path d="M-21 0C-25-24-14-36 0-36S25-24 21 0Q0 4-21 0Z" fill="${b}" ${o}/><ellipse cx="-17" cy="-2" rx="7" ry="3.6" fill="${w}" ${o}/><ellipse cx="17" cy="-2" rx="7" ry="3.6" fill="${w}" ${o}/><path d="M-11-34Q-15-19-6-9 0-4 6-9 15-19 11-34 0-27-11-34Z" fill="${w}"/>${leg(-6)}<g class="paw">${leg(6)}</g>
  <g class="hd"><path d="M-20-44-22-68-10-59Q0-62 10-59L22-68 20-44C20-32 10-29 0-29S-20-32-20-44Z" fill="${b}" ${o}/><path d="M-19-63-12.5-57.500-18-53ZM19-63 12.500-57.500 18-53Z" fill="#e9b3ab"/><path d="M0-59C2.500-53 3.500-48 7-43.500 15-41 14-29.700 0-29.700S-15-41-7-43.500C-3.500-48-2.500-53 0-59Z" fill="${w}"/>${eye(-10.5)}${eye(10.5)}<path d="M-2.600-41.500h5.200L0-38.300Z" fill="#f29a9a" stroke="#8c4a4a" stroke-width=".7"/><path d="M0-38.300q-3 4-6 1M0-38.300q3 4 6 1" fill="none" stroke="#6d6258" stroke-width="1"/><path d="M-9-38l-19-4M-9-36l-19 2M9-38l19-4M9-36l19 2" stroke="#a99aa8" stroke-width=".9"/></g></g>`}

// The finished painting: their lookout above the road out of Pitești, at sunset, drawn over the fade she blended.
const PLACE=(()=>{
  const f=(d,c,e='')=>`<path d="${d}" fill="${c}" ${e}/>`,l=(d,c,w=1,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`,D='#2b1d3f';
  const pylon=(x,y,h)=>{const q=h/24;return l(`M${x-3*q} ${y}L${x-.6*q} ${y-15*q} ${x} ${y-h} ${x+.6*q} ${y-15*q} ${x+3*q} ${y}M${x-3*q} ${y}L${x+1.6*q} ${y-7*q} ${x-1*q} ${y-12*q}M${x+3*q} ${y}L${x-1.6*q} ${y-7*q} ${x+1*q} ${y-12*q}M${x-3.6*q} ${y-19*q}H${x+3.6*q}M${x-4.6*q} ${y-15.5*q}H${x+4.6*q}M${x-3.6*q} ${y-12*q}H${x+3.6*q}`,D,1.3)};
  // guard rail: [x, y, beam height], left to right along the curve
  const R=[[7,111,3.4],[17,113.5,3.4],[31,115,3.4],[46,114,3.2],[60,111.6,2.9],[71,108.6,2.5],[80,105.6,2.2],[87,102.6,1.8],[92,99.4,1.4],[97,97,1.1],[108,96.4,1],[121,97.4,1]];
  const beam=k=>R.map((r,i)=>`${i?'L':'M'}${r[0]} ${r[1]+k*r[2]}`).join('');
  const cloud=(x,y,w,c,o)=>`<path transform="translate(${x} ${y}) scale(${w})" d="M0 0Q2-5 8-4 11-9 17-6 24-8 26-3 33-3 34 0Z" fill="${c}" opacity="${o}"/>`;
  const tree=(x,y,r,c)=>ci(x,y,r,c)+ci(x+r,y+r*.3,r*.8,c)+ci(x-r,y+r*.3,r*.8,c);
  const person=(x,y,c,h)=>f(`M${x-4} ${y}C${x-4.4} ${y-7} ${x-2.6} ${y-9} ${x} ${y-9}S${x+4.4} ${y-7} ${x+4} ${y}Z`,c)+ci(x,y-11.4,2.9,h);
  return `<defs><linearGradient id="slab" x2="0" y2="1"><stop stop-color="#b390a0"/><stop offset=".55" stop-color="#75597f"/><stop offset=".88" stop-color="#2a1f42"/></linearGradient><linearGradient id="grass" x2="0" y2="1"><stop stop-color="#93865a"/><stop offset="1" stop-color="#4d5a47"/></linearGradient></defs>`
  +cloud(4,26,1.5,'#ffb9b0',.34)+cloud(62,17,1.7,'#e9a0c0',.3)+cloud(74,44,1.35,'#ffd0a8',.42)+cloud(-8,52,1.2,'#ffc7a0',.4)+cloud(34,40,.9,'#ffc0b8',.36)+cloud(20,68,1,'#ffe0b0',.45)
  +ci(63,74,9,'#fff0c4')
  // far hills, higher on the right
  +f('M0 83Q14 79 30 81T62 80 84 76Q100 70 121 71V92H0Z','#9b5a80')+f('M60 84Q82 79 98 76T121 76V92H60Z','#74477a')
  +f('M0 84H121V122H0Z','url(#grass)')
  +l('M72 88.500H121','#d9b6b0',2)+[[91,'#ff9a6b'],[93.5,'#fff'],[102,'#fff'],[112,'#ffd97a']].map(q=>`<rect x="${q[0]}" y="86.6" width="2.4" height="1.5" fill="${q[1]}"/>`).join('')
  +[24,27,30,33].map(x=>tree(x,81.5,2.2,'#4a4058')).join('')+[56,60,64,69,73,77].map((x,i)=>tree(x,84+i%2,1.9,'#565048')).join('')
  +`<rect x="36" y="83" width="4" height="2.400" fill="#7f9bd6"/><rect x="41" y="83.4" width="4" height="2" fill="#f1dcd6"/><rect x="48" y="82.4" width="6" height="3" fill="${D}"/><path d="M49 84h4" stroke="#ffd97a" stroke-width="1.500"/>`
  // water behind the embankment, the embankment, the road below
  +f('M0 85H14L4 91H0Z','#f0a98c')+f('M0 90 17 83.500 24 87Q34 96 42 107L30 113H0Z','#5f6a4a')+f('M0 95Q14 92 22 97T34 113H0Z','#4b573f')
  +f('M20 88Q28 85.400 35 88.500 39 93 50 95.400T84 102L82 104.500Q62 101 49 98 37 95 32.500 90.500 27 88 20 90Z','#c3a2a8')+l('M34 90Q39 95 50 96.800T82 103.200','#fff0dc',1,'stroke-dasharray="3 4"')
  // walled yard with gravel
  +f('M46 92.500 79 88.200 96 90.500 84 99.500 70 98.400Z','#b98f86')+f('M54 94.500Q58 91 62 94.500 66 91.500 71 96.500ZM75 92.500Q79 89.500 84 93.500Z','#94808f')+f('M46 91.400 79 87.300 96 89.600V91L79 88.800 46 93Z','#ecd3cd')+f('M46 91.400V94L70 99.200V96.400ZM77 98V100.600L84 101.600 95 92V89.800L84 98.800Z','#dcc0c0')
  +`<rect x="62.500" y="96.200" width="4.600" height="1.500" rx=".6" fill="#2456a8"/><path d="M63.300 96.200l.8-1h1.800l.8 1z" fill="#2456a8"/>`
  // power lines
  +pylon(100,93,31)+pylon(33,87,20)+l('M29 71Q64 80 95.300 73M37 71Q66 77 95.300 68.400M104.600 73Q113 76 121 74','#5b3c5e',.8)
  +l('M20 101V76.500M18 78.500H22M18.300 80.500H21.700M12.500 95V79M11 80.500H14M20 78Q16 82 12.500 80.500','#3a2947',1.8)
  // signs at the end of town
  +l('M3.500 82V108M14.500 82V108','#75607c',2)+`<rect x="1" y="75" width="16.500" height="7.200" rx=".8" fill="#fff" stroke="${D}" stroke-width="1.4"/><text x="9.250" y="80.300" font-size="4.600" font-weight="600" text-anchor="middle" fill="${D}">Pitești</text><path d="M1.800 81.600 16.800 75.600" stroke="#e0364f" stroke-width="2.200"/>`+ci(3.7,87.3,3.3,'#fff','stroke="#e0364f" stroke-width="2"')+`<text x="3.700" y="88.700" font-size="3.600" font-weight="600" text-anchor="middle" fill="${D}">50</text>`
  +f('M23.500 90.500 26 86 28.500 90.500Z','#fff','stroke="#e0364f" stroke-width="1.6" stroke-linejoin="round"')+l('M26 90.500V97','#75607c',1.6)
  // rough grass, then the concrete platform
  +f('M0 108Q16 105 30 109T60 107 84 101L97 97H121V128H0Z','#59633f')+Array.from({length:26},(_,i)=>`M${2+i*3.1} ${(109+Math.sin(i*1.7)*1.6-(i>17?(i-17)*.9:0)).toFixed(1)}l${i%2?.8:-.8}-3`).reduce((a,d)=>a+l(d,'#7d8450',1.2),'')
  +f('M0 125Q24 128 50 126T84 113Q93 106 96 98.500H121V155H0Z','url(#slab)')
  +l('M86 113 74 140 66 154M87 113.500 121 127M105 98.500 121 119M75 139 96 154M0 138 27 126M40 154 46 140 43 133','#4a3558',1.8)
  // guard rail
  +R.slice(1,-1).map(([x,y,h])=>`<rect x="${x-h*.45}" y="${y-h*.55}" width="${h*.9}" height="${h*2.3}" rx=".3" fill="#8d7488"/>`).join('')
  +f(beam(0)+[...R].reverse().map(r=>`L${r[0]} ${r[1]+r[2]*.8}`).join('')+'Z','#f0dcd4','stroke="#5a4260" stroke-width="1.2" stroke-linejoin="round"')
  // the two of them on the rail, and the car
  +person(41,114.4,D,'#3a2530')+person(48.6,114,'#3b2a5c','#22172c')
  +`<g transform="translate(86 107)"><ellipse cx="16" cy="13.800" rx="16.500" ry="1.900" fill="#3a2947" opacity=".6"/><path d="M.8 12.400Q0 7.800 2.600 7.200L7 6.200Q10.500 1.800 16 1.800T24.500 6.400L29.600 7.300Q32 8 31.600 12.400Z" fill="#2f66bd" stroke="${D}" stroke-width="1.600" stroke-linejoin="round"/><path d="M8.800 6.300Q11.400 3 15.400 2.900V6.400ZM16.400 2.900Q20.600 3 22.800 6.500L16.400 6.400Z" fill="#ffd9a8"/><rect x=".9" y="8" width="2" height="1.500" rx=".5" fill="#ff5a5a"/><rect x="29.400" y="8.200" width="2" height="1.400" rx=".5" fill="#fff3b8"/>${[7,25].map(x=>ci(x,12.2,2.9,D)+ci(x,12.2,1.5,'#d9cfe0')).join('')}</g>`})(),FADE=['#1f2256','#4b2f73','#97406f','#dd6350','#ff9c55','#ffd58a'];
const PAINTING=`<svg viewBox="0 0 120 150" aria-label="Tabloul ei"><defs><linearGradient id="fade" x2="0" y2="1">${FADE.map((c,i)=>`<stop offset="${i/5}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="120" height="150" fill="url(#fade)"/>${PLACE}</svg>`;

// A small smiling face, centred on 0,0.
const face=k=>`<g transform="scale(${k})">${ci(-8,0,2.6,INK)+ci(8,0,2.6,INK)+ci(-7.2,-1,.9,'#fff')+ci(8.8,-1,.9,'#fff')}<path d="M-3.5 2.5Q0 7 3.5 2.5" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/><ellipse cx="-13" cy="4" rx="3.4" ry="2.1" fill="#ff9db5"/><ellipse cx="13" cy="4" rx="3.4" ry="2.1" fill="#ff9db5"/></g>`;

const ITEMS={ // id: [aria label, dot x, dot y, draw]
  photos:['Cele 12 rame de pe perete',...px3(0,3.2,8.35),()=>onLeft(0,Months.NAMES.map((_,i)=>{const x=2.2+(2-i%3)*.75,y=7.05-(i/3|0)*1.05,on=Months.pics[i],due=Months.isOpen(i)&&!on;return rc(x,y,.62,.85,due?'#ffd261':'#fff')+rc(x+.09,y+.1,.44,.65,on?['#ff9db5','#ffd97a','#a9dcc3','#a9c9f5'][i%4]:'#ffe3e8')}).join(''))],
  tree:['Bradul',0,-196,()=>{const [x,y]=px3(1.25,1.25),on=S.seen[0],t=(b,h,w,f)=>`<path d="M${x-w} ${y-b}Q${x-w*.3} ${y-b-h*.35} ${x} ${y-b-h}Q${x+w*.3} ${y-b-h*.35} ${x+w} ${y-b}Q${x} ${y-b+w*.36} ${x-w} ${y-b}Z" fill="${f}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>`;
    let s=`<path d="M${x-7} ${y+6}v-34h14v34z" fill="#c0855a" stroke="${INK}"/>`+t(22,96,62,'#4fae7f')+t(74,82,49,'#63c092')+t(122,74,35,'#79d1a5');
    [[-34,30],[36,28],[-28,86],[27,88],[-10,120],[14,130],[-3,160]].forEach(([a,b],i)=>s+=ci(x+a,y-b,4.6,on?['#ff5a4d','#ffd261','#7fd6ff'][i%3]:'#3c9a6d',`stroke="${INK}" ${on?`class="tw" style="animation-delay:${-i*.37}s"`:''}`));
    s+=`<g transform="translate(${x} ${y-62})">${face(1.7)}</g>`;
    return s+`<path transform="translate(${x} ${y-198}) scale(1.6)" d="${starP}" fill="${on?'#ffd261':'#fff'}" stroke="${INK}" stroke-width="1.8"/>`}],
  boxes:['Cutii surpriză',...px3(3.2,.4,6.9),()=>block(2.6,.05,5.15,3.4,.85,5.95,'#ffb7c5','#ff8fa6','#d9607c')+block(2.75,.15,5.95,3.35,.75,6.5,'#a9e2ff','#7fcbf0','#4d9cc4')+onRight(.85,`<text transform="translate(3 5.3) scale(1 -1)" y="0" font-size=".6" font-weight="600" text-anchor="middle" fill="#fff">?</text>`)],
  car:['Mașina de pe raft',...px3(4.75,.45,7.3),()=>{const [x,y]=px3(4.75,.45,5.15);return S.seen[2]?nest(axon(L[2],L[2].h,true),x,y+22,104,84):`<path d="M${x-46} ${y-8}Q${x-44} ${y-30} ${x-24} ${y-38}Q${x-4} ${y-58} ${x+16} ${y-34}Q${x+44} ${y-22} ${x+47} ${y+10}L${x+34} ${y+18} ${x+20} ${y+12} ${x+4} ${y+18}Q${x-10} ${y+4} ${x-24} ${y+8}Z" fill="#ddd0f5" stroke="${INK}" stroke-width="1.3"/><path d="M${x-24} ${y-38}Q${x-20} ${y-12} ${x-24} ${y+8}M${x+16} ${y-34}Q${x+6} ${y-8} ${x+4} ${y+18}M${x+34} ${y-20}Q${x+30} ${y} ${x+34} ${y+18}" fill="none" stroke="#a893cf" stroke-width="1.3"/>`}],
  globe:['Caietul de schițe',...px3(6.95,.45,7),()=>block(6.4,.15,5.15,7.45,.42,6.55,'#fffdf8','#a78fdd','#ffeef1')+onRight(.42,'<path d="M7.22 5.150V6.550" stroke="#c62a22" stroke-width="2.6"/>'+rc(6.55,5.95,.5,.32,'#fff')+(S.open?'':'<path d="M6.65 5.5v.2a.16.16 0 0 0 .32 0v-.2" fill="none" stroke="#ffd261" stroke-width="2"/>'+rc(6.58,5.25,.46,.32,'#ffd261')))],
  city:['Macheta de pe birou',...px3(.9,6.9,2.7),()=>{const [x,y]=px3(.95,6.6,2);return nest(axon(L[1],S.seen[1]?L[1].h:blank(L[1]),S.seen[1]),x,y+24,88,84)}],
  pad:['Foaia și creioanele',...px3(1,4.6,2.7),()=>flat(0,0,2,rc(.45,4,1.15,1.35,'#fff',`transform="rotate(4 1 4.6)"`)+`<path d="M.700 5V4.500L1 4.250 1.300 4.500V5ZM.900 5V4.750H1.100V5" fill="none" stroke="#333" stroke-width="1.8"/>`)+[[3.72,'#1f7a4a'],[3.5,'#1f7a4a']].map(([y,f])=>{const a=px3(.35,y,2.06),b=px3(1.35,y+.12,2.06);return `<path d="M${a}L${b}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M${a}L${b}" stroke="${f}" stroke-width="4"/><path d="M${a}l5 3" stroke="#ffd261" stroke-width="4"/>`}).join('')],
  bmw:['Posterul cu BMW',...px3(3.15,0,4.65),()=>onRight(0,rc(2.4,2,1.55,2.45,'#fff')+rc(2.52,2.12,1.31,2.21,'#fff0c9')+'<path d="M2.600 2.800Q2.580 3.100 2.800 3.130L2.950 3.180Q3.080 3.480 3.300 3.480 3.480 3.480 3.600 3.180L3.720 3.120Q3.800 3 3.760 2.800Z" fill="#4a8be0" stroke="#5b2a41" stroke-width="1"/><path d="M3.020 3.180Q3.120 3.380 3.300 3.390 3.440 3.380 3.520 3.180Z" fill="#23242a"/>'+ci(2.85,2.8,.13,'#d8d8d4','stroke="#5b2a41" stroke-width="2"')+ci(3.52,2.8,.13,'#d8d8d4','stroke="#5b2a41" stroke-width="2"')+[['#ff9db5',2.75],['#ffd261',3.05],['#8fd9b4',3.35]].map(q=>`<rect x="${q[1]}" y="2.35" width=".25" height=".12" fill="${q[0]}"/>`).join(''))],
  tv:['Televizorul',...px3(5.75,.3,4.1),()=>block(4.15,.25,1.15,7.35,.5,3.65,'#d8caf6','#b9a5e8','#9c86d2')+onRight(.5,rc(4.28,1.3,2.94,2.2,'#ffd97a')+ci(5.75,2.35,.78,'#fff')+'<path d="M5.750 1.750C5 2.200 5.100 2.750 5.450 2.750 5.650 2.750 5.750 2.600 5.750 2.500 5.750 2.600 5.850 2.750 6.050 2.750 6.400 2.750 6.500 2.200 5.750 1.750Z" fill="#ff7f9f"/>')],
  gift:['Cadoul de sub brad',...px3(2.75,2.2,2.6),()=>{const [x,y]=px3(2.9,2.3);return nest(box(S.open),x,y+16,82,S.open?106:88)}],
  music:['Pick-upul',...px3(6.9,3,1.9),()=>block(6.2,2.3,0,7.6,3.7,1.05,'#f0c594','#dba673','#c0855a')+flat(6.9,3,1.05,`<g class="spin">${ci(0,0,.55,'#111')}${ci(0,0,.4,'none','stroke="#444" stroke-width="1"')}${ci(0,0,.19,'#ff7f9f')}<path d="M.190 0H.500" stroke="#777"/></g>`)+onRight(3.7,`<ellipse cx="6.65" cy=".6" rx=".07" ry=".09" fill="${INK}"/><ellipse cx="7.15" cy=".6" rx=".07" ry=".09" fill="${INK}"/><path d="M6.800 .450Q6.900 .300 7 .450" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><ellipse cx="6.480" cy=".42" rx=".1" ry=".06" fill="#ff9db5"/><ellipse cx="7.320" cy=".42" rx=".1" ry=".06" fill="#ff9db5"/>`)+(()=>{const a=px3(7.45,2.45,1.25),b=px3(7.05,2.95,1.15);return `<path d="M${a}L${b}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`})()],
  cat:['Pisoiul de la geam',...px3(0,6.1,7.7),()=>{const [x,y]=px3(.3,6.15,3.45);return onLeft(0,rc(4.75,3.5,2.7,3.8,'#fff')+rc(4.92,3.7,2.36,3.4,'#6c78c4')+ci(6.75,6.35,.3,'#fff4d6')+rc(4.92,5.35,2.36,.09,'#fff')+rc(4.6,3.3,3,.22,'#fff')+'<path d="M4.8 7.2Q6.1 6 7.4 7.2" fill="none" stroke="#dfe7ea" stroke-width="1"/>'+[[5.1,6.98],[5.6,6.7],[6.1,6.6],[6.6,6.7],[7.1,6.98]].map((q,i)=>ci(...q,.12,['#ff5a4d','#ffd261','#7fd6ff','#7ee08f'][i%4],`class="tw" style="animation-delay:${-i*.5}s"`)).join(''))+`<g transform="translate(${x} ${y})">${cat(.86)}</g>`}],
  paint:['Șevaletul',...px3(3.4,6.75,3.7),()=>{const l=(a,b,w=5)=>`<path d="M${pt(...a)}L${pt(...b)}" stroke="${INK}" stroke-width="${w+2}" stroke-linecap="round"/><path d="M${pt(...a)}L${pt(...b)}" stroke="#f0c594" stroke-width="${w}" stroke-linecap="round"/>`;
    return l([2.7,6.75,0],[3.3,6.75,3.4],4)+l([3.6,6.1,0],[3.4,6.6,3.6],4)+l([3.6,7.4,0],[3.4,6.9,3.6],4)+onLeft(3.4,rc(5.95,1.05,1.6,2.1,'#fff')+(S.painted?['#2b2a5e','#6b3a78','#b64a72','#e8744f','#ffb25c']:['#2b2a5e','#e8744f','#ffb25c']).map((f,i,q)=>rc(6.05,3.05-1.9/q.length*(i+1),1.4,1.9/q.length,f,'stroke-width="0"')).join(''))+l([3.5,6,1],[3.5,7.5,1],4)}],
  noodles:['Tăieții iuți',...px3(5,5,2.2),()=>{const [x,y]=px3(5,5,.7);return block(4.1,4.1,.5,5.9,5.9,.7,'#f0c594','#dba673','#c0855a')+[[4.25,5.75],[5.75,5.75],[5.75,4.25]].map(q=>`<path d="M${pt(...q,0)}L${pt(...q,.5)}" stroke="#ad744c" stroke-width="5"/>`).join('')+`<path d="M${x-24} ${y-16}Q${x-20} ${y+6} ${x} ${y+6}T${x+24} ${y-16}Z" fill="#fff" stroke="${INK}" stroke-width="1.9"/><g transform="translate(${x} ${y-3})">${face(.75)}</g><ellipse cx="${x}" cy="${y-16}" rx="24" ry="9" fill="#ff6f6f" stroke="${INK}" stroke-width="1.3"/><path d="M${x-16} ${y-17}q5-6 10 0t10 0 10 0M${x-12} ${y-13}q5-5 10 0t12-1" fill="none" stroke="#ffb25c" stroke-width="2"/><path d="M${x+4} ${y-18}L${x+30} ${y-44}M${x+9} ${y-17}L${x+36} ${y-40}" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path class="steam" d="M${x-8} ${y-28}q-5-7 0-13t0-12M${x+3} ${y-30}q-5-7 0-13" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`}]
};
const ORDER=['photos','cat','boxes','car','globe','tree','city','pad','bmw','tv','gift','music','paint','noodles'],LEVEL={tree:0,city:1,car:2,paint:3},THINGS=['tree','city','car','paint','cat','bmw','tv','boxes','noodles','music','photos','pad'];
const isFound=i=>i in LEVEL?S.seen[LEVEL[i]]:S.found.includes(i);

function drawRoom(){
  let s=pg('#ffd3db',pt(0,0,0),pt(0,8,0),pt(0,8,8.6),pt(0,0,8.6))+pg('#ffc4d0',pt(0,0,0),pt(8,0,0),pt(8,0,8.6),pt(0,0,8.6))+pg('#dba673',pt(0,0,0),pt(8,0,0),pt(8,8,0),pt(0,8,0));
  // heart wallpaper
  const wp=[];for(let r=0;r<6;r++)for(let c=0;c<5;c++)wp.push(`<path transform="translate(${(.8+c*1.6+(r%2)*.8).toFixed(1)} ${(.9+r*1.4).toFixed(1)}) scale(.021 -.021)" d="${HEARTP}" fill="#fff" opacity=".6"/>`);
  const paper=wp.filter((_,i)=>!(i%5===4&&(i/5|0)%2)).join('');s+=onLeft(0,paper)+onRight(0,paper);
  for(let i=1;i<8;i++)s+=`<path d="M${pt(0,i,0)}L${pt(8,i,0)}" stroke="#cb9464" stroke-width="1.8"/>`;
  s+=pg('#c0855a',pt(0,8,0),pt(8,8,0),pt(8,8,-.3),pt(0,8,-.3))+pg('#ad744c',pt(8,8,0),pt(8,0,0),pt(8,0,-.3),pt(8,8,-.3));
  s+=flat(5,5,0,ci(0,0,2.1,'#fff',`stroke="${INK}" stroke-width="1.8"`)+ci(0,0,1.8,'#a9e3c6')+[0,45,90,135,180,225,270,315].map(a=>`<circle transform="rotate(${a})" cx="1.42" cy="0" r=".13" fill="#fff"/>`).join(''));
  const under={boxes:block(2.3,0,5,7.7,.9,5.15,'#f0c594','#dba673','#c0855a'),tv:block(3.9,0,0,7.6,1.1,1,'#fff','#ffe3e8','#f6c3cf'),
    city:block(.1,7.3,0,1.8,7.5,1.8,'#cb9464','#cb9464','#ad744c')+block(.1,3.4,0,1.8,3.6,1.8,'#cb9464','#cb9464','#ad744c')+block(0,3.3,1.8,1.95,7.6,2,'#f7d7ac','#dba673','#c0855a')};
  for(const k of ORDER){const [name,,,f]=ITEMS[k];s+=(under[k]||'')+`<g class="it" id="it-${k}" data-k="${k}" role="button" tabindex="0" aria-label="${name}${isFound(k)?', descoperit':''}">${f()}</g>`}
  const left=S.seen.every(Boolean);
  s+=ORDER.filter(k=>k==='gift'?left&&!S.open:k==='globe'?S.open&&!S.globed:!isFound(k)||(k==='photos'&&Months.current()>=0)).map((k,i)=>`<g class="dot" transform="translate(${ITEMS[k][1]} ${ITEMS[k][2]})"><path d="${HEARTP}" fill="#ff4f7d" stroke="#fff" stroke-width="2.4" paint-order="stroke" style="animation-delay:${-i*.3}s"/></g>`).join('');
  $('plan3').innerHTML=`<svg viewBox="-284 -352 568 690" role="group" aria-label="Camera ta">${s}</svg>`;
  // widen the touch area of every object to its bounding box
  if($('plan3').offsetParent)for(const g of $('plan3').querySelectorAll('.it')){const b=g.getBBox(),m=['globe','city','boxes'].includes(g.dataset.k)?6:0,r=document.createElementNS('http://www.w3.org/2000/svg','rect');for(const [a,v] of Object.entries({x:b.x-m,y:b.y-m,width:b.width+2*m,height:b.height+2*m,fill:'transparent'}))r.setAttribute(a,v);if(g.dataset.k!=='tree')g.prepend(r)}
  const n=THINGS.filter(isFound).length,all=n===THINGS.length;
  $('tally').textContent=`${n} din ${THINGS.length} descoperite`;
  $('roomsay').textContent=glue(all?TEXT.toate:S.open?TEXT.camera.dupa:left?TEXT.camera.gata:n?TEXT.camera.mijloc:TEXT.camera.inceput);
  if(all&&!S.all){S.all=true;save();setTimeout(burst,400)}}
function enter(k){
  if(k in LEVEL&&k!=='paint'){view('game');show(LEVEL[k])}
  else if(k==='gift'){view('gifts')}
  else if(k==='globe'){if(S.open){S.globed=true;save();view('gifts');$('globe').scrollIntoView()}else{$('roomsay').textContent='Caietul e încuiat. Cheia e în cadoul de sub brad.';Music.on||Music.chime(0)}}
  else Toys.open(k)}
$('plan3').onclick=e=>{const g=e.target.closest('.it');if(g)enter(g.dataset.k)};
$('plan3').onkeydown=e=>{const g=e.target.closest('.it');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();enter(g.dataset.k)}};
