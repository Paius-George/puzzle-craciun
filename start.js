// Restore progress and open the envelope or the room.
// Progress saved by an older version may lack newer fields, or hold values that no longer exist.
function mend(s){const d=fresh0(),o={...d,...s},n=(v,m)=>Number.isInteger(v)&&v>=0&&v<m?v:0;for(const k of ['put','found','figs'])if(!Array.isArray(o[k]))o[k]=d[k];o.rice=[n(o.rice?.[0],Toys.RICE.length),n(o.rice?.[1],3)];return o}
try{const s=JSON.parse(localStorage.getItem(KEY));if(good(s))S=mend(s)}catch{}
if(location.hash===OPENED&&!S.open)unlockAll();
gift();draw();view('room');if(!S.intro)envelope();
Months.ready.then(()=>{if(!$('room').hidden)drawRoom()});
