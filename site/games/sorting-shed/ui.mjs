// Shared screen helpers: element builder, plant pictures, dragging, announcements and small animations.
import {fx} from '../../shared/feedback.mjs';
import {order} from '../acquire-all-the-plants/sprites.mjs';

export const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export function h(tag,attrs={},...kids){
 const el=document.createElement(tag);
 for(const [k,v] of Object.entries(attrs||{})){
  if(v==null||v===false)continue;
  if(k==='class')el.className=v;else if(k==='text')el.textContent=v;else if(k==='html')el.innerHTML=v;
  else if(k.startsWith('on'))el.addEventListener(k.slice(2),v);
  else if(k==='data')Object.assign(el.dataset,v);else if(k==='style')el.style.cssText=v;
  else el.setAttribute(k,v===true?'':v);
 }
 el.append(...kids.flat(3).filter(x=>x!=null&&x!==false));
 return el;
}
export const $=(sel,root=document)=>root.querySelector(sel);
export const asset=path=>new URL(path,import.meta.url).href;
export const wait=ms=>new Promise(ok=>setTimeout(ok,reduced()?0:ms));

// ---- pictures ----
const spot=new Map(order.map((id,i)=>[id,i]));
// The sprite sheet is large, so nothing waits for it: plants show a small seedling placeholder until it has arrived.
{const sheet=new Image(),url=asset('../acquire-all-the-plants/sprites.webp');
 sheet.onload=()=>{document.documentElement.style.setProperty('--sheet','url("'+url+'")');document.documentElement.classList.add('sheet-ready')};
 sheet.src=url}
let itemArt=null;const iconCache=new Map();
// The identification-list icons are only fetched when the Plant Clinic is opened.
export async function needItemArt(){itemArt??=await import('../acquire-all-the-plants/identart.mjs');return itemArt}
// Painted icons arrive with their sheet, so an icon seen for the first time fills in a moment later.
function setIcon(el,key){
 const put=pic=>{el.style.backgroundImage='url('+pic.url+')';el.classList.toggle('fine',pic.fine)},known=iconCache.get(key);
 if(known?.url)return put(known);
 const job=known||itemArt.itemPicture(key).then(c=>{const pic={url:c.toDataURL(),fine:c.classList.contains('paintedItem')};iconCache.set(key,pic);return pic});
 if(!known)iconCache.set(key,job);
 job.then(put);
}
// A picture of a record at any size: the pixel sprite for plants, the list icon for clinic items.
export function sprite(rec,cls=''){
 const el=h('span',{class:'spr '+cls,'aria-hidden':'true'});
 if(rec.kind==='plant'){const i=spot.get(rec.id)??0;el.style.setProperty('--c',i%24);el.style.setProperty('--r',Math.floor(i/24))}
 else{el.classList.add('icon');if(itemArt)setIcon(el,rec.art)}
 return el;
}
let plateSet=null;
export async function plateURL(id){
 plateSet??=(await import('../decked-out-garden/plates/index.mjs')).plates;
 return plateSet.has(id)?asset('../decked-out-garden/plates/'+id+'.webp'):null;
}

// ---- announcements ----
export function say(text){const live=$('#live');if(!live)return;live.textContent='';setTimeout(()=>{live.textContent=text},30)}
let noticeTimer;
export function notice(text,ms=2600){const n=$('#notice');n.textContent=text;n.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.classList.remove('show'),ms)}

// ---- dialog ----
// One dialog element serves every card. The promise settles when that card is dismissed, however
// it happens; a stale close event from the previous card never settles the next one.
let settleDialog=null;
const settle=()=>{const done=settleDialog;settleDialog=null;done?.()};
export function openDialog(cls,...kids){
 const d=$('#dialog');settle();
 d.className=cls;d.replaceChildren(...kids.flat().filter(Boolean));
 if(!d.open)d.showModal();d.scrollTop=0;
 return new Promise(ok=>{settleDialog=ok});
}
export function closeDialog(){const d=$('#dialog');if(d.open)d.close();settle()}
$('#dialog').addEventListener('close',e=>{if(!e.currentTarget.open)settle()});
export const starRow=(n,max=3,cls='')=>h('span',{class:'stars '+cls,role:'img','aria-label':n+' of '+max+' stars'},Array.from({length:max},(_,i)=>h('i',{class:i<n?'on':'',style:'--i:'+i,text:'★'})));

// ---- motion ----
export function pulse(el,cls,ms=500){if(!el)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);setTimeout(()=>el.classList.remove(cls),ms)}
export function makeGhost(el){
 const r=el.getBoundingClientRect(),g=el.cloneNode(true);
 g.classList.add('ghost');g.classList.remove('picked','lifted');g.removeAttribute('id');g.setAttribute('aria-hidden','true');g.tabIndex=-1;
 g.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';
 document.body.append(g);return {el:g,x:0,y:0,rect:r};
}
// Send a ghost to the middle of a target, shrinking as it lands; or home again when `back` is set.
export function fly(ghost,target,back=false){
 return new Promise(done=>{
  const g=ghost.el;
  if(reduced()||!target&&!back){g.remove();return done()}
  let x=0,y=0,scale=1;void g.offsetWidth;
  if(!back){const t=target.getBoundingClientRect();x=t.left+t.width/2-(ghost.rect.left+ghost.rect.width/2);y=t.top+t.height/2-(ghost.rect.top+ghost.rect.height/2);scale=.45}
  g.classList.add(back?'home':'land');
  g.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+scale+')';
  let ended=false;const end=()=>{if(ended)return;ended=true;g.remove();done()};
  g.addEventListener('transitionend',end,{once:true});setTimeout(end,back?420:300);
 });
}
// Drag with the pointer (mouse, pen or finger). Taps and keyboard presses arrive as ordinary clicks,
// so the same buttons work without dragging at all.
export function draggable(root,{item,targetAt,onDrop,onLong,onHover,canDrag}){
 let cur=null,swallow=false;
 const find=(x,y)=>targetAt?targetAt(x,y):document.elementsFromPoint(x,y).map(n=>n.closest?.('[data-target]')).find(Boolean)||null;
 const stop=()=>{if(!cur)return;clearTimeout(cur.long);onHover?.(null);cur=null};
 root.addEventListener('pointerdown',e=>{
  const el=e.target.closest(item);if(!el||!root.contains(el)||el.disabled||e.button>0||cur)return;
  cur={el,id:e.pointerId,x0:e.clientX,y0:e.clientY,lx:e.clientX,tilt:0,ghost:null,held:false};
  cur.long=setTimeout(()=>{if(cur&&!cur.ghost){cur.held=true;swallow=true;onLong?.(el)}},520);
  try{el.setPointerCapture(e.pointerId)}catch{}
 });
 root.addEventListener('pointermove',e=>{
  if(!cur||e.pointerId!==cur.id||cur.held)return;
  const dx=e.clientX-cur.x0,dy=e.clientY-cur.y0;
  if(!cur.ghost){if(Math.hypot(dx,dy)<9)return;clearTimeout(cur.long);if(canDrag&&!canDrag(cur.el)){cur.held=true;return}cur.ghost=makeGhost(cur.el);cur.el.classList.add('lifted');fx.cue('tap',1.2)}
  const speed=e.clientX-cur.lx;cur.lx=e.clientX;cur.tilt=reduced()?0:cur.tilt*.8+Math.max(-16,Math.min(16,speed*1.6))*.2;
  cur.ghost.el.style.transform='translate3d('+dx+'px,'+(dy-6)+'px,0) rotate('+cur.tilt.toFixed(1)+'deg) scale(1.12)';
  onHover?.(find(e.clientX,e.clientY));e.preventDefault();
 });
 const up=e=>{
  if(!cur||e.pointerId!==cur.id)return;
  const {el,ghost,held}=cur,x=e.clientX,y=e.clientY,cancelled=e.type==='pointercancel';stop();
  // Only the click that belongs to this very release is swallowed, so the next real tap always counts.
  if(ghost||held){swallow=true;setTimeout(()=>{swallow=false},0)}
  if(!ghost)return;
  const target=cancelled?null:find(x,y);
  Promise.resolve(target?onDrop(el,target,ghost):false).then(ok=>{if(!ok)fly(ghost,null,true).then(()=>el.classList.remove('lifted'))});
 };
 root.addEventListener('pointerup',up);root.addEventListener('pointercancel',up);
 // The click that follows a drag or a long press is not a tap.
 root.addEventListener('click',e=>{if(swallow){swallow=false;e.stopPropagation();e.preventDefault()}},true);
 root.addEventListener('contextmenu',e=>{if(e.target.closest(item))e.preventDefault()});
}
// A few leaves (or petals, or snow) drifting through the shed. Purely decorative.
export function drift(host,kind='leaf',n=6){
 if(reduced())return;
 const box=h('div',{class:'drift','aria-hidden':'true'});
 for(let i=0;i<n;i++)box.append(h('i',{class:kind,style:'--x:'+(5+Math.random()*90).toFixed(0)+'%;--d:'+(9+Math.random()*9).toFixed(1)+'s;--w:'+(-Math.random()*14).toFixed(1)+'s;--s:'+(.7+Math.random()*.7).toFixed(2)}));
 host.append(box);
}
export function sparkle(el,n=7){
 if(reduced()||!el)return;const r=el.getBoundingClientRect();
 for(let i=0;i<n;i++){const s=h('i',{class:'spark','aria-hidden':'true',style:'left:'+(r.left+r.width/2)+'px;top:'+(r.top+r.height/2)+'px;--a:'+(i/n*360+Math.random()*30)+'deg;--l:'+(26+Math.random()*30)+'px'});document.body.append(s);setTimeout(()=>s.remove(),700)}
}
// ---- ambience: a few soft bird notes now and then; a kettle if you own one ----
let ambience=null;
export function setAmbience(on,hasKettle=()=>false){
 clearTimeout(ambience);ambience=null;if(!on)return;
 const next=()=>{ambience=setTimeout(()=>{
  if(!document.hidden&&fx.sound){
   if(hasKettle()&&Math.random()<.18){[0,.16,.32,.5].forEach((t,i)=>setTimeout(()=>fx.tone(1150+i*90,.22,'sine',.012),t*1000))}
   else{const base=2300+Math.random()*900,n=2+Math.floor(Math.random()*3);for(let i=0;i<n;i++)setTimeout(()=>fx.tone(base+(i%2?260:0)+Math.random()*80,.07,'sine',.022),i*130)}
  }next()},9000+Math.random()*13000)};
 next();
}
