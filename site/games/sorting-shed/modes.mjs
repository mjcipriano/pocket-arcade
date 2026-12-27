// Rope Loops, Shelf Shuffle and Tidy Three.
import {fx} from '../../shared/feedback.mjs';
import {h,draggable,makeGhost,fly,pulse,say,wait,drift,sparkle,notice} from './ui.mjs';
import {app,get,show,topbar,tool,scene,driftKind,pot,mini,lookCloser,finish,byId,catOf} from './app.mjs';
import {loops} from './criteria.mjs';
import {buildLoop,buildShelf,buildTidy} from './levels.mjs';
import {canMove,solved,solve as shelfSolve,hint as shelfHint} from './shelf.mjs';
import {solve as tidySolve} from './tidy.mjs';
import {record,save} from './state.mjs';


// ---------------------------------------------------------------- Rope Loops
const sideWords=(side,rec)=>{const c=byId[side[0]];return c.mark(rec,c.of(rec))};
export async function playLoops(n){
 const S=app.S,P=buildLoop(n,app.data),def=P.def,A=def.a[2],B=def.b[2];
 const names={a:'Only “'+A+'”',both:'Both',b:'Only “'+B+'”',none:'Neither'};
 let picked=null,done=0,first=0,over=false;const tries={},count={a:0,both:0,b:0,none:0};
 const progress=h('span',{class:'pill progress'}),ask=h('p',{class:'ask'}),whyEl=h('p',{class:'why',role:'status'});
 const tray=h('div',{class:'tray',role:'group','aria-label':'Plants waiting'});
 const region=k=>h('button',{class:'region r-'+k,type:'button',data:{target:k},'aria-label':names[k]},h('span',{class:'slots'}));
 const venn=h('div',{class:'venn rope-'+S.decor.rope},
  h('div',{class:'ring ring-a','aria-hidden':'true'}),h('div',{class:'ring ring-b','aria-hidden':'true'}),
  h('span',{class:'looptag tag-a',text:A}),h('span',{class:'looptag tag-b',text:B}),h('span',{class:'looptag tag-both',text:'both'}),
  region('a'),region('both'),region('b'));
 const none=h('button',{class:'region r-none',type:'button',data:{target:'none'}},h('b',{text:'Neither'}),h('span',{class:'slots'}));
 const closer=tool('🔍','Closer',()=>{const id=picked||tray.querySelector('.pot')?.dataset.id;if(id)lookCloser(get(id),null)},'Look closer');
 const stage=scene('stage low');stage.append(h('div',{class:'status'},progress),tray);drift(stage,driftKind(),4);
 const root=h('section',{class:'play loops'},ask,stage,whyEl,h('div',{class:'floor'},venn,none));
 show('playing',topbar('Rope Loops · '+n,()=>app.go('menu','loops'),closer),root);
 app.cleanup=()=>{over=true;document.removeEventListener('keydown',keys)};
 const queue=[...P.items];
 function arrive(){while(tray.children.length<4&&queue.length){const p=pot(get(queue.shift()),{cls:'live arrive'});p.style.setProperty('--i',tray.children.length);tray.append(p)}}
 arrive();
 const update=()=>{progress.textContent=(P.items.length-done)+' to place'};
 function setPicked(id){picked=id;for(const p of tray.children)p.classList.toggle('picked',p.dataset.id===id);ask.textContent=id?get(id).name+' — tap where it belongs: one loop, the overlap, or neither.':'Does each plant belong in one loop, both, or neither?'}
 // Which region is under a point: geometry of the two rings, not the buttons' boxes.
 function regionAt(x,y){
  const nr=none.getBoundingClientRect();if(x>=nr.left&&x<=nr.right&&y>=nr.top&&y<=nr.bottom)return none;
  const r=venn.getBoundingClientRect();if(x<r.left||x>r.right||y<r.top||y>r.bottom)return null;
  const R=r.width*.29,cy=r.top+r.height/2,inA=Math.hypot(x-(r.left+r.width*.345),y-cy)<=R,inB=Math.hypot(x-(r.left+r.width*.655),y-cy)<=R;
  return inA&&inB?venn.querySelector('.r-both'):inA?venn.querySelector('.r-a'):inB?venn.querySelector('.r-b'):none;
 }
 async function place(el,target,ghost){
  if(over)return false;
  const id=el.dataset.id,rec=get(id),k=target.dataset.target,right=P.answer[id]===k;tries[id]??=0;
  if(!right){
   tries[id]++;pulse(target,'shake',450);fx.tone(196,.13,'sine',.08);fx.buzz(16);
   const text=rec.name+': '+sideWords(def.a,rec)+'; '+sideWords(def.b,rec)+'.';
   whyEl.textContent=text;whyEl.className='why miss';say('Not there. '+text);return false;
  }
  if(tries[id]===0)first++;
  for(const side of [def.a,def.b])record(S,side[0],id,tries[id]===0);
  if(picked===id)setPicked(null);
  const g=ghost||makeGhost(el),slots=target.querySelector('.slots');el.remove();done++;update();
  fx.cue('plant',1+count[k]*.05);whyEl.textContent='✓ '+rec.name+': '+names[k].toLowerCase()+'.';whyEl.className='why hit';say(rec.name+' placed in '+names[k]+'.');
  await fly(g,slots);if(over)return true;
  slots.append(mini(rec,'plop'));count[k]++;fx.cue('pop',.8);
  arrive();
  if(done===P.items.length){
   over=true;save(S);pulse(venn,'thump',420);sparkle(venn,9);await wait(800);
   const acc=first/P.items.length;
   finish({mode:'loops',key:n,stars:acc>=.9?3:acc>=.7?2:1,title:A+' × '+B,lines:[first+' of '+P.items.length+' placed first time.',def.note],again:()=>playLoops(n),next:()=>playLoops(n+1),nextLabel:'Next loops'});
  }
  return true;
 }
 draggable(root,{item:'.pot.live',targetAt:regionAt,onDrop:place,onLong:el=>lookCloser(get(el.dataset.id),null),
  onHover:t=>{for(const r of root.querySelectorAll('.region'))r.classList.toggle('over',r===t)}});
 root.addEventListener('click',e=>{
  const p=e.target.closest('.pot.live');if(p){fx.cue('tap');setPicked(picked===p.dataset.id?null:p.dataset.id);return}
  const hit=e.target.closest('.region')||e.target.closest('.venn');if(!hit)return;
  // A real tap is placed by where it landed; a keyboard press by the focused region.
  const target=e.detail>0&&(e.clientX||e.clientY)?regionAt(e.clientX,e.clientY):e.target.closest('.region');if(!target)return;
  if(!picked){if(tray.children.length===1)setPicked(tray.children[0].dataset.id);else{whyEl.textContent='Pick a plant first, then choose where it goes.';whyEl.className='why soft';pulse(tray,'nudge',500);return}}
  const el=tray.querySelector('.pot[data-id="'+CSS.escape(picked)+'"]');if(el)place(el,target,null);
 });
 function keys(e){if(e.target.closest('dialog'))return;const k={1:'a',2:'both',3:'b',4:'none'}[e.key];if(k){e.preventDefault();root.querySelector('.r-'+k).click()}else if(e.key==='l'||e.key==='L')closer.click();else if(e.key==='Escape')setPicked(null)}
 document.addEventListener('keydown',keys);
 update();setPicked(null);
 whyEl.textContent='Keys 1 to 4 choose: left loop, overlap, right loop, neither.';whyEl.className='why soft';
}
export const loopCount=loops.length;

// ---------------------------------------------------------------- Shelf Shuffle
export async function playShelf(n){
 const S=app.S,P=buildShelf(n,app.data),crit=byId[P.crit],cap=P.cap;
 let shelves=P.shelves.map(s=>[...s]),history=[],moves=0,hints=0,held=null,over=false,tags=false;
 const idx=()=>shelves.map(s=>s.map(p=>P.cats.indexOf(p.cat)));
 const progress=h('span',{class:'pill progress'}),ask=h('p',{class:'ask'}),whyEl=h('p',{class:'why',role:'status'});
 const rack=h('div',{class:'shelves crate-'+S.decor.crate,style:'--cap:'+cap});
 const undoBtn=tool('↶','Undo',()=>undo());
 const closer=tool('🔍','Closer',()=>{if(held!=null)lookCloser(shelves[held].at(-1).rec,crit);else{tell('Pick up a pot first, or press and hold any pot.','soft')}},'Look closer');
 const root=h('section',{class:'play shelf',data:{crit:P.crit}},
  h('div',{class:'hud'},progress,h('span',{class:'pill',text:crit.name}),h('span',{class:'grow'}),h('label',{class:'check'},h('input',{type:'checkbox',onchange:e=>{tags=e.target.checked;rack.classList.toggle('tags',tags)}}),' Tags')),
  ask,whyEl,rack);
 for(const s of shelves)for(const p of s)p.rec=get(p.id);
 show('playing',topbar('Shelf Shuffle · '+n,()=>app.go('menu','shelf'),undoBtn,tool('⟲','Restart',()=>restart()),tool('💡','Hint',()=>giveHint()),closer),root);
 app.cleanup=()=>{over=true};
 const tell=(text,tone='')=>{whyEl.textContent=text;whyEl.className='why '+tone};
 const full=s=>s.length===cap&&s.every(p=>p.cat===s[0].cat);
 function render(){
  rack.replaceChildren(...shelves.map((s,i)=>{
   const tidy=full(s),end=s.at(-1);
   return h('button',{class:'shelfrow'+(tidy?' tidy':'')+(held===i?' holding':''),type:'button',data:{target:i},'aria-label':'Shelf '+(i+1)+': '+(s.length?s.map(p=>p.rec.name).join(', ')+'. End pot: '+end.rec.name:'empty')+(tidy?'. Tidy: all '+catOf(crit,s[0].cat).label:'')},
    h('span',{class:'num','aria-hidden':'true',text:i+1}),
    s.map((p,j)=>h('span',{class:'pot small'+(j===s.length-1?' end':'')+(held===i&&j===s.length-1?' picked':''),data:{id:p.id}},mini(p.rec,'potspr'),h('i',{class:'cattag',text:catOf(crit,p.cat).label}))),
    tidy&&h('span',{class:'tag done',text:catOf(crit,s[0].cat).label+' ✓'}));
  }));
  progress.textContent='Moves '+moves+' · par '+P.par;
  ask.textContent=held!=null?shelves[held].at(-1).rec.name+' — tap a shelf to set it down.':'Only the end pot of a shelf moves. It can join a matching pot, or an empty shelf.';
 }
 function attempt(from,to){
  if(over||from===to){held=null;render();return false}
  const a=shelves[from].at(-1),b=shelves[to].at(-1);
  if(!canMove(idx(),from,to,cap)){
   const text=shelves[to].length>=cap?'That shelf is full.':a.rec.name+': '+crit.mark(a.rec,a.cat)+'. '+b.rec.name+': '+crit.mark(b.rec,b.cat)+'. Look at '+crit.look+'.';
   tell(text,'miss');say('It cannot go there. '+text);fx.tone(196,.13,'sine',.08);fx.buzz(16);held=null;render();pulse(rack.children[to],'shake',450);
   if(b&&a.cat!==b.cat){record(S,crit.id,a.id,false)}
   return false;
  }
  history.push(shelves.map(s=>[...s]));shelves[to].push(shelves[from].pop());moves++;held=null;
  fx.cue('plant',1+Math.min(moves,12)*.02);
  tell(b?'✓ '+a.rec.name+' and '+b.rec.name+' match: '+catOf(crit,a.cat).label+'.':'','hit');
  if(b)record(S,crit.id,a.id,true);
  say(a.rec.name+' moved to shelf '+(to+1)+'.');render();
  pulse(rack.children[to],'thump',420);
  if(full(shelves[to])){fx.cue('good');sparkle(rack.children[to],6)}
  if(solved(idx(),cap))win();
  else if(!shelfSolve(idx(),cap,120000)){
   // The solver finds no way through from here: say so at once rather than letting the player wander.
   const text='These shelves cannot be tidied from here. Press Undo to take that move back.';
   tell(text,'miss');say(text);pulse(undoBtn,'glow',1600);
  }
  return true;
 }
 async function win(){
  over=true;save(S);await wait(700);
  const stars=!hints&&moves<=P.par+1?3:moves<=P.par+5?2:1;
  finish({mode:'shelf',key:n,stars,title:'Shelves tidy',lines:['Sorted by '+crit.name.toLowerCase()+' in '+moves+' moves (par '+P.par+').'+(hints?' Hints used: '+hints+'.':'')],again:()=>playShelf(n),next:()=>playShelf(n+1),nextLabel:'Next shelves'});
 }
 function undo(){if(!history.length||over)return;shelves=history.pop();moves++;held=null;fx.cue('tap');tell('Put back. Undo counts as a move.','soft');render()}
 function restart(){if(over)return;shelves=P.shelves.map(s=>[...s]);history=[];moves=0;held=null;fx.cue('whoosh');tell('Shelves reset.','soft');render()}
 function giveHint(){
  if(over)return;const m=shelfHint(idx(),cap);if(!m){const text='Hint: these shelves cannot be tidied from here. Undo a move or two, then try another way.';tell(text,'soft');say(text);return}hints++;held=null;render();
  pulse(rack.children[m[0]],'glow',1400);pulse(rack.children[m[1]],'glow',1400);fx.cue('tick');
  const text='Hint: move '+shelves[m[0]].at(-1).rec.name+' from shelf '+(m[0]+1)+' to shelf '+(m[1]+1)+'.';tell(text,'soft');say(text);
 }
 draggable(root,{item:'.shelfrow .pot',canDrag:el=>el.classList.contains('end')&&!over,onDrop:(el,target,ghost)=>{const from=+el.closest('.shelfrow').dataset.target;if(!el.classList.contains('end')||!target.classList.contains('shelfrow'))return false;const ok=attempt(from,+target.dataset.target);if(ok)ghost.el.remove();return ok},
  onLong:el=>lookCloser(get(el.dataset.id),crit),onHover:t=>{for(const r of rack.children)r.classList.toggle('over',r===t)}});
 root.addEventListener('click',e=>{
  const row=e.target.closest('.shelfrow');if(!row||over)return;const i=+row.dataset.target;
  if(held==null){if(!shelves[i].length){tell('That shelf is empty.','soft');return}if(full(shelves[i])){tell('That shelf is already tidy.','soft');return}held=i;fx.cue('tap');render();rack.children[i].focus();say(shelves[i].at(-1).rec.name+' picked up.')}
  else{const to=i;attempt(held,to);rack.children[to]?.focus()}
 });
 render();tell('Each shelf should end up holding one kind. Sort by: '+crit.name.toLowerCase()+'.','soft');
}

// ---------------------------------------------------------------- Tidy Three
export async function playTidy(n){
 const S=app.S,P=buildTidy(n,app.data),crit=byId[P.crit];
 let stacks=P.stacks.map(s=>s.map(p=>({...p,rec:get(p.id)}))),rack=[],history=[],undos=0,hints=0,over=false,busy=false;
 const start=stacks.map(s=>[...s]);
 const progress=h('span',{class:'pill progress'}),ask=h('p',{class:'ask',text:'Take pots from the tops of the piles. Three of the same kind on the rack clear away.'}),whyEl=h('p',{class:'why',role:'status'});
 const piles=h('div',{class:'piles'}),rackEl=h('div',{class:'rack',role:'group','aria-label':'Holding rack'});
 const root=h('section',{class:'play tidy',data:{crit:P.crit}},
  h('div',{class:'hud'},progress,h('span',{class:'pill',text:crit.name})),
  ask,piles,whyEl,h('p',{class:'racklabel',text:'Holding rack'}),rackEl);
 show('playing',topbar('Tidy Three · '+n,()=>app.go('menu','tidy'),tool('↶','Undo',()=>undo()),tool('⟲','Restart',()=>restart()),tool('💡','Hint',()=>giveHint())),root);
 app.cleanup=()=>{over=true};
 const tell=(text,tone='')=>{whyEl.textContent=text;whyEl.className='why '+tone};
 const idx=()=>stacks.map(s=>s.map(p=>P.cats.indexOf(p.cat)));
 function render(){
  piles.replaceChildren(...stacks.map((s,i)=>{
   const top=s.at(-1),under=s.at(-2);
   return h('button',{class:'pile-btn'+(s.length?'':' empty'),type:'button',disabled:!s.length,data:{i},'aria-label':s.length?'Pile '+(i+1)+': '+top.rec.name+' on top, '+s.length+' pots':'Pile '+(i+1)+', empty'},
    under&&h('span',{class:'under','aria-hidden':'true'},mini(under.rec)),top&&h('span',{class:'pot small top',data:{id:top.id}},mini(top.rec,'potspr'),h('span',{class:'name',text:top.rec.name})),s.length>1&&h('span',{class:'count','aria-hidden':'true',text:'×'+s.length}));
  }));
  rackEl.replaceChildren(...Array.from({length:P.rack},(_,i)=>{const p=rack[i];return h('span',{class:'slot'+(p?' filled':'')},p&&mini(p.rec,'potspr'),p&&h('i',{class:'cattag show',text:catOf(crit,p.cat).label}))}));
  const left=stacks.flat().length+rack.length;progress.textContent=left+' pots left';
 }
 async function take(i){
  if(over||busy||!stacks[i].length)return;
  if(rack.length>=P.rack){tell('The rack is full. Undo a pot to try another order.','miss');pulse(rackEl,'shake',450);fx.tone(196,.13,'sine',.08);return}
  busy=true;history.push({stacks:stacks.map(s=>[...s]),rack:[...rack]});
  const btn=piles.children[i],topEl=btn.querySelector('.top'),g=makeGhost(topEl),p=stacks[i].pop();rack.push(p);
  fx.cue('tap',1.1);const slot=rackEl.children[rack.length-1];topEl.style.visibility='hidden';
  await fly(g,slot);if(over)return;
  render();pulse(rackEl.children[rack.length-1],'thump',420);fx.cue('plant');
  const same=rack.filter(x=>x.cat===p.cat);
  if(same.length===3){
   const label=catOf(crit,p.cat).label;
   [...rackEl.children].forEach((el,k)=>{if(rack[k]&&rack[k].cat===p.cat){el.classList.add('clearing');sparkle(el,5)}});
   for(const x of same)record(S,crit.id,x.id,true);
   tell('✓ Three of a kind: '+label+'. '+catOf(crit,p.cat).tip,'hit');say('Three '+label+' cleared: '+same.map(x=>x.rec.name).join(', ')+'.');fx.cue('good');
   await wait(520);if(over)return;rack=rack.filter(x=>x.cat!==p.cat);render();
  }else{tell(p.rec.name+': '+crit.mark(p.rec,p.cat)+'.','soft');say(p.rec.name+' on the rack: '+catOf(crit,p.cat).label+'.')}
  busy=false;
  if(!stacks.flat().length&&!rack.length){
   over=true;save(S);await wait(500);const used=undos+hints;
   finish({mode:'tidy',key:n,stars:used===0?3:used<=3?2:1,title:'All tidied away',lines:['Grouped by '+crit.name.toLowerCase()+(used?' with '+undos+' undo'+(undos===1?'':'s')+' and '+hints+' hint'+(hints===1?'':'s')+'.':' without a single undo.')],again:()=>playTidy(n),next:()=>playTidy(n+1),nextLabel:'Next pile'});
  }else if(rack.length>=P.rack){tell('The rack is full and nothing matches. Undo a pot to try another order.','miss')}
 }
 function undo(){if(!history.length||over||busy)return;const last=history.pop();stacks=last.stacks;rack=last.rack;undos++;fx.cue('tap');tell('Pot put back on its pile.','soft');render()}
 function restart(){if(over||busy)return;stacks=start.map(s=>[...s]);rack=[];history=[];fx.cue('whoosh');tell('Piles reset.','soft');render()}
 function giveHint(){
  if(over||busy)return;const path=tidySolve(idx(),P.rack,rack.map(p=>P.cats.indexOf(p.cat)));
  if(!path){tell('Hint: this rack cannot be cleared from here. Undo a pot first.','soft');return}
  hints++;const i=path[0];pulse(piles.children[i],'glow',1400);fx.cue('tick');
  const text='Hint: take '+stacks[i].at(-1).rec.name+' next.';tell(text,'soft');say(text);
 }
 draggable(root,{item:'.pile-btn .top',canDrag:()=>false,onDrop:()=>false,onLong:el=>lookCloser(get(el.dataset.id),crit)});
 root.addEventListener('click',e=>{const b=e.target.closest('.pile-btn');if(b)take(+b.dataset.i)});
 render();tell('Sort by: '+crit.name.toLowerCase()+'. Press and hold a pot to look closer.','soft');
}
