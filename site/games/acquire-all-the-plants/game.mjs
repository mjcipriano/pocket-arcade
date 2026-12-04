import {events,eventSkills,eventRound} from './competitions.mjs';
import {bowlRound, mixed, stations} from './bowl.mjs';
import * as F from './expeditions.mjs';
import {backupText,readBackup} from './backup.mjs';
import * as R from './rules.mjs';
import * as H from './husbandry.mjs';
import {icon,landscape,estate,mapLocations,trailMap,awardShelf,workbench,exhibit} from './art.mjs';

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
 box.value=value;box.onchange=()=>onchange(box.value);return box;
}
function anchor(label,url){const a=el('a',label);a.href=url;a.target='_blank';a.rel='noopener';return a}
function message(text){$('notice').textContent=text;clearTimeout(message.timer);message.timer=setTimeout(()=>$('notice').textContent='',3600)}
function modal(title,...nodes){
 dialog.replaceChildren(group('hero',el('h2',title),button('Close',()=>dialog.close())),...nodes);
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
const [plants,archives]=await Promise.all(['catalog','sets'].map(async name=>{
 const res=await fetch(name+'.json');if(!res.ok)throw Error('Could not open '+name);return res.json();
})).catch(()=>{board.textContent='The plant files could not be opened. Reconnect and refresh to install the garden.';throw Error('Catalog unavailable')});
const byId=new Map(plants.map(p=>[p.id,p]));
const key='pocket-arcade:acquire-all-the-plants:v1';
let state=R.fresh();try{const data=JSON.parse(localStorage.getItem(key));if(data?.v===1)state={...state,...data}}catch{}
state.custom??=[];state.active??='all';
H.initialize(state);
let gardenView='Plot',showView='Knowledge bowl',trailView='Trails';
let plotPage=0,marketTab='Stall';
let tab=state.expeditions?.trip?'Expeditions':state.session?'Shows':'Garden',zone=Math.min(state.area,state.zones-1),top=false,page=0,term='',filter='All';
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{message('Your browser could not save this garden. Keep this tab open.')}}
const setName=a=>[a.name,a.division,a.years].filter(Boolean).join(' · ');
const sets=()=>[...archives,...state.custom];
const current=()=>sets().find(a=>a.id===state.active);
const eligible=()=>{const a=current();return a?a.ids.map(id=>byId.get(id)).filter(Boolean):plants};
const owned=()=>plants.filter(p=>state.owned[p.id]);
const occupants=()=>Object.keys(state.owned).map(slot=>({...byId.get(slot.split('~')[0]),slot}));
const bed=p=>state.owned[p.slot||p.id];
const matches=(p,q)=>[p.n,p.s,p.id,...p.ref].join(' ').toLowerCase().includes(q.trim().toLowerCase());
let knownLevel=H.level(state);
function refresh(msg){const current=H.level(state);if(current>knownLevel){msg=(msg?msg+' · ':'')+'Garden society level '+current+'!';knownLevel=current}save();render();if(msg)message(msg)}
function day(){H.advance(state,byId);refresh('A new market day begins.')}
function render(){
 const season=R.seasons[R.daySeason(state.day)];
 $('season').textContent=season+' · Y'+(1+Math.floor((state.day-1)/24))+' · Day '+state.day;
 $('wallet').textContent='◈ '+state.coins.toLocaleString()+' coins';
 $('rank').textContent='Lv '+H.level(state)+' · '+state.points+' pts';$('rank').onclick=profileBook;
 const destinations=[['Garden','Garden','M3 12 12 4l9 8 M6 10v10h12V10 M10 20v-6h4v6'],['Market','Market','M3 10l2-6h14l2 6z M5 10v10h14V10 M9 20v-6h6v6 M9 4l-1 6m7-6 1 6'],['Field guide','Guide','M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14'],['Shows','Shows','M8 3h8v4c0 4-1 6-4 7-3-1-4-3-4-7z M8 5H4c0 5 2 6 5 6m7-6h4c0 5-2 6-5 6 M12 14v5m-4 2h8'],['Expeditions','Trails','M2 19l7-12 4 6 3-4 6 10z M6 12l3 1 2-2']];
 $('nav').replaceChildren(...destinations.map(([key,label,symbol])=>{
  const control=button('',()=>navigate(key),tab===key?'active':'');const ns='http://www.w3.org/2000/svg',glyph=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');glyph.setAttribute('viewBox','0 0 24 24');glyph.setAttribute('aria-hidden','true');path.setAttribute('d',symbol);glyph.append(path);
  control.append(glyph,el('span',label));control.setAttribute('aria-label',key==='Market'?'Farmers’ market':key);if(tab===key)control.setAttribute('aria-current','page');return control;
 }));
 $('preferences').onclick=()=>navigate('Settings');$('preferences').setAttribute('aria-pressed',String(tab==='Settings'));
 board.replaceChildren();({Garden:garden,Market:market,'Field guide':guide,Shows:shows,Expeditions:forage,Settings:preferences})[tab]();
}
function navigate(target){
 tab=target;render();window.scrollTo(0,0);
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
 const panel=group('panel',el('h3','Garden backup'),el('p','Back up your collection, coins, quizzes, custom study sets and expeditions. Import a backup to move your garden to another browser or device.'));
 function preview(raw){
  let next;
  try{next=readBackup(raw,byId)}catch(e){message(e instanceof SyntaxError?'This file is not valid JSON.':e.message);return}
  modal('Restore this garden?',el('p','Replace the garden on this device with the imported progress.'),el('strong','Day '+next.day+' · '+R.count(next)+' species · '+next.coins+' coins'),el('p','Current garden: day '+state.day+' · '+R.count(state)+' species · '+state.coins+' coins.'),button('Restore backup',()=>{
   try{localStorage.setItem(key,JSON.stringify(next))}catch{message('Restore failed. Your existing garden is still saved.');return}
   state=next;knownLevel=H.level(state);zone=state.area;plotPage=0;page=0;term='';filter='All';gardenView='Plot';trailView='Trails';showView='Knowledge bowl';top=false;marketTab='Stall';tab=state.expeditions?.trip?'Expeditions':state.session?'Shows':'Garden';dialog.close();render();message('Garden restored.');
  },'primary'));
 }
 const file=el('input');file.type='file';file.accept='.json,application/json';file.setAttribute('aria-label','Garden backup file');
 file.onchange=async()=>{const f=file.files[0];if(!f)return;try{if(f.size>6000000)throw Error('This backup exceeds the size limit.');preview(await f.text())}catch(e){message(e.message)}finally{file.value=''}};
 const transfer=el('details');transfer.append(el('summary','Transfer as text'));const box=el('textarea');box.setAttribute('aria-label','Backup JSON');box.placeholder='Paste a garden backup here';transfer.append(box,group('actions',button('Show backup text',()=>{box.value=backupText(state);box.select()}),button('Preview pasted backup',()=>preview(box.value))));
 panel.append(button('Export progress',()=>{const url=URL.createObjectURL(new Blob([backupText(state)],{type:'application/json'}));const a=el('a');a.href=url;a.download='plant-garden-day-'+state.day+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)},'primary'),el('h3','Import progress'),file,transfer);board.append(panel);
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
    const shown=t.stage==='map'||state.trailAid==='guide',n=t.path.indexOf(m);
    const label=(shown&&n>=0?(n+1)+' · ':'')+m;
    const pin=t.stage==='walk'?button(label,()=>{const ok=F.walk(state,m);refresh(ok?'On track.':'That path loops back. Check your map and try again.')}):el('span',label);
    pin.className='trailLabel';pin.setAttribute('aria-label',m);pin.style.left=(100*places[m][0]/320)+'%';pin.style.top=(100*(places[m][1]+10)/150)+'%';frame.append(pin);
   }
   panel.append(frame);
   if(t.stage==='map'||state.trailAid==='guide')panel.append(el('p','Trail map · '+t.path.join(' → '),'summary'));
   if(t.stage==='map')panel.append(el('p',t.step?'Resume from landmark '+(t.step+1)+'.':'Follow these three landmarks in order. You can reopen the map at any time.'),button('Follow trail',()=>{t.stage='walk';refresh()},'primary'));
   else panel.append(el('p','Tap landmark '+(t.step+1)+' of 3 on the map.'),button('Read map again',()=>{t.stage='map';refresh()}));
  }else if(t.stage==='identify'){
   const pic=icon(p,false,94);pic.setAttribute('aria-label','Unidentified specimen');panel.append(pic,el('h3','Identify your find'),el('p',p.clue));
   const answer=id=>{const ok=F.identify(state,id);refresh(ok?'Identification confirmed.':'Look again at the field mark and compare the remaining labels.')};
   if(t.choices.length===1){const input=el('input');input.placeholder='Common or botanical name';input.setAttribute('aria-label','Specimen identification');panel.append(input,button('Identify specimen',()=>{if([p.n,p.s].some(n=>n.toLowerCase()===input.value.trim().toLowerCase()))answer(p.id);else message('Check the field guide and try again.')}))}
   else panel.append(group('choices',...t.choices.map(id=>button(byId.get(id).n+' · '+byId.get(id).s,()=>answer(id),'',t.wrong.includes(id)))));
  }else{
   panel.append(icon(p),el('h3',p.n),el('p',p.s+' · '+R.supplyNames[R.nurseryTier(p)]),el('p','Record this sighting, or take one teaching specimen to the recovery bench. A rescue needs two days of care before planting.'),group('actions',button('Bring to recovery bench',()=>{if(F.finish(state,true)){trailView='Recovery';refresh('Specimen admitted to recovery.')}},'primary',j.ward.length>=F.capacity(state)),button('Record sighting only',()=>{F.finish(state,false);refresh('Sighting recorded.')})));
  }
  if(t.stage!=='collect')panel.append(button('Leave expedition',()=>modal('Return to the trailhead?',el('p','This trip uses one outing. You can also switch tabs and resume later.'),button('Return without specimen',()=>{j.trip=null;dialog.close();refresh()}))));
  board.append(panel);
 }else{
  const pool=eligible();board.append(group('hero',el('p',F.tickets(state)+' of 2 outings available today'),studyPicker()));
  const cards=group('trailCards');F.routes.forEach((route,i)=>{
   const candidates=pool.filter(route.match),scene=el('canvas','','scene');landscape(scene,[],route.zone,R.daySeason(state.day),false,state,H.stage);
   cards.append(group('panel',scene,el('h3',route.name),el('small',candidates.length+' species · '+candidates.filter(p=>R.nurseryTier(p)===2).length+' rare'),button('Explore '+route.name,()=>{if(F.depart(state,i,eligible()))refresh()},'primary',!F.tickets(state)||!candidates.length)));
  });board.append(cards);
 }
 board.append(group('actions',button('Next day →',day),fold('About the trails',el('p','Seasonal bloomers appear more often. Established rescues improve your chance of finding rare stock.'),...F.routes.map(r=>el('p',r.name+' · '+r.note)))));return;
 }
 if(trailView==='Recovery'){
 const ward=group('panel',el('h3','Recovery bench · '+j.ward.length+'/'+F.capacity(state)),el('p',j.releases+' established · Earn another space every three established rescues, up to five spaces.'));
 if(!j.ward.length)ward.append(el('small','Identified rescues arrive here for care.'));
 j.ward.forEach((x,i)=>{
  const p=byId.get(x.id),row=group('panel',icon(p,false,56,x.health===100?'Young':x.health===20?'Dying':'Wilting'),el('strong',p.n+' · '+x.health+'% health'));
  if(x.health===100){
   const plots=R.zones.slice(0,state.zones).map((z,i)=>[i,z[0]]).filter(([z])=>R.space(state,z));
   if(plots.length){let z=plots[0][0];row.append(select('Destination for '+p.n,plots,z,v=>z=Number(v)),button('Establish '+p.n,()=>{if(F.plantRescue(state,i,z))refresh('Rescue planted. +10 points.')}))}
   else row.append(el('small','Free a garden space to establish this rescue.'));
  }else if(x.last===state.day)row.append(el('p','Resting. Recheck tomorrow.'));
  else row.append(el('p',F.treatments[x.care][2]),group('actions',...F.treatments.map((tr,n)=>button(tr[1],()=>{if(F.tend(state,i,n))refresh('Treatment helped.');else message('That treatment does not address these symptoms.')}))));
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
  const card=group('panel tray',icon(p,false,48,days?'Young':'Mature'),el('strong',p.n),meter,el('small',days?'Rooting · '+days+' days left':'Rooted and ready'),button('Lift rooted plant',()=>{if(H.liftTray(state,i)){refresh();hut()}},'',days>0));trays.append(card)
 });
 parts.push(trays);
 if(available.length){let id=available[0].id;parts.push(select('Choose a packed cutting',available.map(p=>[p.id,p.n+' · '+state.lots[p.id].Cutting+' cuttings']),id,v=>id=v),button('Start rooting',()=>{if(H.rootCutting(state,byId.get(id))){refresh();hut()}},'primary',h.trays.length>=h.benches))}
 else parts.push(el('p','Open a mature cutting-producing plant, such as littleleaf boxwood, and take cuttings to fill a bench.'));
 const cost=H.benchCost(state);parts.push(button('Add two benches · '+cost+' coins',()=>{if(H.expandHut(state)){refresh();hut()}},'',state.coins<cost),button('Next day →',()=>{day();hut()}));
 const pots=eligible().filter(p=>state.lots[p.id]?.['Potted plant']>0);
 const ground=R.zones.slice(0,state.zones).flatMap(([n],i)=>R.space(state,i)?[[i,n]]:[]);
 if(pots.length&&ground.length){let id=pots[0].id,z=ground[0][0];parts.push(el('h3','Plant a nursery pot'),select('Nursery pot',pots.map(p=>[p.id,p.n]),id,v=>id=v),select('Plant nursery pot in',ground,z,v=>z=Number(v)),button('Transplant',()=>{
 if(H.transplant(state,byId.get(id),z)){refresh();hut()}
 }))}
 const packets=eligible().filter(p=>state.lots[p.id]?.['Seed packet']>0);
 if(packets.length&&ground.length){let id=packets[0].id,z=ground[0][0];parts.push(el('h3','Sow saved seed'),select('Seed packet to sow',packets.map(p=>[p.id,p.n]),id,v=>id=v),select('Sow in',ground,z,v=>z=Number(v)),button('Sow one packet',()=>{if(H.transplant(state,byId.get(id),z,'Seed packet')){refresh('Seeds sown.');hut()}}))}
 modal('Propagation hut',...parts);
}

function travel(i){
 if(i<state.zones){zone=state.area=i;plotPage=0;gardenView='Plot';if(dialog.open)dialog.close();refresh();window.scrollTo(0,0);return}
 const [name,cap,cost,need]=R.zones[i],c=el('canvas','','scene');
 landscape(c,[],i,R.daySeason(state.day),false,state,H.stage);
 const next=i===state.zones,can=next&&state.coins>=cost&&R.count(state)>=need;
 modal(name,c,el('p',H.sites[i].detail),el('p',cap+' spaces · '+(H.sites[i].warm?'Winter shelter':'Open air')),el('p',next?'Requires '+need+' discoveries and '+cost+' coins.':'Open '+R.zones[i-1][0]+' first.'),button('Open and visit · '+cost+' coins',()=>{if(next&&R.unlockZone(state)){H.earn(state,12);travel(i)}},'primary',!can));
}
function receiptBook(){
 modal('Market ledger',el('h3',state.sales+(state.sales===1?' customer served':' customers served')),...(state.receipts.length?state.receipts.map(r=>group('panel',el('strong','Day '+r.day+' · '+r.name+' bought '+r.plant),el('p',r.kind+' · '+r.needs.join(' + ')),el('p',r.base+' base + '+r.requestBonus+' request + '+r.supplyBonus+' stock premium = '+(r.base+r.requestBonus+r.supplyBonus)+' coins · '+r.points+' points'))):[el('p','Your first completed sale will appear here.')]));
}

function mapPanel(){
 const holder=el('div','','mapFrame'),c=el('canvas','','scene');estate(c,R.daySeason(state.day));c.setAttribute('aria-hidden','true');holder.append(c);
 R.zones.forEach(([name,cap,cost,need],i)=>{
  const [x,y]=mapLocations[i],open=i<state.zones;
  const mark=button(''+(i+1),()=>travel(i),'pin '+(open?'':'locked')+(zone===i?' selected':''));
  mark.title=name;mark.setAttribute('aria-label',(open?'Visit ':'Preview ')+name);mark.style.left=x+'%';mark.style.top=y+'%';holder.append(mark)
 });
 const hutPin=button('9',hut,'pin');hutPin.setAttribute('aria-label','Visit Propagation hut');hutPin.style.left='55%';hutPin.style.top='43%';holder.append(hutPin);
 const legend=el('div','','mapLegend');R.zones.forEach(([n],i)=>legend.append(button((i+1)+' '+n,()=>travel(i),i===zone?'chosen':'')));
 legend.append(button('9 Propagation hut',hut));return group('mapBlock',holder,legend);
}
function visitScene(here){
 const area=H.sites[zone],pages=Math.max(1,Math.ceil(here.length/12));plotPage=Math.min(plotPage,pages-1);

 const wrap=el('div','','plotFrame'),c=el('canvas','','scene');wrap.append(c);if(top)c.classList.add('overheadSprite');
 const drawn=landscape(c,here.slice(plotPage*12,plotPage*12+12),zone,R.daySeason(state.day),top,state,H.stage);c.setAttribute('aria-hidden','true');
 for(const box of drawn){const b=button('',()=>specimen(box.p),'plantHit');b.title=box.p.n+' · '+H.stage(box.p,bed(box.p),state);b.setAttribute('aria-label','Inspect '+box.p.n);Object.assign(b.style,{left:box.x/320*100+'%',top:box.y/145*100+'%',width:box.w/320*100+'%',height:box.h/145*100+'%'});wrap.append(b)}
 board.append(wrap,group('row',...(state.zones>1?[select('Property area',R.zones.slice(0,state.zones).map(([n],i)=>[i,n]),zone,v=>{zone=state.area=Number(v);plotPage=0;refresh()})]:[]),button(top?'Side view':'Overhead',()=>{top=!top;render()}),el('small',here.length+' / '+R.zones[zone][1]+' spaces')));
 if(pages>1)board.append(group('row',button('← Beds',()=>{plotPage--;render()},'',!plotPage),el('small',(plotPage+1)+' / '+pages),button('Beds →',()=>{plotPage++;render()},'',plotPage+1===pages)));
 board.append(el('p',area.detail+' Tap a plant to inspect it.','hint'));
}
function salesFloor(pool){
 H.stockStarter(state,owned());const order=H.customer(state,pool,plants);save();
 const desk=group('panel stall');
 const scene=el('canvas','','scene');workbench(scene,false,pool.filter(p=>state.lots[p.id]&&Object.values(state.lots[p.id]).some(n=>n>0)).slice(0,7),(state.day+state.turn)%6);desk.append(scene);board.append(desk);
 const last=state.receipts[0];if(last&&last.day===state.day)desk.append(el('p','Last sale · '+last.plant+' · '+(last.base+last.requestBonus+last.supplyBonus)+' coins + '+last.points+' points','summary'));
 if(!order){desk.append(el('p',state.turn>=H.dailyVisitors(state)?'Your visitors have finished shopping today.':'Pack nursery goods from an established plant in this set to open the stall.'),button('Next day →',day));return}
 desk.append(el('h3',order.name+' · Visitor '+(state.turn+1)+' of '+H.dailyVisitors(state)),el('blockquote',order.greeting+' Could I buy a '+order.kind.toLowerCase()+'? '+H.requestText(order)),group('chips',...order.needs.map(t=>el('span',t,'tag'))),el('small',['','Common request','Unusual request','Rare request'][order.rare]+' · '+order.needs.length+' requirements · fulfillment bonus '+(5*order.needs.length**2+8*(order.rare-1))+' coins'));
 const search=el('input');search.type='search';search.placeholder='Search stock by name, form or growing condition';search.setAttribute('aria-label','Search stall stock');let only=false,limit=12,form='All forms',trait='All traits';const out=el('div'),toggle=button('Show exact matches',()=>{only=!only;toggle.textContent=only?'Show all stock':'Show exact matches';draw()});
 const skip=button('Pass customer',()=>{state.turn++;state.customer=null;refresh('The queue has moved on.')});
 function draw(){
 const query=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const list=H.inventory(state,pool).map(item=>({...item,q:H.quote(order,item.p,item.kind)})).filter(({p,kind,q})=>(form==='All forms'||kind===form)&&(trait==='All traits'||H.profile(p).tags.includes(trait))&&(!only||q.valid)&&query.every(word=>[p.n,p.s,kind,...H.profile(p).tags].join(' ').toLowerCase().includes(word))).sort((a,b)=>Number(b.q.valid)-Number(a.q.valid)||b.q.fits-a.q.fits||a.p.n.localeCompare(b.p.n));
 out.replaceChildren(el('small',list.length+' stock lines'));for(const {p,kind,n,q,source,slot} of list.slice(0,limit)){out.append(group('panel',group('entry',icon(p,false,38),button(p.n,()=>specimen(slot?{...p,slot}:p)),el('small',source==='garden'?'Planted in '+R.zones[state.owned[slot].zone][0]:kind+' × '+n)),el('small',R.supplyNames[R.nurseryTier(p)]+' · '+q.fits+'/'+order.needs.length+' traits · '+(kind===order.kind?'Requested form':'Customer needs '+order.kind.toLowerCase())),q.valid?button((source==='garden'?'Sell planted specimen · ':'Sell · ')+q.coins+' coins + '+q.points+' pts',()=>{const finish=()=>{const sale=H.sell(state,order,p,kind,source,slot);if(sale){if(dialog.open)dialog.close();refresh(order.name+' bought '+p.n+' · '+sale.base+' base + '+sale.requestBonus+' request + '+sale.supplyBonus+' stock premium · +'+sale.points+' pts')}};
 if(source==='garden')modal('Sell this display plant?',el('p',p.n+' will leave your property. Its field guide discovery and your packed stock are saved.'),button('Sell for '+q.coins+' coins',finish,'primary'));else finish()},'primary'):el('small',H.profile(p).tags.join(' · '))))}
 if(list.length>limit)out.append(button('More stock',()=>{limit+=24;draw()}));
 }
 search.oninput=()=>{limit=24;draw()};draw();desk.append(group('actions',toggle,skip),fold('Search and filter stock',search,group('actions',select('Sale form',['All forms','Seed packet','Cutting','Potted plant'].map(k=>[k,k]),form,v=>{form=v;limit=24;draw()}),select('Requested condition',['All traits',...order.needs].map(k=>[k,k]),trait,v=>{trait=v;limit=24;draw()}))),out);
}
function packing(p){
 const x=bed(p),phase=H.stage(p,x,state),info=H.profile(p),c=H.conditions(p,x,state);
 const advice=[c.cold?'Move indoors before the next frost.':'',c.dim?'A different light exposure would help.':'',c.dry&&!c.sleep?'Water before advancing the day.':''].filter(Boolean);
 const part=group('panel',el('h3',phase+' · '+Math.round(x.health)+'% health'),el('p',advice.join(' ')||(phase==='Dormant'?'Winter rest. Growth resumes in spring.':'Growing at '+R.zones[x.zone][0]+'.')));
 part.append(el('small',Math.floor(x.age)+' growth days · '+(x.age>=18&&x.health>=85?'Established stock yields an extra unit per harvest.':'Healthy stock earns a larger harvest at 18 growth days.')));
 if(info.tender&&!H.sites[x.zone].warm&&R.daySeason(state.day)>=2)part.append(el('small','Frost tender. Move under cover before winter or this specimen can die.'));
 if(!x.health){part.append(button('Replant from nursery reserve',()=>{x.age=0;x.seedDay=state.day+5;x.health=85;x.watered=state.day;x.ready=state.day+2;refresh();specimen(p)}));return part}
 const water=button(x.watered===state.day?'Tended today':'Tend and water',()=>{H.water(state,x,p);refresh();specimen(p)},'',x.watered===state.day);
 part.append(water,el('p','Prepare sale stock from your nursery line. The display specimen stays planted.','hint'));
 for(const kind of info.kinds){
  const n=state.lots[p.id]?.[kind]||0;
  if(kind==='Potted plant'&&info.kinds.includes('Cutting'))continue;
  const label=kind==='Seed packet'?'Harvest seeds':kind==='Cutting'?'Take cuttings':'Pack potted start';
  part.append(button(label+' · '+n+' packed',()=>{if(H.propagate(state,p,kind)){refresh();specimen(p)}},'',!H.canPack(state,p,kind)));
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
 const exposed=here.filter(p=>bed(p).health&&H.profile(p).tender&&!H.sites[zone].warm);
 if(exposed.length)board.append(group('panel frost',el('strong',R.daySeason(state.day)===3?'Frost warning':'Before the first frost'),el('p',exposed.length+' tender specimens here need winter shelter. Inspect a plant to move it to the enclosed porch, glasshouse or conservatory.'),button('Inspect '+exposed[0].n,()=>specimen(exposed[0]))));
 }
 board.append(group('actions dailyActions',button('Tend this plot',()=>{let n=0;for(const p of here)if(H.water(state,bed(p),p))n++;refresh('Tended '+n+' plants.')},'',!here.some(p=>bed(p).health&&bed(p).watered!==state.day)),button('Next day →',day)),fold('Plant list · '+here.length,group('grid',...here.map(p=>plantCard(p,H.stage(p,bed(p),state)+' · '+Math.round(bed(p).health)+'%')))));
 return;
 }
 if(gardenView==='Nursery'){
 const packable=here.filter(p=>H.profile(p).kinds.some(k=>H.canPack(state,p,k)));
 const ready=here.filter(p=>H.productive(p,bed(p),state));
 board.append(group('panel',el('h3','Harvest stock'),select('Work in plot',R.zones.slice(0,state.zones).map(([n],i)=>[i,n]),zone,v=>{zone=state.area=Number(v);refresh()}),group('actions',button('Pack stall stock ('+packable.length+')',()=>{for(const p of packable){const kinds=H.profile(p).kinds.filter(k=>H.canPack(state,p,k));H.propagate(state,p,kinds[(state.day+R.seedOf(p.id))%kinds.length])}refresh('Stock packed for the market.')},'primary',!packable.length),button('Wholesale ('+ready.length+')',()=>{const cash=ready.reduce((a,p)=>a+R.harvest(state,p),0);H.earn(state,ready.length);refresh('Wholesale stock sold for '+cash+' coins.')},'',!ready.length))));
 if(state.zones>3){
  const bulbs=owned().filter(p=>R.storageOrgans[p.id]==='true bulb'&&eligible().some(q=>q.id===p.id));
  const batch=state.forcing;
  const forcing=group('panel',el('h3','Glasshouse bulb bench'),el('p','Schedule a display crop for the florist. Reserve one mature bulb for two game days; the parent bulb stays on your property.'));
  if(batch){const ready=batch.day<=state.day;forcing.append(el('p',byId.get(batch.id).n+' · florist pickup day '+batch.day),button('Deliver flowering pots · +'+batch.pay,()=>{if(state.forcing&&ready){state.coins+=batch.pay;state.forcing=null;H.earn(state,8);refresh('Florist delivery complete.')}},'primary',!ready))}
  else {const stock=bulbs.filter(p=>H.productive(p,state.owned[p.id],state));if(stock.length){let id=stock[0].id;forcing.append(group('row',select('Bulb for forcing',stock.map(p=>[p.id,p.n]),id,v=>id=v),button('Reserve bench',()=>{const pay=R.price(byId.get(id))*2;state.forcing={id,day:state.day+2,pay};state.owned[id].ready=state.day+3;refresh('Bulb batch scheduled.')})))}else forcing.append(el('small','Collect a true bulb in your active set and let it establish first.'))}
  board.append(forcing);
 }
 board.append(group('actions',button('Propagation hut',hut),button('Next day →',day)));return;
 }
 board.append(mapPanel());
 const next=R.zones[state.zones], total=R.count(state);const progress=el('progress','','progress');progress.max=plants.length;progress.value=total;
 board.append(group('panel',el('h3','Property ledger'),button('Titles and awards',profileBook),trophies(),el('p',state.honors.filter(n=>H.honors.some(h=>h[0]===n&&h[3]==='Award')).join(' · ')),el('small',state.title+' · Level '+H.level(state)),el('p',total+' / '+plants.length+' discovered · '+occupants().length+' planted'),progress));
 if(next)board.append(group('panel',el('h3','Expand to the '+next[0].toLowerCase()),el('p',next[1]+' more spaces · requires '+next[3]+' collected plants.'),button('Open for '+next[2]+' coins',()=>{if(R.unlockZone(state)){gardenView='Plot';zone=state.area=state.zones-1;plotPage=0;H.earn(state,12);refresh('New grounds opened.')}},'',state.coins<next[2]||total<next[3])));
 if(state.zones>3&&state.glass<3){const cost=160*(state.glass+1);board.append(group('panel',el('h3','Glasshouse improvements'),el('p','Each level improves glasshouse cuttings. Level one also opens year-round catalog orders.'),button('Upgrade to level '+(state.glass+1)+' · '+cost+' coins',()=>{if(state.coins>=cost){state.coins-=cost;state.glass++;refresh('Glasshouse upgraded.')}},'',state.coins<cost)))}

}
function market(){
 board.append(group('hero',el('h1','Farmers’ market'),marketTab==='Stall'?button('Sales ledger',receiptBook):button('Next day →',day)),sections(['Stall','Seed exchange'],marketTab,v=>marketTab=v));
 const pool=eligible();if(marketTab==='Stall'){salesFloor(pool);return}const stock=R.market(pool,state);board.append(el('p','Today’s seasonal stock. Tap a plant to see its field marks and bring it home.','intro'));
 if(stock.length)board.append(group('grid',...stock.map(p=>plantCard(p,state.owned[p.id]?'In your garden':'◈ '+R.price(p)))));
 else board.append(el('p','This set has no seasonal stock today. Advance the season or use an upgraded glasshouse.','panel'));
 const requests=[...pool].sort((a,b)=>R.seedOf(state.day+'order'+a.id)-R.seedOf(state.day+'order'+b.id));
 const available=requests.filter(p=>state.owned[p.id]);const requestsToday=[...available.slice(0,1),...requests.filter(p=>p!==available[0]).slice(0,2)];
 board.append(el('h2','Florist commissions'),el('p','Supply a nursery cutting for a premium. One order per plant each day.','intro'));
 for(const p of requestsToday){const done=state.orders.includes(p.id),x=state.owned[p.id];const pay=R.price(p)+12;
 board.append(group('panel entry',icon(p,false,36),el('strong',p.n),button(done?'Delivered':!x?'Collect first':!H.productive(p,x,state)?'Growing':'Supply · +'+pay,()=>{if(!H.productive(p,x,state)||state.orders.includes(p.id))return;x.ready=state.day+3;state.orders.push(p.id);state.coins+=pay;H.earn(state,4);refresh('Order filled for '+pay+' coins.')},'',done||!H.productive(p,x,state))))}
}
function specimen(p){
 const x=bed(p),inSet=eligible().some(q=>q.id===p.id);
 const thumbs=group('thumbs',...['Side','Overhead'].map((v,i)=>{const f=el('figure');f.append(icon(p,!!i,86,x?H.stage(p,x,state):'Mature',R.daySeason(state.day)),el('figcaption',v));return f}));
 const parts=[el('i',p.s),thumbs,el('p',p.clue)];const notes=[el('p',R.formNames[p.form]+' · '+R.layer(p)+' layer · '+R.role(p)+' studio role.','hint')];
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
 if(dest.length){target=dest[0][0];parts.push(group('actions',select('Move to another area',dest,target,v=>target=Number(v)),button('Move plant',()=>{if(R.space(state,target)){x.zone=target;delete x.display;dialog.close();refresh('Moved to '+R.zones[target][0]+'.')}})))}}
 else if(inSet){
 const stocked=R.market(eligible(),state).some(v=>v.id===p.id),sale=R.offerSeason(p)===R.daySeason(state.day)||state.glass>0;
 const fee=R.price(p)+(stocked?0:12);
 if(spaces.length)parts.push(select('Plant in',spaces,target,v=>target=Number(v)));
 parts.push(button(!spaces.length?'Expand your property first':!sale?'Available in '+R.seasons[R.offerSeason(p)]:state.coins<fee?'Need '+fee+' coins':(stocked?'Acquire':'Special order')+' · '+fee+' coins',()=>{
 const first=!state.discovered[p.id];if(R.acquire(state,p,target,fee)){Object.assign(state.owned[p.id],{age:0,health:100,watered:state.day,seedDay:state.day+5});if(first)H.earn(state,5);const awards=R.milestones(state,plants.length);dialog.close();refresh(p.n+' planted! '+awards.join(' · '))}
 },'primary',!spaces.length||!sale||state.coins<fee));}
 modal(p.n,...parts,fold('Field notes and references',...notes));
}
function guide(){
 const pool=eligible();board.append(group('hero',el('h1','Field guide'),studyPicker()),el('p',pool.filter(p=>state.discovered[p.id]).length+' of '+pool.length+' discovered in this set. Inspect a specimen to study it or place a seasonal order.','intro'));
 const input=el('input','','grow');input.type='search';input.placeholder='Search plants or catalog codes';input.setAttribute('aria-label','Search field guide');input.value=term;
 const result=el('div');function results(){
 const list=pool.filter(p=>matches(p,term)&&(filter==='All'||(filter==='Collected'?!!state.discovered[p.id]:filter==='Uncollected'?!state.discovered[p.id]:filter==='Review'?state.mistakes.includes(p.id):p.ref.some(r=>r[0]===filter)))).sort((a,b)=>a.n.localeCompare(b.n));
 page=Math.max(0,Math.min(page,Math.ceil(list.length/16)-1));const prev=button('← Previous',()=>{page--;results()},'',page===0),next=button('Next →',()=>{page++;results()},'',(page+1)*16>=list.length);
 result.replaceChildren(el('p',list.length+' matches','hint'),group('grid',...list.slice(page*16,page*16+16).map(p=>plantCard(p,(state.owned[p.id]?'✓ Growing · ':state.discovered[p.id]?'✓ Discovered · ':'')+p.s))),group('row',prev,el('small',(page+1)+' / '+Math.max(1,Math.ceil(list.length/16))),next));}
 input.oninput=()=>{term=input.value;page=0;results()};board.append(group('row',input,select('Field guide filter',[...['All','Collected','Uncollected','Review'].map(x=>[x,x]),...Object.entries(R.tracks)],filter,v=>{filter=v;page=0;results()})),result);results();
}
function record(name,score,prize){
 const label=R.grade(score);H.earn(state,Math.ceil(prize/4));state.coins+=prize;state.best[name]=Math.max(state.best[name]||0,score);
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
   qs=eventRound(selected,pool,topic,length,state.bowlRecent);
  }else if(topic===mixed||stations.includes(topic)){
   qs=bowlRound(pool,topic,length,state.bowlRecent);
  }else qs=R.quiz(pool,topic,state.mistakes).slice(0,length);
  if(!qs.length){message('Choose another station for this study set.');return}
  qs=qs.map(q=>({...q,typed:q.typed||q.options.length===1}));
  state.bowlRecent=[...(state.bowlRecent||[]),...qs.map(q=>q.key).filter(Boolean)].slice(-24);
  state.session={topic:selected?selected.name+' · '+topic:topic,qs,i:0,hits:0,answered:false,results:[]};refresh();
 };
 panel.append(el('strong',selected?'Practice focus':'Quiz topic'),group('actions',select('Quiz topic',choices.map(t=>[t,t]),topic,v=>{topic=v;state.bowlFocus=v;save()}),select('Round length',[[4,'Quick · up to 4'],[7,'Standard · up to 7'],[12,'Tournament · up to 12']],length,v=>{length=Number(v);state.bowlLength=length;save()}),button(selected?'Enter competition':'Enter quiz',start,'primary')),el('small','8 coins per correct answer · 15 extra for a perfect multi-question round. Field notebook and identification use your study set.'));board.append(panel);
 return;
 }
 if(showView==='Exhibits'){R.designs.forEach((d,i)=>board.append(group('panel',el('h3',d.name),el('p',d.brief),button('Stage exhibit',()=>design(i)))));
 return;
 }
 if(!state.wins.length)board.append(el('p','Enter a competition to earn your first ribbon.','panel'));
 if(state.wins.length){for(const w of state.wins.slice(0,8)){const entry=group('panel',el('p','Day '+w.day+' · '+w.label+' · '+w.name+' · '+w.score+'/100 · +'+w.prize+' coins'));if(w.exhibit)entry.append(button('View exhibit',()=>{const c=el('canvas','','scene'),e=w.exhibit;exhibit(c,e.ids.map(id=>byId.get(id)),e.type,e.style,e.shifts);modal(w.name,c,el('p',w.label+' · '+w.score+'/100'))}));board.append(entry)}}

}
function quizRound(){
 const round=state.session,q=round.qs[round.i],p=byId.get(q.id);
 board.append(el('p',round.topic+' · '+(round.i+1)+' / '+round.qs.length,'pill'),el('small',q.station||''),el('h1',q.prompt));const panel=group('panel');
 // Canvas alt text does not reveal the answer to a name-identification round.
 if(p){const illustration=icon(p,false,88);illustration.setAttribute('aria-label','Illustrated practice specimen');panel.append(illustration)}
 function answer(value){if(round.answered)return;const normalize=s=>s.trim().toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'');const correct=q.numeric?value.trim()!==''&&Number(value.replace(/,/g,''))===Number(q.answer):normalize(value)===normalize(q.answer);round.answered=true;round.correct=correct;
 if(correct)round.hits++;
 (round.results??=[]).push({station:q.station||round.topic,correct});
 if(q.key){state.bowlMisses=(state.bowlMisses||[]).filter(card=>card.key!==q.key||card.event!==q.event);if(!correct)state.bowlMisses.push(q)}
 if(correct&&p&&!q.math){state.studied[p.id]=(state.studied[p.id]||0)+1;state.mistakes=state.mistakes.filter(id=>id!==p.id)}
 else if(!correct&&p&&!q.math&&!state.mistakes.includes(p.id))state.mistakes.push(p.id);refresh()}
 if(round.answered){panel.append(el('strong',round.correct?'Correct!':'Answer: '+q.answer),el('p',q.why),button(round.i+1===round.qs.length?'Collect result':'Next question →',()=>{
 if(++round.i<round.qs.length){round.answered=false;refresh();return}
 const score=Math.round(100*round.hits/round.qs.length),prize=round.hits*8+(round.hits===round.qs.length&&round.hits>1?15:0);record(round.topic,score,prize);state.session=null;refresh();modal(R.grade(score)+' ribbon',el('p',round.hits+' / '+round.qs.length+' correct · '+score+' points'),el('strong','Prize: '+prize+' coins'),...Array.from(new Set(round.results?.map(r=>r.station))).map(station=>{const rows=round.results.filter(r=>r.station===station);return el('p',station+' · '+rows.filter(r=>r.correct).length+' / '+rows.length)}),el('small','Choose Review misses to revisit missed questions.'))
 },'primary'))}
 else if(q.typed){const input=el('input');input.placeholder=q.numeric?'Enter a number':'Type your answer';if(q.numeric)input.inputMode='numeric';input.onkeydown=e=>{if(e.key==='Enter')answer(input.value)};input.setAttribute('aria-label','Your answer');panel.append(input,button('Check answer',()=>answer(input.value)))}
 else panel.append(group('choices',...q.options.map(opt=>button(opt,()=>answer(opt)))));
 board.append(panel,button('Leave round',()=>{state.session=null;refresh('Round ended.')}));
}
function design(type){
 const exhibitors=new Set(occupants().filter(p=>['Mature','In bloom'].includes(H.stage(p,bed(p),state))).map(p=>p.id));
 const d=R.designs[type],pool=eligible().filter(p=>exhibitors.has(p.id)).sort((a,b)=>a.n.localeCompare(b.n));
 if(!pool.length){modal(d.name,el('p','Grow a healthy mature plant from this set to enter an exhibit.'));return}
 let style=0,adjust=0,drag=null;
 const shifts=[[0,0],[0,0],[0,0]],picks=d.slots.map((_,i)=>pool[i%pool.length]),preview=el('canvas','','scene studioCanvas'),tip=el('p','','hint');
 const redraw=()=>{exhibit(preview,picks,type,style,shifts);const rows=R.judgeStaging(type,picks,style,shifts);tip.textContent='Design preview · '+rows.reduce((n,r)=>n+r[1],0)+'/100 · '+rows.slice(-2).map(r=>r[0]+' '+r[1]).join(' · ')};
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
 modal(d.name,el('p',d.brief),el('small','Choose your specimens, then drag them on the stage or use the arrows. Plant roles earn 60 points, variety 25 and arrangement 15.'),preview,tip,select('Exhibit composition',(type===0?['Fan bouquet','Garden crescent','Low centerpiece']:['Sweep left','Reverse border','Island bed']).map((x,i)=>[i,x]),style,v=>{style=Number(v);redraw()}),adjuster,...controls,button('Submit to judges',()=>{
 const scores=R.judgeStaging(type,picks,style,shifts),score=scores.reduce((a,b)=>a+b[1],0);state.showPrizes??={};if(state.showPrizes.day!==state.day)state.showPrizes={day:state.day};
 const value=Math.floor(score*.65),old=state.showPrizes[type]||0,prize=Math.max(0,value-old);state.showPrizes[type]=Math.max(value,old);
 preview.onpointerdown=preview.onpointermove=preview.onpointerup=preview.onpointercancel=null;record(d.name,score,prize);state.wins[0].exhibit={type,style,shifts,ids:picks.map(p=>p.id)};refresh();modal(R.grade(score)+' · '+score+'/100',el('strong',d.name),preview,...scores.map(([label,n])=>el('p',label+' · '+n+' points')),el('p','Prize paid: '+prize+' coins.'),button('Restage exhibit',()=>design(type)))
 },'primary'));
}
render();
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
