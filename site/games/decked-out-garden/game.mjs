import * as E from './engine.mjs';
import {icon} from '../acquire-all-the-plants/art.mjs';
import {mix,nurseryTier,quiz} from '../acquire-all-the-plants/rules.mjs';
import {events,eventRound,eventSkills} from '../acquire-all-the-plants/competitions.mjs';
const folder='../acquire-all-the-plants/';
const [plants,sets]=await Promise.all(['catalog','sets'].map(async n=>{const response=await fetch(folder+n+'.json');if(!response.ok)throw Error('Plant collection unavailable');return response.json()}));
const db=new Map(plants.map(p=>[p.id,p])),cards=new Map([...db,...E.extra]);
const key='pocket-arcade:decked-out-garden:v1',el=(tag,text='',cls='')=>Object.assign(document.createElement(tag),{textContent:text,className:cls});
const $=id=>document.getElementById(id),view=$('view'),dlg=$('dialog');
function group(cls,...children){const c=el('div','',cls);c.append(...children);return c}
function btn(t,fn,cls='',disabled=false){const b=el('button',t,cls);b.disabled=disabled;b.onclick=fn;return b}
function select(label,values,current,change){const l=el('label',label),d=el('select');for(const item of values){const [v,n]=Array.isArray(item)?item:[item,item];const o=el('option',n);o.value=v;d.append(o)}d.value=current;d.onchange=()=>change(d.value);l.append(d);return l}
function dialog(title,...nodes){dlg.replaceChildren(group('bar',el('h2',title),btn('Close',()=>dlg.close())),...nodes);if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function note(t){if(dlg.open){let alert=dlg.querySelector('[role=status]');if(!alert){alert=el('p');alert.setAttribute('role','status');dlg.append(alert)}alert.textContent=t;alert.scrollIntoView({block:'nearest'});return}$('notice').textContent=t;clearTimeout(note.timer);note.timer=setTimeout(()=>$('notice').textContent='',3200)}
const pool=()=>E.allowed(s,plants,sets),stock=()=>s.settings.strict?pool():plants.filter(p=>E.allowed({...s,settings:{...s.settings,lists:[]}},[p],[]).length);
const tools=()=>E.availableTools(s);
let s=E.fresh(),tab='Play',binderTerm='',binderKind='Collected',binderPage=0,addSlot=null,mode=0,studyEvent='Floriculture',studySkill='All event skills';
function validate(x){
 if(x?.version!==1||!x.settings||!Array.isArray(x.settings.lists)||!Array.isArray(x.settings.custom)||!Array.isArray(x.settings.packs)||!['Middle school','Standard','Advanced'].includes(x.settings.difficulty)||!Number.isSafeInteger(x.xp)||x.xp<0||!x.owned||!x.recipes||!x.daily||!Array.isArray(x.ribbons)||!Array.isArray(x.missed)||!Array.isArray(x.deck)||x.deck.length!==12||!x.deck.every(id=>cards.has(id))||!Object.entries(x.owned).every(([id,n])=>cards.has(id)&&Number.isSafeInteger(n)&&n>0)||!Object.values(x.recipes).every(d=>Array.isArray(d)&&d.length===12&&d.every(id=>cards.has(id))))throw Error('Invalid card collection.');
 const r=x.run;if(r){
 if(!Number.isInteger(r.mode)||!E.modes[r.mode]||!Array.isArray(r.deck)||!r.deck.every(id=>cards.has(id))||!['setup','match','result','reward','draft','path','study','end'].includes(r.phase))throw Error('Invalid run.');
 if(r.phase==='match'&&(!E.boards[r.board]||![r.hand,r.discard,r.draw].every(a=>Array.isArray(a)&&a.every(id=>cards.has(id)))||![r.foe,r.beds].every(a=>a?.length===3&&a.every(b=>Array.isArray(b.plants)&&b.plants.every(id=>db.has(id))))))throw Error('Invalid board.');
 }
 return x;
}
try{const raw=localStorage.getItem(key);if(raw)s=validate(JSON.parse(raw))}catch{}
if(!s.deck.length){s.deck=E.starter(s,pool());for(const id of s.deck)s.owned[id]=(s.owned[id]||0)+1}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{note('Save storage is full. Export your deck in Settings.')}}
function update(){save();render()}
function tone(win=false){if(!s.settings.sound)return;try{tone.ctx??=new AudioContext();const c=tone.ctx,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(win?523:330,c.currentTime);o.frequency.exponentialRampToValueAtTime(win?784:440,c.currentTime+.14);g.gain.setValueAtTime(.045,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.22);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+.24)}catch{}}
const artIDs=['F164','F160','N120','F168','N103','N114','F188','F162','lens','tray','shears','cloth'];
function atlas(i,cols,rows,file,cls){const a=el('span','',cls);a.style.backgroundImage='url('+file+')';a.style.backgroundSize=cols*100+'% '+rows*100+'%';a.style.backgroundPosition=(i%cols)*100/(cols-1)+'% '+Math.floor(i/cols)*100/(rows-1)+'%';a.setAttribute('aria-hidden','true');return a}
function picture(id){const i=artIDs.indexOf(id);if(i>=0)return atlas(i,4,3,'specimens.webp','plate');if(db.has(id)){const a=el('span','','plate pixel');a.append(icon(db.get(id),false,100));return a}
 const k=['mildew','aphids','wet','mites','rust','scorch','mulch','drain','wire','divide','scout','stake'].indexOf(id);return atlas(k<0?15:k,4,4,'fieldkit.webp','plate')}
const name=id=>cards.get(id)?.n||id;
function card(id,action,mini=false){const p=cards.get(id),b=btn('',action,mini?'card mini':'card');b.append(picture(id),el('strong',p.n),el('small',p.type||E.trait(p).split(' · ')[0]));b.setAttribute('aria-label',p.n);return b}
function inspect(id){const p=cards.get(id);const detail=db.has(id)?disclose('Compare field views',group('comparison',...['Side','Overhead'].map((label,i)=>{const f=el('figure');f.append(icon(p,!!i,90),el('figcaption',label));return f}))):el('span');
 dialog(p.n,group('specimen',picture(id)),el('i',p.s||p.type),el('p',p.clue),el('p',db.has(id)?E.trait(p):p.type==='Case'?'Equip as a reference. Treat one stress and gain one care. During a matching case, refund the action.':p.pack),el('small',db.has(id)?['Standard','Limited','Rare'][nurseryTier(p)]+' stock · '+p.ref.join(' / '):'Decked Out Garden'),detail)}
const rank=()=>s.xp>=250?'Head grower':s.xp>=60?'Journeyman grower':'Apprentice grower';
function render(){
 view.replaceChildren();if(window.parent!==window)document.querySelector('header>b').textContent='♧ '+rank();$('xp').textContent=s.xp+' XP';$('prefs').onclick=settings;
 $('nav').replaceChildren(...['Play','Deck','Binder'].map(n=>btn(n,()=>{tab=n;addSlot=null;render();window.scrollTo(0,0)},tab===n?'active':'')));
 if(tab==='Deck')deckView();else if(tab==='Binder')binder();else if(s.run)runView();else home();
}
function home(){
 view.append(el('h1','Choose your game'));
 const grid=group('modes');E.modes.forEach(([n,d],i)=>{const b=btn('',()=>{mode=i;setup()},'mode');b.append(atlas(i,3,2,'festival.webp','venue'),group('caption',el('strong',n),el('small',d)));grid.append(b)});view.append(grid);
 if(s.ribbons.length)view.append(disclose('Ribbon book · '+s.ribbons.length,...s.ribbons.slice(-15).reverse().map(x=>el('p',x))));
}
function disclose(label,...nodes){const d=el('details');d.append(el('summary',label),...nodes);return d}
function setup(){
 if(studyEvent==='Review misses'&&!s.missed.some(q=>!q.id||pool().some(p=>p.id===q.id)))studyEvent='Floriculture';
 let board=mode===1?s.level%3:0,boss=0;const opts=[atlas(mode,3,2,'festival.webp','banner'),el('p',E.modes[mode][1]),el('small',pool().length+' study plants · '+s.settings.difficulty)];
 if(mode===0)opts.push(select('First client',E.boards.map((b,i)=>[i,b.name]),board,v=>board=+v));
 if(mode===1)opts.push(atlas(12+s.level%3,4,4,'fieldkit.webp','portrait'),el('p','Best of three. Your opponent: '+E.rivals[s.level%3]+'. A tie stays with the defending grower. Two bed ribbons win the match.'));
 if(mode===3)opts.push(el('p','A threatened bed takes two stress if it contains a tender plant in frost, or a plant without the low-water trait in heat. Reserve an action or protect the bed before the wave.'),select('Challenge',[['0','Glasshouse Breakdown · frost'],['1','Summer Lockdown · heat']],boss,v=>boss=+v));
 if(mode===4)opts.push(el('p','Draft six pairs. The date, plant pool, subject packs and difficulty set the seed. Your deck and rival draws are repeatable.'));
 const start=()=>{const today=new Date(),date=[today.getFullYear(),today.getMonth()+1,today.getDate()].join('-');const r=E.newRun(s,mode,stock(),date);s.run=r;r.boss=boss;
 if(mode===5){r.subject=studyEvent;r.qs=questions(r,studyEvent,studySkill,5);if(!r.qs.length){s.run=null;note('Choose a different skill or study list.');return}r.phase='study';r.index=0;r.hits=0}
 else if(mode===4){r.reward=E.options(r,stock(),[]);r.phase='draft'}
 else {E.begin(r,board,db,stock());if(mode===2)r.log='Final judge: Forest restoration. Choose a route after each match.'}
 dlg.close();update();window.scrollTo(0,0)};
 if(mode===5){
 const skills=el('div');const repaint=()=>{const e=events.find(x=>x.name===studyEvent);const list=e?['All event skills',...eventSkills(e,pool())]:studyEvent==='Plant identification'?['Field marks','Botanical names','Name that plant']:['Incorrect answers'];if(!list.includes(studySkill))studySkill=list[0];skills.replaceChildren(select('Skill',list,studySkill,v=>studySkill=v))};
 opts.push(select('Competition',['Plant identification',...events.map(e=>e.name),...(s.missed.some(q=>!q.id||pool().some(p=>p.id===q.id))?['Review misses']:[])],studyEvent,v=>{studyEvent=v;studySkill='All event skills';repaint()}),skills);repaint();
 }
 opts.push(btn('Begin '+E.modes[mode][0],start,'primary',!pool().length),btn('Configure packs',settings));dialog(E.modes[mode][0],...opts);
}
function questions(r,event,skill,n){
 const eligible=pool(),e=events.find(x=>x.name===event),rng=()=>E.random(r);
 if(event==='Plant identification')return quiz(eligible,skill,s.missed.map(q=>q.id),rng).slice(0,n).map(q=>({...q,station:skill,typed:q.options.length===1}));
 if(!e)return mix(s.missed.filter(q=>!q.id||eligible.some(p=>p.id===q.id)),rng).slice(0,n);
 let qs=eventRound(e,eligible,skill,n,[],rng);
 if(r.difficulty==='Advanced'&&skill==='All event skills'){
  const applied=e.skills.find(t=>/calculations|estimating|inventory|survey|Packout|sales/i.test(t));
  if(applied){const challenge=eventRound(e,eligible,applied,1,[],rng)[0];if(challenge&&!qs.some(q=>q.key===challenge.key)&&qs.length)qs[qs.length-1]=challenge}
 }
 if(r.difficulty==='Middle school')qs=qs.map(q=>q.options.length>2?{...q,options:mix([q.answer,q.options.find(v=>v!==q.answer)],rng)}:q);
 return qs;
}
function question(q,answer,r){
 const pane=group('question',el('small',q.station||'Field case'),el('h2',q.prompt));if(q.id&&db.has(q.id))pane.append(picture(q.id));
 if(q.numeric||q.typed){const input=el('input');input.inputMode=q.numeric?'decimal':'text';input.placeholder='Your answer';input.setAttribute('aria-label','Your answer');pane.append(input,btn('Check answer',()=>{if(input.value.trim())answer(input.value.trim())},'primary'));input.onkeydown=e=>{if(e.key==='Enter'&&input.value.trim())answer(input.value.trim())}}
 else for(const o of q.options)pane.append(btn(o,()=>answer(o)));
 return pane;
}
function grade(q,v){return q.numeric?Number(v.replaceAll(',',''))===Number(q.answer):v.trim().toLowerCase()===q.answer.toLowerCase()}
function remember(q,ok){s.missed=s.missed.filter(x=>x.prompt!==q.prompt);if(!ok)s.missed.push(q);s.missed=s.missed.slice(-70)}
function award(id){s.owned[id]=(s.owned[id]||0)+1}
function runView(){
 const r=s.run;view.append(group('bar',el('h1',E.modes[r.mode][0]),btn('Run menu',()=>dialog('Run menu',el('p','Your progress is saved after every move.'),btn('How to play',help),btn('End this run',()=>dialog('End this run?',el('p','Keep banked cards and XP. The current board will close.'),btn('End run',()=>{s.run=null;dlg.close();update()})))))));
 if(r.phase==='match')match(r);
 if(r.phase==='draft'||r.phase==='reward')draft(r);
 if(r.phase==='path')path(r);
 if(r.phase==='study')study(r);
 if(r.phase==='result')result(r);
 if(r.phase==='end'){view.append(el('h2',r.ending),el('p',r.mode===5?r.hits+' / '+r.qs.length+' correct':'Run score · '+r.history.reduce((a,b)=>a+b,0)),btn('Return to play',()=>{s.run=null;update()},'primary'))}
}
function help(){dialog('How to play',el('p','Tap a hand card to see its effect, then choose a bed. Plants stay in place. Aim to win two of three bed ribbons by the end of round four.'),el('p','Fill the printed role for +2 and match the site for +1. Different species earn variety. Canopy or Shade Cloth beside filtered-light foliage earns +2. Care adds up to three more points.'),el('p','End the round with an action left to shelter the threatened bed. Use Expert Call once per match for a chance at another action. Inspect the judging panel for the individual scores.'))}
function match(r){
 if(r.question){const q=r.question;
 if(r.feedback!==undefined)view.append(el('h2',r.feedback?'Correct · extra action earned':'Answer · '+q.answer),el('p',q.why),btn('Return to beds',()=>{delete r.feedback;r.question=null;update()},'primary'));
 else view.append(question(q,v=>{const ok=grade(q,v);remember(q,ok);if(ok){r.actions++;if(q.caseCard){award(q.caseCard);r.beds[r.target].guard=true;r.log='Case solved. The threatened bed is protected.'}}r.feedback=ok;update()},r));return}
 const board=E.boards[r.board],project=E.tally(r,db),versus=E.versus(r);
 view.append(...(r.mode===1?[]:[el('p',(versus?E.rivals[r.ref]:r.mode===3?(r.boss?'Summer Lockdown':'Glasshouse Breakdown'):board.name)+' · '+board.kind,'brief')]),group('status',el('b','Round '+r.round+'/4'),el('b',r.actions+' actions'),el('span',(r.mode===0||r.mode===2)?'Stop '+r.step+'/3':board.name)));
 if(r.mode===1)view.append(group('series',atlas(12+r.ref,4,4,'fieldkit.webp','portrait'),el('strong',E.rivals[r.ref].split(' · ')[0]),el('small','Series '+r.wins+' – '+(r.history.length-r.wins)+' · first to two')));
 const id=r.hand[r.selected];const grid=group('beds');
 project.forEach((v,i)=>{const b=btn('',()=>{if(id&&E.canPlay(r,id,i,db)){E.play(r,r.selected,i,db);tone();update()}else showBed(r,i)},'bed '+(v.won?'leading ':'')+(id&&E.canPlay(r,id,i,db)?'target':''));
 const garden=group('planting terrain'+r.board+(r.beds[i].shade||r.beds[i].plants.some(x=>E.trait(db.get(x)).startsWith('Canopy'))?' shaded':''));for(const x of r.beds[i].plants)garden.append(icon(db.get(x),false,42));if(!garden.childElementCount)garden.append(el('span','Open bed'));
 b.append(el('strong',v.goal),el('small',board.sites[i]),garden,el('b',v.total+' / '+v.target),el('small',v.won?'Ribbon held':'Ribbon open'));
 if(id&&E.canPlay(r,id,i,db)){const trial=structuredClone(r);E.play(trial,trial.selected,i,db);const gain=E.tally(trial,db)[i].total-v.total;b.append(el('small',gain?'Play · +'+gain:'Play here','delta'))}grid.append(b)});view.append(grid,el('p','Forecast → '+board.beds[r.target]+(versus?' · rival will plant here.':' · exposed plants risk stress.'),'forecast'));
 if(r.clue)view.append(el('p','Lens observation · '+E.extra.get(r.caseId).clue));
 if(id){view.append(group('selection',btn(name(id),()=>inspect(id),'cardlink'),el('small',db.has(id)?E.trait(db.get(id)):E.extra.get(id).clue)));if(!r.beds.some((_,i)=>E.canPlay(r,id,i,db)))view.append(el('small','No eligible target this turn. Choose another card or end the round.'))}
 view.append(el('small','Your hand · tap a card, then a highlighted bed'),group('hand',...r.hand.map((x,i)=>{const b=card(x,()=>{r.selected=r.selected===i?null:i;update()},true);if(i===r.selected)b.classList.add('chosen');return b})));
 view.append(group('actions',btn('End round',()=>{E.endRound(r,db);update()},'primary'),btn('Expert call',()=>expert(r),'',r.expert),btn('Judging',()=>dialog('Judge’s sheet',...project.map((x,i)=>group('line',el('strong',x.goal),el('p',x.rows.map(y=>y.join(' +')).join(' · ')),el('p',versus?'Rival: '+(r.foe[i].plants.map(name).join(', ')||'empty'):'Target '+x.target)))))),el('small',r.log));
}
function showBed(r,i){const v=E.tally(r,db)[i];dialog(v.goal,el('p',r.beds[i].plants.map(name).join(' · ')||'Empty planting space'),el('p',v.rows.map(([k,n])=>k+' '+n).join(' · ')),el('p','Goal '+v.target+(E.versus(r)?' · Rival: '+(r.foe[i].plants.map(name).join(', ')||'empty'):'')))}
function expert(r){
 r.expert=true;const cs=E.extra.get(r.caseId),health=s.settings.packs.includes('Plant health');
 if(health){
 const cases={
 mildew:['A pale coating on the leaf surface spreads between inspections. Which observation supports powdery mildew?','Powdery patches across the living leaf surface','A hard scale attached to a single vein','A root ball that stays saturated','The powdery surface growth is a useful field mark. Compare symptoms on multiple leaves.'],
 aphids:['The tips of a shoot curl and feel sticky. Which check is most informative?','Look under young leaves for soft-bodied colonies','Count the leaflets on an older leaf','Measure the depth of the pot','Sap-feeding aphids often gather on soft growth and leave honeydew.'],
 wet:['The plant wilts but the pot stays heavy. What should you check before watering again?','Drainage and root condition','Flower color and petal count','The number of unopened buds','A saturated root zone can limit oxygen and cause wilting.'],
 mites:['Leaves have pale stippling. What would a hand lens help you find?','Tiny moving mites and fine webbing','Large teeth on the leaf margin','Orange pustules inside the roots','Look on the undersides for mites and webbing to support the diagnosis.'],
 rust:['Orange-brown spots appear on several leaves. Which observation most strongly supports rust?','Raised pustules producing colored spore dust','Sticky droplets beneath a shoot tip','Dry marginal browning alone','Spore-producing pustules distinguish rust from many discolorations.'],
 scorch:['Only the exposed leaf margins browned after hot wind. Which comparison helps test for scorch?','Compare sheltered and exposed leaves of the same plant','Compare labels on two unrelated pots','Compare petal number before and after wind','A pattern matching exposure supports environmental injury.']
 };
 const [prompt,answer,b,c,why]=cases[cs.id];r.question={station:'Plant clinic',prompt,answer,options:mix(r.difficulty==='Middle school'?[answer,b]:[answer,b,c],()=>E.random(r)),why,caseCard:cs.id};
 }
 else r.question=questions(r,['Nursery/Landscape','Floriculture','Forestry'][r.board],'All event skills',1)[0];
 update();
}
function result(r){
 view.append(group('series',atlas(15,4,4,'fieldkit.webp','portrait'),el('h2',r.won?'Ribbon victory':'Judging complete')),...r.result.map(x=>group('line',el('strong',(x.won?'✿ ':'')+x.goal),el('span',x.total+' / '+x.target),el('small',x.rows.filter(y=>y[1]).map(([k,v])=>k+' '+v).join(' · ')||'No scoring plants'))),btn('Collect result',()=>{
 s.xp+=r.won?(r.master?60:30):8;if(r.mode===1&&r.wins<2&&r.history.length-r.wins<2){E.begin(r,(r.board+1)%3,db,stock());update();return}
 if(r.mode===1)r.won=r.wins===2;
 if(r.won){s.ribbons.push(E.modes[r.mode][0]+' · '+E.boards[r.board].name);if(r.mode===1)s.level++}
 if(r.mode===4)s.daily[r.dailyKey]=Math.max(s.daily[r.dailyKey]||0,r.history[0]);
 if(r.won||r.mode===0||r.mode===2){r.reward=E.options(r,stock(),tools());r.phase='reward'}else complete(r);
 update()},'primary'));
}
function complete(r){r.phase='end';r.ending=r.mode===5?'Study session complete':r.mode===4?'Daily best · '+s.daily[r.dailyKey]:r.wins+' match'+(r.wins===1?'':'es')+' won';tone(true)}
function draft(r){
 const loan=r.phase==='draft';view.append(el('h2',loan?'Draft pair '+(r.deck.length/2+1)+' of 6':'Choose a reward'),el('p',loan?'Take two copies for this run.':'Add a permanent card to your binder.'),group('picks',...r.reward.map(id=>group('pick',card(id,()=>{
 if(loan){r.deck.push(id,id);if(r.deck.length<12)r.reward=E.options(r,stock(),r.deck.length<6?[]:tools());else E.begin(r,Math.floor(E.random(r)*3),db,stock())}
 else{award(id);r.deck.push(id);if((r.mode===2||r.mode===0)&&r.step<3){r.step++;r.phase='path'}else complete(r)}
 tone(true);update()}),btn('Details',()=>inspect(id),'detail')))));
}
function path(r){
 if(r.examPicks){view.append(el('h2','Field exam reward'),el('p','Choose a card for your traveling deck.'),group('picks',...r.examPicks.map(id=>card(id,()=>{r.deck.push(id);delete r.examPicks;E.begin(r,2,db,stock());update()}))));return}
 view.append(el('h2',r.mode===0?'Choose your next client':'Festival paths'),el('p','Stop '+r.step+' of 3'));
 function next(i){r.ref=(r.ref+1)%3;E.begin(r,r.mode===2&&r.step===3?2:i,db,stock());update()}
 if(r.mode===0){for(const [i,b] of E.boards.entries())view.append(btn(b.name,()=>{r.master=false;next(i)}));
 if(s.xp>=60)view.append(btn('Master commission · higher targets, double XP',()=>{r.master=true;next((r.board+1)%3)}));else view.append(el('small','Master commissions open at 60 XP.'));return}
 view.append(el('p','Final judge · Forest restoration'),btn('Tool shed · add a tool',()=>{const t=tools();if(t.length)r.deck.push(t[Math.floor(E.random(r)*t.length)]);next(1)},'',!tools().length),
 btn('Potting bench · remove one card',()=>dialog('Thin your run deck',...Array.from(new Set(r.deck)).map(id=>btn(name(id),()=>{r.deck.splice(r.deck.indexOf(id),1);dlg.close();next(0)},'',db.has(id)&&r.deck.filter(x=>db.has(x)).length<=1)))),
 btn('Field exam · earn a draft pick',()=>{r.qs=questions(r,'Forestry','All event skills',1);r.index=0;r.hits=0;r.phase='study';update()}));
}
function study(r){
 const q=r.qs[r.index];view.append(el('p',(q.station||'Field notebook')+' · '+(r.index+1)+' / '+r.qs.length));
 if(r.feedback===undefined){view.append(question(q,v=>{r.feedback=grade(q,v);remember(q,r.feedback);if(r.feedback)r.hits++;update()},r));return}
 view.append(el('h2',r.feedback?'Correct':'Answer · '+q.answer),el('p',q.why),btn(r.index+1===r.qs.length?'Finish session':'Next question',()=>{
 delete r.feedback;if(++r.index<r.qs.length){update();return}
 s.xp+=r.hits*5;if(r.mode===2){if(r.hits){r.examPicks=E.options(r,stock(),tools());r.phase='path';}else E.begin(r,2,db,stock())}
 else if(r.hits){const track=events.find(e=>e.name===r.subject)?.track;
 const linked=stock().filter(p=>!track||p.ref.some(ref=>ref.startsWith(track)));r.reward=E.options(r,linked.length?linked:stock(),tools());r.phase='reward'}else complete(r);
 update()},'primary'));
}
function deckView(){
 const effective=buildNow();view.append(group('bar',el('h1','Your deck'),btn('Recipes',recipes)),el('p',s.deck.length+' slots · tap a card to replace it. '+(effective.join()!==s.deck.join()?'Loaner substitutes fill slots outside your current packs.':'')));
 if(addSlot!==null){const ids=Object.keys(s.owned).filter(id=>s.deck.filter((x,i)=>i!==addSlot&&x===id).length<s.owned[id]);
 view.append(el('h2','Replace '+name(s.deck[addSlot])),btn('Cancel',()=>{addSlot=null;render()}),group('library',...ids.map(id=>card(id,()=>{s.deck[addSlot]=id;addSlot=null;update()}))));return}
 view.append(group('library',...s.deck.map((id,i)=>card(id,()=>{addSlot=i;render()}))));
}
function buildNow(){return E.build(s,stock())}
function recipes(){const field=el('input');field.placeholder='Name this deck';field.maxLength=50;const names=Object.keys(s.recipes);
 dialog('Deck recipes',field,btn('Save recipe',()=>{const n=field.value.trim();if(!n||['__proto__','constructor','prototype'].includes(n))return;Object.defineProperty(s.recipes,n,{value:[...s.deck],configurable:true,enumerable:true,writable:true});save();recipes()}),...names.map(n=>btn('Equip '+n,()=>{s.deck=[...s.recipes[n]];dlg.close();update()})))}
function binder(){
 view.append(group('bar',el('h1','Card binder'),el('b',Object.keys(s.owned).length+' / '+cards.size)));
 const input=el('input');input.type='search';input.placeholder='Search name or field mark';input.value=binderTerm;const results=el('div');const redraw=()=>{
 const term=binderTerm.toLowerCase(),all=[...cards.values()].filter(p=>(binderKind!=='Collected'||s.owned[p.id])&&(binderKind!=='Cases'||p.type==='Case')&&(binderKind!=='Tools & care'||(p.type&&p.type!=='Case'))&&[p.n,p.s,p.clue].some(v=>v?.toLowerCase().includes(term)));
 const pages=Math.max(1,Math.ceil(all.length/18));binderPage=Math.min(binderPage,pages-1);
 results.replaceChildren(group('bar',btn('Previous',()=>{binderPage--;redraw()},'',binderPage===0),el('small',(binderPage+1)+' / '+pages+' · '+all.length+' cards'),btn('Next',()=>{binderPage++;redraw()},'',binderPage+1>=pages)),group('library',...all.slice(binderPage*18,binderPage*18+18).map(p=>{const b=card(p.id,()=>inspect(p.id));b.append(el('small',s.owned[p.id]?'Owned ×'+s.owned[p.id]:'Undiscovered'));return b})))};
 input.oninput=()=>{binderTerm=input.value;binderPage=0;redraw()};view.append(input,select('Pages',['Collected','All cards','Tools & care','Cases'],binderKind,v=>{binderKind=v;binderPage=0;redraw()}),results);redraw();
}
function settings(){
 const cfg=structuredClone(s.settings),locked=!!s.run;
 const checkbox=(n,y,fn)=>{const l=el('label','','check'),c=el('input');c.type='checkbox';c.checked=y;c.disabled=locked;c.onchange=()=>fn(c.checked);l.append(c,n);return l};
 const toggle=(list,v,on)=>on?[...new Set([...list,v])]:list.filter(x=>x!==v);
 const sound=el('input');sound.type='checkbox';sound.checked=cfg.sound;
 const snd=el('label','','check');snd.append(sound,'Game sounds');const field=el('textarea');field.value=cfg.custom.join(' ');field.disabled=locked;field.placeholder='Plant codes, e.g. F164 N120 F168';
 const lvl=select('Challenge level',['Middle school','Standard','Advanced'],cfg.difficulty,v=>cfg.difficulty=v);lvl.querySelector('select').disabled=locked;
 const list=disclose('Competition lists · '+(cfg.lists.length||'all'),el('p','Select any combination. With no selection, all lists are included.'),
 ...sets.map(a=>checkbox([a.name,a.division,a.years].filter(Boolean).join(' · '),cfg.lists.includes(a.id),on=>cfg.lists=toggle(cfg.lists,a.id,on))),checkbox('Personal class roster',cfg.lists.includes('personal'),on=>cfg.lists=toggle(cfg.lists,'personal',on)),field);
 const transfer=el('textarea');transfer.placeholder='Export or paste a Decked Out Garden backup';
 const file=el('input');file.type='file';file.accept='.json,application/json';
 function preview(raw){try{const data=JSON.parse(raw);if(data.game!==key)throw Error('Choose a Decked Out Garden backup.');const next=validate(data.progress);dialog('Restore collection?',el('p',Object.keys(next.owned).length+' collected cards · '+next.xp+' XP. This replaces your current deck and run.'),btn('Restore backup',()=>{try{localStorage.setItem(key,JSON.stringify(next));s=next;tab='Play';addSlot=null;dlg.close();render()}catch{note('Unable to restore this file.')}},'primary'))}catch(e){note(e.message)}}
 file.onchange=async()=>{const f=file.files[0];if(f&&f.size<6000000)preview(await f.text());else note('Choose a smaller backup.')};
 dialog('Settings',...(locked?[el('p','Finish or end the current run to change its rules.')]:[]),lvl,list,disclose('Subject packs',...E.subjects.map(n=>checkbox(n,cfg.packs.includes(n),on=>cfg.packs=toggle(cfg.packs,n,on)))),checkbox('Strict list for decks, rivals and rewards',cfg.strict,on=>cfg.strict=on),snd,
 btn('Save settings',()=>{const custom=field.value.trim().toUpperCase().split(/[\s,]+/).filter(Boolean);if(custom.some(id=>!db.has(id))){note('One or more plant codes are unknown.');return}cfg.custom=custom;cfg.sound=sound.checked;if(!E.allowed({...s,settings:cfg},plants,sets).length){note('Choose a list and plant pack with at least one eligible species.');return}s.settings=cfg;dlg.close();update()},'primary'),
 disclose('Backup & transfer',btn('Export collection',()=>{const txt=JSON.stringify({game:key,progress:s});transfer.value=txt;const url=URL.createObjectURL(new Blob([txt],{type:'application/json'})),a=el('a');a.href=url;a.download='decked-out-garden.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)}),file,transfer,btn('Preview pasted backup',()=>preview(transfer.value))),btn('How to play',help));
}
render();save();
if('serviceWorker' in navigator){
 const root=new URL('../../',location.href),expected=new URL(document.baseURI).pathname.match(/\/releases\/([a-f0-9]{40})\//)?.[1]||'development';
 async function check(){const worker=(await navigator.serviceWorker.ready).active;if(!worker)return;const ch=new MessageChannel();ch.port1.onmessage=e=>{if(e.data===expected)$('offline').textContent='Ready offline';ch.port1.close()};worker.postMessage('garden-installed-version',[ch.port2])}
 navigator.serviceWorker.addEventListener('controllerchange',check);navigator.serviceWorker.register(new URL('plant-offline.js',root),{scope:root.pathname,updateViaCache:'none'}).then(check).catch(()=>$('offline').textContent='Offline cache unavailable');
}
