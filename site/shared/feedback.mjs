// Shared sound, haptics and small "juice" helpers for every Pocket Arcade game.
// Games run in same-origin iframes, so one preference covers the whole arcade.
//   import {fx} from '../../shared/feedback.mjs';
//   fx.cue('coin');  fx.buzz(20);  fx.tone(440,.2);  fx.countUp(el,0,120);
const soundKey='pocket-arcade.sound',hapticKey='pocket-arcade.haptics';
function stored(key,fallback){try{const v=localStorage.getItem(key);return v===null?fallback:v==='1'}catch{return fallback}}
function store(key,value){try{localStorage.setItem(key,value?'1':'0')}catch{}}
let sound=stored(soundKey,true),haptics=stored(hapticKey,true),ctx,master;

// [wave, haptic pattern (ms), [[start, from Hz, to Hz, length s], ...]]
const cues={
  tap:['triangle',8,[[0,420,360,.05]]],
  pop:['sine',10,[[0,520,780,.07]]],
  card:['triangle',10,[[0,300,220,.06],[.03,620,540,.05]]],
  plant:['sine',12,[[0,260,390,.12],[.08,390,520,.14]]],
  water:['sine',10,[[0,900,500,.09],[.07,760,420,.1],[.14,640,360,.12]]],
  coin:['triangle',15,[[0,988,988,.07],[.07,1319,1319,.2]]],
  sell:['triangle',[12,30,18],[[0,784,784,.07],[.07,988,988,.07],[.14,1319,1319,.22]]],
  good:['sine',15,[[0,523,523,.1],[.09,784,784,.2]]],
  bad:['sawtooth',[30,40,30],[[0,196,147,.16],[.14,147,98,.24]]],
  stress:['square',25,[[0,180,120,.14]]],
  whoosh:['sine',8,[[0,220,880,.18]]],
  tick:['square',0,[[0,1200,1200,.025]]],
  level:['triangle',[15,40,15,40,30],[[0,523,523,.1],[.1,659,659,.1],[.2,784,784,.1],[.3,1047,1047,.34]]],
  win:['triangle',[20,50,20,50,60],[[0,392,392,.12],[.12,523,523,.12],[.24,659,659,.12],[.36,784,784,.16],[.52,1047,1047,.45]]],
  lose:['sine',[60,60,90],[[0,392,370,.2],[.2,330,311,.22],[.42,262,196,.5]]]
};
function wake(){
  if(!sound)return false;
  try{
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!ctx){ctx=new Audio();master=ctx.createGain();master.gain.value=.5;master.connect(ctx.destination)}
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    return true;
  }catch{return false}
}
function voice(wave,from,to,length,offset=0,volume=.1){
  const t=ctx.currentTime+offset,o=ctx.createOscillator(),g=ctx.createGain();
  o.type=wave;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(Math.max(1,to),t+length);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(wave==='square'||wave==='sawtooth'?volume*.4:volume,t+.015);
  g.gain.exponentialRampToValueAtTime(.0001,t+length);
  o.connect(g).connect(master);o.start(t);o.stop(t+length+.02);
  o.onended=()=>{o.disconnect();g.disconnect()};
}
// Browsers only allow audio after a gesture, so wake the context on the first one.
if(typeof addEventListener==='function')for(const type of ['pointerdown','keydown'])addEventListener(type,wake,{capture:true,passive:true});

export const fx={
  names:Object.keys(cues),
  get sound(){return sound},
  get haptics(){return haptics},
  setSound(on){sound=!!on;store(soundKey,sound);if(sound)wake();return sound},
  setHaptics(on){haptics=!!on;store(hapticKey,haptics);return haptics},
  // Vibrate only; safe to call anywhere (no-op on unsupported devices).
  buzz(pattern=12){if(haptics&&pattern)try{navigator.vibrate?.(pattern)}catch{}},
  // A single pitched note, e.g. for memory pads.
  tone(frequency,length=.2,wave='sine',volume=.14){if(wake())try{voice(wave,frequency,frequency,length,0,volume)}catch{}},
  // Named cue: sound plus its matching vibration. `pitch` shifts the cue up or down.
  cue(name,pitch=1){
    const cue=cues[name];if(!cue)return;
    const [wave,pattern,notes]=cue;
    fx.buzz(pattern);
    if(wake())try{for(const [offset,from,to,length] of notes)voice(wave,from*pitch,to*pitch,length,offset)}catch{}
  },
  // Animate a number in an element. Jumps straight to the end under reduced motion.
  countUp(el,from,to,format=v=>Math.round(v).toLocaleString(),duration=500){
    if(!el)return;
    const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    cancelAnimationFrame(el._count);
    if(reduced||from===to||typeof requestAnimationFrame!=='function'){el.textContent=format(to);return}
    const start=performance.now();
    const step=now=>{
      const t=Math.min(1,(now-start)/duration),eased=1-(1-t)**3;
      el.textContent=format(from+(to-from)*eased);
      if(t<1)el._count=requestAnimationFrame(step);
    };
    el._count=requestAnimationFrame(step);
  },
  // Short progress note the arcade menu shows on this game's card, e.g. "Best · round 12".
  badge(id,text){try{if(text)localStorage.setItem('pocket-arcade.badge.'+id,String(text).slice(0,40));else localStorage.removeItem('pocket-arcade.badge.'+id)}catch{}}
};
