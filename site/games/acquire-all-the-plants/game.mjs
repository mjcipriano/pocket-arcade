import * as R from './rules.mjs';
import {icon,landscape,exhibit} from './art.mjs';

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
let tab=state.session?'Shows':'Garden',zone=0,top=false,page=0,term='',filter='All';
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{message('Your browser could not save this garden. Keep this tab open.')}}
const setName=a=>[a.name,a.division,a.years].filter(Boolean).join(' · ');
const sets=()=>[...archives,...state.custom];
const current=()=>sets().find(a=>a.id===state.active);
const eligible=()=>{const a=current();return a?a.ids.map(id=>byId.get(id)).filter(Boolean):plants};
const owned=()=>plants.filter(p=>state.owned[p.id]);
const matches=(p,q)=>[p.n,p.s,p.id,...p.ref].join(' ').toLowerCase().includes(q.trim().toLowerCase());
function refresh(msg){save();render();if(msg)message(msg)}
function day(){state.day++;state.orders=[];refresh('A new market day begins.')}
function render(){
 const season=R.seasons[R.daySeason(state.day)];
 $('season').textContent=season+' · Day '+state.day;
 $('wallet').textContent='◈ '+state.coins.toLocaleString()+' coins';
 $('nav').replaceChildren(...['Garden','Market','Field guide','Shows'].map(t=>button(t,()=>{tab=t;render();window.scrollTo(0,0)},t===tab?'active':'')));
 $('scope').replaceChildren(button('Study set  ·  '+(current()?setName(current()):'All plants')+'  ▾',settings,'scope-btn'));
 board.replaceChildren();({Garden:garden,Market:market,'Field guide':guide,Shows:shows})[tab]();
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
function plantCard(p,detail){const b=button('',()=>specimen(p),'card plant');b.append(icon(p,false,55),el('strong',p.n),el('small',detail));return b}
function garden(){
 const here=owned().filter(p=>state.owned[p.id].zone===zone);
 board.append(group('hero',el('h1',R.zones[zone][0]),button(top?'Side view':'Overhead',()=>{top=!top;render()})));
 const scene=el('canvas','','scene');scene.setAttribute('role','img');scene.setAttribute('aria-label',R.zones[zone][0]+' with '+here.length+' plants');landscape(scene,here,zone,R.daySeason(state.day),top);board.append(scene);
 board.append(group('row',select('Property area',R.zones.slice(0,state.zones).map(([n],i)=>[i,n]),zone,v=>{zone=Number(v);render()}),el('small',here.length+' / '+R.zones[zone][1]+' spaces')));
 const ready=here.filter(p=>state.owned[p.id].ready<=state.day);
 board.append(group('panel',el('h3','Nursery bench'),el('p','Sell cuttings from established plants. The parent plant stays in your collection. New stock arrives every day; seasons turn every six days.'),group('actions',button('Sell ready stock ('+ready.length+')',()=>{const cash=ready.reduce((a,p)=>a+R.harvest(state,p),0);refresh('Sold nursery stock for '+cash+' coins.')},'primary',!ready.length),button('Next day →',day))));
 if(state.zones>3){
  const bulbs=owned().filter(p=>R.storageOrgans[p.id]==='true bulb'&&eligible().some(q=>q.id===p.id));
  const batch=state.forcing;
  const forcing=group('panel',el('h3','Glasshouse bulb bench'),el('p','Schedule a display crop for the florist. Reserve one mature bulb for two game days; the parent bulb stays on your property.'));
  if(batch){const ready=batch.day<=state.day;forcing.append(el('p',byId.get(batch.id).n+' · florist pickup day '+batch.day),button('Deliver flowering pots · +'+batch.pay,()=>{if(state.forcing&&ready){state.coins+=batch.pay;state.forcing=null;refresh('Florist delivery complete.')}},'primary',!ready))}
  else {const stock=bulbs.filter(p=>state.owned[p.id].ready<=state.day);if(stock.length){let id=stock[0].id;forcing.append(group('row',select('Bulb for forcing',stock.map(p=>[p.id,p.n]),id,v=>id=v),button('Reserve bench',()=>{const pay=R.price(byId.get(id))*2;state.forcing={id,day:state.day+2,pay};state.owned[id].ready=state.day+3;refresh('Bulb batch scheduled.')})))}else forcing.append(el('small','Collect a true bulb in your active set and let it establish first.'))}
  board.append(forcing);
 }
 const next=R.zones[state.zones], total=R.count(state);const progress=el('progress','','progress');progress.max=plants.length;progress.value=total;
 board.append(group('panel',el('h3','Property ledger'),el('p',total+' / '+plants.length+' plants acquired'),progress));
 if(next)board.append(group('panel',el('h3','Expand to the '+next[0].toLowerCase()),el('p',next[1]+' more spaces · requires '+next[3]+' collected plants.'),button('Open for '+next[2]+' coins',()=>{if(R.unlockZone(state)){zone=state.zones-1;refresh('New grounds opened.')}},'',state.coins<next[2]||total<next[3])));
 if(state.zones>3&&state.glass<3){const cost=160*(state.glass+1);board.append(group('panel',el('h3','Glasshouse improvements'),el('p','Each level improves glasshouse cuttings. Level one also opens year-round catalog orders.'),button('Upgrade to level '+(state.glass+1)+' · '+cost+' coins',()=>{if(state.coins>=cost){state.coins-=cost;state.glass++;refresh('Glasshouse upgraded.')}},'',state.coins<cost)))}
 board.append(el('h2','Planted here'),group('grid',...here.map(p=>plantCard(p,state.owned[p.id].ready<=state.day?'Stock ready':'Stock ready day '+state.owned[p.id].ready))));
}
function market(){
 const pool=eligible(),stock=R.market(pool,state);board.append(group('hero',el('h1','Seed exchange'),button('Next day →',day)),el('p','Today’s seasonal stock. Tap a plant to see its field marks and bring it home.','intro'));
 if(stock.length)board.append(group('grid',...stock.map(p=>plantCard(p,state.owned[p.id]?'In your garden':'◈ '+R.price(p)))));
 else board.append(el('p','This set has no seasonal stock today. Advance the season or use an upgraded glasshouse.','panel'));
 const requests=[...pool].sort((a,b)=>R.seedOf(state.day+'order'+a.id)-R.seedOf(state.day+'order'+b.id));
 const available=requests.filter(p=>state.owned[p.id]);const requestsToday=[...available.slice(0,1),...requests.filter(p=>p!==available[0]).slice(0,2)];
 board.append(el('h2','Florist commissions'),el('p','Supply a nursery cutting for a premium. One order per plant each day.','intro'));
 for(const p of requestsToday){const done=state.orders.includes(p.id),x=state.owned[p.id];const pay=R.price(p)+12;
 board.append(group('panel entry',icon(p,false,36),el('strong',p.n),button(done?'Delivered':!x?'Collect first':x.ready>state.day?'Ready day '+x.ready:'Supply · +'+pay,()=>{if(!x||x.ready>state.day||state.orders.includes(p.id))return;x.ready=state.day+3;state.orders.push(p.id);state.coins+=pay;refresh('Order filled for '+pay+' coins.')},'',done||!x||x.ready>state.day)))}
}
function specimen(p){
 const x=state.owned[p.id],inSet=eligible().some(q=>q.id===p.id);
 const thumbs=group('thumbs',...['Side','Overhead'].map((v,i)=>{const f=el('figure');f.append(icon(p,!!i,86),el('figcaption',v));return f}));
 const parts=[el('i',p.s),thumbs,el('p',p.clue),el('p',R.formNames[p.form]+' · '+R.layer(p)+' layer · '+R.role(p)+' studio role.','hint')];
 if(R.storageOrgans[p.id])parts.push(el('p','Storage organ · '+R.storageOrgans[p.id]+'. '+R.organTip[R.storageOrgans[p.id]],'hint'));
 parts.push(el('small','Catalog '+p.id+' · Market season: '+R.seasons[R.offerSeason(p)]));
 const members=archives.filter(s=>s.ids.includes(p.id));const src=document.createElement('details');src.append(el('summary','Competition references ('+members.length+')'));
 for(const a of members){const line=el('p');line.append(anchor(setName(a),a.url));src.append(line)}parts.push(src,anchor('Compare specimen photographs ↗','https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search='+encodeURIComponent(p.s)));
 const spaces=R.zones.slice(0,state.zones).flatMap(([name],i)=>R.space(state,i)?[[i,name]]:[]);let target=Number((spaces.find(([i])=>i===zone)||spaces[0]||[-1])[0]);
 if(x){parts.push(el('p','Growing in '+R.zones[x.zone][0]+'.'));const dest=spaces.filter(([i])=>i!==x.zone);
 if(dest.length){target=dest[0][0];parts.push(group('actions',select('Move to another area',dest,target,v=>target=Number(v)),button('Move plant',()=>{if(R.space(state,target)){x.zone=target;dialog.close();refresh('Moved to '+R.zones[target][0]+'.')}})))}}
 else if(inSet){
 const stocked=R.market(eligible(),state).some(v=>v.id===p.id),sale=R.offerSeason(p)===R.daySeason(state.day)||state.glass>0;
 const fee=R.price(p)+(stocked?0:12);
 if(spaces.length)parts.push(select('Plant in',spaces,target,v=>target=Number(v)));
 parts.push(button(!spaces.length?'Expand your property first':!sale?'Available in '+R.seasons[R.offerSeason(p)]:state.coins<fee?'Need '+fee+' coins':(stocked?'Acquire':'Special order')+' · '+fee+' coins',()=>{
 if(R.acquire(state,p,target,fee)){const awards=R.milestones(state,plants.length);dialog.close();refresh(p.n+' planted! '+awards.join(' · '))}
 },'primary',!spaces.length||!sale||state.coins<fee));}
 modal(p.n,...parts);
}
function guide(){
 const pool=eligible();board.append(el('h1','Field guide'),el('p',pool.filter(p=>state.owned[p.id]).length+' of '+pool.length+' collected in this set. Inspect a specimen to study it or place a seasonal order.','intro'));
 const input=el('input','','grow');input.type='search';input.placeholder='Search plants or catalog codes';input.setAttribute('aria-label','Search field guide');input.value=term;
 const result=el('div');function results(){
 const list=pool.filter(p=>matches(p,term)&&(filter==='All'||(filter==='Collected'?!!state.owned[p.id]:filter==='Uncollected'?!state.owned[p.id]:filter==='Review'?state.mistakes.includes(p.id):p.ref.some(r=>r[0]===filter)))).sort((a,b)=>a.n.localeCompare(b.n));
 page=Math.max(0,Math.min(page,Math.ceil(list.length/16)-1));const prev=button('← Previous',()=>{page--;results()},'',page===0),next=button('Next →',()=>{page++;results()},'',(page+1)*16>=list.length);
 result.replaceChildren(el('p',list.length+' matches','hint'),group('grid',...list.slice(page*16,page*16+16).map(p=>plantCard(p,(state.owned[p.id]?'✓ Collected · ':'')+p.s))),group('row',prev,el('small',(page+1)+' / '+Math.max(1,Math.ceil(list.length/16))),next));}
 input.oninput=()=>{term=input.value;page=0;results()};board.append(group('row',input,select('Field guide filter',[...['All','Collected','Uncollected','Review'].map(x=>[x,x]),...Object.entries(R.tracks)],filter,v=>{filter=v;page=0;results()})),result);results();
}
function record(name,score,prize){
 const label=R.grade(score);state.coins+=prize;state.best[name]=Math.max(state.best[name]||0,score);
 state.wins.unshift({day:state.day,name,score,label,prize});state.wins=state.wins.slice(0,24);
}
function shows(){
 if(state.session){quizRound();return}
 board.append(el('h1','County showground'),el('p','Enter a knowledge bowl or stage a three-plant exhibit. Study rounds draw from your selected competition set.','intro'));
 const pool=eligible();const panel=group('panel',el('h3','Knowledge bowl'),el('p','Up to five questions. Each correct answer earns 8 coins, with a 15-coin bonus for a perfect multi-question round.'));
 let topic=R.topics[0];
 const ops=[...R.topics,'Nursery math','Review misses'].filter(t=>{
 if(t==='Review misses')return pool.some(p=>state.mistakes.includes(p.id));
 return R.quiz(pool,t).length>0;
 });
 const start=()=>{let src=pool;if(topic==='Review misses')src=pool.filter(p=>state.mistakes.includes(p.id));let qs=topic==='Nursery math'?R.benchMath(src):R.quiz(src,topic==='Review misses'?'Field marks':topic,state.mistakes);
 // A one-specimen set still supports active recall.
 qs=qs.map(q=>({...q,typed:q.options.length===1}));state.session={topic,qs,i:0,hits:0,answered:false};refresh()};
 panel.append(group('actions',select('Quiz topic',ops.map(x=>[x,x]),topic,v=>topic=v),button('Enter quiz',start,'primary')));board.append(panel);
 R.designs.forEach((d,i)=>board.append(group('panel',el('h3',d.name),el('p',d.brief),button('Stage exhibit',()=>design(i)))));
 if(state.wins.length){board.append(el('h2','Ribbon book'));for(const w of state.wins.slice(0,8))board.append(el('p','Day '+w.day+' · '+w.label+' · '+w.name+' · '+w.score+'/100 · +'+w.prize+' coins','panel'))}
}
function quizRound(){
 const round=state.session,q=round.qs[round.i],p=byId.get(q.id);
 board.append(el('p',round.topic+' · '+(round.i+1)+' / '+round.qs.length,'pill'),el('h1',q.prompt));const panel=group('panel');
 // Canvas alt text does not reveal the answer to a name-identification round.
 const illustration=icon(p,false,88);illustration.setAttribute('aria-label','Illustrated practice specimen');panel.append(illustration);
 function answer(value){if(round.answered)return;const normalize=s=>s.trim().toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'');const correct=normalize(value)===normalize(q.answer);round.answered=true;round.correct=correct;
 if(correct)round.hits++;
 if(correct&&!q.math){state.studied[p.id]=(state.studied[p.id]||0)+1;state.mistakes=state.mistakes.filter(id=>id!==p.id)}
 else if(!correct&&!q.math&&!state.mistakes.includes(p.id))state.mistakes.push(p.id);refresh()}
 if(round.answered){panel.append(el('strong',round.correct?'Correct!':'Answer: '+q.answer),el('p',q.why),button(round.i+1===round.qs.length?'Collect result':'Next question →',()=>{
 if(++round.i<round.qs.length){round.answered=false;refresh();return}
 const score=Math.round(100*round.hits/round.qs.length),prize=round.hits*8+(round.hits===round.qs.length&&round.hits>1?15:0);record(round.topic,score,prize);state.session=null;refresh();modal(R.grade(score)+' ribbon',el('p',round.hits+' / '+round.qs.length+' correct · '+score+' points'),el('strong','Prize: '+prize+' coins'),el('p','Missed specimens return in future rounds and appear under Review in the field guide.'))
 },'primary'))}
 else if(q.typed){const input=el('input');input.placeholder='Type the plant name';input.setAttribute('aria-label','Your answer');panel.append(input,button('Check answer',()=>answer(input.value)))}
 else panel.append(group('choices',...q.options.map(opt=>button(opt,()=>answer(opt)))));
 board.append(panel,button('Leave round',()=>{state.session=null;refresh('Round ended.')}));
}
function design(type){
 const d=R.designs[type],pool=eligible().filter(p=>state.owned[p.id]).sort((a,b)=>a.n.localeCompare(b.n));
 if(!pool.length){modal(d.name,el('p','Collect a plant from this set to enter an exhibit.'));return}
 const picks=d.slots.map((_,i)=>pool[i%pool.length]),preview=el('canvas','','scene'),redraw=()=>exhibit(preview,picks,type);redraw();
 const controls=d.slots.map((slot,i)=>{const label=el('label',slot);label.append(select(slot,pool.map(p=>[p.id,p.n]),picks[i].id,id=>{picks[i]=byId.get(id);redraw()}));return label});
 modal(d.name,el('p',d.brief),el('small','25 points per placement, 15 for distinct plants, 10 for the final palette requirement. Each show pays its best prize improvement per day.'),preview,...controls,button('Submit to judges',()=>{
 const scores=R.judge(type,picks),score=scores.reduce((a,b)=>a+b[1],0);state.showPrizes??={};if(state.showPrizes.day!==state.day)state.showPrizes={day:state.day};
 const value=Math.floor(score*.65),old=state.showPrizes[type]||0,prize=Math.max(0,value-old);state.showPrizes[type]=Math.max(value,old);
 record(d.name,score,prize);refresh();modal(R.grade(score)+' · '+score+'/100',el('strong',d.name),...scores.map(([label,n])=>el('p',label+' · '+n+' points')),el('p','Prize paid: '+prize+' coins.'),button('Restage exhibit',()=>design(type)))
 },'primary'));
}
render();
if('serviceWorker' in navigator){
 const root=new URL('../../',location.href);
 navigator.serviceWorker.register(new URL('plant-offline.js',root),{scope:root.pathname}).then(()=>navigator.serviceWorker.ready).then(()=>$('offline').textContent='Ready offline').catch(()=>$('offline').textContent='Offline installation unavailable');
}else $('offline').textContent='Offline installation unavailable';
