// Music box: "Stille Nacht" (public domain), synthesised. Also single chimes for the light bulbs.
const Music=(()=>{
  const N={G4:392,A4:440,B4:493.9,C5:523.3,D5:587.3,E5:659.3,F5:698.5,G5:784,E4:329.6,F4:349.2,D4:293.7,C4:261.6};
  const a='G4 1.5 A4 .5 G4 1 E4 3 ',b='A4 2 A4 1 C5 1.5 B4 .5 A4 1 ';
  const tune=(a+a+'D5 2 D5 1 B4 3 C5 2 C5 1 G4 3 '+b+a+b+a+'D5 2 D5 1 F5 1.5 D5 .5 B4 1 C5 3 E5 3 C5 1.5 G4 .5 E4 1 G4 1.5 F4 .5 D4 1 C4 6').split(' ');
  let ac,out,timer,i=0,at=0,on=false;
  function init(){if(ac)return true;const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;ac=new C();out=ac.createGain();out.gain.value=.5;out.connect(ac.destination);return true}
  function note(f,t,v=.16){for(const [m,g,d] of [[2,1,2.4],[4,.28,1.1],[6.02,.1,.5]]){const o=ac.createOscillator(),e=ac.createGain();o.frequency.value=f*m;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v*g,t+.006);e.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(e).connect(out);o.start(t);o.stop(t+d)}}
  function fill(){while(at<ac.currentTime+.7){note(N[tune[i]],at);at+=+tune[i+1]*.62;i+=2;if(i>=tune.length){i=0;at+=2.4}}}
  let hum;
  function purr(v){if(!init())return;ac.resume();if(!hum){const o=ac.createOscillator(),f=ac.createBiquadFilter(),l=ac.createOscillator(),d=ac.createGain(),m=ac.createGain();hum=ac.createGain();hum.gain.value=0;o.type='sawtooth';o.frequency.value=27;f.type='lowpass';f.frequency.value=420;l.frequency.value=1.1;d.gain.value=.35;m.gain.value=.65;l.connect(d).connect(m.gain);o.connect(f).connect(m).connect(hum).connect(ac.destination);o.start();l.start()}hum.gain.setTargetAtTime(v?.5:0,ac.currentTime,.12)}
  // Straight engine tone: true = hold the throttle, false = back to idle and off, null = silence now.
  let eng;
  function engine(v,lo=38,hi=180){if(!eng){if(v===null||!init())return;const g=ac.createGain(),f=ac.createBiquadFilter(),w=ac.createWaveShaper(),c=new Float32Array(257);for(let i=0;i<257;i++)c[i]=Math.tanh((i/128-1)*2.6);w.curve=c;f.type='lowpass';f.frequency.value=500;g.gain.value=0;const os=[['sawtooth',1,.5],['square',.5,.32],['sawtooth',1.503,.22]].map(([t,m,a])=>{const o=ac.createOscillator(),e=ac.createGain();o.type=t;e.gain.value=a;o.connect(e).connect(w);o.start();return[o,m]});w.connect(f).connect(g).connect(ac.destination);eng={g,f,os}}
    ac.resume();const t=ac.currentTime,set=(p,x,k)=>{p.cancelScheduledValues(t);p.setTargetAtTime(x,t,k)};
    if(v===null){set(eng.g.gain,0,.04);return}
    for(const [o,m] of eng.os){if(v&&eng.off!==false)o.frequency.setValueAtTime(lo*m,t);set(o.frequency,(v?hi:lo)*m,v?.55:.3)}
    set(eng.f.frequency,v?1900:420,v?.5:.3);if(v)set(eng.g.gain,.3,.05);else{set(eng.g.gain,.12,.25);eng.g.gain.setTargetAtTime(0,t+1.1,.2)}eng.off=!v}
  return{purr,engine,
    get on(){return on},
    play(){if(on||!init())return;ac.resume();on=true;at=ac.currentTime+.15;fill();timer=setInterval(fill,250)},
    stop(){on=false;clearInterval(timer)},
    chime(k){if(!init())return;ac.resume();note([523.3,587.3,659.3,784,880,1046.5][k%6]/2,ac.currentTime+.01,.2)}
  }})();
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Music.on){Music.stop();Music.back=true}else if(!document.hidden&&Music.back){Music.back=false;Music.play()}});
