import {events,eventSkills,eventRound} from './competitions.mjs';
import {bowlRound, mixed, stations} from './bowl.mjs';
import * as F from './expeditions.mjs';
import {backupText,readBackup} from './backup.mjs';
import * as R from './rules.mjs';
import * as H from './husbandry.mjs';
import {loadPaintings,onArt,overheadGround,crownShadow,paintedMap,icon,landscape,estate,mapLocations,trailMap,awardShelf,workbench,exhibit,lifeSprite} from './art.mjs';
import {items as idItems,lists as idLists,itemById,categoryNames,uncheckedLabel} from './ident.mjs';
import {itemIcon} from './identart.mjs';
import {fx} from '../../shared/feedback.mjs';

const $=id=>document.getElementById(id);
const board=$('board'), dialog=$('dialog');
const el=(tag,text='',cls='')=>Object.assign(document.createElement(tag),{textContent:text,className:cls});
function button(label,action,cls='',disabled=false){
 const b=el('button',label,cls); b.onclick=action;b.disabled=disabled;return b;
}
function group(cls,...nodes){const n=el('div','',cls);n.append(...nodes);return n}
function select(label,pairs,value,onchange){
 const box=el('select');box.setAttribute('aria-label',label);
 for(const [v,t] of pairs){const o=el('option',t);o.value=v;box.append(o)}
 // Selects that only steer the next action keep the player's last choice across redraws.
 if(stickySelect.test(label)){const saved=picked.get(label);if(saved!==undefined&&String(saved)!==String(value)&&pairs.some(([v])=>String(v)===saved)){value=saved;onchange(saved)}}
 box.value=value;box.onchange=()=>{picked.set(label,box.value);onchange(box.value)};return box;
}
const picked=new Map(),stickySelect=/^(Choose a packed cutting|Nursery pot|Plant nursery pot in|Seed packet to sow|Sow in|Destination for|Bulb for forcing|Plant in|Move to another area)/;
function anchor(label,url){const a=el('a',label);a.href=url;a.target='_blank';a.rel='noopener';return a}
function message(text){$('notice').textContent=text;clearTimeout(message.timer);message.timer=setTimeout(()=>$('notice').textContent='',Math.min(8000,3200+text.length*22))}
function modal(title,...nodes){
 const same=dialog.open&&dialog.dataset.title===title,y=dialog.scrollTop,focus=same?uiKey(document.activeElement,dialog):null;
 dialog.replaceChildren(group('hero',el('h2',title),button('Close',()=>dialog.close())),...nodes);dialog.dataset.title=title;
 if(!dialog.open){dialog.showModal();lift()}dialog.scrollTop=same?y:0;
 remember(dialog,'dialog');if(focus)refocus(focus,dialog);
}
// Redraws rebuild the page, so remember what the player was touching and put focus back.
function uiKey(n,scope){return n&&n!==document.body&&scope.contains(n)?n.tagName+'|'+(n.getAttribute('aria-label')||n.textContent).replace(/\d+/g,'#').slice(0,48):null}
function refocus(key,scope){
 const all=[...scope.querySelectorAll('button,select,input,summary,textarea')],live=n=>n&&!n.disabled&&n.matches('button,select,input,summary,textarea')&&n.offsetParent!==null;
 let hit=all.find(n=>live(n)&&uiKey(n,scope)===key);
 if(!hit){
  // The control is disabled or gone: try its neighbours, then the heading of its panel, then the page heading.
  const ghost=all.find(n=>uiKey(n,scope)===key);
  if(ghost){for(let n=ghost.nextElementSibling;n&&!hit;n=n.nextElementSibling)if(live(n))hit=n;for(let n=ghost.previousElementSibling;n&&!hit;n=n.previousElementSibling)if(live(n))hit=n;
   hit??=ghost.closest('.panel,.fold')?.querySelector('h2,h3,strong,summary')}
  hit??=scope.querySelector('h1,h2');
  if(hit&&!hit.matches('button,select,input,summary,textarea'))hit.tabIndex=-1;
 }
 if(hit)hit.focus({preventScroll:true});
}
// Every collapsible section (fold panels and plain <details>) reopens as the player left it.
function remember(scope,space){for(const d of scope.querySelectorAll('details')){const id=space+'/'+(d.querySelector('summary')?.textContent||'').replace(/[\d·(].*$/,'').trim();if(openFolds.has(id))d.open=true;d.addEventListener('toggle',()=>{if(d.open)openFolds.add(id);else openFolds.delete(id)})}}
const calm=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):{matches:true};
function cheer(title,detail=''){
 let host=$('cheer');if(!host){host=el('div');host.id='cheer';host.setAttribute('role','status');host.setAttribute('popover','manual');document.body.append(host)}
 const card=group('cheerCard',el('strong',title),el('span',detail));
 if(!calm.matches)for(let i=0;i<12;i++){const bit=el('i');bit.style.setProperty('--a',i*30+'deg');bit.style.background=['#e9b949','#d9727f','#7fb069','#8fb8de'][i%4];card.append(bit)}
 host.append(card);lift();setTimeout(()=>{card.remove();if(!host.children.length)try{host.hidePopover()}catch{}},3200);
}
// Celebrations sit in the top layer so an open dialog never hides them.
function lift(){const host=$('cheer');if(!host?.children.length||!host.showPopover)return;try{if(host.matches(':popover-open'))host.hidePopover();host.showPopover()}catch{}}
const [plants,archives]=await Promise.all(['catalog','sets'].map(async name=>{
 const res=await fetch(name+'.json');if(!res.ok)throw Error('Could not open '+name);return res.json();
})).catch(()=>{board.textContent='The plant files could not be opened. Reconnect and refresh to install the garden.';throw Error('Catalog unavailable')});
const byId=new Map(plants.map(p=>[p.id,p]));
const key='pocket-arcade:acquire-all-the-plants:v1';
// Gardens started under the current rules (era 2) begin with a smaller purse and a costlier first expansion; older saves keep their terms.
const newGarden=()=>({...R.fresh(),coins:45,era:2});
let state=newGarden();try{const data=JSON.parse(localStorage.getItem(key));if(data?.v===1){state={...R.fresh(),...data}}}catch{}
// New fields always get defaults here so older saves and backups keep loading.
function upgrade(s){
 s.custom??=[];s.active??='all';s.studied??={};s.best??={};s.mistakes??=[];s.wins??=[];s.awards??=[];s.orders??=[];
 H.initialize(s);
 s.festivals??=[];s.setRewards??=[];s.wishes??=[];s.answerStreak??=0;s.saleStreak??=0;
 s.tour??=s.day>1||s.sales>0?{dismissed:true}:{};
 if(s.ledger?.day!==s.day)s.ledger={day:s.day,earned:0};
 return s;
}
upgrade(state);
let gardenView='Plot',showView='Knowledge bowl',trailView='Trails';
let plotPage=0,marketTab='Stall';
let tab=state.expeditions?.trip?'Expeditions':state.session?'Shows':'Garden',zone=Math.min(state.area,state.zones-1),top=false,page=0,term='',filter='All';
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{message('Your browser could not save this garden. Keep this tab open.')}}
const setName=a=>[a.name,a.division,a.years].filter(Boolean).join(' · ');
const sets=()=>[...archives,...state.custom];
const current=()=>sets().find(a=>a.id===state.active);
// A set may carry the wording of its own contest list; those labels become the plant's name while that set is studied.
const labelled=new Map();
const eligible=()=>{const a=current();if(!a)return plants;if(!a.labels)return a.ids.map(id=>byId.get(id)).filter(Boolean);
 if(!labelled.has(a.id))labelled.set(a.id,a.ids.map(id=>byId.get(id)).filter(Boolean).map(p=>a.labels[p.id]?{...p,n:a.labels[p.id],listed:p.n}:p));return labelled.get(a.id)};
// A plant counts as held while any copy (the original or an `id~n` duplicate) is planted.
const heldIds=()=>new Set(Object.keys(state.owned).map(slot=>slot.split('~')[0]));
const slotsOf=id=>Object.keys(state.owned).filter(slot=>slot.split('~')[0]===id);
const owned=()=>{const held=heldIds();return plants.filter(p=>held.has(p.id))};
const occupants=()=>Object.keys(state.owned).map(slot=>({...byId.get(slot.split('~')[0]),slot}));
const bed=p=>state.owned[p.slot||p.id];
const matches=(p,q)=>[p.n,p.s,p.id,...p.ref].join(' ').toLowerCase().includes(q.trim().toLowerCase());
let knownLevel=H.level(state),lastCoins=state.coins,shownCoins=state.coins,lastCount=R.count(state);
const pending=[],openFolds=new Set(),stallView={query:'',form:'All forms',trait:'All traits',limit:12};
function seeded(seed){return()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const festival=()=>state.day%6===0;
const zoneTerms=i=>{const z=R.zones[i];return z&&i===1&&state.era>=2?[z[0],z[1],120,8]:z};
function openZone(){const next=zoneTerms(state.zones);if(!next||state.coins<next[2]||R.count(state)<next[3])return false;state.coins-=next[2];state.zones++;return true}
const visitorsToday=()=>H.dailyVisitors(state)+(festival()?3:0);
// --- Daily goals -----------------------------------------------------------
const goalKinds={tended:['Tend # plants',4],packed:['Pack # batches of stall stock',4],sold:['Serve # market customers',6],perfect:['Make # perfect-match sale',7],answers:['Answer # quiz questions correctly',6],found:['Discover # new plant',8],shows:['Enter # exhibit',7],trips:['Complete # expedition',6],coins:['Earn # coins',5]};
function today(){if(state.today?.day!==state.day)state.today={day:state.day};return state.today}
function goals(){
 if(state.goals?.day===state.day&&Array.isArray(state.goals.list))return state.goals;
 const rng=seeded(R.seedOf('goals/'+state.day)),live=Object.values(state.owned).filter(x=>x.health).length;
 const size={tended:Math.max(1,Math.min(6,live)),packed:2,sold:2,perfect:1,answers:5,found:1,shows:1,trips:1,coins:25+10*Math.min(10,H.level(state))};
 const list=[R.pick(['tended','packed'],rng),...R.mix(['sold','perfect','answers','found','shows','trips','coins'],rng).slice(0,2)].map(k=>({k,n:size[k],done:false}));
 return state.goals={day:state.day,list,bonus:false};
}
const goalText=g=>goalKinds[g.k][0].replace('#',g.n)+(g.n>1&&['perfect','found','shows','trips'].includes(g.k)?'s':'');
function bump(kind,n=1){
 const t=today();t[kind]=(t[kind]||0)+n;const g=goals();
 for(const goal of g.list)if(!goal.done&&(t[goal.k]||0)>=goal.n){goal.done=true;const pay=goalKinds[goal.k][1];state.coins+=pay;H.earn(state,3);pending.push('Goal met · '+goalText(goal)+' · +'+pay+' coins');fx.cue('good')}
 if(!g.bonus&&g.list.every(x=>x.done)){g.bonus=true;state.coins+=10;H.earn(state,5);pending.push('All daily goals met · +10 coins');cheer('Daily goals complete','+10 coins · +5 points')}
}
// --- First-run checklist ---------------------------------------------------
const tourSteps=[['tend','Tend your plot','Garden › Tend this plot'],['pack','Pack stall stock','Garden › Nursery › Pack stall stock'],['sell','Serve a market customer','Market › Stall › Offer'],['buy','Buy a new plant','Market › Seed exchange'],['visit','Visit the field guide, shows or trails','Any other tab']];
function tourMark(step){
 const t=state.tour;if(t.dismissed||t[step])return;t[step]=true;
 if(tourSteps.every(([k])=>t[k])){t.dismissed=true;state.coins+=15;H.earn(state,5);pending.push('Getting started complete · +15 coins');cheer('You know the ropes','+15 coins')}
}
function nextGoal(){
 const t=state.tour;if(!t.dismissed){const step=tourSteps.find(([k])=>!t[k]);if(step)return 'Next · '+step[1]+' ('+step[2]+')'}
 const zoneNext=zoneTerms(state.zones),total=R.count(state);
 if(zoneNext&&state.coins>=zoneNext[2]&&total>=zoneNext[3])return 'Next · You can open the '+zoneNext[0].toLowerCase()+' (Garden › Property)';
 const dead=Object.values(state.owned).filter(x=>!x.health).length;if(dead)return 'Next · '+dead+' spent '+(dead===1?'plant needs':'plants need')+' replanting or clearing';
 const open=goals().list.find(g=>!g.done);if(open)return 'Goal · '+goalText(open)+' · '+Math.min(open.n,today()[open.k]||0)+' / '+open.n;
 if(zoneNext)return 'Next · '+zoneNext[0]+' needs '+Math.max(0,zoneNext[3]-total)+' more discoveries and '+Math.max(0,zoneNext[2]-state.coins)+' more coins';
 const mile=[10,25,50,100,200,plants.length].find(n=>total<n);return mile?'Next · '+(mile-total)+' more discoveries to the '+mile+'-specimen prize':'Collection complete!';
}
function coach(){
 const t=state.tour,nodes=[];
 if(!t.dismissed){
  const list=el('ol','','tourList');for(const [k,label,where] of tourSteps){const li=el('li',(t[k]?'✓ ':'')+label,t[k]?'done':'');if(!t[k])li.append(el('small',' '+where));list.append(li)}
  nodes.push(group('panel tour',group('hero',el('h3','Getting started · '+tourSteps.filter(([k])=>t[k]).length+' / 5'),button('Dismiss',()=>{t.dismissed=true;refresh('Checklist dismissed. The next-goal hint stays above.')})),list,el('small','Finish all five for 15 coins.')));
 }
 const hint=el('p',nextGoal(),'nextGoal');hint.setAttribute('aria-label','Next goal');nodes.unshift(hint);return nodes;
}
// --- Collection rewards ----------------------------------------------------
const setPrize=a=>Math.min(300,30+2*a.ids.length);
function collectionRewards(notes){
 for(const a of R.milestones(state,plants.length)){notes.push('Milestone · '+a);cheer('Collection milestone',a);fx.cue('win')}
 for(const a of archives){
  if(state.setRewards.includes(a.id)||!a.ids.every(id=>state.discovered[id]))continue;
  const twins=archives.filter(b=>b.ids.length===a.ids.length&&b.ids.every(id=>a.ids.includes(id))).map(b=>b.id);
  state.setRewards.push(...twins.filter(id=>!state.setRewards.includes(id)));
  const pay=setPrize(a);state.coins+=pay;H.earn(state,20);notes.push('Set complete · '+a.name+' · +'+pay+' coins');cheer('Set complete!',a.name+' · +'+pay+' coins');fx.cue('win');
 }
}
function coinPop(n){if(calm.matches)return;const pop=el('span','+'+n,'coinPop');pop.setAttribute('aria-hidden','true');$('wallet').after(pop);setTimeout(()=>pop.remove(),420)}
function badge(){fx.badge('acquire-all-the-plants',R.count(state)+' / '+plants.length+' plants · Level '+H.level(state))}
function refresh(msg){
 const notes=msg?[msg]:[],found=R.count(state)-lastCount;
 if(found>0){lastCount+=found;bump('found',found)}else lastCount=R.count(state);
 collectionRewards(notes);
 const gain=state.coins-lastCoins;if(gain>0){state.ledger.earned+=gain;bump('coins',gain);coinPop(gain)}lastCoins=state.coins;
 notes.push(...pending.splice(0));
 const current=H.level(state);if(current>knownLevel){knownLevel=current;notes.push('Garden society level '+current+'!');cheer('Level '+current,state.title+' · '+H.dailyVisitors(state)+' market visitors a day');fx.cue('level')}
 save();render();badge();if(notes.length)message(notes.join(' · '))
}
function tendAll(){let n=0;for(const p of occupants())if(H.water(state,bed(p),p))n++;if(n){bump('tended',n);tourMark('tend');fx.cue('water')}return n}
const needCare=()=>occupants().filter(p=>bed(p).health&&bed(p).watered!==state.day).length;
function day(){
 const before=new Map(occupants().map(p=>[p.slot,{stage:H.stage(p,bed(p),state),health:bed(p).health}])),earned=state.ledger.earned,season=R.daySeason(state.day);
 H.advance(state,byId);state.ledger={day:state.day,earned:0};fx.cue('whoosh');
 refresh();morningReport(before,earned,season);
}
function morningReport(before,earned,oldSeason){
 const season=R.daySeason(state.day),order=['Sprout','Young','Mature','In bloom'],low=['Wilting','Dying'];
 const names=list=>list.slice(0,4).map(p=>p.n).join(', ')+(list.length>4?' +'+(list.length-4)+' more':'');
 const parts=[el('p','Yesterday’s takings · '+earned+' coins earned · '+state.coins.toLocaleString()+' in the cash box.','summary')];
 if(season!==oldSeason)parts.push(el('strong',R.seasons[season]+' begins. New seasonal stock is at the seed exchange.'));
 if(festival())parts.push(el('p','★ '+R.seasons[season]+' festival today · three extra market visitors, bigger tips and a garden parade prize.','festivalNote'));
 let quiet=true,firstFrost=null;
 for(let z=0;z<state.zones;z++){
  const here=occupants().filter(p=>bed(p).zone===z),rows=[];if(!here.length)continue;
  const was=p=>before.get(p.slot),now=p=>H.stage(p,bed(p),state);
  const died=here.filter(p=>!bed(p).health&&was(p)?.health>0),wilted=here.filter(p=>bed(p).health&&low.includes(now(p))&&was(p)&&!low.includes(was(p).stage));
  const bloomed=here.filter(p=>now(p)==='In bloom'&&was(p)&&was(p).stage!=='In bloom'),grew=here.filter(p=>was(p)&&order.indexOf(now(p))>order.indexOf(was(p).stage)&&order.indexOf(was(p).stage)>=0&&order.indexOf(was(p).stage)<2);
  const frost=season>=2?here.filter(p=>bed(p).health&&H.profile(p).tender&&!H.sites[z].warm):[],thirsty=here.filter(p=>bed(p).health&&H.conditions(p,bed(p),state).dry&&!H.conditions(p,bed(p),state).sleep);
  for(const [label,list,cls] of [['Died',died,'bad'],['Frost '+(season===3?'damage':'risk before winter'),frost,'bad'],['Wilting',wilted,'bad'],['Thirsty',thirsty,'warn'],['Came into bloom',bloomed,'fine'],['Grew',grew,'fine']])if(list.length)rows.push(el('p',label+' · '+names(list),'reportRow '+cls));
  firstFrost??=frost[0];
  if(rows.length){quiet=false;const jump=button(R.zones[z][0],()=>travel(z),'zoneLink');jump.setAttribute('aria-label','Visit '+R.zones[z][0]);parts.push(group('panel reportZone',jump,...rows))}
 }
 if(quiet)parts.push(el('p','All quiet across your '+(state.zones>1?state.zones+' plots':'plot')+'. Every specimen held steady overnight.'));
 const ready=state.hut.trays.filter(t=>t.finish<=state.day).length,ward=(state.expeditions?.ward||[]).filter(x=>x.health===100).length;
 const extras=[ready?ready+' rooted '+(ready===1?'cutting waits':'cuttings wait')+' in the propagation hut':'',ward?ward+' rescued '+(ward===1?'specimen is':'specimens are')+' ready to plant':'',state.forcing&&state.forcing.day<=state.day?'Forced bulbs are ready for the florist':''].filter(Boolean);
 if(extras.length)parts.push(el('p',extras.join(' · ')+'.'));
 parts.push(el('h3','Today’s goals'),goalList());
 const care=needCare(),tend=button(care?'Tend all zones · '+care+' plants':'Everything is tended',()=>{const n=tendAll();tend.disabled=true;tend.textContent='Everything is tended';refresh('Tended '+n+' plants across your property.')},'primary',!care);
 parts.push(group('actions',tend,...(firstFrost?[button('Shelter '+firstFrost.n,()=>specimen(firstFrost))]:[]),button('Start the day',()=>dialog.close())));
 modal('Morning report · Day '+state.day,...parts);
}
function goalList(){const t=today(),box=el('ul','','goalList');for(const g of goals().list){const li=el('li',(g.done?'✓ ':'')+goalText(g)+' · '+(g.done?'+'+goalKinds[g.k][1]+' coins paid':Math.min(g.n,t[g.k]||0)+' / '+g.n+' · +'+goalKinds[g.k][1]+' coins'),g.done?'done':'');box.append(li)}return box}
function render(){
 const season=R.seasons[R.daySeason(state.day)];
 $('season').textContent=season+' · Y'+(1+Math.floor((state.day-1)/24))+' · Day '+state.day;
 const focus=uiKey(document.activeElement,document.querySelector('main')),scroll=window.scrollY;
 fx.countUp($('wallet'),shownCoins,state.coins,v=>'◈ '+Math.round(v).toLocaleString()+' coins');$('wallet').setAttribute('aria-label',state.coins+' coins');shownCoins=state.coins;
 $('rank').textContent='Lv '+H.level(state)+' · '+state.points+' pts';$('rank').onclick=profileBook;
 const destinations=[['Garden','Garden','M3 12 12 4l9 8 M6 10v10h12V10 M10 20v-6h4v6'],['Market','Market','M3 10l2-6h14l2 6z M5 10v10h14V10 M9 20v-6h6v6 M9 4l-1 6m7-6 1 6'],['Field guide','Guide','M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14'],['Shows','Shows','M8 3h8v4c0 4-1 6-4 7-3-1-4-3-4-7z M8 5H4c0 5 2 6 5 6m7-6h4c0 5-2 6-5 6 M12 14v5m-4 2h8'],['Expeditions','Trails','M2 19l7-12 4 6 3-4 6 10z M6 12l3 1 2-2']];
 $('nav').replaceChildren(...destinations.map(([key,label,symbol])=>{
  const control=button('',()=>navigate(key),tab===key?'active':'');const ns='http://www.w3.org/2000/svg',glyph=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');glyph.setAttribute('viewBox','0 0 24 24');glyph.setAttribute('aria-hidden','true');path.setAttribute('d',symbol);glyph.append(path);
  control.append(glyph,el('span',label));control.setAttribute('aria-label',key==='Market'?'Farmers’ market':key);if(tab===key)control.setAttribute('aria-current','page');return control;
 }));
 $('preferences').onclick=()=>navigate('Settings');$('preferences').setAttribute('aria-pressed',String(tab==='Settings'));
 board.replaceChildren();({Garden:garden,Market:market,'Field guide':guide,Shows:shows,Expeditions:forage,Settings:preferences})[tab]();
 if(tab!=='Settings'&&!(tab==='Shows'&&state.session))board.prepend(...coach());
 remember(board,tab);if(focus)refocus(focus,document.querySelector('main'));
 if(Math.abs(window.scrollY-scroll)>1)window.scrollTo(0,scroll);
}
function navigate(target){
 tab=target;if(['Field guide','Shows','Expeditions'].includes(target)&&!state.tour.dismissed&&!state.tour.visit){tourMark('visit');refresh()}else render();window.scrollTo(0,0);
}
function sections(labels,current,change){
 const row=group('sections');
 for(const label of labels){const b=button(label,()=>{change(label);render();window.scrollTo(0,0)},label===current?'chosen':'');b.setAttribute('aria-pressed',String(label===current));row.append(b)}
 return row;
}
function studyPicker(){
 return button(current()?'Set · '+current().name:'Study set · All plants',settings,'studyPicker');
}
function fold(label,...children){const d=el('details','','fold');d.append(el('summary',label),...children);return d}
function preferences(){
 board.append(el('h1','Settings'),group('panel',el('h3','Study and play'),studyPicker(),el('p','Field notebook and expedition specimens follow your selected set.'),
 select('Expedition trail aid',[['memory','Remember landmarks'],['guide','Keep directions visible']],state.trailAid||'memory',v=>{state.trailAid=v;refresh('Trail preference saved.')})));
 const toggle=(label,on,set)=>{const b=button(label+' · '+(on?'On':'Off'),()=>{set(!on);render();fx.cue('tap')});b.setAttribute('aria-pressed',String(on));return b};
 board.append(group('panel',el('h3','Sound and feedback'),el('p','Shared with every Pocket Arcade game on this device.'),group('actions',toggle('Sound',fx.sound,v=>fx.setSound(v)),toggle('Vibration',fx.haptics,v=>fx.setHaptics(v))),
 ...(state.tour.dismissed?[button('Show the getting-started checklist',()=>{state.tour={};tab='Garden';refresh('Checklist reopened.')})]:[])));
 const exportFile=()=>{const url=URL.createObjectURL(new Blob([backupText(state)],{type:'application/json'}));const a=el('a');a.href=url;a.download='plant-garden-day-'+state.day+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)};
 const panel=group('panel',el('h3','Garden backup'),el('p','Back up your collection, coins, quizzes, custom study sets and expeditions. Import a backup to move your garden to another browser or device.'));
 function preview(raw){
  let next;
  try{next=readBackup(raw,byId)}catch(e){message(e instanceof SyntaxError?'This file is not valid JSON.':e.message);return}
  modal('Restore this garden?',el('p','Replace the garden on this device with the imported progress.'),el('strong','Day '+next.day+' · '+R.count(next)+' species · '+next.coins+' coins'),el('p','Current garden: day '+state.day+' · '+R.count(state)+' species · '+state.coins+' coins.'),button('Restore backup',()=>{
   try{localStorage.setItem(key,JSON.stringify(next))}catch{message('Restore failed. Your existing garden is still saved.');return}
   state=upgrade(next);knownLevel=H.level(state);lastCoins=shownCoins=state.coins;lastCount=R.count(state);badge();zone=state.area;plotPage=0;page=0;term='';filter='All';gardenView='Plot';trailView='Trails';showView='Knowledge bowl';top=false;marketTab='Stall';tab=state.expeditions?.trip?'Expeditions':state.session?'Shows':'Garden';dialog.close();render();message('Garden restored.');
  },'primary'));
 }
 const file=el('input');file.type='file';file.accept='.json,application/json';file.setAttribute('aria-label','Garden backup file');
 file.onchange=async()=>{const f=file.files[0];if(!f)return;try{if(f.size>6000000)throw Error('This backup exceeds the size limit.');preview(await f.text())}catch(e){message(e.message)}finally{file.value=''}};
 const transfer=el('details');transfer.append(el('summary','Transfer as text'));const box=el('textarea');box.setAttribute('aria-label','Backup JSON');box.placeholder='Paste a garden backup here';transfer.append(box,group('actions',button('Show backup text',()=>{box.value=backupText(state);box.select()}),button('Preview pasted backup',()=>preview(box.value))));
 panel.append(button('Export progress',exportFile,'primary'),el('h3','Import progress'),file,transfer);board.append(panel);
 board.append(group('panel',el('h3','Start over'),el('p','Begin a brand-new garden on day 1. Your current collection, coins, class sets and ribbons are erased from this device.'),button('Start a new garden…',()=>{
  const sure=el('input');sure.type='checkbox';const label=el('label','','confirmRow');label.append(sure,' I understand this erases day '+state.day+' · '+R.count(state)+' species · '+state.coins+' coins.');
  const wipe=button('Erase and start a new garden',()=>{
   const next=upgrade(newGarden());try{localStorage.setItem(key,JSON.stringify(next))}catch{message('Reset failed. Your existing garden is still saved.');return}
   state=next;knownLevel=H.level(state);lastCoins=shownCoins=state.coins;lastCount=R.count(state);zone=0;plotPage=0;page=0;term='';filter='All';gardenView='Plot';trailView='Trails';showView='Knowledge bowl';top=false;marketTab='Stall';tab='Garden';stageSeen.clear();picked.clear();openFolds.clear();dialog.close();render();badge();window.scrollTo(0,0);message('A new garden begins.');
  },'danger',true);sure.onchange=()=>wipe.disabled=!sure.checked;
  modal('Start a new garden?',el('p','This cannot be undone. Save a backup first if you might want this garden again.'),button('Export a backup first',exportFile,'primary'),label,wipe,button('Keep my garden',()=>dialog.close()));
 })));
}
function forage(){
 const j=F.journal(state),t=j.trip;
 board.append(el('h1','Expeditions'),sections(['Trails','Recovery','Journal'],trailView,v=>trailView=v));
 if(trailView==='Trails'){
 if(t){
  const p=byId.get(t.id),route=F.routes[t.route],panel=group('panel',el('h3',route.name));
  if(t.stage==='map'||t.stage==='walk'){
   const scene=el('canvas','','scene'),frame=group('trailAtlas',scene),places=trailMap(scene,t.route,R.daySeason(state.day));
   for(const m of F.markers){
    const shown=t.stage==='map'||state.trailAid==='guide',steps=t.path.flatMap((mark,i)=>mark===m?[i+1]:[]);
    const label=(shown&&steps.length?steps.join(',')+' · ':'')+m;
    const pin=t.stage==='walk'?button(label,()=>{const ok=F.walk(state,m);fx.cue(ok?'tap':'bad');refresh(ok?(t.stage==='identify'?'You reached the specimen.':'On track.'):'That path loops back. Check your map and try again.')}):el('span',label);
    pin.className='trailLabel';pin.setAttribute('aria-label',m);pin.style.left=places[m][0]+'%';pin.style.top=places[m][1]+'%';frame.append(pin);
   }
   panel.append(frame);
   if(t.stage==='map'||state.trailAid==='guide')panel.append(el('p','Trail map · '+t.path.join(' → '),'summary'));
   if(t.stage==='map')panel.append(el('p',t.step?'Resume from landmark '+(t.step+1)+'.':'Follow these '+t.path.length+' landmarks in order'+(t.path.length>3?' — experienced collectors range further, and a landmark can come up twice':'')+'. You can reopen the map at any time.'),button('Follow trail',()=>{t.stage='walk';refresh()},'primary'));
   else panel.append(el('p','Tap landmark '+(t.step+1)+' of '+t.path.length+' on the map.'),button('Read map again',()=>{t.stage='map';refresh()}));
  }else if(t.stage==='identify'){
   const pic=icon(p,false,94);pic.setAttribute('aria-label','Unidentified specimen');panel.append(pic,el('h3','Identify your find'),el('p',p.clue));
   const answer=id=>{const ok=F.identify(state,id),rare=ok&&R.nurseryTier(p)===2;fx.cue(rare?'win':ok?'good':'bad');if(rare)cheer('Rare find!',p.n+' · '+p.s);refresh(ok?(rare?'A rare specimen, correctly identified!':'Identification confirmed.'):'Look again at the field mark and compare the remaining labels.')};
   if(t.choices.length===1){const input=el('input');input.placeholder='Common or botanical name';input.setAttribute('aria-label','Specimen identification');panel.append(input,button('Identify specimen',()=>{if([p.n,p.s].some(n=>n.toLowerCase()===input.value.trim().toLowerCase()))answer(p.id);else message('Check the field guide and try again.')}))}
   else panel.append(group('choices',...t.choices.map(id=>button(byId.get(id).n+' · '+byId.get(id).s,()=>answer(id),'',t.wrong.includes(id)))));
  }else{
   panel.append(icon(p),el('h3',(R.nurseryTier(p)===2?'★ Rare find · ':'')+p.n),el('p',p.s+' · '+R.supplyNames[R.nurseryTier(p)]),el('p','Record this sighting, or take one teaching specimen to the recovery bench. A rescue needs two days of care before planting.'),group('actions',button('Bring to recovery bench',()=>{if(F.finish(state,true)){trailView='Recovery';bump('trips');refresh('Specimen admitted to recovery.')}},'primary',j.ward.length>=F.capacity(state)),button('Record sighting only',()=>{if(F.finish(state,false))bump('trips');refresh('Sighting recorded.')})));
  }
  if(t.stage!=='collect')panel.append(button('Leave expedition',()=>modal('Return to the trailhead?',el('p','This trip uses one outing. You can also switch tabs and resume later.'),button('Return without specimen',()=>{j.trip=null;dialog.close();refresh()}))));
  board.append(panel);
 }else{
  const pool=eligible();board.append(group('hero',el('p',F.tickets(state)+' of 2 outings available today'),studyPicker()));
  const cards=group('trailCards');F.routes.forEach((route,i)=>{
   const candidates=pool.filter(route.match),scene=el('canvas','','scene');landscape(scene,[],route.zone,R.daySeason(state.day),false,state,H.stage);
   cards.append(group('panel',scene,el('h3',route.name),el('small',candidates.length+' species · '+candidates.filter(p=>R.nurseryTier(p)===2).length+' rare'),button('Explore '+route.name,()=>{if(F.depart(state,i,eligible())){fx.cue('whoosh');refresh()}},'primary',!F.tickets(state)||!candidates.length)));
  });board.append(cards);
 }
 board.append(group('actions',button('Next day →',day),fold('About the trails',el('p','Seasonal bloomers appear more often. Established rescues improve your chance of finding rare stock.'),el('p','Trails today · '+F.trailLength(state)+' landmarks and '+F.labelCount(state)+' specimen labels. Every few established rescues lengthens the trail and adds closer lookalikes.'),...F.routes.map(r=>el('p',r.name+' · '+r.note)))));return;
 }
 if(trailView==='Recovery'){
 const ward=group('panel',el('h3','Recovery bench · '+j.ward.length+'/'+F.capacity(state)),el('p',j.releases+' established · Earn another space every three established rescues, up to five spaces.'));
 if(!j.ward.length)ward.append(el('small','Identified rescues arrive here for care.'));
 j.ward.forEach((x,i)=>{
  const p=byId.get(x.id),row=group('panel',icon(p,false,56,x.health===100?'Young':x.health===20?'Dying':'Wilting'),el('strong',p.n+' · '+x.health+'% health'));
  if(x.health===100){
   const plots=R.zones.slice(0,state.zones).map((z,i)=>[i,z[0]]).filter(([z])=>R.space(state,z));
   if(plots.length){let z=plots[0][0];row.append(select('Destination for '+p.n,plots,z,v=>z=Number(v)),button('Establish '+p.n,()=>{if(F.plantRescue(state,i,z)){fx.cue('plant');refresh('Rescue planted. +10 points.')}}))}
   else row.append(el('small','Free a garden space to establish this rescue.'));
  }else if(x.last===state.day)row.append(el('p','Resting. Recheck tomorrow.'));
  else row.append(el('p',F.treatments[x.care][2]),group('actions',...F.treatments.map((tr,n)=>button(tr[1],()=>{if(F.tend(state,i,n)){fx.cue('water');refresh('Treatment helped.')}else{fx.cue('bad');message('That treatment does not address these symptoms.')}}))));
  ward.append(row);
 });
 board.append(ward,button('Next day →',day));return;
 }
 if(!j.log.length)board.append(el('p','Your first recorded sighting will appear here.','panel'));
 for(const l of j.log)board.append(group('journalRow',icon(byId.get(l.id),false,40),group('grow',el('strong',byId.get(l.id).n),el('small','Day '+l.day+' · '+F.routes[l.route].name)),el('small',(l.rescue?'Rescued':'Observed')+' · +'+l.points+' pts')));

}

function settings(){
 let choice=state.active,div='All divisions';
 const list=el('div','');const description=el('div','','panel');
 function choices(){
  const options=sets().filter(a=>div==='All divisions'||a.division?.startsWith(div));
  if(choice!=='all'&&!options.some(x=>x.id===choice))choice='all';
  list.replaceChildren(select('Competition set',[['all','All plants · '+plants.length],...options.map(a=>[a.id,setName(a)])],choice,v=>{choice=v;details()}));details();
 }
 function details(){
  const a=sets().find(x=>x.id===choice);
  description.replaceChildren(el('strong',a?setName(a):'Full collection'),el('p',(a?a.ids.length:plants.length)+' plants in the field guide, market, orders and competitions.'));
  if(a?.note)description.append(el('p','⚠ '+a.note,'setNote'));
  if(a&&archives.includes(a))description.append(el('p',a.ids.filter(id=>state.discovered[id]).length+' / '+a.ids.length+' discovered · '+(state.setRewards.includes(a.id)?'Completion prize collected ✓':'Complete the set for '+setPrize(a)+' coins and 20 points.'),'hint'));
  if(a?.url)description.append(anchor('Open original competition document ↗',a.url));
  if(a&&state.custom.includes(a))description.append(button('Edit this set',()=>editSet(a)));
 }
 choices();
 modal('Competition sets',el('p','Choose a published list or build a roster for your class. Your property and coins carry across every set.'),
 select('Filter by division',['All divisions','Middle school','Junior','Senior','High school'].map(x=>[x,x]),div,v=>{div=v;choices()}),list,description,
 button('Use this set',()=>{if(state.active!==choice){state.session=null;page=0;term='';filter='All'}state.active=choice;dialog.close();refresh('Study set saved.')},'primary'),
 el('small','Changing sets ends an unfinished quiz.'),button('Create a class set',()=>editSet()),el('small','Archive coverage varies by state and year. Junior and senior labels follow each event’s own rules.'));
}
function editSet(old){
 const name=el('input');name.placeholder='e.g. County invitational';name.setAttribute('aria-label','Class set name');name.value=old?.name||'';
 const year=el('input');year.placeholder='School year';year.setAttribute('aria-label','School year');year.value=old?.years||'';
 let division=old?.division||'Middle school';const selected=new Set(old?.ids??[]);
 const search=el('input');search.type='search';search.placeholder='Find common or botanical name';search.setAttribute('aria-label','Find plants for class set');
 const box=el('div','','checklist'),number=el('p'),codes=el('textarea');codes.placeholder='Paste plant codes, separated by commas or spaces';codes.setAttribute('aria-label','Plant codes');
 const count=()=>{number.textContent=selected.size+' plants selected';codes.value=[...selected].join(', ')};
 function rows(){box.replaceChildren();for(const p of plants.filter(p=>matches(p,search.value))){const l=el('label');const input=el('input');input.type='checkbox';input.checked=selected.has(p.id);input.onchange=()=>{if(input.checked)selected.add(p.id);else selected.delete(p.id);count()};l.append(input,p.n+' · '+p.id);box.append(l)}}
 search.oninput=rows;count();rows();
 function parse(){const ids=codes.value.toUpperCase().split(/[\s,]+/).filter(Boolean);const invalid=ids.filter(id=>!byId.has(id));if(invalid.length){number.textContent='Unknown codes: '+invalid.join(', ');return false}selected.clear();ids.forEach(x=>selected.add(x));count();rows();return true}
 modal(old?'Edit class set':'Create a class set',name,year,select('School division',['Middle school','High school','Junior','Senior','Open'].map(x=>[x,x]),division,v=>division=v),search,box,number,codes,button('Apply pasted codes',parse),
 button('Save and use set',()=>{if(!parse())return;if(!name.value.trim()||!selected.size){number.textContent='Enter a name and select at least one plant.';return}
 const a={id:old?.id||'class-'+Date.now(),name:name.value.trim(),years:year.value.trim(),division,ids:[...selected]};state.custom=state.custom.filter(s=>s.id!==a.id).concat(a);state.active=a.id;state.session=null;page=0;filter='All';term='';dialog.close();refresh('Class set saved.')},'primary'));
}
function plantCard(p,detail){const b=button('',()=>specimen(p),'card plant');b.append(icon(p,false,55,bed(p)?H.stage(p,bed(p),state):'Mature',R.daySeason(state.day)),el('strong',p.n),el('small',detail));return b}
function trophies(){
 const prizes=H.honors.filter(([n,,,kind])=>kind==='Award'&&state.honors.includes(n)).map(([n])=>n);
 const c=el('canvas','','scene shelf');awardShelf(c,prizes);return c;
}
function profileBook(){
 const lv=H.level(state),next=35*lv*lv;
 const meter=el('progress','','progress');meter.max=next-35*(lv-1)**2;meter.value=state.earned-35*(lv-1)**2;
 modal('Garden society',trophies(),meter,el('h3',state.title+' · Level '+lv),el('p',state.earned+' lifetime points · '+(next-state.earned)+' to level '+(lv+1)),el('strong',state.points+' spendable points'),el('p',H.dailyVisitors(state)+' market visitors per day at your level.'),el('p','Earn points for plant care, new specimens, nursery sales, quizzes and shows. Spending points keeps your lifetime level.'),
 ...H.honors.map(([name,cost,level,kind])=>{
 const has=state.honors.includes(name),equipped=state.title===name;
 return group('panel entry',el('strong',name),el('small',kind+' · Level '+level),button(has?(kind==='Title'&&!equipped?'Wear title':equipped?'Wearing':'Awarded'):cost+' pts',()=>{
 if(!state.honors.includes(name)){if(state.points<cost||H.level(state)<level)return;state.points-=cost;state.honors.push(name)}
 if(kind==='Title')state.title=name;refresh();profileBook()
 },'',has?(kind!=='Title'||equipped):(state.points<cost||lv<level)));
 }));
}
function hut(){
 const h=state.hut,available=eligible().filter(p=>state.lots[p.id]?.Cutting>0),parts=[el('p','Use one packed cutting per bench. Soft cuttings root in three game days and woody cuttings take five. Lift each rooted plant to sell it at the stall or plant it on your property.'),el('h3',h.trays.length+' / '+h.benches+' benches occupied')];
 const scene=el('canvas','','scene');workbench(scene,true,h.trays.map(t=>byId.get(t.id)));parts.unshift(scene);
 const trays=group('trays');
 h.trays.forEach((tray,i)=>{
  const p=byId.get(tray.id),days=Math.max(0,tray.finish-state.day),percent=Math.min(100,Math.round(100*(state.day-tray.start)/(tray.finish-tray.start)));
  const meter=el('progress');meter.max=100;meter.value=percent;
  const card=group('panel tray',icon(p,false,48,days?'Young':'Mature'),el('strong',p.n),meter,el('small',days?'Rooting · '+days+' days left':'Rooted and ready'),button('Lift rooted plant',()=>{if(H.liftTray(state,i)){fx.cue('pop');refresh();hut()}},'',days>0));trays.append(card)
 });
 parts.push(trays);
 if(available.length){let id=available[0].id;parts.push(select('Choose a packed cutting',available.map(p=>[p.id,p.n+' · '+state.lots[p.id].Cutting+' cuttings']),id,v=>id=v),button('Start rooting',()=>{if(H.rootCutting(state,byId.get(id))){fx.cue('plant');refresh();hut()}},'primary',h.trays.length>=h.benches))}
 else parts.push(el('p','Open a mature cutting-producing plant, such as littleleaf boxwood, and take cuttings to fill a bench.'));
 const cost=H.benchCost(state);parts.push(button('Add two benches · '+cost+' coins',()=>{if(H.expandHut(state)){refresh();hut()}},'',state.coins<cost),button('Next day →',day));
 const pots=eligible().filter(p=>state.lots[p.id]?.['Potted plant']>0);
 const ground=R.zones.slice(0,state.zones).flatMap(([n],i)=>R.space(state,i)?[[i,n]]:[]);
 if(pots.length&&ground.length){let id=pots[0].id,z=ground[0][0];parts.push(el('h3','Plant a nursery pot'),select('Nursery pot',pots.map(p=>[p.id,p.n]),id,v=>id=v),select('Plant nursery pot in',ground,z,v=>z=Number(v)),button('Transplant',()=>{
 if(H.transplant(state,byId.get(id),z)){fx.cue('plant');refresh();hut()}
 }))}
 const packets=eligible().filter(p=>state.lots[p.id]?.['Seed packet']>0);
 if(packets.length&&ground.length){let id=packets[0].id,z=ground[0][0];parts.push(el('h3','Sow saved seed'),select('Seed packet to sow',packets.map(p=>[p.id,p.n]),id,v=>id=v),select('Sow in',ground,z,v=>z=Number(v)),button('Sow one packet',()=>{if(H.transplant(state,byId.get(id),z,'Seed packet')){fx.cue('plant');refresh('Seeds sown.');hut()}}))}
 modal('Propagation hut',...parts);
}

function travel(i){
 if(i<state.zones){zone=state.area=i;plotPage=0;gardenView='Plot';if(dialog.open)dialog.close();refresh();window.scrollTo(0,0);return}
 const [name,cap,cost,need]=zoneTerms(i),c=el('canvas','','scene');
 landscape(c,[],i,R.daySeason(state.day),false,state,H.stage);
 const next=i===state.zones,can=next&&state.coins>=cost&&R.count(state)>=need;
 modal(name,c,el('p',H.sites[i].detail),el('p',cap+' spaces · '+(H.sites[i].warm?'Winter shelter':'Open air')),el('p',next?'Requires '+need+' discoveries and '+cost+' coins.':'Open '+R.zones[i-1][0]+' first.'),button('Open and visit · '+cost+' coins',()=>{if(next&&openZone()){H.earn(state,12);fx.cue('win');cheer(name+' opened',cap+' new spaces');travel(i)}},'primary',!can));
}
function receiptBook(){
 modal('Market ledger',el('h3',state.sales+(state.sales===1?' customer served':' customers served')),...(state.receipts.length?state.receipts.map(r=>group('panel',el('strong','Day '+r.day+' · '+r.name+' bought '+r.plant),el('p',r.kind+' · '+r.needs.join(' + ')),el('p',(r.match==='partial'?'Partial match · ':'')+r.base+' base + '+r.requestBonus+' request + '+r.supplyBonus+' stock premium'+(r.tip?' + '+r.tip+' tip':'')+' = '+(r.base+r.requestBonus+r.supplyBonus+(r.tip||0))+' coins · '+r.points+' points'))):[el('p','Your first completed sale will appear here.')]));
}

function mapPanel(){
 const holder=el('div','','mapFrame'),c=el('canvas','','scene');estate(c,R.daySeason(state.day));c.setAttribute('aria-hidden','true');holder.append(c);animateEstate(c);
 const spots=mapLocations(R.daySeason(state.day));
 R.zones.forEach(([name,cap,cost,need],i)=>{
  const [x,y]=spots[i],open=i<state.zones;
  const mark=button(''+(i+1),()=>travel(i),'pin '+(open?'':'locked')+(zone===i?' selected':''));
  mark.title=name;mark.setAttribute('aria-label',(open?'Visit ':'Preview ')+name);mark.style.left=x+'%';mark.style.top=y+'%';holder.append(mark)
 });
 for(const mark of holder.querySelectorAll('.pin'))mark.replaceChildren(el('span',mark.textContent));
 const hutPin=button('',hut,'pin');hutPin.append(el('span','9'));hutPin.setAttribute('aria-label','Visit Propagation hut');hutPin.style.left=spots[8][0]+'%';hutPin.style.top=spots[8][1]+'%';holder.append(hutPin);
 const legend=el('div','','mapLegend');R.zones.forEach(([n],i)=>legend.append(button((i+1)+' '+n,()=>travel(i),i===zone?'chosen':'')));
 legend.append(button('9 Propagation hut',hut));return group('mapBlock',holder,legend);
}
// Cheap scene animation: one cached backdrop, cached sprites, about ten frames a second.
// Nothing is scheduled under prefers-reduced-motion, and loops end when their canvas leaves the page.
const stageSeen=new Map();
function animate(c,draw){
 if(calm.matches||typeof requestAnimationFrame!=='function')return;
 let last=0;const frame=t=>{if(!c.isConnected||calm.matches)return;requestAnimationFrame(frame);if(document.hidden||t-last<95)return;last=t;draw(t)};requestAnimationFrame(frame);
}
function skyToday(indoor){const season=R.daySeason(state.day),sky=R.seedOf('sky/'+state.day)%3;return indoor?'':season===3?'snow':sky===0?'rain':season===2?'leaves':sky===1?'motes':''}
function weatherLayer(weather,w,h){
 const bits=Array.from({length:weather==='rain'?34:weather?18:0},(_,i)=>[R.seedOf('wx'+i)%w,R.seedOf('wy'+i)%h,1+i%3]);
 return (g,t)=>{for(const [i,b] of bits.entries()){
  const fall=weather==='rain'?t/9*b[2]:weather==='motes'?-t/160:t/55*b[2],x=(b[0]+(weather==='rain'?0:Math.sin(t/900+i)*6)+w)%w,y=((b[1]+fall)%h+h)%h;
  g.fillStyle=weather==='rain'?'#7da2b8':weather==='snow'?'#ffffff':weather==='leaves'?['#c8793d','#d9a441','#a8552f'][i%3]:'#fff4c2';
  g.fillRect(Math.round(x),Math.round(y),weather==='rain'?1:2,weather==='rain'?4:weather==='leaves'?1:2);
 }};
}
function animatePlot(c,list,overhead){
 const season=R.daySeason(state.day),started=performance.now();
 const sprites=list.map((p,i)=>{
  const x=bed(p),life=H.stage(p,x,state),slot=p.slot||p.id,old=stageSeen.get(slot);stageSeen.set(slot,life);
  return {p,life,x:9+i%6*51,y:44+Math.floor(i/6)*42,size:life==='Mature'||life==='In bloom'?Math.min(47,33+Math.floor(x.age/2)):40,pop:old!==undefined&&old!==life&&['Young','Mature','In bloom'].includes(life),still:['Spent','Dormant','Sprout'].includes(life),phase:R.seedOf(slot)%628/100};
 });
 const indoor=[1,3,7].includes(zone);
 if(calm.matches||!list.length&&indoor)return;
 const back=document.createElement('canvas'),ground=overhead&&overheadGround(zone);landscape(back,[],zone,season,overhead,state,H.stage);
 for(const sp of sprites)sp.img=lifeSprite(sp.p,overhead,sp.life,season);
 const g=c.getContext('2d'),weather=weatherLayer(skyToday(indoor),320,145);
 animate(c,t=>{
  if(overhead&&!ground)g.clearRect(0,0,320,145);else g.drawImage(back,0,0,320,145);
  for(const sp of sprites){
   const age=t-started,size=sp.pop&&age<700?Math.round(sp.size*(1+.24*Math.sin(Math.PI*age/700))):sp.size,w=Math.floor(size/3);
   const dx=sp.x+Math.floor((43-size)/2),dy=sp.y+41-size,lean=sp.still?0:Math.round(1.3*Math.sin(t/850+sp.phase)),cut=Math.round(size*.42);
   // Seen from above, the whole crown drifts a pixel; from the side only the top of the plant leans.
   if(overhead){if(ground&&!sp.still)crownShadow(g,sp.x+22,dy+size/2,size);g.drawImage(sp.img,dx+lean,dy+(sp.still?0:Math.round(.8*Math.cos(t/1100+sp.phase))),size,size);continue}
   g.fillStyle='#727958';g.fillRect(sp.x+22-w,sp.y+35,2*w+1,5);g.fillRect(sp.x+22-w-2,sp.y+36,2*w+5,3);
   const u=sp.img.width/48;g.drawImage(sp.img,0,0,48*u,20*u,dx+lean,dy,size,cut);g.drawImage(sp.img,0,20*u,48*u,28*u,dx,dy+cut,size,size-cut);
  }
  weather(g,t);
 });
}
// The property map gets the day's weather and a slow cloud shadow.
function animateEstate(c){
 if(calm.matches)return;
 const back=document.createElement('canvas');estate(back,R.daySeason(state.day));
 const g=c.getContext('2d'),weather=weatherLayer(skyToday(false)||'motes',360,184),soft=paintedMap(R.daySeason(state.day));
 animate(c,t=>{g.drawImage(back,0,0,360,184);const x=(t/70)%520-120;g.fillStyle='#20362c1c';if(soft){g.beginPath();for(const [dx,dy,r] of [[22,56,17],[45,48,23],[68,55,18]]){g.moveTo(x+dx+r*1.5,dy);g.ellipse(x+dx,dy,r*1.5,r*.8,0,0,7)}g.fill('nonzero');return weather(g,t)}g.fillRect(Math.round(x),40,80,26);g.fillRect(Math.round(x)+14,30,52,46);weather(g,t)});
}
function visitScene(here){
 const area=H.sites[zone],pages=Math.max(1,Math.ceil(here.length/12));plotPage=Math.min(plotPage,pages-1);

 const wrap=el('div','','plotFrame'),c=el('canvas','','scene');wrap.append(c);if(top&&!overheadGround(zone))c.classList.add('overheadSprite');
 const drawn=landscape(c,here.slice(plotPage*12,plotPage*12+12),zone,R.daySeason(state.day),top,state,H.stage);c.setAttribute('aria-hidden','true');
 animatePlot(c,here.slice(plotPage*12,plotPage*12+12),top);
 for(const box of drawn){const b=button('',()=>specimen(box.p),'plantHit');b.title=box.p.n+' · '+H.stage(box.p,bed(box.p),state);b.setAttribute('aria-label','Inspect '+box.p.n);Object.assign(b.style,{left:box.x/320*100+'%',top:box.y/145*100+'%',width:box.w/320*100+'%',height:box.h/145*100+'%'});wrap.append(b)}
 board.append(wrap,group('row',...(state.zones>1?[select('Property area',R.zones.slice(0,state.zones).map(([n],i)=>[i,n]),zone,v=>{zone=state.area=Number(v);plotPage=0;refresh()})]:[]),button(top?'Side view':'Overhead',()=>{top=!top;render()}),el('small',here.length+' / '+R.zones[zone][1]+' spaces')));
 if(pages>1)board.append(group('row',button('← Beds',()=>{plotPage--;render()},'',!plotPage),el('small',(plotPage+1)+' / '+pages),button('Beds →',()=>{plotPage++;render()},'',plotPage+1===pages)));
 board.append(el('p',area.detail+' Tap a plant to inspect it.','hint'));
}
// --- Market stall ------------------------------------------------------------
// Customers describe what they want; the player chooses what to offer.
function stallOrder(pool){
 const id=[state.day,state.turn,state.active].join('/');if(state.customer?.key===id){state.customer.patience??=2;return state.customer}
 const items=H.inventory(state,pool);if(!items.length||state.turn>=visitorsToday())return null;
 const rng=R.seedOf(id+' stall'),held=new Set(items.map(i=>i.p.id));
 // About one visitor in three wants something from beyond today's stock.
 const outside=(rng>>>5)%3===0?pool.filter(p=>!held.has(p.id)):[],inSeason=outside.filter(p=>R.offerSeason(p)===R.daySeason(state.day)),wishes=inSeason.length?inSeason:outside;
 let base,kind,wish;
 if(wishes.length){base=wishes[rng%wishes.length];const kinds=H.profile(base).kinds;kind=kinds[(rng>>>9)%kinds.length];wish=base.id}
 else{const packed=items.filter(i=>i.source==='packed'),shelf=packed.length?packed:items,item=shelf[rng%shelf.length];base=item.p;kind=item.kind}
 const traits=[...H.profile(base).tags].sort((a,b)=>R.seedOf(a+id)-R.seedOf(b+id)),needs=traits.slice(0,1+rng%Math.min(4,traits.length));
 const freq=plants.filter(p=>needs.every(t=>H.profile(p).tags.includes(t))).length/plants.length,rare=freq<0.035?3:freq<0.12?2:1;
 const visitors=[['Rae','I’m choosing a plant for the library.'],['Ellis','I have a spot picked out at home.'],['Tess','I’m putting together a gift for a neighbor.'],['Jo','The garden club asked me to shop for them.'],['Wren','I brought a wish list to the market.'],['Milo','I’d love your help choosing something today.'],['Ines','I’m replanting after the storm.'],['Bram','My classroom needs something living.']];
 const [name,greeting]=visitors[(state.day*3+state.turn)%visitors.length];
 return state.customer={key:id,name,greeting,needs,kind,rare,patience:2,...(wish?{wish}:{})};
}
// perfect: every trait and the requested form. partial: at least half the traits. Otherwise refused.
// Stall prices start modest and climb with society level and opened grounds, so income grows with the garden.
const trade=()=>Math.min(2.4,1+.07*(H.level(state)-1)+.05*(state.zones-1));
const stallTip=()=>1+Math.min(4,state.saleStreak)+(festival()?3:0);
const requestPay=order=>Math.round((order.needs.length+2*(order.rare-1))*trade());
const stockPremium=p=>[0,3,8][R.nurseryTier(p)];
function appraise(order,p,kind){
 const q=H.quote(order,p,kind),need=order.needs.length,form=kind===order.kind,base=Math.max(2,Math.round(R.price(p)*({'Cutting':.16,'Seed packet':.11,'Potted plant':.26}[kind])*trade()));
 if(q.valid){const tip=stallTip()+(state.wishes.includes(p.id)?5:0),requestBonus=requestPay(order),supplyBonus=stockPremium(p);return {...q,points:Math.max(2,Math.ceil(q.points/2)),verdict:'perfect',base,requestBonus,supplyBonus,tip,coins:base+requestBonus+supplyBonus+tip}}
 if(q.fits&&q.fits*2>=need){const coins=Math.max(2,Math.round(base*(.45+.45*(q.fits+Number(form))/(need+1))));return {...q,verdict:'partial',tip:0,base:coins,requestBonus:0,supplyBonus:0,coins,points:2}}
 return {...q,verdict:'refused',coins:0,points:0};
}
function departs(order,walked){
 if(order.wish&&!state.wishes.includes(order.wish))state.wishes=[order.wish,...state.wishes].slice(0,5);
 if(walked)state.saleStreak=0;state.turn++;state.customer=null;
 return order.wish?' They were hoping for '+byId.get(order.wish).n+' — it is now on your wish list at the seed exchange.':'';
}
function offer(order,{p,kind,source,slot}){
 if(order!==state.customer)return;
 const a=appraise(order,p,kind);
 if(a.verdict==='refused'){
  fx.cue('bad');order.patience--;
  if(order.patience<=0){const note=departs(order,true);refresh(order.name+' leaves empty-handed. Perfect-sale streak lost.'+note)}
  else refresh('“That isn’t what I described,” says '+order.name+'. '+order.patience+' more offer before they walk.');
  return;
 }
 if(source==='garden'){if(!state.owned[slot]||state.forcing?.id===slot)return;delete state.owned[slot]}
 else{const lot=state.lots[p.id];if(!lot?.[kind])return;lot[kind]--}
 state.coins+=a.coins;H.earn(state,a.points);state.turn++;state.sales++;state.customer=null;
 state.receipts.unshift({day:state.day,name:order.name,plant:p.n,kind,needs:order.needs,base:a.base,requestBonus:a.requestBonus,supplyBonus:a.supplyBonus,tip:a.tip,match:a.verdict,points:a.points});state.receipts.length=Math.min(state.receipts.length,25);
 bump('sold');tourMark('sell');
 if(a.verdict==='perfect'){state.saleStreak++;state.wishes=state.wishes.filter(id=>id!==p.id);bump('perfect');fx.cue('sell');
  refresh(order.name+' is delighted with '+p.n+' · '+a.base+' base + '+a.requestBonus+' request + '+a.supplyBonus+' stock premium + '+a.tip+' tip = '+a.coins+' coins · +'+a.points+' pts · streak ×'+state.saleStreak)}
 else{state.saleStreak=0;fx.cue('coin');refresh(order.name+' settles for '+p.n+' ('+a.fits+' of '+order.needs.length+' wishes'+(kind===order.kind?'':', wrong form')+') · '+a.coins+' coins · streak reset')}
}
function salesFloor(pool){
 H.stockStarter(state,owned());const order=stallOrder(pool);save();
 const desk=group('panel stall');
 const scene=el('canvas','','scene');workbench(scene,false,pool.filter(p=>state.lots[p.id]&&Object.values(state.lots[p.id]).some(n=>n>0)).slice(0,7),(state.day+state.turn)%6);desk.append(scene);board.append(desk);
 if(festival())desk.append(el('p','★ Festival day · three extra visitors and +3 on every perfect-sale tip.','festivalNote'));
 const last=state.receipts[0];if(last&&last.day===state.day)desk.append(el('p','Last sale · '+last.plant+' · '+(last.base+last.requestBonus+last.supplyBonus+(last.tip||0))+' coins + '+last.points+' points','summary'));
 if(!order){desk.append(el('p',state.turn>=visitorsToday()?'Your visitors have finished shopping today.':'Pack nursery goods from an established plant in this set to open the stall.'),button('Next day →',day));return}
 const hearts=el('span','♥'.repeat(order.patience)+'♡'.repeat(Math.max(0,2-order.patience)),'hearts');hearts.setAttribute('aria-label','Patience: '+order.patience+' of 2 offers left');
 desk.append(group('hero',el('h3',order.name+' · Visitor '+(state.turn+1)+' of '+visitorsToday()),hearts),el('blockquote',order.greeting+' Could I buy a '+order.kind.toLowerCase()+'? '+H.requestText(order)),group('chips',el('span',order.kind,'tag form'),...order.needs.map(t=>el('span',t,'tag'))),
 el('small',['','Common request','Unusual request','Rare request'][order.rare]+' · perfect match pays the full price + '+requestPay(order)+' request bonus + '+stallTip()+' tip · a near match pays less · a poor match costs patience'),
 el('p',state.saleStreak?'Perfect-sale streak ×'+state.saleStreak+' · each perfect sale raises the next tip (up to +5).':'Offer any stock line. Read the tags: matching every wish in the requested form starts a tip streak.','hint'));
 const search=el('input');search.type='search';search.placeholder='Search stock by name, form or growing condition';search.setAttribute('aria-label','Search stall stock');search.value=stallView.query;
 if(stallView.trait!=='All traits'&&!order.needs.includes(stallView.trait))stallView.trait='All traits';
 const out=el('div');
 const skip=button('Pass customer',()=>{const note=departs(order,false);refresh('The queue has moved on. Your streak is safe.'+note)});
 function draw(){
 const query=stallView.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const list=H.inventory(state,pool).filter(({p,kind})=>(stallView.form==='All forms'||kind===stallView.form)&&(stallView.trait==='All traits'||H.profile(p).tags.includes(stallView.trait))&&query.every(word=>[p.n,p.s,kind,...H.profile(p).tags].join(' ').toLowerCase().includes(word))).sort((a,b)=>a.p.n.localeCompare(b.p.n)||a.kind.localeCompare(b.kind));
 out.replaceChildren(el('small',list.length+' stock lines'));for(const item of list.slice(0,stallView.limit)){const {p,kind,n,source,slot}=item;
 const go=button(source==='garden'?'Offer planted specimen':'Offer '+kind.toLowerCase(),()=>{
 if(source==='garden')modal('Offer this display plant?',el('p',p.n+' will leave your property if '+order.name+' accepts. Its field guide discovery and your packed stock are saved.'),button('Offer '+p.n,()=>{dialog.close();offer(order,item)},'primary'));else offer(order,item)},'primary');go.setAttribute('aria-label','Offer '+p.n+' '+kind.toLowerCase()+(source==='garden'?' from the garden':''));
 out.append(group('panel stockLine',group('entry',icon(p,false,38),button(p.n,()=>specimen(slot?{...p,slot}:p)),el('small',source==='garden'?'Planted in '+R.zones[state.owned[slot].zone][0]:kind+' × '+n)),group('chips',...H.profile(p).tags.map(t=>el('span',t,'tag'))),el('small',R.supplyNames[R.nurseryTier(p)]+(R.nurseryTier(p)?' · +'+stockPremium(p)+' premium on a perfect match':'')),go))}
 if(list.length>stallView.limit)out.append(button('More stock',()=>{stallView.limit+=24;draw()}));
 }
 search.oninput=()=>{stallView.query=search.value;stallView.limit=24;draw()};draw();desk.append(group('actions',skip),fold('Search and filter stock',search,group('actions',select('Sale form',['All forms','Seed packet','Cutting','Potted plant'].map(k=>[k,k]),stallView.form,v=>{stallView.form=v;stallView.limit=24;draw()}),select('Requested condition',['All traits',...order.needs].map(k=>[k,k]),stallView.trait,v=>{stallView.trait=v;stallView.limit=24;draw()}))),out);
}
const replantFee=p=>Math.max(8,Math.ceil(R.price(p)*.6));
function packing(p){
 const x=bed(p),phase=H.stage(p,x,state),info=H.profile(p),c=H.conditions(p,x,state);
 const advice=x.health?[c.cold?'Move indoors before the next frost.':'',c.dim?'A different light exposure would help.':'',c.dry&&!c.sleep?'Water before advancing the day.':''].filter(Boolean):['Nothing more can be done for this specimen.'];
 const part=group('panel',el('h3',phase+' · '+Math.round(x.health)+'% health'),el('p',advice.join(' ')||(phase==='Dormant'?'Winter rest. Growth resumes in spring.':'Growing at '+R.zones[x.zone][0]+'.')));
 part.append(el('small',Math.floor(x.age)+' growth days · '+(x.age>=18&&x.health>=85?'Established stock yields an extra unit per harvest.':'Healthy stock earns a larger harvest at 18 growth days.')));
 if(info.tender&&!H.sites[x.zone].warm&&R.daySeason(state.day)>=2)part.append(el('small','Frost tender. Move under cover before winter or this specimen can die.'));
 if(!x.health){const fee=replantFee(p);part.append(el('p','This specimen has died. Replacement stock costs coins and starts again as a sprout; clearing the bed is free and keeps your field guide discovery.'),
  button(state.coins<fee?'Replant · need '+fee+' coins':'Replant from nursery reserve · '+fee+' coins',()=>{if(state.coins<fee)return;state.coins-=fee;x.age=0;x.seedDay=state.day+5;x.health=85;x.watered=state.day;x.ready=state.day+4;fx.cue('plant');refresh(p.n+' replanted for '+fee+' coins.');specimen(p)},'',state.coins<fee),
  button('Clear this bed',()=>{delete state.owned[p.slot||p.id];dialog.close();refresh(p.n+' cleared. The space is free.')}));return part}
 const water=button(x.watered===state.day?'Tended today':'Tend and water',()=>{if(H.water(state,x,p)){bump('tended');tourMark('tend');fx.cue('water')}refresh();specimen(p)},'',x.watered===state.day);
 part.append(water,el('p','Prepare sale stock from your nursery line. The display specimen stays planted.','hint'));
 for(const kind of info.kinds){
  const n=state.lots[p.id]?.[kind]||0;
  if(kind==='Potted plant'&&info.kinds.includes('Cutting'))continue;
  const label=kind==='Seed packet'?'Harvest seeds':kind==='Cutting'?'Take cuttings':'Pack potted start';
  part.append(button(label+' · '+n+' packed',()=>{if(H.propagate(state,p,kind)){bump('packed');tourMark('pack');fx.cue('pop');refresh();specimen(p)}},'',!H.canPack(state,p,kind)));
  if(kind==='Seed packet'&&!H.seedReady(state,p)){const ageLeft=Math.max(0,Math.ceil(H.seedAge(p)-x.age)),wait=Math.max(0,x.seedDay-state.day);
  part.append(el('small',ageLeft?'Seed crop needs '+ageLeft+' more growth days.':wait?'Seeds ripen on day '+x.seedDay+'.':'Seeds require a healthy, active specimen.'))}
 }
 if(info.kinds.includes('Cutting'))part.append(button('Open propagation hut',hut));
 if(!H.productive(p,x,state))part.append(el('small',x.ready>state.day?'Next nursery stock check on day '+x.ready+'.':'Healthy mature plants produce stock.'));
 return part;
}

function garden(){
 const here=occupants().filter(p=>bed(p).zone===zone).sort((a,b)=>(bed(a).display||0)-(bed(b).display||0));
 board.append(el('h1',gardenView==='Plot'?R.zones[zone][0]:gardenView==='Nursery'?'Nursery bench':'Your property'),sections(['Plot','Nursery','Property'],gardenView,v=>gardenView=v));
 if(gardenView==='Plot'){
 visitScene(here);
 if([2,3].includes(R.daySeason(state.day))){
 // Frost threatens every open-air plot, so the warning covers the whole property.
 const exposed=occupants().filter(p=>bed(p).health&&H.profile(p).tender&&!H.sites[bed(p).zone].warm);
 if(exposed.length){const places=[...new Set(exposed.map(p=>R.zones[bed(p).zone][0]))];board.append(group('panel frost',el('strong',R.daySeason(state.day)===3?'Frost warning':'Before the first frost'),el('p',exposed.length+' tender '+(exposed.length===1?'specimen needs':'specimens need')+' winter shelter in '+places.join(', ')+'. Inspect a plant to move it to the enclosed porch, glasshouse or conservatory.'),button('Inspect '+exposed[0].n,()=>specimen(exposed[0]))))}
 }
 const care=needCare();
 board.append(group('actions dailyActions',button('Tend this plot',()=>{let n=0;for(const p of here)if(H.water(state,bed(p),p))n++;if(n){bump('tended',n);tourMark('tend');fx.cue('water')}refresh('Tended '+n+' plants.')},'',!here.some(p=>bed(p).health&&bed(p).watered!==state.day)),...(state.zones>1?[button('Tend all zones'+(care?' · '+care:''),()=>refresh('Tended '+tendAll()+' plants across your property.'),'',!care)]:[]),button('Next day →',day)));
 if(festival()){const season=R.seasons[R.daySeason(state.day)],claimed=state.festivals.includes(state.day),show=occupants().filter(p=>['Mature','In bloom'].includes(H.stage(p,bed(p),state))&&bed(p).health>=85).length,prize=Math.min(90,10+3*show);
  board.append(group('panel festival',el('h3','★ '+season+' festival'),el('p','The season ends today. Three extra visitors crowd the market, perfect sales tip +3, and the garden parade pays for every healthy mature specimen you are growing.'),button(claimed?'Parade prize collected':'Enter the garden parade · +'+prize+' coins',()=>{if(state.festivals.includes(state.day))return;state.festivals=[state.day,...state.festivals].slice(0,12);state.coins+=prize;H.earn(state,10);fx.cue('win');cheer(season+' festival',show+' show specimens · +'+prize+' coins');refresh('Parade prize · '+prize+' coins and 10 points.')},'primary',claimed)))}
 board.append(group('panel goals',el('h3','Today’s goals'),goalList(),el('small',festival()?'Festival today.':'Next festival in '+(6-state.day%6)+(6-state.day%6===1?' day.':' days.'))),fold('Plant list · '+here.length,group('grid',...here.map(p=>plantCard(p,H.stage(p,bed(p),state)+' · '+Math.round(bed(p).health)+'%')))));
 return;
 }
 if(gardenView==='Nursery'){
 const packable=here.filter(p=>H.profile(p).kinds.some(k=>H.canPack(state,p,k)));
 const ready=here.filter(p=>H.productive(p,bed(p),state));
 board.append(group('panel',el('h3','Harvest stock'),select('Work in plot',R.zones.slice(0,state.zones).map(([n],i)=>[i,n]),zone,v=>{zone=state.area=Number(v);refresh()}),group('actions',button('Pack stall stock ('+packable.length+')',()=>{let n=0;for(const p of packable){const kinds=H.profile(p).kinds.filter(k=>H.canPack(state,p,k));if(H.propagate(state,p,kinds[(state.day+R.seedOf(p.id))%kinds.length]))n++}if(n){bump('packed',n);tourMark('pack');fx.cue('pop')}refresh('Stock packed for the market.')},'primary',!packable.length),button('Wholesale ('+ready.length+')',()=>{const cash=ready.reduce((a,p)=>a+R.harvest(state,p),0);H.earn(state,ready.length);fx.cue('coin');refresh('Wholesale stock sold for '+cash+' coins.')},'',!ready.length))));
 if(state.zones>3){
  const bulbs=owned().filter(p=>R.storageOrgans[p.id]==='true bulb'&&eligible().some(q=>q.id===p.id));
  const batch=state.forcing;
  const forcing=group('panel',el('h3','Glasshouse bulb bench'),el('p','Schedule a display crop for the florist. Reserve one mature bulb for two game days; the parent bulb stays on your property.'));
  if(batch){const ready=batch.day<=state.day;forcing.append(el('p',byId.get(batch.id.split('~')[0]).n+' · florist pickup day '+batch.day),button('Deliver flowering pots · +'+batch.pay,()=>{if(state.forcing&&ready){state.coins+=batch.pay;state.forcing=null;H.earn(state,8);fx.cue('sell');refresh('Florist delivery complete.')}},'primary',!ready))}
  else {const lead=p=>slotsOf(p.id).find(slot=>H.productive(p,state.owned[slot],state)),stock=bulbs.filter(lead);if(stock.length){let id=stock[0].id;forcing.append(group('row',select('Bulb for forcing',stock.map(p=>[p.id,p.n]),id,v=>id=v),button('Reserve bench',()=>{const slot=lead(byId.get(id));if(!slot)return;const pay=R.price(byId.get(id))*2;state.forcing={id:slot,day:state.day+2,pay};state.owned[slot].ready=state.day+3;fx.cue('plant');refresh('Bulb batch scheduled.')})))}else forcing.append(el('small','Collect a true bulb in your active set and let it establish first.'))}
  board.append(forcing);
 }
 board.append(group('actions',button('Propagation hut',hut),button('Next day →',day)));return;
 }
 board.append(mapPanel());
 const next=zoneTerms(state.zones), total=R.count(state);const progress=el('progress','','progress');progress.max=plants.length;progress.value=total;
 board.append(group('panel',el('h3','Property ledger'),button('Titles and awards',profileBook),trophies(),el('p',state.honors.filter(n=>H.honors.some(h=>h[0]===n&&h[3]==='Award')).join(' · ')),el('small',state.title+' · Level '+H.level(state)),el('p',total+' / '+plants.length+' discovered · '+occupants().length+' planted'),progress));
 if(next)board.append(group('panel',el('h3','Expand to the '+next[0].toLowerCase()),el('p',next[1]+' more spaces · requires '+next[3]+' collected plants.'),button('Open for '+next[2]+' coins',()=>{if(openZone()){gardenView='Plot';zone=state.area=state.zones-1;plotPage=0;H.earn(state,12);fx.cue('win');cheer(next[0]+' opened',next[1]+' new spaces');refresh('New grounds opened.')}},'',state.coins<next[2]||total<next[3])));
 if(state.zones>3&&state.glass<3){const cost=160*(state.glass+1);board.append(group('panel',el('h3','Glasshouse improvements'),el('p','Each level improves glasshouse cuttings. Level one also opens year-round catalog orders.'),button('Upgrade to level '+(state.glass+1)+' · '+cost+' coins',()=>{if(state.coins>=cost){state.coins-=cost;state.glass++;fx.cue('level');refresh('Glasshouse upgraded.')}},'',state.coins<cost)))}

}
function market(){
 board.append(group('hero',el('h1','Farmers’ market'),marketTab==='Stall'?button('Sales ledger',receiptBook):button('Next day →',day)),sections(['Stall','Seed exchange'],marketTab,v=>marketTab=v));
 const pool=eligible();if(marketTab==='Stall'){salesFloor(pool);return}const stock=R.market(pool,state);board.append(el('p','Today’s seasonal stock. Tap a plant to see its field marks and bring it home.','intro'));
 const held=heldIds();
 if(stock.length)board.append(group('grid',...stock.map(p=>plantCard(p,(state.wishes.includes(p.id)?'★ Requested · ':'')+(held.has(p.id)?'In your garden':'◈ '+R.price(p))))));
 else board.append(el('p','This set has no seasonal stock today. Advance the season or use an upgraded glasshouse.','panel'));
 const requests=[...pool].sort((a,b)=>R.seedOf(state.day+'order'+a.id)-R.seedOf(state.day+'order'+b.id));
 const wanted=state.wishes.map(id=>byId.get(id)).filter(p=>p&&pool.some(q=>q.id===p.id));
 if(wanted.length)board.append(group('panel',el('h3','Customer wish list'),el('p','Visitors left asking for these. A perfect sale of one pays a 5-coin wish bonus.','hint'),group('actions',...wanted.map(p=>button(p.n+(held.has(p.id)?' ✓':''),()=>specimen(p))))));
 const available=requests.filter(p=>held.has(p.id));const requestsToday=[...available.slice(0,1),...requests.filter(p=>p!==available[0]).slice(0,2)];
 board.append(el('h2','Florist commissions'),el('p','Supply a nursery cutting for a premium. One order per plant each day.','intro'));
 for(const p of requestsToday){const copies=slotsOf(p.id).map(slot=>state.owned[slot]),done=state.orders.includes(p.id),x=copies.find(c=>H.productive(p,c,state))||copies[0];const pay=Math.round((R.price(p)*.5+5)*trade());
 board.append(group('panel entry',icon(p,false,36),el('strong',p.n),button(done?'Delivered':!x?'Collect first':!H.productive(p,x,state)?'Growing':'Supply · +'+pay,()=>{if(!H.productive(p,x,state)||state.orders.includes(p.id))return;x.ready=state.day+3;state.orders.push(p.id);state.coins+=pay;H.earn(state,4);fx.cue('sell');refresh('Order filled for '+pay+' coins.')},'',done||!H.productive(p,x,state))))}
}
const mastery=id=>{const n=state.studied[id]||0;return n>=6?3:n>=3?2:n>=1?1:0};
const stars=id=>'★'.repeat(mastery(id))+'☆'.repeat(3-mastery(id));
function specimen(p){
 if(!p.slot&&!state.owned[p.id]){const spare=slotsOf(p.id)[0];if(spare)p={...p,slot:spare}}
 const x=bed(p),inSet=eligible().some(q=>q.id===p.id);
 const thumbs=group('thumbs',...['Side','Overhead'].map((v,i)=>{const f=el('figure');f.append(icon(p,!!i,86,x?H.stage(p,x,state):'Mature',R.daySeason(state.day)),el('figcaption',v));return f}));
 const study=el('p',stars(p.id)+' Study mastery · '+(state.studied[p.id]||0)+' correct quiz '+((state.studied[p.id]||0)===1?'answer':'answers')+(state.mistakes.includes(p.id)?' · on your review list':''),'hint mastery');study.setAttribute('aria-label','Study mastery '+mastery(p.id)+' of 3 stars');
 const parts=[el('i',p.s),thumbs,el('p',p.clue),study];
 if(p.listed)parts.push(el('small','Named “'+p.n+'” on this contest list; also known as '+p.listed+'.'));
 if(p.aka)parts.push(el('small',p.aka,'aka'));const notes=[el('p',R.formNames[p.form]+' · '+R.layer(p)+' layer · '+R.role(p)+' studio role.','hint')];
 notes.push(group('chips',...H.profile(p).tags.map(t=>el('span',t,'tag'))));if(x)parts.push(packing(p));
 const stages=el('details');stages.append(el('summary','Growth and decline'));
 const strip=group('lifeStrip');for(const phase of ['Sprout','Young','Mature','Wilting','Dying','Spent']){const fig=el('figure');fig.append(icon(p,false,42,phase,R.daySeason(state.day)),el('figcaption',phase));strip.append(fig)}stages.append(strip);notes.push(stages);
 if(R.storageOrgans[p.id])notes.push(el('p','Storage organ · '+R.storageOrgans[p.id]+'. '+R.organTip[R.storageOrgans[p.id]],'hint'));
 notes.push(el('small',R.supplyNames[R.nurseryTier(p)]+' · Catalog '+p.id+' · Market season: '+R.seasons[R.offerSeason(p)]));
 const members=archives.filter(s=>s.ids.includes(p.id));const src=document.createElement('details');src.append(el('summary','Competition references ('+members.length+')'));
 for(const a of members){const line=el('p');line.append(anchor(setName(a),a.url));src.append(line)}notes.push(src);const care=el('details');care.append(el('summary','Growing conditions in the game'),el('p','The property uses a six-day temperate season. Frost, seed ripening and rooting times run on the game calendar.'),anchor('Extension guide to indoor light ↗','https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/lighting-for-indoor-plants'));notes.push(care,anchor('Compare specimen photographs ↗','https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search='+encodeURIComponent(p.s)));
 const spaces=R.zones.slice(0,state.zones).flatMap(([name],i)=>R.space(state,i)?[[i,name]]:[]);let target=Number((spaces.find(([i])=>i===zone)||spaces[0]||[-1])[0]);
 if(x){parts.push(el('p','Growing in '+R.zones[x.zone][0]+'.'));
 const slot=p.slot||p.id,neighbors=occupants().filter(q=>bed(q).zone===x.zone).sort((a,b)=>(bed(a).display||0)-(bed(b).display||0));
 if(neighbors.length>1){const at=neighbors.findIndex(q=>q.slot===slot);let position=at;
 parts.push(group('actions',select('Display position',neighbors.map((q,i)=>[i,'Place '+(i+1)+' · '+q.n]),at,v=>position=Number(v)),button('Place here',()=>{neighbors.splice(position,0,...neighbors.splice(at,1));neighbors.forEach((q,i)=>bed(q).display=i+1);zone=state.area=x.zone;plotPage=Math.floor(position/12);dialog.close();refresh(p.n+' moved to place '+(position+1)+'.')})));}
 const dest=spaces.filter(([i])=>i!==x.zone);
 if(dest.length){target=dest[0][0];parts.push(group('actions',select('Move to another area',dest,target,v=>target=Number(v)),button('Move plant',()=>{if(R.space(state,target)){x.zone=target;delete x.display;fx.cue('tap');dialog.close();refresh('Moved to '+R.zones[target][0]+'.')}})))}}
 else if(inSet){
 const stocked=R.market(eligible(),state).some(v=>v.id===p.id),sale=R.offerSeason(p)===R.daySeason(state.day)||state.glass>0;
 const fee=R.price(p)+(stocked?0:12);
 if(spaces.length)parts.push(select('Plant in',spaces,target,v=>target=Number(v)));
 parts.push(button(!spaces.length?'Expand your property first':!sale?'Available in '+R.seasons[R.offerSeason(p)]:state.coins<fee?'Need '+fee+' coins':(stocked?'Acquire':'Special order')+' · '+fee+' coins',()=>{
 const first=!state.discovered[p.id];if(R.acquire(state,p,target,fee)){Object.assign(state.owned[p.id],{age:0,health:100,watered:state.day,seedDay:state.day+5});if(first)H.earn(state,5);tourMark('buy');fx.cue('plant');dialog.close();refresh(p.n+' planted!'+(first?' New discovery · +5 points.':''))}
 },'primary',!spaces.length||!sale||state.coins<fee));}
 modal(p.n,...parts,fold('Field notes and references',...notes));
}
let guideView='Plants',idList='all',idTerm='',idPage=0;
function itemCard(x){
 const rows=[itemIcon(x,112),el('p',x.clue)];
 if(x.unchecked)rows.push(el('small',uncheckedLabel,'setNote'));
 if(x.latin)rows.push(el('i',x.latin));
 if(x.use)rows.push(el('p','Use · '+x.use));
 if(x.cause)rows.push(el('p',(x.category==='beneficial'?'Role · ':'Cause · ')+x.cause+'.'));
 if(x.manage)rows.push(el('p',(x.category==='beneficial'?'Why it matters · ':'Management · ')+x.manage));
 if(x.mouth)rows.push(el('p','Mouthparts · '+x.mouth+' · Economic impact · '+x.impact));
 if(x.note)rows.push(el('p',x.note,'hint'));
 const list=idLists.find(l=>l.items.includes(x));rows.push(el('small',x.event+' · '+x.list+' · list number '+x.num),el('small','Name and number from the '+list.source+'. The description is a study note written for this game.'),anchor(x.event+' event page ↗',list.url));
 modal(x.name,...rows);
}
function idGuide(){
 board.append(el('p',idItems.length+' identification items from the national Floriculture, Nursery/Landscape, Forestry and Agronomy lists: tools and supplies, pests, diseases, disorders, weeds, crops, insects and forest products. Practice them at the Showground under the ID stations.','intro'));
 const input=el('input','','grow');input.type='search';input.placeholder='Search items';input.setAttribute('aria-label','Search identification items');input.value=idTerm;
 const result=el('div');function results(){
  const q=idTerm.trim().toLowerCase(),list=idItems.filter(x=>(idList==='all'||x.id.startsWith(idList))&&(!q||[x.name,x.clue,x.latin||'',x.cause||'',categoryNames[x.category]].join(' ').toLowerCase().includes(q)));
  idPage=Math.max(0,Math.min(idPage,Math.ceil(list.length/18)-1));
  const prev=button('← Previous',()=>{idPage--;results()},'',idPage===0),next=button('Next →',()=>{idPage++;results()},'',(idPage+1)*18>=list.length);
  result.replaceChildren(el('p',list.length+' items','hint'),group('grid',...list.slice(idPage*18,idPage*18+18).map(x=>{const b=button('',()=>itemCard(x),'card plant idCard');b.append(itemIcon(x,76),el('strong',x.name),el('small',x.event+' · '+categoryNames[x.category]));return b})),group('row',prev,el('small',(idPage+1)+' / '+Math.max(1,Math.ceil(list.length/18))),next));
 }
 input.oninput=()=>{idTerm=input.value;idPage=0;results()};
 board.append(group('row',input,select('Identification list',[['all','All lists'],...idLists.map(l=>[l.code+'-'+l.category+'-',l.event+' · '+l.title+' ('+l.items.length+')'])],idList,v=>{idList=v;idPage=0;results()})),result);results();
}
function guide(){
 if(guideView==='ID items'){board.append(group('hero',el('h1','Field guide'),studyPicker()),sections(['Plants','ID items'],guideView,v=>guideView=v));idGuide();return}
 const pool=eligible();board.append(group('hero',el('h1','Field guide'),studyPicker()),sections(['Plants','ID items'],guideView,v=>guideView=v),el('p',pool.filter(p=>state.discovered[p.id]).length+' of '+pool.length+' discovered in this set · '+pool.filter(p=>mastery(p.id)===3).length+' mastered ★★★. Inspect a specimen to study it or place a seasonal order. Stars fill as you answer quiz questions about a plant.','intro'));
 if(current()?.note)board.append(el('p','⚠ '+current().note,'setNote'));
 const held=heldIds(),weakness=p=>(state.mistakes.includes(p.id)?-1:0)+(state.studied[p.id]||0);
 const input=el('input','','grow');input.type='search';input.placeholder='Search plants or catalog codes';input.setAttribute('aria-label','Search field guide');input.value=term;
 const result=el('div');function results(){
 const list=pool.filter(p=>matches(p,term)&&(filter==='All'||(filter==='Collected'?!!state.discovered[p.id]:filter==='Uncollected'?!state.discovered[p.id]:filter==='Review'?state.mistakes.includes(p.id):filter==='Weakest'?mastery(p.id)<3:p.ref.some(r=>r[0]===filter)))).sort((a,b)=>(filter==='Weakest'?weakness(a)-weakness(b):0)||a.n.localeCompare(b.n));
 page=Math.max(0,Math.min(page,Math.ceil(list.length/16)-1));const prev=button('← Previous',()=>{page--;results()},'',page===0),next=button('Next →',()=>{page++;results()},'',(page+1)*16>=list.length);
 result.replaceChildren(el('p',list.length+' matches','hint'),group('grid',...list.slice(page*16,page*16+16).map(p=>plantCard(p,stars(p.id)+' '+(held.has(p.id)?'✓ Growing · ':state.discovered[p.id]?'✓ Discovered · ':'')+p.s))),group('row',prev,el('small',(page+1)+' / '+Math.max(1,Math.ceil(list.length/16))),next));}
 input.oninput=()=>{term=input.value;page=0;results()};board.append(group('row',input,select('Field guide filter',[...['All','Collected','Uncollected','Review'].map(x=>[x,x]),['Weakest','Weakest first'],...Object.entries(R.tracks)],filter,v=>{filter=v;page=0;results()})),result);results();
}
// Quiz prizes pay in full for the first rounds of each game day, then taper. Points and study progress never taper.
const quizFull=2,quizCoin=3,quizPerfect=6;
const quizDay=()=>state.quizDay?.day===state.day?state.quizDay:(state.quizDay={day:state.day,rounds:0});
const quizScale=n=>n<quizFull?1:[.4,.2][n-quizFull]??.1;
const streakBonus=n=>Math.min(2,Math.floor(n/4));
// Spaced repetition: missed plants first, then the least-practised ones.
// Bowl and event rounds: draw a larger candidate deck, then favour weak plants and questions (or stations) missed before.
function drill(deal,limit){
 const seen=new Set(),deck=[];for(let i=0;i<3;i++)for(const q of deal()){const id=q.key||q.prompt;if(!seen.has(id)){seen.add(id);deck.push(q)}}
 const missed=new Set((state.bowlMisses||[]).map(q=>q.key)),recent=state.bowlRecent||[],cards=state.cardStats||{},stations=state.stationStats||{};
 const weight=q=>{
  const st=stations[q.station],slip=st&&st.n>=3?st.m/st.n:0;let w;
  if(q.id&&!q.math)w=1+(state.mistakes.includes(q.id)?3:0)+2/(1+(state.studied[q.id]||0));
  else{const c=cards[q.key];w=1+(c?3*c.m/c.n:.8)+(missed.has(q.key)?2:0)}
  return (w+2*slip)*(recent.includes(q.key)?.35:1);
 };
 const out=[];while(out.length<limit&&deck.length){const weights=deck.map(weight);let roll=Math.random()*weights.reduce((a,b)=>a+b,0),i=0;while(i<deck.length-1&&(roll-=weights[i])>0)i++;out.push(...deck.splice(i,1))}
 return out;
}
function weakPlants(pool){const rank=p=>state.studied[p.id]||0,least=R.mix(pool).sort((a,b)=>rank(a)-rank(b)).slice(0,Math.max(6,Math.ceil(pool.length/8))).map(p=>p.id);return [...new Set([...state.mistakes,...least])]}
function record(name,score,prize,points=Math.ceil(prize/4)){
 const label=R.grade(score);H.earn(state,points);state.coins+=prize;state.best[name]=Math.max(state.best[name]||0,score);
 state.wins.unshift({day:state.day,name,score,label,prize});state.wins=state.wins.slice(0,24);
}
function shows(){
 if(state.session){quizRound();return}
 board.append(el('h1','Showground'),sections(['Knowledge bowl','Exhibits','Ribbons'],showView,v=>showView=v));
 if(showView==='Knowledge bowl'){
 const pool=eligible(), ids=new Set(pool.map(p=>p.id));
 const selected=events.find(e=>e.name===state.bowlEvent), overview='All event skills';
 const panel=group('panel',studyPicker());
 const chooser=select('Competition',[['Open bowl','Open bowl · all subjects'],...events.map(e=>[e.name,e.name+' · '+e.region])],selected?.name||'Open bowl',v=>{state.bowlEvent=v;state.bowlFocus=null;refresh()});
 panel.append(el('strong','Competition'),chooser);
 const missed=(state.bowlMisses||[]).filter(q=>(!q.id||ids.has(q.id))&&(!selected||q.event===selected.name));
 let choices;
 if(selected){
  const skills=eventSkills(selected,pool);
  panel.append(el('p',skills.join(' · ')),anchor(selected.region+' event guide ↗',selected.url));
  choices=[overview,...skills];
 }else{
  panel.append(el('p','Enter a competition above to train for its specific events, or play a mixed round here.'));
  choices=[mixed,...stations.filter(t=>t!=='Field notebook'||pool.length>1),...R.topics.filter(t=>R.quiz(pool,t).length)];
 }
 if(missed.length||(!selected&&pool.some(p=>state.mistakes.includes(p.id))))choices.push('Review misses');
 let topic=choices.includes(state.bowlFocus)?state.bowlFocus:choices[0],length=state.bowlLength||7;
 const start=()=>{
  let qs;
  if(topic==='Review misses'){
   qs=R.mix(missed).map(q=>({...q,options:R.mix(q.options)}));
   const legacy=selected?[]:pool.filter(p=>state.mistakes.includes(p.id)&&!qs.some(q=>q.id===p.id));
   qs=qs.concat(R.quiz(legacy,'Field marks')).slice(0,length);
  }else if(selected){
   qs=drill(()=>eventRound(selected,pool,topic,36,state.bowlRecent),length);
  }else if(topic===mixed||stations.includes(topic)){
   qs=drill(()=>bowlRound(pool,topic,36,state.bowlRecent),length);
  }else qs=R.quiz(pool,topic,weakPlants(pool),Math.random,length).slice(0,length);
  if(!qs.length){message('Choose another station for this study set.');return}
  qs=qs.map(q=>({...q,typed:q.typed||q.options.length===1}));
  state.bowlRecent=[...(state.bowlRecent||[]),...qs.map(q=>q.key).filter(Boolean)].slice(-24);
  state.session={topic:selected?selected.name+' · '+topic:topic,qs,i:0,hits:0,answered:false,results:[]};refresh();
 };
 panel.append(el('strong',selected?'Practice focus':'Quiz topic'),group('actions',select('Quiz topic',choices.map(t=>[t,t]),topic,v=>{topic=v;state.bowlFocus=v;save()}),select('Round length',[[4,'Quick · up to 4'],[7,'Standard · up to 7'],[12,'Tournament · up to 12']],length,v=>{length=Number(v);state.bowlLength=length;save()}),button(selected?'Enter competition':'Enter quiz',start,'primary')),el('small',quizCoin+' coins per correct answer · +1 for every 4 in a row (up to +2) · '+quizPerfect+' extra for a perfect multi-question round. Field notebook and identification use your study set.'));
 const played=quizDay().rounds,left=Math.max(0,quizFull-played),pay=group('panel quizPay',el('strong',left?left+' of '+quizFull+' full-prize rounds left today':'Full-prize rounds used today · next round pays '+Math.round(100*quizScale(played))+'%'),el('p','Coin prizes taper after '+quizFull+' rounds each game day (40%, 20%, then 10%). Points, ribbons and study stars are always awarded in full.','hint'),el('small','Answer streak ×'+state.answerStreak+(streakBonus(state.answerStreak)?' · +'+streakBonus(state.answerStreak)+' coins per correct answer':' · four in a row starts a coin bonus')));
 pay.setAttribute('aria-label','Quiz prize allowance');board.append(panel,pay);
 return;
 }
if(showView==='Exhibits'){
 board.append(el('p','The judges post a fresh brief for each show every morning. Scores stay sealed until you submit.','intro'));
 R.designs.forEach((d,i)=>{const paid=state.showPrizes?.day===state.day?state.showPrizes[i]||0:0;board.append(group('panel',el('h3',d.name),el('p',d.brief),el('p','Today’s brief · '+showBrief(i).map(c=>c[0]).join(' · '),'summary'),el('small',paid?'Best prize banked today · '+paid+' coins. Only an improved entry pays more.':'No entry yet today.'),button('Stage exhibit',()=>design(i))))});
 return;
 }
 const bests=Object.entries(state.best).sort((a,b)=>b[1]-a[1]);
 if(bests.length)board.append(group('panel',el('h3','Personal bests'),...bests.slice(0,12).map(([name,score])=>group('entry',el('strong',name),el('small',R.grade(score)+' · '+score+'/100'))),...(bests.length>12?[el('small','+'+(bests.length-12)+' more events')]:[])));
 if(!state.wins.length)board.append(el('p','Enter a competition to earn your first ribbon.','panel'));
 if(state.wins.length){for(const w of state.wins.slice(0,8)){const entry=group('panel',el('p','Day '+w.day+' · '+w.label+' · '+w.name+' · '+w.score+'/100 · +'+w.prize+' coins'));if(w.exhibit)entry.append(button('View exhibit',()=>{const c=el('canvas','','scene'),e=w.exhibit;exhibit(c,e.ids.map(id=>byId.get(id)),e.type,e.style,e.shifts);modal(w.name,c,el('p',w.label+' · '+w.score+'/100'))}));board.append(entry)}}

}
function quizRound(){
 const round=state.session,q=round.qs[round.i],p=byId.get(q.id);
 board.append(el('p',round.topic+' · '+(round.i+1)+' / '+round.qs.length+(state.answerStreak>1?' · streak ×'+state.answerStreak:''),'pill'),el('small',q.station||''),el('h1',q.prompt));const panel=group('panel');
 // Canvas alt text does not reveal the answer to a name-identification round.
 const card=q.item&&itemById.get(q.item);
 if(p||card){const illustration=p?icon(p,false,88):itemIcon(card,128);illustration.setAttribute('aria-label','Illustrated practice specimen');if(!round.answered)illustration.classList.add('flipIn');panel.append(illustration)}
 function answer(value){if(round.answered)return;const normalize=s=>s.trim().toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'');const correct=q.numeric?value.trim()!==''&&Number(value.replace(/,/g,''))===Number(q.answer):normalize(value)===normalize(q.answer);round.answered=true;round.correct=correct;
 if(correct){round.hits++;state.answerStreak++;round.pay=(round.pay??(round.hits-1)*quizCoin)+quizCoin+streakBonus(state.answerStreak);bump('answers');fx.cue('good',1+Math.min(.5,state.answerStreak*.04))}else{state.answerStreak=0;fx.cue('bad')}
 (round.results??=[]).push({station:q.station||round.topic,correct});
 // Miss history per station and per plant-free question steers later rounds.
 const tally=(book,id)=>{if(!id)return;const row=book[id]??={n:0,m:0};row.n++;if(!correct)row.m++};
 tally(state.stationStats??={},q.station||round.topic);if(q.key&&!(q.id&&!q.math)){tally(state.cardStats??={},q.key);const ids=Object.keys(state.cardStats);if(ids.length>400)delete state.cardStats[ids[0]]}
 if(q.key){state.bowlMisses=(state.bowlMisses||[]).filter(card=>card.key!==q.key||card.event!==q.event);if(!correct)state.bowlMisses.push(q)}
 if(correct&&p&&!q.math){state.studied[p.id]=(state.studied[p.id]||0)+1;state.mistakes=state.mistakes.filter(id=>id!==p.id)}
 else if(!correct&&p&&!q.math&&!state.mistakes.includes(p.id))state.mistakes.push(p.id);refresh()}
 if(round.answered){panel.append(el('strong',round.correct?'Correct!':'Answer: '+q.answer,round.correct?'stamp':'miss'),el('p',q.why),button(round.i+1===round.qs.length?'Collect result':'Next question →',()=>{
 if(++round.i<round.qs.length){round.answered=false;refresh();return}
 const score=Math.round(100*round.hits/round.qs.length),flawless=round.hits===round.qs.length&&round.hits>1,full=(round.pay??round.hits*quizCoin)+(flawless?quizPerfect:0),played=quizDay().rounds,scale=quizScale(played),prize=round.hits?Math.max(1,Math.round(full*scale)):0;
 quizDay().rounds++;record(round.topic,score,prize,Math.ceil(full/4));state.session=null;fx.cue(score>=90?'win':score>=50?'coin':'lose');refresh();const left=Math.max(0,quizFull-quizDay().rounds);
 modal(R.grade(score)+' ribbon',el('p',round.hits+' / '+round.qs.length+' correct · '+score+' points'),el('strong','Prize: '+prize+' coins'+(scale<1?' ('+Math.round(100*scale)+'% of '+full+')':'')),el('p',(scale<1?'Today’s full-prize rounds are used, so coin prizes taper. ':'')+(left?left+' full-prize '+(left===1?'round':'rounds')+' left today.':'Next round today pays '+Math.round(100*quizScale(quizDay().rounds))+'%. A new day restores full prizes.')+' Study points earned in full: +'+Math.ceil(full/4)+'.','hint'),...Array.from(new Set(round.results?.map(r=>r.station))).map(station=>{const rows=round.results.filter(r=>r.station===station);return el('p',station+' · '+rows.filter(r=>r.correct).length+' / '+rows.length)}),el('small','Choose Review misses to revisit missed questions.'))
 },'primary'))}
 else if(q.typed){const input=el('input');input.placeholder=q.numeric?'Enter a number':'Type your answer';if(q.numeric)input.inputMode='numeric';input.onkeydown=e=>{if(e.key==='Enter')answer(input.value)};input.setAttribute('aria-label','Your answer');panel.append(input,button('Check answer',()=>answer(input.value)))}
 else panel.append(group('choices',...q.options.map(opt=>button(opt,()=>answer(opt)))));
 board.append(panel,button('Leave round',()=>{state.session=null;refresh('Round ended.')}));
}
// --- Exhibits: a rotating daily brief and sealed scores ---------------------------
function showBrief(type){
 const rng=seeded(R.seedOf('brief/'+state.day+'/'+type)),season=R.daySeason(state.day),hues=['red','pink','ivory','gold','purple','blue'];
 const want=R.pick(hues,rng),avoid=R.pick(['green','red','pink','ivory','gold'].filter(c=>c!==want),rng);
 const forms=type===0?['spike','daisy','cup','spray','cloud','globe','bulb']:type===1?['tree','shrub','conifer','grass','leaf','vine']:['tree','conifer','shrub','fern','leaf'],tired=R.pick(forms,rng);
 const clauses=[
  ['Feature a '+want+' specimen',ps=>ps.some(p=>p.color===want)],
  ['No '+avoid+' specimens',ps=>ps.every(p=>p.color!==avoid)],
  [season<3?'Include a '+R.seasons[season].toLowerCase()+' bloomer':'Include foliage texture for winter',ps=>ps.some(p=>season<3?H.profile(p).bloom===season:H.profile(p).tags.includes('Foliage texture'))],
  ['Banned this round: '+R.formNames[tired].toLowerCase()+' entries',ps=>ps.every(p=>p.form!==tired)],
  ['Include limited or rare stock',ps=>ps.some(p=>R.nurseryTier(p)>0)],
  ['Show three different colours',ps=>new Set(ps.map(p=>p.color)).size===3]
 ];
 return R.mix(clauses,rng).slice(0,2);
}
// Plant roles 48, variety 20, arrangement 12, daily brief 20, plus the judges' mood. Stock staging earns no arrangement points.
function judgeEntry(type,picks,style,shifts){
 const rows=R.judgeStaging(type,picks,style,shifts).map(([label,n])=>[label,Math.round(n*.8)]),untouched=shifts.every(([x,y])=>!x&&!y);
 if(untouched)rows.splice(-2,2,['Staging left exactly as delivered',0]);
 for(const [label,test] of showBrief(type))rows.push(['Brief · '+label,test(picks)?10:0]);
 rows.push(['Judges’ impression',R.seedOf(['mood',state.day,type,style,...picks.map(p=>p.id),...shifts.flat()].join('/'))%5-3]);
 return {rows,score:Math.max(0,Math.min(100,rows.reduce((n,r)=>n+r[1],0))),untouched};
}
function design(type){
 const exhibitors=new Set(occupants().filter(p=>['Mature','In bloom'].includes(H.stage(p,bed(p),state))).map(p=>p.id));
 const d=R.designs[type],pool=eligible().filter(p=>exhibitors.has(p.id)).sort((a,b)=>a.n.localeCompare(b.n));
 if(!pool.length){modal(d.name,el('p','Grow a healthy mature plant from this set to enter an exhibit.'));return}
 let style=0,adjust=0,drag=null;
 const shifts=[[0,0],[0,0],[0,0]],picks=d.slots.map((_,i)=>pool[i%pool.length]),preview=el('canvas','','scene studioCanvas'),tip=el('p','','hint');
 const redraw=()=>{exhibit(preview,picks,type,style,shifts);const base=R.judgeStaging(type,picks,style,shifts),fit=base.slice(0,3).filter(r=>r[1]>0).length,room=base[5][1],untouched=shifts.every(([x,y])=>!x&&!y),met=showBrief(type).filter(c=>c[1](picks)).length;
  // Scores stay sealed until judging; the steward only offers impressions.
  tip.textContent='Steward’s whispers · '+['No specimen suits its place','Two specimens look out of place','One specimen looks out of place','Every specimen suits its place'][fit]+' · '+(untouched?'the staging is still as delivered — move a specimen to make it yours':(room>=7?'room to breathe':room>=4?'a little tight':'crowded')+(base[6][1]?', and the silhouette reads well':', but the silhouette falls flat'))+' · '+['the brief is unanswered','the brief is half answered','the brief is answered'][met]+'.'};
 function move(i,x,y){shifts[i]=[Math.max(-50,Math.min(50,x)),Math.max(-25,Math.min(25,y))];redraw()}
 function pointer(e){const b=preview.getBoundingClientRect();return [(e.clientX-b.left)*280/b.width,(e.clientY-b.top)*133/b.height]}
 const position=select('Position this specimen',d.slots.map((n,i)=>[i,n]),adjust,v=>adjust=Number(v));
 preview.onpointerdown=e=>{const [x,y]=pointer(e),pts=R.exhibitPositions(type,style,shifts),dist=pts.map(([u,v])=>Math.hypot(x-u,y-v));const i=dist.indexOf(Math.min(...dist));if(dist[i]>32)return;adjust=i;position.value=i;drag={x,y,start:[...shifts[i]]};preview.setPointerCapture(e.pointerId)};
 preview.onpointermove=e=>{if(!drag)return;const [x,y]=pointer(e);move(adjust,Math.round(drag.start[0]+x-drag.x),Math.round(drag.start[1]+y-drag.y))};
 preview.onpointerup=preview.onpointercancel=()=>{drag=null};redraw();
 const controls=d.slots.map((slot,i)=>{const label=el('label',slot);label.append(select(slot,pool.map(p=>[p.id,p.n]),picks[i].id,id=>{picks[i]=byId.get(id);redraw()}));return label});
 const adjuster=group('row',position);
 for(const [text,dx,dy] of [['←',-5,0],['→',5,0],['↑',0,-4],['↓',0,4]]){
  const b=button(text,()=>{const pos=shifts[adjust];move(adjust,pos[0]+dx,pos[1]+dy)});b.setAttribute('aria-label','Move specimen '+({'←':'left','→':'right','↑':'up','↓':'down'}[text]));adjuster.append(b);
 }
 modal(d.name,el('p',d.brief),el('p','Today’s brief · '+showBrief(type).map(c=>c[0]).join(' · '),'summary'),el('small','Choose your specimens, then drag them on the stage or use the arrows. Plant roles earn up to 48 points, variety 20, arrangement 12 and the daily brief 20. The score is sealed until you submit.'),preview,tip,select('Exhibit composition',(type===0?['Fan bouquet','Garden crescent','Low centerpiece']:['Sweep left','Reverse border','Island bed']).map((x,i)=>[i,x]),style,v=>{style=Number(v);redraw()}),adjuster,...controls,button('Submit to judges',()=>{
 const {rows:scores,score}=judgeEntry(type,picks,style,shifts);state.showPrizes??={};if(state.showPrizes.day!==state.day)state.showPrizes={day:state.day};
 const value=Math.floor(score*.65),old=state.showPrizes[type]||0,prize=Math.max(0,value-old);state.showPrizes[type]=Math.max(value,old);
 preview.onpointerdown=preview.onpointermove=preview.onpointerup=preview.onpointercancel=null;record(d.name,score,prize);state.wins[0].exhibit={type,style,shifts,ids:picks.map(p=>p.id)};bump('shows');fx.cue(score>=90?'win':score>=50?'good':'lose');if(score>=90)cheer('Gold ribbon!',d.name+' · '+score+'/100');refresh();modal(R.grade(score)+' · '+score+'/100',el('strong',d.name),preview,...scores.map(([label,n])=>el('p',label+' · '+n+' points')),el('p','Prize paid: '+prize+' coins.'),button('Restage exhibit',()=>design(type)))
 },'primary'));
}
render();badge();
// Overhead art and maps arrive on first use; only the garden page shows them.
const whenClosed=show=>{if($('dialog').open)$('dialog').addEventListener('close',show,{once:true});else show()};
onArt(()=>whenClosed(()=>{if(tab==='Garden'||document.querySelector('.trailAtlas'))render()}));
loadPaintings().then(ok=>{if(!ok)return;document.body.classList.add('painted');whenClosed(render)});
if('serviceWorker' in navigator){
 const root=new URL('../../',location.href);
 const expected=new URL(document.baseURI).pathname.match(/\/releases\/([a-f0-9]{40})\//)?.[1]||'development';
 async function checkCache(){
  const reg=await navigator.serviceWorker.ready;if(!reg.active)return;
  const channel=new MessageChannel();const timeout=setTimeout(()=>channel.port1.close(),3000);
  channel.port1.onmessage=({data})=>{if(data===expected)$('offline').textContent='Ready offline';clearTimeout(timeout);channel.port1.close()};
  reg.active.postMessage('garden-installed-version',[channel.port2]);
 }
 navigator.serviceWorker.addEventListener('controllerchange',checkCache);
 navigator.serviceWorker.register(new URL('plant-offline.js',root),{scope:root.pathname,updateViaCache:'none'}).then(checkCache).catch(()=>$('offline').textContent='Offline installation unavailable');
}else $('offline').textContent='Offline installation unavailable';
