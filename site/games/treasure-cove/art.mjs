// Characters, props and the painted-art switch.
// Every picture in the game comes through this module (items via art-items.mjs), so the
// whole look can be replaced: list painted files in art/painted.json (e.g. ["cockle","nori","backdrop-reef"])
// and art/<name>.webp is used in place of the built-in SVG drawing.
import {itemSVG} from './art-items.mjs';
import {ITEM} from './items.mjs';
const O='#27384f';
let painted=new Set();
export async function loadPainted(){
  try{const r=await fetch(new URL('art/painted.json',import.meta.url));if(r.ok){const j=await r.json();painted=new Set(Array.isArray(j)?j:j.files||[])}}catch{}
  return painted;
}
export const hasPainted=name=>painted.has(name);
export const paintedURL=name=>new URL('art/'+name+'.webp',import.meta.url).href;
export function itemHTML(id,opts={}){
  if(painted.has(id)&&!opts.silhouette)return `<img class="ti" src="${paintedURL(id)}" alt="" draggable="false">`;
  return itemSVG(id,opts);
}
export function itemURL(id){return painted.has(id)?paintedURL(id):'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(itemSVG(id))}
const images=new Map();
export function itemImage(id){
  if(!images.has(id))images.set(id,new Promise(done=>{const im=new Image();im.onload=()=>done(im);im.onerror=()=>done(null);im.src=itemURL(id)}));
  return images.get(id);
}
export const itemName=id=>ITEM[id]?.name||'Something';

const p=(d,f,sw=3,extra='')=>`<path d="${d}" fill="${f}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const f=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
const l=(d,c=O,w=2,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const c=(x,y,r,fill,sw=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${O}" stroke-width="${sw}"/>`;
const dot=(x,y,r,fill,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${o}"/>`;
const svg=(vb,body,cls='',label='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" class="${cls}"${label?` role="img" aria-label="${label}"`:' aria-hidden="true"'}>${body}</svg>`;
const eye=(x,y,r=4)=>dot(x,y,r,O)+dot(x+r*.3,y-r*.35,r*.38,'#fff');

// ── Nori the mermaid ── faces right; the dive scene turns the m-* groups each frame.
// Original design: warm brown skin, deep indigo bob with a coral star clip, a seafoam knitted wrap,
// a coral-to-gold tail with a see-through golden fluke, and a woven satchel.
export const SKIN='#b9774f',SKIN_D='#96593a',HAIR='#43367a',HAIR_L='#7566c2',TAIL='#ef7f68',TAIL_D='#cf5a52',FIN='#f8cd62';
export function mermaidSVG(){
  const scales=[[92,56],[84,60],[92,66],[76,57],[76,66],[84,69],[68,61]].map(([x,y])=>l(`M${x-3} ${y-3}Q${x+3} ${y} ${x-3} ${y+3}`,'#ffb49c',2,.85)).join('');
  return svg('0 0 200 120',`
  <g class="m-body">
   <g class="m-hairback">${p('M150 34Q126 24 108 34Q96 40 84 32Q90 46 106 47Q96 54 86 55Q104 62 122 56Q136 60 150 56Z',HAIR)}${l('M144 40Q126 34 110 40M140 50Q122 50 106 53',HAIR_L,2.5,.8)}</g>
   <g class="m-armback">${p('M134 56Q148 62 160 70Q164 73 161 77Q146 73 131 64Z',SKIN_D,2.6)}</g>
   <g class="m-tail1">
    <g class="m-tail2">
     ${p('M68 54Q46 57 30 59.5L30 65.5Q46 69 68 70Z',TAIL)}${f('M66 69.6Q46 69 30 65.5L30 63Q46 65.5 66 66Z',TAIL_D,.6)}${l('M52 59.5Q56 62.5 52 65.5M42 60.5Q46 63 42 65.5','#ffb49c',2,.85)}
     <g class="m-fluke">${`<path d="M33 62.5Q20 48 2 38Q8 54 13 62.5Q8 71 2 88Q20 77 33 62.5Z" fill="${FIN}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round" opacity=".93"/>`}${l('M28 61.5Q16 52 8 46M28 63.5Q16 73 8 80M26 62.5L12 62.5','#e0a53a',2,.8)}</g>
    </g>
    ${p('M106 46Q84 44 64 53Q59 62 64 71Q84 77 106 74Z',TAIL)}${f('M106 74Q84 77 64 71Q62 68 62 65Q84 71 106 67Z',TAIL_D,.6)}${scales}
    ${p('M92 46Q84 34 72 36Q78 44 80 49Z',FIN,2.4)}
   </g>
   ${p('M104 47Q122 43 141 48L143 68Q122 77 104 73Z',SKIN)}
   ${p('M103 46Q107 60 103 75L110 75Q113 60 110 45Z',FIN,2.4)}${dot(106.5,53,1.6,'#fff7d6')}${dot(107.5,60,1.6,'#fff7d6')}${dot(106.5,67,1.6,'#fff7d6')}
   ${p('M121 44Q133 43 142 48L144 68Q133 74 121 75Q125 60 121 44Z','#44b8ab')}${l('M127 46Q130 60 127 73M134 46Q137 59 135 72','#d8f6ec',2.4,.9)}
   <g class="m-bag">${l('M139 47Q124 60 112 76','#8a5a3a',3)}${p('M100 73Q112 68 124 73L122 90Q112 95 102 90Z','#dcb574',2.6)}${p('M100 73Q112 68 124 73L123 80Q112 86 101 80Z','#c79650',2.4)}${l('M104 85L120 85M106 89L118 89','#b0844a',1.5,.8)}${c(112,81,2.6,'#fff7e6',1.6)}</g>
   ${p('M144 52L152 50L153 62L145 64Z',SKIN,2.6)}
   <g class="m-head">
    ${c(158,46,16.5,SKIN)}
    ${f('M163 56Q168 58 172 54Q170 62 163 61Z','#e9907c',.55)}
    <g class="m-eye">${`<ellipse cx="166" cy="46" rx="3.4" ry="4.6" fill="${O}"/>`}${dot(167,44.4,1.5,'#fff')}${l('M162 40Q166 37 171 39',O,2)}</g>
    ${l('M164.5 55Q168.5 58 172 54.5',O,2)}${l('M174 47Q176 49 174 51',SKIN_D,1.8)}
    ${p('M140 50Q136 26 158 26Q178 27 176 44Q168 34 156 37Q150 40 150 52Q146 58 142 56Z',HAIR)}${l('M146 34Q156 28 168 31',HAIR_L,2.5,.8)}
    ${p('M150 52Q146 62 150 68Q154 62 153 54Z',HAIR,2.4)}
    <g transform="translate(149 35) scale(.2)">${p('M0 -26L7 -8L26 -8L11 4L17 23L0 12L-17 23L-11 4L-26 -8L-7 -8Z','#ff8f7a',10)}</g>
   </g>
   <g class="m-arm">${p('M130 56Q146 65 161 76Q165 80 161 84Q144 79 127 66Z',SKIN,2.6)}${c(163,80.5,4.4,SKIN,2.4)}${p('M128 53Q137 54 141 59L138 67Q132 66 126 63Z','#44b8ab',2.4)}</g>
  </g>`,'mermaid');
}

// ── friendly creatures ──
export const CREATURES={
  pip:{name:'Pip',kind:'seahorse'},brine:{name:'Old Brine',kind:'turtle'},inkwell:{name:'Inkwell',kind:'octopus'},moss:{name:'Moss',kind:'eel'},pockets:{name:'Pockets',kind:'crab'},dapple:{name:'Dapple',kind:'seal'},
};
const creature={
  seahorse:()=>p('M52 14Q72 12 72 30Q72 40 64 44Q74 56 68 72Q62 86 48 86Q36 86 36 76Q36 68 44 68Q50 68 50 74Q56 72 56 64Q54 52 44 46Q34 40 36 26L22 30L20 24L36 18Q42 14 52 14Z','#f7b64a')+l('M48 50Q56 56 58 66M44 44Q50 42 56 46','#d98a2c',2.5)+p('M44 14Q46 4 54 8Q50 10 52 14Z','#f58f5c',2.4)+p('M66 46Q80 44 80 56Q74 58 68 56Z','#fbd98a',2.4)+eye(52,26,4.5)+dot(44,32,3,'#f58f5c',.55)+l('M30 26Q34 28 38 26',O,1.8),
  turtle:()=>p('M14 62Q4 60 6 52Q16 50 24 56Z','#7fbf7a',2.6)+p('M62 74Q66 88 78 88Q80 80 74 72Z','#7fbf7a',2.6)+p('M34 74Q28 86 18 84Q20 76 28 70Z','#7fbf7a',2.6)+p('M76 50Q86 38 96 44Q100 54 92 60Q84 62 76 58Z','#8fce86')+p('M18 58Q20 30 50 28Q80 30 82 58Q70 76 50 76Q28 76 18 58Z','#4f9a78')+l('M36 34L42 50L32 64M64 34L58 50L68 64M42 50L58 50M50 28L50 34M44 74L46 62L54 62L56 74','#2f6e58',2.4)+f('M22 50Q30 32 50 31Q38 38 30 54Z','#fff',.25)+eye(90,50,3.2)+l('M90 56Q93 58 96 55',O,1.8)+dot(86,56,2.4,'#f5a3b5',.6),
  octopus:()=>l('M26 60Q10 70 14 84M36 66Q26 80 32 92M50 68Q50 84 46 94M64 66Q74 80 68 92M74 60Q90 70 86 84',O,11)+l('M26 60Q10 70 14 84M36 66Q26 80 32 92M50 68Q50 84 46 94M64 66Q74 80 68 92M74 60Q90 70 86 84','#b37ad0',6)+p('M20 46Q18 10 50 10Q82 10 80 46Q80 68 50 68Q20 68 20 46Z','#b37ad0')+f('M26 40Q26 16 50 15Q36 22 32 44Z','#fff',.3)+eye(40,46,5)+eye(60,46,5)+l('M44 56Q50 61 56 56',O,2.2)+dot(32,54,3.5,'#f5a3b5',.7)+dot(68,54,3.5,'#f5a3b5',.7)+dot(62,22,3,'#d6a8ea',.9)+dot(70,32,2,'#d6a8ea',.9),
  eel:()=>p('M30 96Q26 60 34 40Q40 16 60 16Q80 18 80 38Q80 52 66 54Q58 56 58 66L60 96Z','#4fb0a0')+f('M36 96Q34 60 40 42Q44 28 54 22Q42 30 42 60L44 96Z','#fff',.25)+p('M56 16Q66 4 78 14Q72 16 70 20Z','#f7c75c',2.4)+eye(66,34,4.5)+l('M62 46Q70 50 78 44',O,2.2)+dot(58,44,3,'#f5a3b5',.6)+dot(44,66,3,'#2f8a7c',.8)+dot(50,80,3.5,'#2f8a7c',.8)+dot(40,84,2.5,'#2f8a7c',.8),
  crab:()=>l('M26 64L12 76M30 70L20 86M74 64L88 76M70 70L80 86',O,7)+l('M26 64L12 76M30 70L20 86M74 64L88 76M70 70L80 86','#e9704f',3.5)+p('M18 44Q4 40 6 26Q12 16 22 22Q16 26 18 32Q24 30 28 36Q26 44 18 44Z','#f08a5d')+p('M82 44Q96 40 94 26Q88 16 78 22Q84 26 82 32Q76 30 72 36Q74 44 82 44Z','#f08a5d')+p('M22 56Q22 36 50 36Q78 36 78 56Q76 76 50 76Q24 76 22 56Z','#f08a5d')+f('M28 52Q30 40 50 39Q38 44 34 58Z','#fff',.3)+l('M40 36L38 26M60 36L62 26',O,3)+c(38,24,5,'#fff',2.4)+c(62,24,5,'#fff',2.4)+dot(39,24,2.4,O)+dot(63,24,2.4,O)+l('M42 60Q50 66 58 60',O,2.2)+dot(32,60,3.5,'#ffc0a8',.8)+dot(68,60,3.5,'#ffc0a8',.8),
  seal:()=>p('M16 80Q4 84 4 74Q10 70 18 72Z','#8fa0b4',2.6)+p('M14 78Q12 50 34 40Q40 16 62 16Q86 18 86 42Q86 58 74 64Q70 84 44 86Q22 88 14 78Z','#a9b7c8')+f('M40 84Q64 86 70 66Q62 60 50 62Q36 66 40 84Z','#e6edf3',.9)+p('M60 70Q70 78 80 76Q78 68 70 64Z','#8fa0b4',2.6)+eye(56,36,4.5)+eye(76,36,4.5)+p('M62 44Q66 40 70 44Q68 48 66 48Q64 48 62 44Z',O,1)+l('M66 48Q62 54 58 52M66 48Q70 54 74 52',O,2)+l('M54 46L44 44M54 50L44 52M78 46L88 44M78 50L88 52',O,1.3,.6)+dot(30,56,3,'#8291a6',.8)+dot(26,68,2.4,'#8291a6',.8)+dot(38,50,2,'#8291a6',.8)+dot(50,42,3.5,'#f5a3b5',.55)+dot(82,42,3.5,'#f5a3b5',.55),
};
export function creatureSVG(who,label=''){const k=CREATURES[who]?.kind||who,name=CREATURES[who]?who:Object.keys(CREATURES).find(n=>CREATURES[n].kind===k);
  if(painted.has(name))return `<img class="creature c-${k}" src="${paintedURL(name)}" alt="${label}" draggable="false">`;
  return svg('0 0 100 100',creature[k](),'creature c-'+k,label)}

// ── props for the dive ──
export function clamSVG(){
  return svg('0 0 100 100',`${p('M10 60Q14 84 50 86Q86 84 90 60Q70 70 50 70Q30 70 10 60Z','#c9a2c9')}${f('M16 64Q30 74 50 74Q70 74 84 64Q80 80 50 82Q20 80 16 64Z','#8f6a9c',.5)}<g class="clam-in">${f('M16 60Q50 76 84 60Q70 50 50 50Q30 50 16 60Z','#ffe1ea')}<g class="clam-prize"></g></g><g class="clam-top">${p('M10 60Q6 26 50 20Q94 26 90 60Q70 70 50 70Q30 70 10 60Z','#dcb8dc')}${l('M50 22L50 68M34 24Q30 46 30 66M66 24Q70 46 70 66M20 34Q14 50 16 62M80 34Q86 50 84 62','#a57fb0',2.4,.8)}${f('M16 50Q18 30 44 24Q28 34 24 56Z','#fff',.35)}</g>`,'clam');
}
export function chestSVG(){
  return svg('0 0 100 100',`<g class="chest-glow">${dot(50,50,34,'#ffe58a',.5)}</g>${p('M12 48L88 48L84 88L16 88Z','#a9703f')}${f('M12 48L88 48L87 58L13 58Z','#7d4f2c',.6)}${l('M30 50L30 88M70 50L70 88','#e9bf55',5)}${l('M14 68L86 68','#7d4f2c',2,.5)}<g class="chest-lid">${p('M10 48Q10 20 50 20Q90 20 90 48Z','#b9803f')}${l('M30 23L30 48M70 23L70 48','#e9bf55',5)}${f('M16 44Q18 26 46 24Q28 30 24 44Z','#fff',.25)}</g>${p('M42 42L58 42L58 60Q50 66 42 60Z','#f3c44f',2.6)}${dot(50,50,2.6,O)}${l('M50 51L50 57',O,2.4)}`,'chest');
}
export function rockSVG(seed=0){
  const shapes=['M6 84Q2 50 24 36Q40 12 64 22Q92 30 94 60Q98 84 80 88L18 90Q8 90 6 84Z','M4 86Q6 54 30 44Q44 22 70 30Q96 44 96 70Q96 88 82 90L14 90Q4 90 4 86Z'];
  return svg('0 0 100 100',`${p(shapes[seed%2],'#7f8f9c')}${f('M18 60Q26 38 48 30Q34 44 30 66Z','#fff',.25)}${f('M80 88Q98 84 94 60Q86 80 60 86Z','#4f5e6c',.5)}${l('M56 40Q66 46 70 58M40 62Q48 66 50 76','#5d6c7a',2.4,.8)}${dot(30,78,5,'#6fae7a',.8)}${dot(38,82,3.5,'#8fce86',.8)}${dot(74,44,3,'#6fae7a',.7)}`,'rock');
}
export function moundSVG(){
  return svg('0 0 100 100',`<path d="M4 84Q10 52 34 46Q52 30 70 46Q92 54 96 84Q50 94 4 84Z" fill="#ecd9a6" stroke="#c7ac72" stroke-width="2.5"/>${f('M20 70Q30 52 50 46Q38 56 34 72Z','#fff8e0',.7)}${dot(30,74,2,'#c7ac72')}${dot(48,66,1.6,'#c7ac72')}${dot(64,74,2,'#c7ac72')}${dot(74,64,1.6,'#c7ac72')}${dot(56,80,1.6,'#c7ac72')}${dot(42,82,1.4,'#c7ac72')}`,'mound');
}
export function grapesSVG(){
  let g='';for(const [x,y] of [[36,40],[52,34],[66,44],[44,56],[60,60],[50,74],[32,58]])g+=c(x,y,10,'#8fd08a',2.6)+dot(x-3,y-3,2.6,'#e6ffd9');
  return svg('0 0 100 100',l('M50 30Q52 14 64 8','#3f9160',5)+g,'token');
}
export function chestKeySVG(){return svg('0 0 100 100',`<g transform="rotate(40 50 50)">${`<circle cx="50" cy="24" r="14" fill="none" stroke="${O}" stroke-width="13"/><circle cx="50" cy="24" r="14" fill="none" stroke="#f3c44f" stroke-width="7"/>`}${p('M45 38L55 38L55 90L45 90Z','#f3c44f')}${p('M55 70L70 70L70 78L63 78L63 82L70 82L70 90L55 90Z','#f3c44f')}</g>`,'token')}
export function kelpFrond(h,hue=0,w=26){
  const col=hue?'#3f9d7a':'#4aa66a',col2=hue?'#2c7a66':'#2f7f52';
  let d=`M${w/2} ${h}`,leaves='';const n=Math.max(3,Math.round(h/46));
  for(let i=1;i<=n;i++){const y=h-h*i/n,x=w/2+(i%2?6:-6);d+=`Q${w/2+(i%2?-10:10)} ${y+h/n/2} ${x} ${y}`;if(i<n)leaves+=`<path d="M${x} ${y}q${i%2?16:-16} -4 ${i%2?20:-20} -20q${i%2?-14:14} 2 ${i%2?-20:20} 20z" fill="${i%2?col:col2}"/>`}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 0 ${w+28} ${h}" width="${w+28}" height="${h}" aria-hidden="true"><path d="${d}" fill="none" stroke="${col2}" stroke-width="7" stroke-linecap="round"/>${leaves}<path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round"/></svg>`;
}
export function hullSVG(){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 110" aria-hidden="true"><path d="M10 0L410 0Q400 48 340 64L90 70Q30 60 10 0Z" fill="#0f2d44" opacity=".62"/><path d="M60 62L350 56L344 76Q200 92 70 78Z" fill="#0f2d44" opacity=".5"/><path d="M20 46L4 86L34 72Z" fill="#0f2d44" opacity=".55"/><path d="M40 8L380 8" stroke="#3f6a86" stroke-width="3" opacity=".5"/></svg>`;
}
export function satchelIcon(){return svg('0 0 100 100',l('M28 40Q30 10 50 10Q70 10 72 40','#8a5a3a',7)+p('M14 40Q50 28 86 40L80 86Q50 96 20 86Z','#dcb574')+p('M14 40Q50 28 86 40L84 58Q50 72 16 58Z','#c79650')+c(50,62,6,'#fff7e6',2.6),'icon')}
export function pearlIcon(){return svg('0 0 100 100',c(50,50,34,'#f8f4ea',5)+f('M50 84A34 34 0 0 0 83 42Q74 72 44 78Z','#c9c3d6',.7)+`<ellipse cx="38" cy="38" rx="9" ry="13" fill="#fff" transform="rotate(35 38 38)"/>`,'icon')}
export {itemSVG};
