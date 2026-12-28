import {seedOf} from './rules.mjs';
const pigments={green:'#80ac67',lime:'#a5c764',gold:'#f3c357',peach:'#ef9760',pink:'#e890a9',red:'#de6256',blue:'#8baacd',purple:'#aa86bf',ivory:'#f5eed1',silver:'#b3cec1'};
function random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
const cache=new Map();
// Painted pixel sprites (96 px, one sheet) and garden backdrops. Until they load, or if they cannot, everything below draws itself.
let sheet=null,spots=null,sheetIn;const zones=[],sheetReady=new Promise(ok=>sheetIn=ok);
const load=path=>new Promise((ok,no)=>{const img=new Image();img.onload=()=>ok(img);img.onerror=no;img.src=new URL(path,import.meta.url).href});
export async function loadPaintings(){
 const parts=await Promise.allSettled([Promise.all([load('sprites.webp'),import('./sprites.mjs')]).then(([img,m])=>{spots=new Map(m.order.map((id,i)=>[id,i]));sheet=img;cache.clear();sheetIn()}),...Array.from({length:8},(_,i)=>load('zones/zone'+i+'.webp').then(img=>zones[i]=img))]);
 return parts.some(x=>x.status==='fulfilled')}
// The overhead sheet, the overhead ground and the property maps load the first time they are shown.
// Until then, or if one fails, the drawn version stands in (a failed file is tried again after ten seconds); onArt lets the page redraw when one arrives.
const later=new Map();let arrived=()=>{};
export const onArt=f=>arrived=f;
function want(path){
 const have=later.get(path);if(have instanceof Image)return have;
 if(!have||have<Date.now())later.set(path,load(path).then(img=>{later.set(path,img);if(path==='tops.webp')cache.clear();arrived()},()=>{later.set(path,Date.now()+1e4)}));
 return null}
const sheetFor=top=>!spots?null:top?want('tops.webp'):sheet;
export const overheadGround=zone=>want('zones/top'+zone+'.webp');
const paintedSprite=(p,top)=>sheetFor(top)&&spots.has(p.id);
export function sprite(p,top=false){
 const key=p.id+top;if(cache.has(key))return cache.get(key);
 if(paintedSprite(p,top)){
  const c=document.createElement('canvas'),i=spots.get(p.id),art=sheetFor(top),across=art.width/96;c.width=c.height=96;
  c.getContext('2d').drawImage(art,i%across*96,Math.floor(i/across)*96,96,96,0,0,96,96);cache.set(key,c);return c}
 const canvas=document.createElement('canvas');canvas.width=canvas.height=48;const g=canvas.getContext('2d'),rand=random(seedOf(p.id)),ink='#284e42',leaf=['#548150','#628e58','#518a68'][Math.floor(rand()*3)],light='#96b970',petal=pigments[p.color]||light;
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 const oval=(x,y,rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const dx=Math.round(rx*Math.sqrt(Math.max(0,1-j*j/(ry*ry||1))));rect(x-dx,y+j,dx*2+1,1,c)}};
 const line=(x,y,a,b,c,w=1)=>{const n=Math.max(Math.abs(a-x),Math.abs(b-y),1);for(let t=0;t<=n;t++)rect(x+(a-x)*t/n,y+(b-y)*t/n,w,w,c)};
 const blade=(x,y,a,b,width,c)=>{line(x,y,a,b,c);for(let j=1;j<=8;j++){const t=j/10;oval(x+(a-x)*t,y+(b-y)*t,Math.max(1,Math.round(Math.sin(t*Math.PI)*width)),1,c)}};
 const flower=(x,y,r=3)=>{for(let a=0;a<6;a++){const rad=a*Math.PI/3;oval(x+Math.cos(rad)*r,y+Math.sin(rad)*r,Math.max(1,r-1),Math.max(1,r-1),petal)}rect(x-1,y-1,3,3,p.color==='gold'?'#804d32':'#ffdc79')};
 const crown=(x,y,rx,ry)=>{oval(x,y,rx,ry,ink);for(let i=0;i<28;i++){const ang=rand()*6.28,rr=Math.sqrt(rand());oval(x+Math.cos(ang)*rx*.82*rr,y+Math.sin(ang)*ry*.82*rr,2+Math.floor(rand()*3),2+Math.floor(rand()*3),i%4?leaf:light)}};
 const f=p.form,woody=['tree','shrub','conifer'].includes(f),foliage=['palm','fern','leaf','grass','rosette','succulent','herb','cactus','vine','runner','trail'].includes(f);
 if(top){
  // Overhead sprites contain plant tissue only; the scene supplies its own ground.
  if(woody){
   if(f==='conifer'){for(let k=0;k<4;k++)for(let i=0;i<10;i++){let a=i*.628+k*.38,r=19-k*4;blade(24,24,24+Math.cos(a)*r,24+Math.sin(a)*r,3,k%2?leaf:ink)}}
   else{const span=f==='tree'?14:10;for(let k=0;k<8;k++){
    const a=k*Math.PI/4+rand()*.22,x=24+Math.cos(a)*span,y=24+Math.sin(a)*span*.88;
    line(24,24,x,y,ink,2);oval(x,y,4+Math.floor(rand()*3),4+Math.floor(rand()*3),k%2?leaf:ink);oval(x-1,y-2,3,2,k%2?light:leaf)
   }oval(24,23,6,5,leaf);oval(22,21,3,2,light)}
  }else{
   const rays=f==='grass'||f==='fern'?18:9;
   for(let i=0;i<rays;i++){const a=i*6.28/rays+rand()*.2,r=12+rand()*9;blade(24,25,24+Math.cos(a)*r,25+Math.sin(a)*r,f==='grass'?1:f==='succulent'?4:3,i%3?leaf:light)}
   if(!foliage){if(['daisy','cup','bulb','orchid','spathe'].includes(f))flower(24,22,5);else for(let i=0;i<7;i++)flower(14+rand()*20,15+rand()*17,2)}
  }
 }else if(woody){
  const shrub=f==='shrub';rect(22,shrub?27:18,4,shrub?15:24,'#74563d');line(24,33,13,22,'#74563d',2);line(24,29,34,18,'#74563d',2);
  if(f==='conifer'){for(let k=0;k<4;k++){const y=3+k*6,r=5+k*3;for(let j=0;j<11;j++)rect(24-Math.floor(r*j/10),y+j,1+2*Math.floor(r*j/10),1,j>8?ink:leaf)}}
  else{crown(24,shrub?28:18,shrub?18:16,shrub?11:14);if(['pink','ivory','purple','red','gold'].includes(p.color))for(let i=0;i<10;i++)rect(13+rand()*21,(shrub?22:12)+rand()*11,2,2,petal)}
 }else if(f==='cactus'){oval(24,29,10,14,ink);oval(23,27,8,12,leaf);for(let x=18;x<=29;x+=4)line(x,20,x,36,light);for(let i=0;i<12;i++)rect(18+rand()*12,20+rand()*14,1,1,'#eed19e')}
 else if(['vine','runner','trail'].includes(f)){let x=6,y=35;for(let i=0;i<8;i++){const nx=x+5,ny=f==='vine'?y-3:32+Math.sin(i)*5;line(x,y,nx,ny,ink);blade(nx,ny,nx+(i%2?4:-3),ny-7,3,i%2?leaf:light);x=nx;y=ny}}
 else if(f==='fern'||f==='palm'){const base=f==='fern'?40:22;if(f==='palm')rect(22,20,4,22,'#866c47');for(let i=0;i<7;i++){const x=4+i*6,y=8+Math.abs(i-3)*3;line(24,base,x,y,ink);for(let k=1;k<7;k++){let t=k/8,a=24+(x-24)*t,b=base+(y-base)*t;line(a,b,a-4,b+(f==='fern'?-3:3),leaf,2);line(a,b,a+4,b-2,light)}}}
 else if(foliage){for(let i=0;i<9;i++){let x=5+i*4.6,y=8+rand()*11+Math.abs(i-4)*2;blade(24,40,x,y,f==='grass'?1:f==='succulent'?4:3,i%2?leaf:light);if(f==='leaf'&&p.color!=='green')line(24,39,x,y,petal)}}
 else{
  for(let i=0;i<5;i++)blade(24,40,8+i*8,24+rand()*9,2,i%2?leaf:light);
  if(['spike','plume'].includes(f)){for(let i=0;i<3;i++){const x=15+i*9,y=5+Math.abs(i-1)*6;line(24,39,x,y,ink);for(let k=0;k<6;k++)oval(x+(k%2?2:-2),y+k*2,2+(f==='plume'?1:0),2,petal)}}
  else if(['cloud','spray','globe','mound','fruit'].includes(f)){for(let i=0;i<9;i++){const x=8+rand()*31,y=13+rand()*12;line(24,38,x,y,leaf);oval(x,y,f==='cloud'?2:3,2,petal);rect(x-1,y-1,1,1,'#ffe8b6')}}
  else{line(24,40,24,16,ink,2);if(f==='daisy')flower(24,15,6);else if(f==='bulb'||f==='cup'){oval(24,17,7,5,petal);for(let i=0;i<3;i++)oval(19+i*5,14-i%2*2,2,5,petal)}else if(f==='spathe'){blade(24,23,26,7,6,petal);line(23,21,24,13,'#f6c34b',2)}else{flower(21,14,4);flower(29,20,3)}}
 }
 // Shape the foliage around the growth habit before drawing species marks.
 if(!top&&f==='rosette'){for(let i=0;i<10;i++){let t=i*Math.PI/5;blade(24,31,24+Math.cos(t)*17,28+Math.sin(t)*7,4,i%2?leaf:light)}}
 if(!top&&f==='orchid'){line(15,39,25,11,ink);for(const [x,y] of [[25,10],[20,18],[17,25]]){oval(x-3,y,4,2,petal);oval(x+3,y,4,2,petal);oval(x,y+2,2,2,'#d17782');rect(x,y,2,1,'#f7d979')}}
 if(!top&&f==='fruit')for(let i=0;i<6;i++){const x=12+i*5,y=18+i%3*3;line(x,y-3,x,y,leaf);oval(x,y+2,3,3,petal)}
 if(!top&&f==='palm'){for(let i=0;i<5;i++)rect(22,22+i*4,3,1,'#594c38')}
 if(!top&&f==='herb'){for(const x of [13,23,32]){line(x,38,x,14,ink);for(let j=0;j<3;j++){blade(x,23+j*4,x-5,19+j*4,2,leaf);blade(x,21+j*4,x+4,16+j*4,2,light)}}}
 // Field marks that remain legible at icon scale.
 if(!top){
  if(/^Hydrangea/.test(p.s))for(const [x,y] of [[14,18],[24,13],[34,19]]){oval(x,y,5,4,petal);rect(x-2,y-2,3,2,'#ecd9d3')}
  if(/^Narcissus|^Hippeastrum/.test(p.s)){flower(24,14,5);oval(24,15,3,3,'#dfa84e');rect(23,14,2,2,'#aa7142')}
  if(/^Ginkgo/.test(p.s))for(const [x,y] of [[14,17],[24,10],[32,19]]){for(let i=-3;i<=3;i++)line(x,y+4,x+i*2,y-2-Math.abs(i%2),light)}
  if(/^Monstera/.test(p.s))for(let k=0;k<5;k++){const x=10+k*6;oval(x,22+k%2*5,4,6,leaf);g.clearRect(x+1,20+k%2*5,1,3)}
  if(/^Pinus/.test(p.s))for(let k=0;k<5;k++){let x=15+k*4,y=24-k%3*4;for(let j=-2;j<=2;j++)line(x,y,x+j*2,y-5+Math.abs(j),light)}
  if(/^Tradescantia|^Maranta|^Fittonia/.test(p.s))for(let k=0;k<4;k++){const x=12+k*7,y=20+k%2*5;oval(x,y,4,3,leaf);line(x-3,y+1,x+3,y-1,p.color==='green'?light:petal)}
  if(/^Betula|^Platanus/.test(p.s)){rect(22,29,4,13,'#d9ccaa');for(let y=31;y<42;y+=4)rect(22,y,2,1,ink)}
  if(/^Salix/.test(p.s))for(let i=0;i<8;i++)line(10+i*4,21,9+i*4,30+rand()*7,leaf);
  if(/^Opuntia/.test(p.s)){oval(14,23,5,8,leaf);oval(34,17,5,9,light);oval(12,15,3,4,petal)}
  if(/^Helianthus|^Rudbeckia/.test(p.s))oval(24,15,4,4,'#61472d');
  if(/^Echinacea/.test(p.s)){oval(24,13,3,4,'#945c34');for(let i=-2;i<=2;i++)line(24+i*2,15,24+i*3,21,petal,2)}
  if(/^Sansevieria|^Dracaena trifasciata/.test(p.s))for(let i=0;i<6;i++){let x=13+i*4;blade(x,40,x-3,10+i%3*4,2,leaf);for(let k=0;k<4;k++)rect(x-2,19+k*4,3,1,light)}
  if(/^Picea|^Abies|^Pinus/.test(p.s))for(let i=0;i<13;i++)rect(19+rand()*12,13+rand()*18,2,1,/^Picea/.test(p.s)?'#a8c2b6':light);
 }
 // Give each specimen a stable silhouette and highlights in both field views.
 const habit=random(seedOf('habit/'+p.id)),copy=document.createElement('canvas');copy.width=copy.height=48;
 const cg=copy.getContext('2d');cg.imageSmoothingEnabled=false;
 const w=39+Math.floor(habit()*9),h=39+Math.floor(habit()*9);
 cg.drawImage(canvas,Math.floor((48-w)/2),top?Math.floor((48-h)/2):45-h,w,h);
 const pixels=cg.getImageData(0,0,48,48),d=pixels.data;
 for(let i=0;i<d.length;i+=4){if(!d[i+3]||d[i+1]<=d[i])continue;const light=habit();if(light>.87){d[i]+=14;d[i+1]+=11;d[i+2]+=5}else if(light<.10){d[i]-=9;d[i+1]-=7}}
 cg.putImageData(pixels,0,0);
 cache.set(key,copy);return copy;
}
export function icon(p,top=false,size=64,phase='Mature',season=0){const c=document.createElement('canvas');if(top)c.className='overheadSprite';c.style.width=size+'px';c.setAttribute('aria-label',p.n+(top?' overhead illustration':' side illustration'));c.setAttribute('role','img');const draw=()=>{const art=lifeSprite(p,top,phase,season);c.width=c.height=art.width;c.classList.toggle('fine',art.width>48);c.getContext('2d').drawImage(art,0,0)};const late=()=>{draw();if(top)later.get('tops.webp')?.then?.(draw)};late();if(!spots)sheetReady.then(late);return c}
import {profile} from './husbandry.mjs';
export function lifeSprite(p,top,phase='Mature',season=0){
 const c=document.createElement('canvas'),fine=paintedSprite(p,top);c.width=c.height=fine?96:48;
 const g=c.getContext('2d');g.imageSmoothingEnabled=fine;if(fine)g.scale(2,2);
 const dot=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 if(phase==='Sprout'&&top){
  const seed=seedOf(p.id),angle=(seed%16)*Math.PI/8;
  for(let side of [-1,1])for(let j=1;j<8;j++)dot(23+side*Math.cos(angle)*j,23+side*Math.sin(angle)*j,j<6?3:2,3,side===1?'#719c5d':'#91b96e');
  dot(23,23,3,2,'#556e43');return c;
 }
 if(phase==='Sprout'){if(['tree','conifer','shrub'].includes(p.form)){dot(22,31,3,10,'#80613e');dot(18,28,7,4,'#719760');dot(25,25,5,5,'#92b571');return c}dot(23,32,2,9,'#466c42');dot(17,30,6,4,'#7ea758');dot(25,28,6,4,'#a2c567');dot(20,40,9,2,'#84623e');return c}
 const woody=['tree','shrub','conifer'].includes(p.form);
 if(phase==='Spent'||phase==='Dormant'){
  const bark=phase==='Dormant'?'#775d4a':'#847562',base=top?26:40;
  // From above, bare branches fork outward from the trunk.
  if(woody&&top){const rng=random(seedOf(p.id)),limb=(x,y,a,b,w)=>{for(const [d,col] of [[1,'#3d2c20'],[0,phase==='Dormant'?'#a07c5f':'#9a8c79']]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x+d,y+d);g.lineTo(a+d,b+d);g.stroke()}};
   for(let i=0;i<9;i++){const t=i*.698+rng()*.3,r=15+rng()*6,mx=24+Math.cos(t)*r*.55,my=24+Math.sin(t)*r*.55;limb(24,24,mx,my,2);for(const s of [-.32,.3])limb(mx,my,24+Math.cos(t+s)*r,24+Math.sin(t+s)*r,1)}
   dot(22,22,4,4,'#6b4f3a');
  }else if(woody){g.strokeStyle=bark;g.lineWidth=2;for(let i=0;i<9;i++){
   const x=9+(i*17+seedOf(p.id)%9)%32,y=top?7+i*4:6+i%4*4;
   g.beginPath();g.moveTo(24,base);g.lineTo(23,top?23:27);g.lineTo(x,y+4);g.lineTo(x+(i%2?3:-3),y);g.stroke();
  }}else{for(let i=0;i<6;i++){dot(12+i*4,base-4+i%2,4,2,bark);dot(14+i*4,base-7+i%3,2,4,bark)}}
  return c;
 }
 if(phase==='Young'&&top){g.drawImage(sprite(p,true),10,10,28,28);return c}
 // A painted youngster is the plant's own lower leaves, before any flowers.
 if(phase==='Young'&&!woody&&fine){g.drawImage(sprite(p),0,50,96,46,9,30,30,15);return c}
 if(phase==='Young'&&!woody){
  const rng=random(seedOf(p.id));for(let i=0;i<5;i++){let x=16+i*4,y=24+Math.floor(rng()*8);dot(x,y,3,38-y,'#698d58');dot(x-2,y-1,4,4,i%2?'#8fb469':'#73a15e')}return c;
 }
 const size=phase==='Young'?29:phase==='Dying'?32:phase==='Wilting'?39:47;
 const height=phase==='Wilting'||phase==='Dying'?size*.75:size;
 g.drawImage(sprite(p,top),Math.round((48-size)/2),top?(48-height)/2:45-height,size,height);
 if(phase==='Wilting'||phase==='Dying'||phase==='Frost stress'||(season===2&&profile(p).deciduous)){
  const pixels=g.getImageData(0,0,c.width,c.width),d=pixels.data;
  for(let i=0;i<d.length;i+=4)if(d[i+3]&&d[i+1]>d[i]){const v=d[i+1];d[i]=Math.min(245,v+35);d[i+1]=phase==='Dying'?v*.65:season===2?v*.74:v*.92;d[i+2]=v*.45}
  g.putImageData(pixels,0,0);
 }
 if(phase==='Mature'&&season!==0){
  const pix=g.getImageData(0,0,c.width,c.width),d=pix.data;
  for(let i=0;i<d.length;i+=4)if(d[i+3]&&d[i+1]>d[i]&&!(season===2&&profile(p).deciduous)){d[i]+=season===2?8:0;d[i+1]-=season===1?5:2;d[i+2]+=season===3?17:0}
  g.putImageData(pix,0,0);
 }
 if(phase==='Dying'||phase==='Wilting'){
  const rng=random(seedOf(p.id));for(let i=0;i<(phase==='Dying'?15:6);i++){const x=13+rng()*21,y=top?13+rng()*21:22+rng()*16;g.clearRect(x,y,2,2)}
  if(!top){for(let i=0;i<3;i++)dot(11+rng()*27,40+rng()*3,3,1,'#a18557')}
 }
 if(phase==='In bloom')for(let i=0;i<5;i++){let x=13+(i*13)%23,y=top?15+(i*7)%15:14+(i*9)%12;dot(x,y,3,2,pigments[p.color]||'#eac9a1');dot(x+1,y,1,1,'#ffebae')}
 return c;
}
const coords=[[31,60],[18,35],[58,75],[72,47],[82,69],[15,16],[50,20],[83,17]];
// Pin positions, the propagation hut last, for the painted map or the drawn one.
const paintedCoords=[[21,74],[10,50],[57,71],[71,51],[85,71],[14,20],[37,28],[92,30],[51,47]];
export const paintedMap=season=>!!want('zones/map'+season+'.webp');
export const mapLocations=season=>paintedMap(season)?paintedCoords:[...coords,[55,43]];
function studio(canvas,w,h){
 canvas.width=w*2;canvas.height=h*2;const g=canvas.getContext('2d');g.scale(2,2);g.imageSmoothingEnabled=!!sheet;
 const rect=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),a,b)};
 const poly=(points,c)=>{g.fillStyle=c;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 const ellipse=(x,y,a,b,c)=>{for(let i=-b;i<=b;i++){const dx=Math.round(a*Math.sqrt(Math.max(0,1-(i/b)**2)));rect(x-dx,y+i,2*dx+1,1,c)}};
 return {g,rect,poly,ellipse};
}
function pine(a,x,y,size=1){
 const {rect,poly}=a;rect(x-1,y,3,6*size,'#776249');
 for(let i=0;i<3;i++){let b=y-i*4*size,r=(8-i*1.8)*size;poly([[x-r,b],[x,b-11*size],[x+r,b]],['#395e50','#46715a','#58866b'][i])}
}
function cottage(a,x,y,scale=1){
 const {rect,poly}=a,r=(i,j,w,h,c)=>rect(x+i*scale,y+j*scale,w*scale,h*scale,c);
 r(1,1,34,18,'#e2b67f');r(27,-10,4,9,'#84594a');
 poly([[x-3*scale,y+2*scale],[x+11*scale,y-12*scale],[x+31*scale,y-12*scale],[x+39*scale,y+2*scale]],'#864c40');
 r(0,1,37,2,'#693e38');for(let i=0;i<5;i++)r(9+i*4,-7,3,1,'#b36953');
 r(16,7,6,12,'#655040');for(const i of [4,25]){r(i,6,6,7,'#5d7e7e');r(i+3,6,1,7,'#ead5a9');r(i,9,6,1,'#ead5a9')}
}
function glass(a,x,y,w,h){
 const {rect,poly}=a;const e=y+h*.32;poly([[x,e],[x+w*.22,y],[x+w*.75,y],[x+w,e],[x+w,y+h],[x,y+h]],'#91c2b6');
 poly([[x,e],[x+w*.22,y],[x+w*.73,y],[x+w*.49,e]],'#bfe0c9');
 rect(x,e,w,2,'#507f72');rect(x,y+h-3,w,3,'#4e7363');
 for(let i=0;i<6;i++){let xx=x+i*w/6;rect(xx,e,2,h*.68,'#629084');rect(xx+3,e+2,1,h*.38,'#cae8d5')}
}
export function estate(canvas,season){
 const a=studio(canvas,360,184),{rect,poly,ellipse}=a,rand=random(471),map=want('zones/map'+season+'.webp');
 if(map){a.g.imageSmoothingEnabled=true;a.g.drawImage(map,0,0,360,184);return}
 const grass=['#a9bd80','#93ac71','#b0a470','#cbd5c3'][season];
 rect(0,0,360,184,grass);
 for(let i=0;i<550;i++)rect(rand()*360,rand()*184,1+rand()*3,1,season===3?'#aabfb0':'#859c67');
 poly([[0,154],[42,138],[73,143],[122,170],[158,161],[200,150],[224,159],[218,167],[163,177],[125,183],[65,156],[38,152],[0,172]],'#79afb0');
 for(let i=0;i<9;i++)pine(a,8+i*10,33+i%3*4,1.1);
 for(let i=0;i<11;i++){let x=116+i*9,y=23+(i%3)*8;rect(x,y,3,8,'#775f49');ellipse(x+1,y-4,8,8,i%2?'#78935f':'#678856')}
 // Branching gravel lanes connect the cottage to each enclosure.
 for(const [x,y] of coords){let end=x*3.6,ey=y*1.84;rect(Math.min(153,end),ey,Math.abs(end-153)+3,4,'#dbc99e');rect(151,Math.min(ey,99),5,Math.abs(ey-99)+4,'#dbc99e')}
 rect(185,71,23,14,'#bb956d');poly([[181,72],[196,60],[212,72]],'#5a8478');rect(194,75,6,10,'#635745');
 cottage(a,92,91,1);rect(48,58,33,13,'#c5a17b');rect(44,55,40,4,'#81594a');rect(49,60,3,10,'#795e46');rect(75,60,3,10,'#795e46');
 for(let i=0;i<4;i++){rect(183,120+i*5,48,3,'#7c6546');for(let j=0;j<12;j++)rect(184+j*4,119+i*5,2,2,['#d78689','#e4bb5f','#aa92b3'][j%3])}
 glass(a,235,65,48,23);glass(a,278,10,54,24);
 for(let i=0;i<4;i++){rect(274,112+i*5,47,3,'#786b4a');for(let j=0;j<9;j++)rect(276+j*5,110+i*5,3,3,'#668759')}
 for(let i=0;i<12;i++){pine(a,279+i*7,169+(i%3)*4,.9)}
 for(let i=0;i<6;i++)rect(66+i*2,143+i/2,2,13,'#a98558');
}
export function crownShadow(g,x,y,size){g.fillStyle='#1f140a4d';g.beginPath();g.ellipse(x+2,y+3,size*.41,size*.4,0,0,7);g.fill()}
export function landscape(canvas,plants,zone,season,top,state,phase){
 const a=studio(canvas,320,145),{g,rect,poly,ellipse}=a,rand=random(61+zone);
 const indoor=[1,3,7].includes(zone),backdrop=!top&&zones[zone],soil=(backdrop?['#80593a','#8a6855','#8a5a38','#8b7760','#7d5b3c','#5d5236','#80593a','#5f5a48']:['#99815f','#8a6855','#a06e50','#8b7760','#947753','#746c50','#8c825f','#7d7963'])[zone];
 rect(0,0,320,145,indoor?'#d8debb':['#c0ddd8','#afcdd3','#dbc5a0','#d9e3dd'][season]);rect(0,47,320,98,indoor?'#bbac8a':season===3?'#cfd8c8':'#a1af76');
 if(backdrop){
  // Scenery ends just above the first row of beds; the plain ground fills the rest.
  const edge=[155,148,146,149,130,144,135,145][zone],keep=Math.min(edge,116);
  g.drawImage(backdrop,0,edge-keep,640,keep,0,0,320,58);g.drawImage(backdrop,0,edge+3,640,287-edge,0,58,320,87);
  if(!indoor){rect(0,58,320,87,'#5d6b3a2e');if(season>1)rect(0,0,320,145,season===2?'#d9822b2b':'#e6eef66b')}
 }else{
 if(zone===0){cottage(a,12,22,1.45);for(let x=75;x<320;x+=10)rect(x,40,3,15,'#eee0b8');rect(75,45,245,3,'#dac89d')}
 if(zone===1){rect(0,0,320,52,'#a97f60');for(let i=0;i<5;i++){rect(13+i*61,5,47,36,'#cee2ce');rect(35+i*61,6,2,34,'#90795d');rect(13+i*61,21,47,2,'#90795d')}rect(0,44,320,4,'#705542');for(let y=51;y<145;y+=9)rect(0,y,320,1,'#aa9474')}
 if(zone===2){ellipse(275,17,10,10,'#f4db98');for(let i=0;i<5;i++){poly([[i*84-34,48],[i*84+20,23],[i*84+87,48]],i%2?'#91a97b':'#839e78')}for(let i=0;i<60;i++)rect(rand()*320,40+rand()*12,2,2,['#db8d96','#edbb6c','#ad91bf'][i%3])}
 if(zone===3){glass(a,-8,-14,336,76);for(let i=0;i<8;i++)rect(i*44,52,3,70,'#5e8579');rect(0,47,320,3,'#577e70')}
 if(zone===4){rect(0,27,320,6,'#a19472');for(let x=5;x<320;x+=22)rect(x,22,3,26,'#927e5d');for(let i=0;i<5;i++){rect(9+i*66,42,5,16,'#7a9591');rect(5+i*66,40,12,3,'#588287')}}
 if(zone===5||zone===6){for(let i=0;i<(zone===5?43:13);i++){
  const x=rand()*325,y=24+rand()*27;if(zone===5){pine(a,x,y,.75+rand());}else{rect(x-2,y-10,4,21,'#88684e');ellipse(x,y-13,10,9,season===2?'#b38154':'#83a474')}}
  if(zone===5)poly([[0,87],[89,52],[130,50],[30,101]],'#8fb6a4');else{rect(230,35,48,5,'#88694e');rect(235,39,3,8,'#735b45');rect(270,39,3,8,'#735b45')}
 }
 if(zone===7){glass(a,0,-20,320,80);for(let i=0;i<14;i++){const x=i*25,y=53;rect(x,y-25,3,25,'#756849');for(let j=0;j<5;j++)poly([[x,y-24],[x-16+j*7,y-37-Math.sin(j)*7],[x-10+j*6,y-26]],'#608e6d')}ellipse(237,59,43,7,'#83b5ad')}
 }
 for(let i=0;i<(backdrop?60:110);i++)rect(rand()*320,(backdrop?62:55)+rand()*90,2,1,indoor?'#a39677':'#8b9d70');
 const boxes=[],ground=top&&overheadGround(zone);
 if(top)g.clearRect(0,0,320,145);
 if(ground){g.imageSmoothingEnabled=true;g.drawImage(ground,0,0,320,145);if(!indoor&&season>1)rect(0,0,320,145,season===2?'#d9822b2b':'#e6eef66b')}
 // The planting surfaces follow the architecture of each destination.
 for(let row=0;!top&&row<2;row++){
  const y=68+row*42;
  if(zone===0||zone===2){for(let j=0;j<3;j++){const x=6+j*104;ellipse(x+49,y+13,48,12,zone===0?'#bab799':'#856751');ellipse(x+49,y+11,46,10,soil);for(let k=0;k<8;k++)rect(x+8+k*11,y+16+k%2,4,2,zone===0?'#a59978':'#b78761')}}
  else if(zone===1||zone===3){rect(5,y+14,310,4,zone===1?'#845e42':'#537e75');for(let i=0;i<6;i++){const x=19+i*51;poly([[x,y+5],[x+23,y+5],[x+20,y+16],[x+3,y+16]],zone===1?'#b37a53':'#879d7b');rect(x-1,y+4,25,3,'#bd9770');rect(x+3,y+18,3,6,'#736758')}}
  else if(zone===4){for(let i=0;i<3;i++){rect(5,y+i*6,310,4,soil);rect(5,y+i*6+3,310,1,'#665c4c')}rect(4,y-1,3,22,'#657c78')}
  else if(zone===5){for(let i=0;i<9;i++){const x=8+i*36;ellipse(x,y+14+i%2*4,10,4,'#83916b');rect(x+2,y+10,6,2,'#9c9f84')}poly([[0,y+18],[49,y+8],[80,y+15],[110,y+11],[105,y+16],[79,y+19],[51,y+13],[0,y+24]],'#97b4a5')}
  else if(zone===6){for(let x=6;x<320;x+=51){ellipse(x+23,y+11,20,6,'#b0a580');ellipse(x+23,y+10,17,4,'#948761');rect(x+38,y+8,2,7,'#735e43');rect(x+35,y+6,8,4,'#e2d4a0')}}
  else{for(let j=0;j<3;j++){const x=4+j*105;poly([[x,y+10],[x+12,y],[x+85,y],[x+98,y+10],[x+87,y+19],[x+11,y+19]],'#91ac9d');ellipse(x+49,y+8,41,7,'#858365');rect(x+12,y+15,72,2,'#bdd2b1')}}
 }
 plants.forEach((p,i)=>{
 const x=9+i%6*51,y=44+Math.floor(i/6)*42,bed=state.owned[p.slot||p.id],life=phase(p,bed,state);
 const size=life==='Mature'||life==='In bloom'?Math.min(47,33+Math.floor(bed.age/2)):40;
 if(!top)ellipse(x+22,y+37,Math.floor(size/3),3,'#727958');else if(ground&&!['Dormant','Spent','Sprout'].includes(life))crownShadow(g,x+22,y+41-size/2,size);
 g.drawImage(lifeSprite(p,top,life,season),x+Math.floor((43-size)/2),y+41-size,size,size);
 boxes.push({p,x:x-1,y:y-3,w:47,h:43})});
 return boxes;
}
export function exhibit(canvas,picks,type,style=0,shifts=[[0,0],[0,0],[0,0]]){
 const a=studio(canvas,280,133),{g,rect,ellipse,poly}=a;const tones=['#9a5864','#3e7771','#745b85'],accent=tones[style];
 rect(0,0,280,133,type===0?'#f0e3c9':type===1?'#d4dfba':'#b9d6c4');
 if(type===0){
  for(let x=0;x<280;x+=14)rect(x,0,1,105,'#e5d5b9');rect(0,100,280,33,'#ae8463');rect(0,99,280,3,'#866a54');
  for(let i=0;i<8;i++)poly([[i*38,2],[i*38+18,3],[i*38+8,14+i%2*5]],i%2?accent:'#c39a62');
  ellipse(140,117,44,5,'#917251');
  const offsets=[[[-40,27],[0,4],[40,31]], [[-32,11],[2,20],[42,36]], [[-42,32],[0,14],[42,32]]][style];
  for(const i of [0,2,1]){const [dx,dy]=offsets[i];for(const mirror of [-1,1]){
   const x=140+dx+mirror*9+shifts[i][0],y=dy+7+(mirror+1)*3+shifts[i][1];
   poly([[139,101],[x,y+29],[x+2,y+28],[143,100]],'#526e4f');g.drawImage(sprite(picks[i]),x-20,y,40,40);
  }}
  const v=['#5b8993','#bd7f58','#709261'][style];poly([[115,86],[165,86],[158,113],[149,119],[130,119],[121,113]],v);rect(114,85,52,5,'#475e58');rect(125,94,4,13,'#c6d3ab');rect(122,106,36,4,accent);
 }else{
  for(let i=0;i<24;i++){const x=i*13;if(type===2)pine(a,x,34+(i%3)*5,1);else{rect(x,17,3,13,'#d2c9ac');rect(x,20,14,2,'#e7dcc0')}}
  ellipse(140,87,125,40,'#819376');ellipse(140,84,123,39,'#acb783');
  if(type===1){poly([[34,99],[110,73],[175,84],[247,70],[250,76],[175,92],[112,81],[45,105]],'#e2cfaa');rect(191,88,29,4,'#9b7558');rect(193,92,3,5,'#80664e');rect(215,92,3,5,'#80664e')}
  else{poly([[30,96],[98,82],[146,85],[236,63],[244,69],[147,93],[97,90],[39,104]],'#80aaa7');for(let i=0;i<7;i++)rect(119+i*3,78,2,17,'#bc9c74')}
  const coords=[[[81,17],[141,44],[192,73]],[[172,14],[91,46],[140,76]],[[123,12],[188,44],[76,72]]][style];
  picks.forEach((p,i)=>{const x=coords[i][0]+shifts[i][0],y=coords[i][1]+shifts[i][1],size=57-i*8;ellipse(x+size/2,y+size-5,18,4,'#829068');g.drawImage(sprite(p),x,y,size,size)});
  rect(22,111,37,10,'#eee3c3');rect(26,114,26,2,accent);rect(29,119,2,7,'#927858');
 }
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Exhibit with '+picks.map(p=>p.n).join(', '));
}
export function workbench(canvas,hut,plants,person=0){
 const a=studio(canvas,280,65),{g,rect,poly,ellipse}=a;
 rect(0,0,280,65,hut?'#cfb996':'#b9d4ba');rect(0,43,280,22,hut?'#927759':'#c3ad81');
 if(hut){
  for(let x=0;x<280;x+=19)rect(x,0,1,44,'#b29875');
  rect(82,3,106,29,'#6d8778');rect(85,5,100,24,'#c5dfcb');rect(134,5,3,25,'#8d9e86');rect(86,16,97,2,'#92aa92');
  for(let j=0;j<4;j++){rect(8+j*12,4,2,12,'#847258');rect(6+j*12,14,6,5,'#687a69')}
  rect(16,32,251,3,'#986e4d');rect(210,7,18,18,'#b88462');rect(208,6,22,3,'#8c6855');
 }else{
  for(let x=12;x<274;x+=21)poly([[x,0],[x+20,0],[x+29,16],[x+6,16]],x%2?'#b66c55':'#f4deb1');
  rect(16,15,4,37,'#775e43');rect(260,15,4,37,'#775e43');
  const shopper=person%6;
  rect(210,32,16,17,['#779083','#b26e5d','#7b84a0','#ad8956','#6c9a96','#9a798d'][shopper]);rect(207,34,4,10,'#a78065');
  rect(212,31,12,17,['#668787','#9c7568','#70799a'][person%3]);ellipse(218,24,5,6,['#b97f59','#cc966b','#9a654d'][person%3]);rect(211,18,13,3,'#69583d');rect(213,16,9,3,'#b6a163');
  if(shopper%2){rect(210,17,15,2,'#665647');rect(215,13,7,5,'#816b55')}else{rect(213,18,10,3,['#4f4640','#a6744d','#72574a'][shopper%3]);rect(212,19,2,8,'#655248')}
  rect(216,24,1,1,'#473c39');rect(220,24,1,1,'#473c39');rect(217,28,3,1,'#8c574b');
  if(shopper%3===1)rect(214,23,9,1,'#655d59');
  rect(220,37,6,3,'#be9070');rect(225,36,6,5,'#e6c18c');
 }
 for(let i=0;i<Math.min(7,plants.length);i++){const x=25+i*26;g.drawImage(sprite(plants[i]),x,22,24,24);poly([[x+6,40],[x+18,40],[x+16,49],[x+8,49]],hut?'#a67654':'#ba785a');rect(x+5,39,14,3,'#d79667')}
 rect(8,49,262,4,'#76573f');rect(16,53,7,10,'#805e45');rect(254,53,7,10,'#805e45');
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label',hut?'Rooting benches inside a timber propagation hut':'Striped farmers’ market stall with potted plants');
}

export function awardShelf(canvas,names){
 const a=studio(canvas,250,45),{rect,ellipse,poly}=a;
 rect(0,0,250,45,'#e2d4b5');for(let x=9;x<250;x+=15)rect(x,0,1,45,'#d7c7a4');
 rect(5,33,240,4,'#82664b');rect(12,37,7,5,'#98785a');rect(231,37,7,5,'#98785a');
 const colors=['#b67c57','#6d94ac','#d4aa4c','#c49a63'];
 names.forEach((name,i)=>{const x=24+i*54,color=colors[i%4];
 if(name.includes('can')){rect(x,17,18,13,color);poly([[x,23],[x-10,18],[x-8,14],[x+1,19]],color);rect(x+16,14,5,3,color);rect(x+20,15,2,10,color)}
 else if(name.includes('rosette')){poly([[x+3,20],[x+9,21],[x+5,32],[x+2,29],[x,30]],color);poly([[x+10,20],[x+14,20],[x+18,30],[x+14,29],[x+12,32]],color);ellipse(x+9,15,9,8,color);ellipse(x+9,15,4,4,'#e4cc80')}
 else if(name.includes('trowel')){poly([[x+3,22],[x+11,16],[x+15,21],[x+6,29],[x,31]],color);rect(x+13,14,4,5,'#856c43');rect(x+16,10,5,6,'#805a3f')}
 else{poly([[x,10],[x+22,10],[x+18,22],[x+12,24],[x+6,21]],color);rect(x+9,22,4,7,color);rect(x+4,29,15,3,color);rect(x-3,12,4,7,color);rect(x+21,12,4,7,color)}
 });
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Trophy shelf: '+(names.join(', ')||'empty'));
}

// Landmarks are drawn and hit-tested from the same coordinates.
// Returns where each landmark's label goes, as percentages of the map.
export function trailMap(canvas,route,season){
 const at=spots=>Object.fromEntries(['Bridge','Gate','Bench','Pond'].map((m,i)=>[m,spots[(i+route)%4]])),map=want('zones/trail'+route+'-'+season+'.webp');
 if(map){const {g}=studio(canvas,360,200);g.imageSmoothingEnabled=true;g.drawImage(map,0,0,360,200);return at([[24,12],[76,12],[24,86],[76,86]])}
 const a=studio(canvas,320,150),{g,rect,poly,ellipse}=a,rand=random(517+route);
 const points=[[54,48],[230,42],[104,106],[261,107]];
 const places=at(points);
 rect(0,0,320,150,['#b2c18b','#99b283','#c1bd91','#d8dfd0'][season]);
 for(let i=0;i<440;i++)rect(rand()*320,rand()*150,2,1,['#96a473','#c3ca99','#adc09a'][i%3]);
 for(const [x,y] of [[0,28],[57,29],[103,25],[160,25],[269,24],[302,30]]){
  if(route===1)for(let i=0;i<4;i++)pine(a,x+i*5,y+i%3*4,.8);
  else if(route===2&&x===160)glass(a,x,2,62,28);
  else if(route===3&&x===103)cottage(a,x,16,.65);
  else for(let i=0;i<9;i++){rect(x+rand()*20,y-rand()*9,2,3,'#768a5e');rect(x+rand()*20,y-rand()*9,3,2,route===0?'#eab475':'#b2a66a')}
 }
 g.beginPath();for(const [i,[x,y]] of [points[0],points[1],points[3],points[2],points[0]].entries()){if(i)g.lineTo(x,y);else g.moveTo(x,y)}g.lineWidth=7;g.strokeStyle='#dec798';g.stroke();
 let [x,y]=places.Bridge;poly([[x-39,y-19],[x-27,y-24],[x+37,y+13],[x+28,y+21]],'#72aaa8');
 for(let i=0;i<8;i++)rect(x-14+i*4,y-5,3,10,'#986d4a');rect(x-16,y-8,34,3,'#6f513b');rect(x-16,y+5,34,2,'#78573e');
 [x,y]=places.Gate;for(const offset of [-16,15])rect(x+offset,y-15,4,22,'#795b46');rect(x-13,y-10,28,3,'#b28e60');rect(x-13,y-2,28,3,'#b28e60');
 [x,y]=places.Bench;rect(x-16,y-9,32,5,'#945e44');rect(x-18,y-2,36,4,'#bc8558');rect(x-13,y+2,3,7,'#695540');rect(x+11,y+2,3,7,'#695540');
 [x,y]=places.Pond;ellipse(x,y,25,10,'#779d80');ellipse(x,y-1,22,8,'#78b6b1');rect(x-11,y-3,12,1,'#c8dfc8');for(let n=0;n<4;n++)rect(x+14+n*2,y-3-n,1,8,'#647e55');
 return at(points.map(([x,y])=>[100*x/320,100*(y+10)/150]));
}
