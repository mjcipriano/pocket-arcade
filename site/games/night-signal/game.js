import {fx} from '../../shared/feedback.mjs';
const $=id=>document.getElementById(id);
const board=document.querySelector('.board'),status=$('status'),reset=$('reset');
const key='pocket-arcade.night-signal.v1';
const marks=['✦','☾','☀','◇','☄','♄'],labels=['Star','Moon','Sun','Diamond','Comet','Planet'];
const signs=['star','moon','sun','diamond','comet','planet'],glows=['#ffd34d','#a9c8ff','#ff9a3c','#4fe3d6','#d98bff','#7be08a'];
const notes=[329.63,392,493.88,587.33,659.25,783.99];
const modes={classic:'Classic',reverse:'Reverse',daily:'Daily'};
let data={best:{classic:0,reverse:0},daily:{date:'',best:0},mode:'classic'};
try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved&&typeof saved==='object'){
    for(const m of ['classic','reverse'])if(Number.isInteger(saved.best?.[m]))data.best[m]=saved.best[m];
    if(typeof saved.daily?.date==='string'&&Number.isInteger(saved.daily.best))data.daily=saved.daily;
    if(modes[saved.mode])data.mode=saved.mode;
  }
}catch{}
const today=()=>new Date().toISOString().slice(0,10);
if(data.daily.date!==today())data.daily={date:today(),best:0};
function save(){
  try{localStorage.setItem(key,JSON.stringify(data))}catch{}
  const top=Math.max(data.best.classic,data.best.reverse,data.daily.best);
  if(top)fx.badge('night-signal','Best · '+top+' round'+(top===1?'':'s'));
}
// Small seeded generator so everyone gets the same daily signal.
function seeded(text){
  let h=2166136261;for(const ch of text){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}
  return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
}
let sequence=[],cursor=0,accepting=false,timers=[],lives=1,rng=Math.random,playing=false;
const later=(fn,delay)=>timers.push(setTimeout(fn,delay));
// A fifth pad joins at round 8 and a sixth at round 14.
const padCount=round=>round>=14?6:round>=8?5:4;
const stepTime=round=>Math.max(270,650-(round-1)*26);
const pads=marks.map((mark,i)=>{
  const p=document.createElement('button');
  // The painted sign; if it cannot load, the plain symbol stands in.
  const sign=new Image();sign.alt='';sign.draggable=false;sign.src=new URL('art/'+signs[i]+'.webp',import.meta.url).href;
  sign.onerror=()=>{p.textContent=mark};p.append(sign);p.style.setProperty('--glow',glows[i]);
  p.setAttribute('aria-label',labels[i]);
  p.onclick=()=>guess(i);
  board.append(p);return p;
});
function input(enabled){accepting=enabled;pads.forEach(p=>p.disabled=!enabled)}
function layout(){
  const count=padCount(sequence.length||1);
  pads.forEach((p,i)=>p.hidden=i>=count);
  board.classList.toggle('wide',count>4);
}
function flash(i,length){
  pads[i].classList.add('lit');fx.tone(notes[i],length/1000*.9,'triangle');
  later(()=>pads[i].classList.remove('lit'),length);
}
const bestNow=()=>data.mode==='daily'?data.daily.best:data.best[data.mode];
function hud(){
  $('lives').textContent=lives?'Second chance ready':'No second chance';$('lives').className=lives?'ready':'';
  document.body.dataset.mode=data.mode;
  $('best').textContent=(data.mode==='daily'?'Today’s best · ':'Best · ')+(bestNow()||'—');
  for(const b of document.querySelectorAll('#modes button'))b.setAttribute('aria-pressed',b.dataset.mode===data.mode);
  $('sound').textContent=fx.sound?'Sound on':'Sound off';$('sound').setAttribute('aria-pressed',fx.sound);
  $('hint').textContent=data.mode==='reverse'?'Watch the stars light up, then tap them in REVERSE order.':data.mode==='daily'?'One shared signal per day. How far can you follow it?':'Watch the stars light up, then tap them in the same order. Each round adds a star.';
}
function show(){
  input(false);cursor=0;layout();hud();
  const round=sequence.length,step=stepTime(round);
  status.textContent='Watch · Round '+round+(data.mode==='reverse'?' · then reverse it':'');
  sequence.forEach((i,n)=>later(()=>flash(i,step*.68),450+n*step));
  later(()=>{timers=[];input(true);status.textContent='Your turn · '+(data.mode==='reverse'?'Reverse the signal':'Repeat the signal')},450+round*step);
}
function next(){
  const round=sequence.length+1,count=padCount(round);
  sequence.push(Math.floor(rng()*count));
  show();
  if(round>1&&count>padCount(round-1)){status.textContent='A new star joins the constellation! · Round '+round;pads[count-1].classList.add('join');}
}
const expected=()=>data.mode==='reverse'?sequence[sequence.length-1-cursor]:sequence[cursor];
function guess(i){
  if(!accepting)return;
  if(i!==expected()){
    input(false);
    board.classList.remove('shake');void board.offsetWidth;board.classList.add('shake');
    if(lives){
      lives--;fx.cue('bad');hud();
      status.textContent='Missed! Second chance · watch again';
      later(show,1100);return;
    }
    const cleared=sequence.length-1,record=cleared>bestNow();
    if(record){if(data.mode==='daily')data.daily.best=cleared;else data.best[data.mode]=cleared}
    save();hud();fx.cue(record?'win':'lose');
    if(record){$('best').classList.remove('record');void $('best').offsetWidth;$('best').classList.add('record');}
    status.textContent='Signal lost · Rounds cleared: '+cleared+(record?' · New best!':'');
    reset.textContent='Play again';playing=false;
    return;
  }
  fx.tone(notes[i],.16,'triangle');fx.buzz(8);
  pads[i].classList.add('lit');setTimeout(()=>pads[i].classList.remove('lit'),150);
  cursor++;
  if(cursor===sequence.length){
    input(false);status.textContent='Signal matched!';
    board.classList.remove('clear');void board.offsetWidth;board.classList.add('clear');
    later(()=>fx.cue('good'),180);later(next,800);
  }else status.textContent='Matched '+cursor+' of '+sequence.length;
}
function start(){
  timers.forEach(clearTimeout);timers=[];sequence=[];lives=1;playing=true;
  rng=data.mode==='daily'?seeded('night-signal '+today()):Math.random;
  pads.forEach(p=>p.classList.remove('lit'));
  reset.textContent='Restart';
  next();
}
reset.onclick=start;
for(const [mode,label] of Object.entries(modes)){
  const b=document.createElement('button');b.textContent=label;b.dataset.mode=mode;
  b.onclick=()=>{
    if(data.mode===mode)return;
    data.mode=mode;save();timers.forEach(clearTimeout);timers=[];sequence=[];playing=false;lives=1;
    pads.forEach(p=>p.classList.remove('lit'));input(false);layout();hud();
    status.textContent='Ready to receive';reset.textContent='Start signal';fx.cue('tap');
  };
  $('modes').append(b);
}
$('sound').onclick=()=>{fx.setSound(!fx.sound);hud();fx.cue('pop')};
input(false);layout();hud();save();
// First visit: point at the start button until a game begins.
if(!Math.max(data.best.classic,data.best.reverse,data.daily.best)){status.textContent='New here? Tap Start signal, watch, then repeat.';reset.classList.add('nudge');reset.addEventListener('click',()=>reset.classList.remove('nudge'),{once:true});}
