// The bench: pots arrive on a tray and go into crates. Bench Sort, Mystery Crates and the Daily Sort
// all run on this one engine; they differ in labels, feedback and what happens at the end.
import {fx} from '../../shared/feedback.mjs';
import {h,$,draggable,makeGhost,fly,pulse,say,wait,drift,sparkle,openDialog,closeDialog,needItemArt,reduced} from './ui.mjs';
import {app,get,show,topbar,tool,scene,driftKind,pot,mini,lookCloser,lessonCard,criterionLearned,learn,byId,catOf} from './app.mjs';
import {why} from './criteria.mjs';
import {record,save} from './state.mjs';

const TRAY=4,letters='ABCDE';
// cfg: {kind:'bench'|'mystery'|'daily', title, rounds:[{crit,cats,items,examples?,choices?,review?}], guided, back(), done(result)}
export async function playSort(cfg){
 const S=app.S,mystery=cfg.kind==='mystery',result={items:[],bestStreak:0,ruleRight:null,rounds:[]};
 if(cfg.rounds.some(r=>byId[r.crit].world==='item'))await needItemArt();
 let ri=-1,round,crit,queue=[],picked=null,streak=0,tries={},hinted=new Set(),busy=false,over=false,coachStep=cfg.guided?0:9;
 const progress=h('span',{class:'pill progress'}),combo=h('span',{class:'pill combo',hidden:true});
 const ask=h('p',{class:'ask'}),coach=h('p',{class:'coach',hidden:true});
 const tray=h('div',{class:'tray',role:'group','aria-label':'Plants waiting on the bench'});
 const whyEl=h('p',{class:'why',role:'status'});
 const crates=h('div',{class:'crates',role:'group','aria-label':'Crates'});
 const closer=tool('🔍','Closer',()=>{const id=picked||tray.querySelector('.pot')?.dataset.id;if(id)lookCloser(get(id),crit,{reveal:!mystery})},'Look closer');
 const hintBtn=tool('💡','Hint',()=>giveHint());
 const lessonBtn=tool('📖','Lesson',()=>lessonCard(crit,round.cats,{first:false}));lessonBtn.hidden=mystery;
 const stage=scene('stage');stage.append(h('div',{class:'status'},progress,combo),tray);drift(stage,driftKind(),5);
 const root=h('section',{class:'play sort crate-'+S.decor.crate+(mystery?' mystery':'')},ask,coach,stage,whyEl,crates);
 show('playing',topbar(cfg.title,cfg.back,lessonBtn,hintBtn,closer),root);
 app.cleanup=()=>{over=true;document.removeEventListener('keydown',keys)};

 const crateOf=cat=>crates.querySelector('[data-target="'+CSS.escape(cat)+'"]');
 const potOf=id=>tray.querySelector('.pot[data-id="'+CSS.escape(id)+'"]');
 function setPicked(id){
  picked=id;for(const p of tray.children)p.classList.toggle('picked',p.dataset.id===id);
  root.classList.toggle('has-pick',!!id);
  if(id){const rec=get(id);ask.textContent=rec.name+' — tap its crate, or drag it there.';say(rec.name+' picked up. Choose a crate.')}
  else ask.textContent=mystery?'What do the plants in each crate have in common?':crit.ask;
 }
 function tell(text,tone=''){whyEl.textContent=text;whyEl.className='why '+tone;pulse(whyEl,'in',400)}
 function coachSay(){
  const lines=['Tap a plant, then tap the crate it belongs in. You can also drag it.','Lovely. Not sure about one? Tap it, then press 🔍 Closer to see its painted plate.','A wrong crate just sends the plant back with a clue. Nothing is lost.'];
  coach.hidden=coachStep>=lines.length;if(!coach.hidden)coach.textContent=lines[coachStep];
 }
 function arrive(){
  while(tray.children.length<TRAY&&queue.length){const p=pot(get(queue.shift()),{cls:'live arrive'});p.style.setProperty('--i',tray.children.length);tray.append(p)}
  updateProgress();
 }
 function updateProgress(){
  const left=queue.length+tray.children.length;
  progress.textContent=(cfg.rounds.length>1?'Round '+(ri+1)+'/'+cfg.rounds.length+' · ':'')+left+' to sort';
  combo.hidden=streak<3;combo.textContent=streak+' in a row';
 }
 async function startRound(){
  ri++;round=cfg.rounds[ri];crit=byId[round.crit];queue=[...round.items];tries={};picked=null;
  result.rounds.push({crit:crit.id,marks:[]});
  root.dataset.crit=crit.id;
  if(!mystery&&(cfg.lessons!==false)&&!criterionLearned(crit.id)){await lessonCard(crit,round.cats);if(over)return}
  else if(!mystery&&round.newCats){await lessonCard(crit,round.cats,{first:false});if(over)return}
  crates.className='crates n'+round.cats.length;
  crates.replaceChildren(...round.cats.map((id,i)=>{
   const c=catOf(crit,id),pile=h('span',{class:'pile'});
   if(mystery)for(const ex of round.examples[id])pile.append(mini(get(ex),'example'));
   return h('button',{class:'crate arrive',type:'button',style:'--i:'+i,data:{target:id},'aria-label':(mystery?'Crate '+letters[i]+', holding '+round.examples[id].map(x=>get(x).name).join(' and '):c.label+'. '+c.tip)},
    h('kbd',{'aria-hidden':'true',text:i+1}),h('span',{class:'tag'},h('b',{text:mystery?'Crate '+letters[i]:c.label})),
    !mystery&&h('small',{class:'tip',text:c.tip}),pile);
  }));
  tray.replaceChildren();setPicked(null);
  tell(round.review?'A quick look back: '+crit.name+'.':mystery?'Each crate already holds two plants that belong together.':crit.name+'.','soft');
  coachSay();arrive();
  if(ri>0)fx.cue('whoosh');
 }
 // Returns true when the pot stays in the crate.
 async function place(el,target,ghost){
  if(busy&&!ghost||over)return false;
  const id=el.dataset.id,rec=get(id),cat=target.dataset.target,right=crit.of(rec)===cat;
  tries[id]??=0;
  if(!right){
   if(tries[id]===0){record(S,crit.id,id,false);result.rounds[ri].marks.push(0)}
   tries[id]++;streak=0;updateProgress();
   pulse(target,'shake',450);fx.tone(196,.13,'sine',.08);fx.buzz(16);
   const text=mystery?rec.name+' does not match the plants in that crate. Compare it with them, or look closer.':why(crit,rec);
   tell(text,'miss');say('Not that crate. '+text);
   if(coachStep<2){coachStep=2;coachSay()}
   return false;
  }
  const first=tries[id]===0&&!hinted.has(id);
  if(tries[id]===0){record(S,crit.id,id,first);result.rounds[ri].marks.push(first?2:1)}
  result.items.push({id,crit:crit.id,first});
  streak=first?streak+1:0;result.bestStreak=Math.max(result.bestStreak,streak);
  if(picked===id)setPicked(null);
  const g=ghost||makeGhost(el),pile=target.querySelector('.pile');
  el.remove();
  fx.cue('plant',1+Math.min(streak,10)*.04);
  const label=mystery?'Crate '+letters[round.cats.indexOf(cat)]:catOf(crit,cat).label;
  tell(mystery?'✓ '+rec.name+' fits with the others.':'✓ '+rec.name+': '+crit.mark(rec,cat)+'.','hit');say(rec.name+' sorted into '+label+'.');
  if(coachStep<1){coachStep=1;coachSay()}else if(coachStep===1&&result.items.length>=3){coachStep=9;coachSay()}
  await fly(g,pile);
  if(over)return true;
  pile.append(mini(rec,'plop'));pulse(target,'thump',420);fx.cue('pop',.8);
  if(streak>0&&streak%5===0){sparkle(target);fx.cue('good')}
  arrive();
  if(!tray.children.length&&!queue.length)endRound();
  return true;
 }
 async function endRound(){
  busy=true;save(S);
  root.classList.add('sweeping');fx.cue('whoosh');
  [...crates.children].forEach((c,i)=>setTimeout(()=>{pulse(c,'thump',420);sparkle(c,5)},i*140));
  await wait(900);
  if(over)return;
  if(mystery){result.ruleRight=await askRule();if(over)return}
  else if(cfg.kind==='bench')learn(crit.id);
  root.classList.remove('sweeping');busy=false;
  if(ri+1<cfg.rounds.length){crates.classList.add('leaving');await wait(260);if(!over)startRound()}
  else{over=true;document.removeEventListener('keydown',keys);cfg.done(result)}
 }
 // Mystery crates: name the rule once the tray is empty.
 function askRule(){
  return new Promise(resolve=>{
   let firstGuess=null;
   const note=h('p',{class:'why',role:'status'});
   const buttons=round.choices.map(id=>h('button',{type:'button',class:'choice',text:byId[id].name,onclick:e=>{
    const ok=id===crit.id;firstGuess??=ok;
    if(!ok){e.currentTarget.disabled=true;pulse(e.currentTarget,'shake',450);fx.tone(196,.13,'sine',.08);note.textContent='Not that one: sorting by “'+byId[id].name+'” would not fill the crates this way.';say(note.textContent);return}
    fx.cue('good');
    [...crates.children].forEach((c,i)=>{const cat=catOf(crit,round.cats[i]);c.querySelector('.tag b').textContent=cat.label;c.classList.add('revealed')});
    closeDialog();resolve(firstGuess);
   }}));
   say('What was the rule? Choose from '+round.choices.map(id=>byId[id].name).join(', '));
   openDialog('rule',h('p',{class:'eyebrow',text:'Tray empty'}),h('h3',{text:'What was the rule?'}),h('p',{text:'How were the plants sorted into these crates?'}),h('div',{class:'choices'},buttons),note)
    .then(()=>{if(firstGuess!==true){firstGuess??=false;resolve(false)}});
  });
 }
 function giveHint(){
  const id=picked||tray.querySelector('.pot')?.dataset.id;if(!id||busy)return;
  const rec=get(id),target=crateOf(crit.of(rec));hinted.add(id);if(picked!==id)setPicked(id);
  pulse(target,'glow',1400);fx.cue('tick');
  const text=mystery?'Hint: '+rec.name+' belongs with the plants in the glowing crate.':'Hint: '+why(crit,rec);
  tell(text,'soft');say(text);
 }
 draggable(root,{item:'.pot.live',onDrop:(el,target,ghost)=>target.classList.contains('crate')?place(el,target,ghost):false,
  onLong:el=>{setPicked(el.dataset.id);lookCloser(get(el.dataset.id),crit,{reveal:!mystery})},
  onHover:t=>{for(const c of crates.children)c.classList.toggle('over',c===t)}});
 root.addEventListener('click',e=>{
  const p=e.target.closest('.pot.live'),c=e.target.closest('.crate');
  if(p){fx.cue('tap');setPicked(picked===p.dataset.id?null:p.dataset.id);return}
  if(c){
   if(!picked){const only=tray.children.length===1?tray.children[0]:null;if(only)setPicked(only.dataset.id);else{tell('Pick a plant from the bench first, then choose its crate.','soft');pulse(tray,'nudge',500);return}}
   const el=potOf(picked);if(el)place(el,c,null);
  }
 });
 function keys(e){
  if(e.target.closest('dialog')||e.altKey||e.ctrlKey||e.metaKey)return;
  if(/^[1-9]$/.test(e.key)){const c=crates.children[+e.key-1];if(c){e.preventDefault();c.click()}}
  else if(e.key==='l'||e.key==='L'){e.preventDefault();closer.click()}
  else if(e.key==='h'||e.key==='H'){e.preventDefault();giveHint()}
  else if(e.key==='Escape'&&picked)setPicked(null);
 }
 document.addEventListener('keydown',keys);
 await startRound();
}
// Stars for a tray: share of plants placed correctly at the first try, with no hint.
export const accuracy=result=>result.items.length?result.items.filter(x=>x.first).length/result.items.length:0;
export const starsFor=acc=>acc>=.9?3:acc>=.7?2:1;
