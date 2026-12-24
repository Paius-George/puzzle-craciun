// Restore progress and open the envelope or the room.
try{const s=JSON.parse(localStorage.getItem(KEY));if(good(s))S=s}catch{}
if(location.hash===OPENED&&!S.open)unlockAll();
gift();draw();view('room');if(!S.intro)envelope();
Months.ready.then(()=>{if(!$('room').hidden)drawRoom()});
