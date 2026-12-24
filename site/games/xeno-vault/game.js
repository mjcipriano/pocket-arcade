import {routes,relayValue,scanLane} from './relay.mjs';
import {cue,enableAudio} from './sound.js';
import {phenomena} from './sector.mjs';
import {animateField} from './effects.js';
import {art,scenes,scout} from './art.js';
import {allyPerk,bets,contact,lines,names,newGame,openPod,pays,species,spin} from './engine.mjs';
import {allyLevel,career,fuelLeft,fuelPerFlight,missions,sectorOf,sectors,settle} from './career.mjs';
import {fx} from '../../shared/feedback.mjs';
const $=id=>document.getElementById(id);
const key='pocket-arcade.xeno-vault.v1';
let state=newGame(),sound=fx.sound,turbo=false,busy=false,auto=false,autoTimer;
try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved && bets.includes(saved.state?.bet) && saved.state.board?.length===5){
    turbo=saved.turbo===true;
    // Saves from before flights existed keep nothing but start a fresh, scoreable flight.
    if(saved.state.flight)state=saved.state;else state.message='Flights now run on 50 spins of fuel. Bank the biggest balance you can.';
  }
}catch{}
career(state);
let shown=state.credits;
if(!state.career.spins)state.message='Welcome aboard. Tap Spin: match three or more from the left. You have 50 spins of fuel — bank the biggest balance you can.';
function save(){
  try{localStorage.setItem(key,JSON.stringify({state,sound,turbo}));}catch{}
  const c=state.career;
  if(c.bestFlight)fx.badge('xeno-vault','Best flight · '+c.bestFlight.toLocaleString());
}
const haptic={dock:15,contact:[20,40,20],chain:12,scan:10,stop:5,launch:8};
// The viewport keeps its drawn planet until the sector's painting has loaded.
const view=document.querySelector('.viewport');
let sceneShown=-1;
function showScene(i){
  if(i===sceneShown)return;
  sceneShown=i;
  const img=new Image();
  img.onload=()=>{
    if(sceneShown!==i)return;
    const layer=document.createElement('div');layer.className='scene';layer.style.backgroundImage='url("'+img.src+'")';
    const old=view.querySelectorAll('.scene');view.prepend(layer);view.classList.add('painted');
    old.forEach(el=>{el.classList.add('gone');setTimeout(()=>el.remove(),900);});
  };
  img.src=scenes[i];
}
const ship=new Image();
ship.onload=()=>{const el=document.querySelector('.scout');el.textContent='';el.classList.add('ship');el.append(ship);};
ship.alt='';ship.src=scout;
function wakeAudio(){enableAudio(sound);}
function play(name,pitch=1){fx.buzz(haptic[name]??0);if(sound)cue(name,pitch);}
function sprite(id){const img=new Image();img.src=art[id];img.alt=names[id];return img;}
const columns=Array.from({length:5},()=>{
  const col=document.createElement('div');col.className='reel';$('reels').append(col);
  for(let i=0;i<3;i++){const cell=document.createElement('div');cell.className='cell';col.append(cell);}
  return col;
});
function drawReel(c,board=state.board,hits=board===state.board?state.hits:[]){
  Array.from(columns[c].children).forEach((cell,r)=>{
    const won=hits.some(h=>h.count>c && lines[h.line][c]===r);
    cell.className='cell'+(won?' win':'')+(state.locked.includes(c*3+r)?' lock':'');
    cell.replaceChildren(sprite(board[c][r]));
  });
}
function choices(){
  const show=!state.relay && (state.bonus || !!state.pods);
  $('encounter').hidden=!show;$('choices').replaceChildren();
  if(!show)return;
  $('prompt').textContent=state.pods?'Salvager cache · Pick a pod':'First contact · Choose your ally';
  species.forEach((alien,i)=>{
    const button=document.createElement('button'),title=document.createElement('b'),description=document.createElement('small');
    title.textContent=state.pods?'Pod '+(i+1):alien;
    description.textContent=state.pods?'Open cache':'Bond '+allyLevel(state,alien)+' · '+allyPerk(alien,allyLevel(state,alien));
    button.append(sprite(state.pods?7:i),title,description);
    button.onclick=()=>{const before=allyLevel(state,alien),pod=!!state.pods;if(pod)openPod(state,i);else contact(state,alien);if(!pod&&allyLevel(state,alien)>before)state.message+=' · Bond level '+allyLevel(state,alien)+'!';wakeAudio();play(pod?'scan':'dock');afterAction();};
    $('choices').append(button);
  });
}
function relayPanel(){
  const relay=state.relay;
  $('relay').hidden=!relay;
  $('lanes').replaceChildren();
  if(!relay)return;
  $('relayCount').textContent=relay.scans+' scans left';
  $('stored').textContent=relayValue(relay)+' credits in buffer';
  relay.lanes.forEach((row,i)=>{
    const button=document.createElement('button'),label=document.createElement('b');
    label.textContent=routes[i];button.append(label);
    button.disabled=!row.includes(0);
    button.setAttribute('aria-label','Scan '+routes[i]+', '+row.filter(Boolean).length+' of 3 signals locked');
    for(const value of row){
      const node=document.createElement('span');node.className=value?'lit':'cold';node.textContent=value?'+'+value:'·';button.append(node);
    }
    button.onclick=async()=>{
      if(busy)return;
      const snapshot=relay.lanes[i].slice();
      if(!scanLane(state,i))return;
      busy=true;save();wakeAudio();play('scan');$('restart').disabled=true;
      const nodes=button.querySelectorAll('span');
      button.classList.add('sweeping');
      relay.lanes[i].forEach((value,j)=>{
        if(value && !snapshot[j]){nodes[j].className='lit found';nodes[j].textContent='+'+value;}
      });
      $('stored').textContent=relayValue(relay)+' credits in buffer';
      $('status').textContent=state.message;
      await delay(turbo || matchMedia('(prefers-reduced-motion: reduce)').matches?100:640);
      busy=false;if(!state.relay)play('dock');afterAction();
    };
    $('lanes').append(button);
  });
}
function render(){
  const finalDrop=state.drops?.at(-1);
  columns.forEach((_,i)=>drawReel(i,finalDrop?.board??state.board,finalDrop?.hits??state.hits));
  relayPanel();
  for(const id of ['vault','last','best'])$(id).textContent=state[id].toLocaleString();
  // Credits tick toward their new value instead of jumping.
  fx.countUp($('credits'),shown,state.credits,undefined,turbo?150:450);shown=state.credits;
  $('spin').classList.toggle('nudge',!state.career.spins&&!busy);
  $('charge').textContent=state.charge+'/8';$('meter').replaceChildren();
  for(let i=0;i<8;i++){const bar=document.createElement('i');bar.className=i<state.charge?'on':'';$('meter').append(bar);}
  const event=state.event && phenomena[state.event.kind];
  const step=state.sectorStep??0;
  const until=Math.max(1,(state.nextEvent??2)-step),here=sectors[sectorOf(state)],fuel=fuelLeft(state);
  document.body.style.setProperty('--sector-color',here.color);showScene(sectorOf(state));
  $('fuel').textContent=fuel;
  $('sectorTitle').textContent=state.mode || event?.name || here.name;
  $('sectorNote').textContent=state.free?'Bonus flight':('Next anomaly in '+until+(until===1?' spin':' spins'));
  $('status').textContent=state.message;
  $('bet').querySelector('b').textContent=state.bet;
  $('restart').disabled=busy;
  $('bet').disabled=busy || !!(state.relay||state.free||state.bonus||state.pods);
  $('spin').disabled=!auto && (busy || !!(state.relay||state.bonus||state.pods));
  const low=bets.filter(b=>b<=state.credits).at(-1);
  $('spin').textContent=auto?'Stop autospin':state.free?state.mode+' spin · '+state.free+' left':!fuel?'Land flight':state.credits<state.bet?(low?'Lower bet to '+low:'Land flight'):'Spin reels';
  $('auto').textContent=auto?'Auto on':'Auto off';$('auto').setAttribute('aria-pressed',auto);
  $('sound').textContent=sound?'Sound on':'Sound off';$('turbo').textContent=turbo?'Turbo on':'Turbo off';
  $('sound').setAttribute('aria-pressed',sound);$('turbo').setAttribute('aria-pressed',turbo);choices();
}
let flareTimer;
function clearFlare(){
  clearTimeout(flareTimer);$('flare').hidden=true;
}
function celebrate(){
  const jackpot=state.board.flat().filter(symbol=>symbol===7).length>=4;
  if(!jackpot && state.last<state.bet*10)return;
  const label=jackpot?'VAULT OPEN':state.last>=state.bet*30?'SUPERNOVA WIN':'BIG WIN';
  $('flare').textContent=label+'  +'+state.last.toLocaleString();
  $('flare').hidden=false;fx.buzz([30,50,30,50,80]);
  flareTimer=setTimeout(clearFlare,1450);
}
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
// A flight is 50 paid spins. It lands when the fuel is spent or the credits run dry.
const pending=()=>!!(state.free||state.bonus||state.pods||state.relay);
const flightOver=()=>!pending() && (!fuelLeft(state) || state.credits<bets[0]);
function announce(earned){
  if(!earned.length)return;
  state.message='Mission complete · '+earned.map(m=>m.name+' +'+m.reward).join(' · ');
  play('contact');fx.buzz([20,40,20,40,60]);
}
function landFlight(){
  const c=career(state),score=state.credits,record=score>c.bestFlight,bust=state.credits<bets[0];
  c.flights++;c.bestFlight=Math.max(c.bestFlight,score);
  const earned=settle(state);
  $('landTitle').textContent=bust?'Out of credits':record?'New best flight!':'Flight landed';
  $('landScore').textContent=score.toLocaleString()+' credits';
  $('landNote').textContent='Peak '+state.flight.peak.toLocaleString()+' · Best win '+state.best.toLocaleString()+' · Best flight '+c.bestFlight.toLocaleString()+(earned.length?' · Mission complete: '+earned.map(m=>m.name).join(', '):'');
  state={...newGame(),career:c};career(state);
  state.message='Fresh flight · '+fuelPerFlight+' spins of fuel. Bank the biggest balance you can.';
  auto=false;clearTimeout(autoTimer);save();render();
  if(sound)cue(record?'contact':'dock');fx.buzz(record?[30,50,30,50,80]:30);
  $('landDialog').showModal();
}
// Run after anything that changes the state outside a spin animation.
function afterAction(){
  announce(settle(state));save();render();
  if(flightOver())landFlight();else queueAuto();
}
function queueAuto(){
  clearTimeout(autoTimer);
  if(!auto)return;
  // Autospin waits through ally, pod and relay choices, then carries on.
  if(state.relay||state.bonus||state.pods)return;
  if(!state.free&&state.credits<state.bet){auto=false;render();return;}
  autoTimer=setTimeout(doSpin,turbo?120:420);
}
let held=false,holdTimer;
$('spin').onpointerdown=()=>{held=false;clearTimeout(holdTimer);if(!auto)holdTimer=setTimeout(()=>{held=true;auto=true;fx.buzz(25);render();if(!busy)doSpin();},550);};
for(const type of ['pointerup','pointerleave','pointercancel'])$('spin').addEventListener(type,()=>clearTimeout(holdTimer));
$('spin').onclick=()=>{
  if(held){held=false;return;}
  if(auto){auto=false;clearTimeout(autoTimer);render();return;}
  doSpin();
};
$('auto').onclick=()=>{auto=!auto;clearTimeout(autoTimer);render();if(auto&&!busy)doSpin();};
async function doSpin(){
  if(busy)return;
  if(state.relay || state.bonus || state.pods)return;
  clearFlare();wakeAudio();
  if(flightOver()){landFlight();return;}
  if(!state.free && state.credits<state.bet){
    state.bet=bets.filter(b=>b<=state.credits).at(-1);state.message='Bet lowered to '+state.bet+' to keep flying.';auto=false;save();render();return;
  }
  const flight=state.free?state.mode:null,zone=sectorOf(state);
  if(!spin(state))return;
  if(sectorOf(state)>zone)state.message='Entering '+sectors[sectorOf(state)].name+' · '+sectors[sectorOf(state)].perk;
  announce(settle(state));
  busy=true;$('restart').disabled=true;save();$('spin').disabled=true;$('bet').disabled=true;$('status').textContent='Scanning the sector…';
  try{
    play('launch');
    await presentSpin(flight);
  }catch(error){
    console.warn('Skipped spin presentation',error);
  }finally{
    for(const col of columns){col.querySelector('.strip')?.remove();col.classList.remove('roll');}
    busy=false;render();
  }
  celebrate();
  if(state.bonus || state.relay)play('contact');else if(state.last)play('dock');
  if(flightOver()){landFlight();return;}
  queueAuto();
}
async function presentSpin(flight){
  const quick=turbo || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const viewport=document.querySelector('.viewport');
  viewport.classList.remove('active');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const strips=columns.map(col=>{
    col.classList.remove('landed');col.classList.add('roll');
    const strip=document.createElement('div');strip.className='strip';strip.setAttribute('aria-hidden','true');
    if(!quick){
      for(let n=0;n<5;n++){
        const tile=document.createElement('div');tile.append(sprite(Math.floor(Math.random()*8)));strip.append(tile);
      }
      col.append(strip);
    }
    return strip;
  });
  for(const [c,col] of columns.entries()){
    await delay(quick?24:c===0?230:135);strips[c].remove();drawReel(c,state.beforeEvent??state.board);col.classList.remove('roll');col.classList.add('landed');play('stop',1+c*.12);
  }
  const event=state.event;
  if(event){
    const info=phenomena[event.kind];
    document.body.style.setProperty('--event-color',info.color);viewport.classList.add('active');
    $('sectorTitle').textContent=info.name;$('sectorNote').textContent='Sector anomaly';
    $('status').textContent=info.rule;
    play(event.kind);
    if(!reduced)await animateField($('fx'),event.kind,event.targets,info.color,turbo?280:1050);
    columns.forEach((_,c)=>drawReel(c));
    event.targets.forEach(pos=>columns[Math.floor(pos/3)].children[pos%3].classList.add('affected'));
    if(!quick)await delay(330);
  }
  if(flight && !reduced){
    const wilds=state.board.flat().flatMap((id,pos)=>id===6?[pos]:[]);
    await animateField($('fx'),flight,wilds,flight==='Oracle'?'#c89aff':'#71f4d3',turbo?160:640);
  }
  if(state.hits.length && !reduced){
    const paths=state.hits.map(hit=>lines[hit.line].slice(0,hit.count).map((row,c)=>c*3+row));
    await animateField($('fx'),'line',[],'#ffe697',turbo?150:550,paths);
  }
  for(const drop of state.drops??[]){
    $('status').textContent='Gravity chain ×'+drop.level;
    play('chain',drop.level/2);
    for(const pos of drop.removed)columns[Math.floor(pos/3)].children[pos%3].classList.add('shatter');
    if(!quick)await delay(270);
    columns.forEach((col,c)=>{
      drawReel(c,drop.board,drop.hits);
      const rows=drop.removed.filter(p=>Math.floor(p/3)===c).map(p=>p%3);
      if(rows.length)for(let r=0;r<=Math.max(...rows);r++)col.children[r].classList.add('fall');
    });
    if(!quick)await delay(380);
    if(drop.hits.length && !reduced){
      const paths=drop.hits.map(h=>lines[h.line].slice(0,h.count).map((r,c)=>c*3+r));
      await animateField($('fx'),'line',[],'#9df2fa',turbo?110:390,paths);
    }
  }
}
$('bet').onclick=()=>{state.bet=bets[(bets.indexOf(state.bet)+1)%bets.length];save();render();};
$('sound').onclick=()=>{sound=fx.setSound(!sound);wakeAudio();if(sound)play('dock');save();$('sound').textContent=sound?'Sound on':'Sound off';$('sound').setAttribute('aria-pressed',sound);};
$('turbo').onclick=()=>{turbo=!turbo;save();$('turbo').textContent=turbo?'Turbo on':'Turbo off';$('turbo').setAttribute('aria-pressed',turbo);};
for(const info of Object.values(phenomena)){
  const item=document.createElement('li');item.textContent=info.name+' — '+info.rule;$('eventRules').append(item);
}
const restartDialog=$('restartDialog');
$('restart').onclick=()=>{if(!busy)restartDialog.showModal();};
$('keep').onclick=()=>restartDialog.close();
$('confirmRestart').onclick=()=>{
  if(busy)return;
  const kept=career(state);
  state={...newGame(),career:kept};career(state);auto=false;clearTimeout(autoTimer);
  clearFlare();
  document.querySelector('.viewport').classList.remove('active');
  document.body.style.removeProperty('--event-color');
  save();render();restartDialog.close();
};
const manual=document.querySelector('dialog');
$('guide').onclick=()=>manual.showModal();$('close').onclick=()=>manual.close();
for(const line of lines){
  const shape=document.createElement('span');
  for(let r=0;r<3;r++)for(let c=0;c<5;c++){const dot=document.createElement('i');if(line[c]===r)dot.className='on';shape.append(dot);}
  $('lines').append(shape);
}
pays.forEach((pay,id)=>{
  const row=document.querySelector('tbody').insertRow();const label=row.insertCell(),img=sprite(id);img.alt='';
  label.append(img,names[id]);pay.forEach(value=>row.insertCell().textContent=value);
});
// Flight log: sectors, ally bonds, missions and lifetime numbers.
function row(parent,title,detail,done){
  const item=document.createElement('li'),b=document.createElement('b'),small=document.createElement('small');
  b.textContent=title;small.textContent=detail;item.append(b,small);if(done)item.className='done';parent.append(item);
}
$('log').onclick=()=>{
  const c=career(state),here=sectorOf(state);
  $('logSectors').replaceChildren();$('logAllies').replaceChildren();$('logMissions').replaceChildren();$('logStats').replaceChildren();
  sectors.forEach((sector,i)=>row($('logSectors'),(i<=here?'':'🔒 ')+sector.name,i<=here?sector.perk:'Unlocks after '+sector.at+' paid spins ('+c.spins+' flown)',i<=here));
  Array.from($('logSectors').children).forEach((item,i)=>{item.classList.add('sector');item.classList.toggle('locked',i>here);item.style.setProperty('--scene','url("'+scenes[i]+'")');});
  for(const alien of species){const level=allyLevel(state,alien),left=3-c.allies[alien]%3;row($('logAllies'),alien+' · bond '+level,allyPerk(alien,level)+(level<5?' · next bond in '+left+' contact'+(left===1?'':'s'):' · max bond'),level>1);}
  for(const m of missions)row($('logMissions'),(c.done[m.id]?'✓ ':'')+m.name+' · +'+m.reward,m.goal+(m.progress&&!c.done[m.id]?' · '+m.progress(c):''),c.done[m.id]);
  const paid=c.wagered?Math.round(c.won/c.wagered*100)+'%':'—';
  for(const [title,value] of [['Flights landed',c.flights],['Best flight',c.bestFlight.toLocaleString()],['Paid spins',c.spins.toLocaleString()],['Best single win',c.bestWin.toLocaleString()],['Longest gravity chain','×'+c.chain],['Vaults opened',c.vaults],['Return on bets',paid]])row($('logStats'),title,String(value));
  $('logDialog').showModal();
};
$('logClose').onclick=()=>$('logDialog').close();
$('landClose').onclick=()=>$('landDialog').close();
render();
if(flightOver())landFlight();
