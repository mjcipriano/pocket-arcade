// Saltglass Cove: boot, header, the tide map, and the glue between dive, cove and journal.
import {fx} from '../../shared/feedback.mjs';
import {load,save,addInst,distinctSeen,gearValue,logLine} from './state.mjs';
import {AREAS,AREA,ITEMS,ITEM} from './items.mjs';
import {TOTAL} from './goals.mjs';
import {dailyTide} from './layout.mjs';
import {THEME} from './scene.mjs';
import {dayKey} from './rng.mjs';
import {loadPainted,itemHTML,mermaidSVG,creatureSVG,pearlIcon,hasPainted,paintedURL} from './art.mjs';
import {startDive} from './dive.mjs';
import {showCove} from './cove.mjs';
import {openJournal,openShop} from './journal.mjs';

const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
const params=new URLSearchParams(location.search),debug=params.has('debug');
const state=load();
const view=$('#view'),dlg=$('#dialog');
let diveApi=null,screen='';

function say(text){const live=$('#live');live.textContent='';setTimeout(()=>{live.textContent=text},30)}
const toasts=[];
function toast(text,ms=3400){
  const box=$('#notice'),n=document.createElement('p');n.textContent=text;box.append(n);toasts.push(n);
  while(toasts.length>3)toasts.shift().remove();
  setTimeout(()=>{n.classList.add('out');setTimeout(()=>{n.remove();const i=toasts.indexOf(n);if(i>=0)toasts.splice(i,1)},400)},ms);
}
function coach(text,ms=0,low=false){
  document.querySelector('.covecoach')?.remove();
  const c=document.createElement('button');c.type='button';c.className='covecoach'+(low?' low':'');c.innerHTML=`<span class="coach-face">${creatureSVG('pip')}</span><span>${esc(text)}</span><small>Tap to close</small>`;
  document.body.append(c);c.addEventListener('click',()=>c.remove());say(text);if(ms)setTimeout(()=>c.remove(),ms);
}
function dialog(html,wire){
  return new Promise(resolve=>{
    let settled=false;
    const done=v=>{if(settled)return;settled=true;dlg.removeEventListener('click',onClick);dlg.removeEventListener('close',onClose);if(dlg.open)dlg.close();dlg.innerHTML='';resolve(v)};
    const onClick=ev=>{const b=ev.target.closest('[data-i]');if(b&&dlg.contains(b))done(b.dataset.i)};
    const onClose=()=>done(null);
    if(dlg.open)dlg.close();
    dlg.innerHTML=html;dlg.addEventListener('click',onClick);dlg.addEventListener('close',onClose);
    wire?.(dlg,done);dlg.showModal();dlg.scrollTop=0;
  });
}
function pearls(n){
  const from=state.pearls;state.pearls=Math.max(0,state.pearls+n);
  const el=$('#pearls');fx.countUp(el.querySelector('b'),from,state.pearls);el.setAttribute('aria-label','Pearls: '+state.pearls);
  if(n>0){el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}
}
function checkUnlocks(quiet=false){
  const names=[],n=distinctSeen(state);
  for(const a of AREAS)if(a.need<=n&&!state.areas.includes(a.id)){state.areas.push(a.id);names.push(a.name);logLine(state,'A new place to dive: '+a.name+'.')}
  if(names.length){toast((names.length>1?'New dive areas: ':'New dive area: ')+names.join(', ')+'!',6000);if(!quiet)fx.cue('win')}
  state.areas=AREAS.filter(a=>state.areas.includes(a.id)).map(a=>a.id);
  fx.badge('treasure-cove',n+'/'+TOTAL+' finds');
  return names.join(', ');
}
const ctx={state,save:()=>save(state),say,toast,dialog,pearls,coach,checkUnlocks,toMap:()=>map(),openJournal:(tab,item)=>openJournal(ctx,tab,item),openShop:()=>openShop(ctx)};

function today(){const day=dayKey();if(state.daily.date!==day){state.daily={date:day,caught:false};save(state)}return dailyTide(day)}
function leave(){diveApi?.stop();diveApi=null;document.querySelector(".covecoach")?.remove();document.body.dataset.screen=screen}

function map(){
  screen='map';leave();
  const tide=today(),n=distinctSeen(state),first=!state.tut.dive;
  const cards=AREAS.map(a=>{
    const open=state.areas.includes(a.id),pool=ITEMS.filter(i=>i.areas.includes(a.id)),have=pool.filter(i=>state.seen[i.id]).length,t=THEME[a.id];
    return `<button type="button" class="area${open?'':' locked'}" data-area="${a.id}" ${open?'':'aria-disabled="true"'} style="--a:${t.water[0]};--b:${t.water[2]};--s:${t.sand[0]}"><span class="area-name">${open?'':'<span aria-hidden="true">🔒 </span>'}${esc(a.name)}</span><span class="area-blurb">${open?esc(a.blurb):'Find '+(a.need-n)+' more kind'+(a.need-n===1?'':'s')+' of thing to open this dive.'}</span>${open?`<span class="area-count">${have} of ${pool.length} kinds found here</span>`:''}</button>`}).join('');
  view.innerHTML=`<div class="map">
    <section class="hero"><div class="hero-nori" aria-hidden="true">${mermaidSVG()}</div><h1>Saltglass Cove</h1><p>${first?'Nori the mermaid keeps a cove full of lost and lovely things. Come and help her find some more.':'Dive for lost and lovely things, then carry them home to clean and arrange.'}</p>
      ${first?'<button type="button" class="primary big" id="firstDive">Begin: a first dive with Nori</button>':''}</section>
    <section class="tidecard" aria-label="Today's tide"><span class="tide-art">${itemHTML(tide.item,{silhouette:!state.seen[tide.item]&&!state.daily.caught})}</span><div><b>Today: ${esc(tide.name)}</b><br>${esc(tide.text)} ${state.daily.caught?'You caught today\'s special.':'Something special drifts down from a ship on your first dive today.'}</div></section>
    ${first?'':`<h2>Where to dive</h2><div class="areas">${cards}</div><div class="mapbtns"><button type="button" id="toCove">The cove${state.bag.length?' · '+state.bag.length+' to clean':''}</button><button type="button" id="toShop">Gear &amp; decor</button></div>
    <p class="mapnote">${n} of ${TOTAL} kinds in the journal · satchel holds ${gearValue(state,'satchel')}</p>`}
  </div>`;
  view.scrollTop=0;
  $('#firstDive')?.addEventListener('click',()=>dive('reef'));
  $('#toCove')?.addEventListener('click',()=>cove());
  $('#toShop')?.addEventListener('click',async()=>{await openShop(ctx);map()});
  for(const b of view.querySelectorAll('.area'))b.addEventListener('click',()=>{
    if(b.classList.contains('locked')){const a=AREA[b.dataset.area];toast(a.name+' opens when the journal holds '+a.need+' kinds. You have '+n+'.');say(a.name+' is not open yet.');return}
    dive(b.dataset.area);
  });
}
function dive(area){
  screen='dive';leave();fx.cue('water');
  diveApi=startDive(view,{...ctx,area,tutorial:!state.tut.dive,tide:today(),tideSeconds:debug&&params.get('tide')?+params.get('tide'):0,onEnd({bag,dailyCaught}){
    diveApi=null;state.dives++;state.stats.found+=bag.length;
    for(const b of bag)state.bag.push(addInst(state,b.id,b.from,b.q).u);
    if(dailyCaught)state.daily.caught=true;
    state.tut.dive=true;save(state);cove(true);
  }});
  view.querySelector('.dive')?.focus({preventScroll:true});
}
function cove(fromDive=false){screen='cove';leave();showCove(view,ctx,{fromDive})}

$('#home').addEventListener('click',()=>{if(screen==='dive'&&diveApi)return diveApi.finish('home');if(screen!=='map')map()});
$('#journal').addEventListener('click',async()=>{if(dlg.open)return;await openJournal(ctx)});
const soundBtn=$('#sound');
function soundUI(){soundBtn.setAttribute('aria-pressed',fx.sound);soundBtn.setAttribute('aria-label',fx.sound?'Sound on':'Sound off');soundBtn.firstElementChild.textContent=fx.sound?'🔔':'🔕'}
soundBtn.addEventListener('click',()=>{fx.setSound(!fx.sound);soundUI();if(fx.sound)fx.cue('pop')});
soundUI();
$('#pearls i').innerHTML=pearlIcon();$('#pearls b').textContent=state.pearls;$('#pearls').setAttribute('aria-label','Pearls: '+state.pearls);

await loadPainted();
if(hasPainted('cover'))document.documentElement.style.setProperty('--cover',`url("${paintedURL('cover')}")`);
checkUnlocks(true);save(state);
if(debug)window.__tc={state,ctx,save:()=>save(state),get dive(){return diveApi},map,cove,startArea:dive,ITEM};
if(state.bag.length&&state.tut.dive)cove();else map();
