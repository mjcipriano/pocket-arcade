// Painted interface art and the small celebrations. Game rules live in engine.mjs.
export const uiArt=name=>new URL('ui/'+name+'.webp',import.meta.url).href;
const make=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
const calm=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
// A painted icon. If the picture cannot load, the plain symbol it replaces appears instead.
export function icon(name,fallback=''){
 const w=make('span','ico'),img=new Image();img.alt='';img.draggable=false;
 img.onerror=()=>{w.textContent=fallback;w.classList.add('plain')};img.src=uiArt('i-'+name);
 w.append(img);w.setAttribute('aria-hidden','true');return w}
export function face(ref,cls='portrait'){const a=make('span',cls+' face');a.style.backgroundImage='url("'+uiArt(ref==='judge'?'judge':'rival'+ref)+'")';a.setAttribute('aria-hidden','true');return a}
// Petals burst from an element (or the middle of the screen). Purely decorative, never blocks input.
export function burst(from,count=26){
 if(calm()||!document.body.animate)return;
 const r=from?.getBoundingClientRect?.(),x=r?.width?r.left+r.width/2:innerWidth/2,y=r?.width?r.top+r.height/2:innerHeight*.35,box=make('div','petals');box.setAttribute('aria-hidden','true');
 (document.querySelector('dialog.moment[open]')||document.body).append(box);
 for(let i=0;i<count;i++){const p=make('i'),a=Math.random()*Math.PI*2,d=70+Math.random()*170,hue=['#e87fa0','#f3c14b','#f7ead0','#d9546f','#8fb86a'][i%5];
  Object.assign(p.style,{left:x+'px',top:y+'px',background:hue});box.append(p);
  p.animate([{transform:'translate(0,0) rotate(0) scale(.4)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+(Math.sin(a)*d-50)+'px) rotate('+(200+Math.random()*300)+'deg) scale(1)',opacity:1,offset:.45},{transform:'translate('+Math.cos(a)*d*1.25+'px,'+(Math.sin(a)*d+220)+'px) rotate('+(500+Math.random()*400)+'deg) scale(.8)',opacity:0}],{duration:1300+Math.random()*900,easing:'cubic-bezier(.15,.7,.4,1)',fill:'forwards'})}
 setTimeout(()=>box.remove(),2400)}
// Full-screen moments (promotion, finished set) are shown one at a time, after any open dialog is closed.
const waiting=[];let live=null;
export function moment(m){waiting.push(m);setTimeout(next,350)}
function next(){
 if(live||!waiting.length)return;
 if(document.querySelector('dialog[open]')){setTimeout(next,600);return}
 const m=waiting.shift(),d=live=make('dialog','moment'),img=new Image(),go=make('button','primary',m.action||'Continue'),before=document.activeElement;
 img.alt='';img.src=uiArt(m.art);img.onerror=()=>img.remove();go.type='button';go.onclick=()=>d.close();
 d.setAttribute('aria-label',m.title);d.append(make('span','rays'),img,make('small','kicker',m.kicker),make('h2','',m.title),make('p','',m.text),go);
 d.onclose=()=>{d.remove();live=null;before?.isConnected&&before.focus({preventScroll:true});next()};
 document.body.append(d);d.showModal();m.cue?.();burst(img,36)}
// Shrinks any card name whose longest word is wider than its card, so names never break mid-word.
export function fitNames(root=document){
 const list=[...root.querySelectorAll('.card strong')];for(const n of list)n.style.removeProperty('font-size');
 const need=list.map(n=>[n,n.clientWidth,n.scrollWidth,parseFloat(getComputedStyle(n).fontSize)]);
 for(const [n,room,want,size] of need)if(room&&want>room)n.style.setProperty('font-size',Math.max(8.5,size*room/want*.95)+'px','important')}
