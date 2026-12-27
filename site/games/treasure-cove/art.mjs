// Characters, props and the painted-art switch.
// Every picture in the game comes through this module (items via art-items.mjs), so the
// whole look can be replaced: list painted files in art/painted.json (e.g. ["cockle","nori","backdrop-reef"])
// and art/<name>.webp is used in place of the built-in SVG drawing.
import {itemSVG} from './art-items.mjs';
import './art-items2.mjs';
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
  // round 2
  tuck:{name:'Tuck',kind:'hermit crab'},dot:{name:'Dot',kind:'blenny'},mellow:{name:'Mellow',kind:'dugong'},bitsy:{name:'Bitsy',kind:'baby seahorse'},
  clack:{name:'Clack',kind:'lobster'},diver:{name:'Skim',kind:'cormorant'},glim:{name:'Glim',kind:'little anglerfish'},snip:{name:'Snip',kind:'cleaner shrimp'},
};
const creature={
  seahorse:()=>p('M52 14Q72 12 72 30Q72 40 64 44Q74 56 68 72Q62 86 48 86Q36 86 36 76Q36 68 44 68Q50 68 50 74Q56 72 56 64Q54 52 44 46Q34 40 36 26L22 30L20 24L36 18Q42 14 52 14Z','#f7b64a')+l('M48 50Q56 56 58 66M44 44Q50 42 56 46','#d98a2c',2.5)+p('M44 14Q46 4 54 8Q50 10 52 14Z','#f58f5c',2.4)+p('M66 46Q80 44 80 56Q74 58 68 56Z','#fbd98a',2.4)+eye(52,26,4.5)+dot(44,32,3,'#f58f5c',.55)+l('M30 26Q34 28 38 26',O,1.8),
  turtle:()=>p('M14 62Q4 60 6 52Q16 50 24 56Z','#7fbf7a',2.6)+p('M62 74Q66 88 78 88Q80 80 74 72Z','#7fbf7a',2.6)+p('M34 74Q28 86 18 84Q20 76 28 70Z','#7fbf7a',2.6)+p('M76 50Q86 38 96 44Q100 54 92 60Q84 62 76 58Z','#8fce86')+p('M18 58Q20 30 50 28Q80 30 82 58Q70 76 50 76Q28 76 18 58Z','#4f9a78')+l('M36 34L42 50L32 64M64 34L58 50L68 64M42 50L58 50M50 28L50 34M44 74L46 62L54 62L56 74','#2f6e58',2.4)+f('M22 50Q30 32 50 31Q38 38 30 54Z','#fff',.25)+eye(90,50,3.2)+l('M90 56Q93 58 96 55',O,1.8)+dot(86,56,2.4,'#f5a3b5',.6),
  octopus:()=>l('M26 60Q10 70 14 84M36 66Q26 80 32 92M50 68Q50 84 46 94M64 66Q74 80 68 92M74 60Q90 70 86 84',O,11)+l('M26 60Q10 70 14 84M36 66Q26 80 32 92M50 68Q50 84 46 94M64 66Q74 80 68 92M74 60Q90 70 86 84','#b37ad0',6)+p('M20 46Q18 10 50 10Q82 10 80 46Q80 68 50 68Q20 68 20 46Z','#b37ad0')+f('M26 40Q26 16 50 15Q36 22 32 44Z','#fff',.3)+eye(40,46,5)+eye(60,46,5)+l('M44 56Q50 61 56 56',O,2.2)+dot(32,54,3.5,'#f5a3b5',.7)+dot(68,54,3.5,'#f5a3b5',.7)+dot(62,22,3,'#d6a8ea',.9)+dot(70,32,2,'#d6a8ea',.9),
  eel:()=>p('M30 96Q26 60 34 40Q40 16 60 16Q80 18 80 38Q80 52 66 54Q58 56 58 66L60 96Z','#4fb0a0')+f('M36 96Q34 60 40 42Q44 28 54 22Q42 30 42 60L44 96Z','#fff',.25)+p('M56 16Q66 4 78 14Q72 16 70 20Z','#f7c75c',2.4)+eye(66,34,4.5)+l('M62 46Q70 50 78 44',O,2.2)+dot(58,44,3,'#f5a3b5',.6)+dot(44,66,3,'#2f8a7c',.8)+dot(50,80,3.5,'#2f8a7c',.8)+dot(40,84,2.5,'#2f8a7c',.8),
  crab:()=>l('M26 64L12 76M30 70L20 86M74 64L88 76M70 70L80 86',O,7)+l('M26 64L12 76M30 70L20 86M74 64L88 76M70 70L80 86','#e9704f',3.5)+p('M18 44Q4 40 6 26Q12 16 22 22Q16 26 18 32Q24 30 28 36Q26 44 18 44Z','#f08a5d')+p('M82 44Q96 40 94 26Q88 16 78 22Q84 26 82 32Q76 30 72 36Q74 44 82 44Z','#f08a5d')+p('M22 56Q22 36 50 36Q78 36 78 56Q76 76 50 76Q24 76 22 56Z','#f08a5d')+f('M28 52Q30 40 50 39Q38 44 34 58Z','#fff',.3)+l('M40 36L38 26M60 36L62 26',O,3)+c(38,24,5,'#fff',2.4)+c(62,24,5,'#fff',2.4)+dot(39,24,2.4,O)+dot(63,24,2.4,O)+l('M42 60Q50 66 58 60',O,2.2)+dot(32,60,3.5,'#ffc0a8',.8)+dot(68,60,3.5,'#ffc0a8',.8),
  seal:()=>p('M16 80Q4 84 4 74Q10 70 18 72Z','#8fa0b4',2.6)+p('M14 78Q12 50 34 40Q40 16 62 16Q86 18 86 42Q86 58 74 64Q70 84 44 86Q22 88 14 78Z','#a9b7c8')+f('M40 84Q64 86 70 66Q62 60 50 62Q36 66 40 84Z','#e6edf3',.9)+p('M60 70Q70 78 80 76Q78 68 70 64Z','#8fa0b4',2.6)+eye(56,36,4.5)+eye(76,36,4.5)+p('M62 44Q66 40 70 44Q68 48 66 48Q64 48 62 44Z',O,1)+l('M66 48Q62 54 58 52M66 48Q70 54 74 52',O,2)+l('M54 46L44 44M54 50L44 52M78 46L88 44M78 50L88 52',O,1.3,.6)+dot(30,56,3,'#8291a6',.8)+dot(26,68,2.4,'#8291a6',.8)+dot(38,50,2,'#8291a6',.8)+dot(50,42,3.5,'#f5a3b5',.55)+dot(82,42,3.5,'#f5a3b5',.55),
};
Object.assign(creature,{
  'hermit crab':()=>l('M30 70L16 82M38 76L30 90M24 62L8 66',O,7)+l('M30 70L16 82M38 76L30 90M24 62L8 66','#f08a5d',3.5)+p('M40 66Q34 30 60 20Q90 16 92 46Q92 74 64 78Q46 80 40 66Z','#f3dcc0')+l('M52 30Q66 22 80 30M46 44Q66 34 88 44M46 58Q66 50 90 58','#d1a26c',3,.8)+l('M66 20Q72 12 80 16',O,2.2)+p('M14 48Q8 40 14 32Q24 30 28 38Q30 46 22 50Z','#f08a5d',2.6)+p('M22 58Q20 44 34 42Q46 44 46 58Q44 70 32 70Q22 68 22 58Z','#f29a70')+l('M30 44L28 34M38 44L40 34',O,2.6)+c(28,32,4.2,'#fff',2.2)+c(40,32,4.2,'#fff',2.2)+dot(28.6,32,2,O)+dot(40.6,32,2,O)+l('M29 58Q34 62 39 58',O,2)+dot(26,54,2.6,'#ffc0a8',.8)+dot(42,54,2.6,'#ffc0a8',.8),
  blenny:()=>p('M30 96Q24 70 30 50Q34 26 54 24Q76 26 76 50Q78 72 72 96Z','#c9b06a')+f('M36 96Q32 70 36 52Q40 36 50 30Q40 44 42 96Z','#fff',.25)+p('M40 26Q42 12 48 20Q52 8 56 20Q62 12 62 26Z','#e98a5a',2.2)+c(44,44,8,'#fff',2.4)+c(64,44,8,'#fff',2.4)+dot(45,45,3.6,O)+dot(65,45,3.6,O)+dot(46,43.6,1.2,'#fff')+dot(66,43.6,1.2,'#fff')+l('M44 62Q54 70 66 62',O,2.4)+dot(38,58,3,'#f5a3b5',.6)+dot(70,58,3,'#f5a3b5',.6)+dot(40,78,3,'#a8904a',.8)+dot(62,84,3.5,'#a8904a',.8)+dot(52,74,2.4,'#a8904a',.8)+p('M22 64Q12 60 14 72Q20 76 28 72Z','#d9c07a',2.2)+p('M78 64Q88 60 86 72Q80 76 74 72Z','#d9c07a',2.2),
  dugong:()=>p('M6 44Q0 34 8 30Q16 38 22 44Q16 52 8 58Q0 54 6 44Z','#9fb0b4',2.6)+p('M18 44Q30 26 58 28Q84 28 94 46Q98 60 86 66Q60 74 36 64Q24 58 18 44Z','#b3c2c4')+f('M36 62Q60 72 86 64Q64 66 40 56Z','#8a9c9e',.5)+p('M54 62Q52 76 64 78Q66 70 62 62Z','#9fb0b4',2.6)+p('M82 46Q98 46 96 60Q92 68 82 66Q78 56 82 46Z','#c6d3d4',2.4)+dot(80,42,2.8,O)+dot(80.8,41.2,1,'#fff')+l('M86 60Q90 62 93 59',O,2)+dot(90,53,1.2,O)+dot(94,54,1.2,O)+dot(76,52,3.5,'#f5a3b5',.5)+f('M28 40Q40 30 58 30Q42 36 34 46Z','#fff',.25)+l('M88 66Q86 72 90 74M92 64Q92 70 96 70','#4aa66a',2.5),
  'baby seahorse':()=>g2(creature.seahorse().replace(/#f7b64a/g,'#f7a8c0').replace(/#d98a2c/g,'#d6728e').replace(/#f58f5c/g,'#ffd86b').replace(/#fbd98a/g,'#ffd6dd'),'translate(18 18) scale(.64)'),
  lobster:()=>l('M40 58L26 72M44 64L34 80M60 58L74 72M56 64L66 80',O,6)+l('M40 58L26 72M44 64L34 80M60 58L74 72M56 64L66 80','#d9544f',3)+l('M42 30Q30 14 22 6M58 30Q70 14 78 6',O,2.2)+p('M38 84L50 96L62 84L58 74L42 74Z','#e2675a',2.6)+p('M36 30Q36 20 50 20Q64 20 64 30L62 76L38 76Z','#e2675a')+l('M38 50L62 50M38 60L62 60M39 68L61 68','#a8383c',2.4)+l('M36 40Q20 40 18 30M64 40Q80 40 82 30',O,7)+l('M36 40Q20 40 18 30M64 40Q80 40 82 30','#e2675a',3.5)+p('M8 28Q4 14 16 10Q26 12 24 24L18 20L16 30Z','#ef7f68',2.4)+p('M92 28Q96 14 84 10Q74 12 76 24L82 20L84 30Z','#ef7f68',2.4)+c(44,26,4.6,'#fff',2.2)+c(56,26,4.6,'#fff',2.2)+dot(44.6,26,2.2,O)+dot(56.6,26,2.2,O)+l('M45 36Q50 40 55 36',O,2)+f('M40 30Q42 22 50 22Q44 28 44 44Z','#fff',.3),
  cormorant:()=>p('M20 50Q8 54 4 66Q16 64 26 60Z','#3d4658',2.6)+p('M22 44Q40 26 62 34Q76 40 74 56Q66 72 44 70Q26 66 22 44Z','#4b556b')+p('M36 46Q52 40 66 52Q56 66 40 62Z','#3d4658',2.4)+p('M62 36Q66 16 80 12Q90 12 90 20Q86 26 78 26Q74 34 74 46Z','#4b556b')+p('M88 16L100 20L88 24Z','#f3c44f',2.2)+c(82,17,3.2,'#62cfc4',1.8)+dot(82.6,17,1.4,O)+l('M48 70L46 82M56 70L58 82',O,4)+p('M40 82L50 80L52 88L40 88Z','#f3c44f',2)+p('M54 82L64 80L66 88L54 88Z','#f3c44f',2)+f('M30 44Q44 32 60 36Q46 38 36 50Z','#fff',.18)+dot(76,24,2.4,'#f5a3b5',.5),
  'little anglerfish':()=>dot(78,26,22,'#fff2a8',.3)+l('M62 40Q64 24 76 24',O,5)+l('M62 40Q64 24 76 24','#7fd6e0',2.5)+c(78,26,8,'#fff6c4',2.4)+dot(76,24,2.6,'#fff')+p('M14 56Q4 44 8 40Q16 46 22 52Q16 62 10 72Q4 66 14 56Z','#4fb8c8',2.6)+p('M18 56Q28 34 54 34Q80 36 88 56Q80 76 54 78Q28 76 18 56Z','#62cfda')+f('M26 54Q34 40 54 38Q38 44 32 60Z','#fff',.3)+p('M44 36Q50 24 60 34Z','#4fb8c8',2.2)+p('M46 76Q52 86 60 76Z','#4fb8c8',2.2)+c(70,52,6.5,'#fff',2.4)+dot(71,52.6,3.2,O)+dot(72,51.4,1.1,'#fff')+l('M74 64Q78 67 82 62',O,2.2)+dot(64,62,3,'#f5a3b5',.6)+dot(40,58,2.6,'#fff6c4')+dot(50,64,2.6,'#fff6c4')+dot(32,62,2.2,'#fff6c4'),
  'cleaner shrimp':()=>l('M70 34Q84 18 96 14M68 38Q86 30 98 30',O,2)+l('M36 60L28 76M46 62L40 80M56 62L54 80M64 58L66 74',O,5)+l('M36 60L28 76M46 62L40 80M56 62L54 80M64 58L66 74','#f6f1e4',2.4)+p('M8 60Q2 50 10 44L20 52Z','#e2575a',2.4)+p('M16 52Q24 34 46 34Q70 32 80 44Q84 54 72 60Q50 68 30 62Q20 60 16 52Z','#e2575a')+l('M20 50Q46 40 78 46','#fff',4.5)+l('M30 38L32 62M42 35L44 64M54 34L56 64M66 36L66 60','#a8383c',1.8,.7)+c(76,40,4.4,'#fff',2)+dot(77,40,2,O)+l('M72 54Q76 57 80 53',O,1.8)+dot(70,50,2.4,'#ffc0a8',.8),
});
function g2(body,t){return `<g transform="${t}">${body}</g>`}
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
// ── round 2 props ──
export function slabSVG(seed=0){
  const lim=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${p('M-10 4Q-6 -10 0 -12Q6 -10 10 4Q0 8 -10 4Z','#d9d4c6',2)}${l('M0 -10L-5 4M0 -10L0 5M0 -10L5 4','#8b6b4f',1.5,.8)}</g>`;
  return svg('0 0 100 100',`${p(seed%2?'M4 74Q2 56 20 50L70 40Q94 42 96 62Q98 76 84 80L16 84Q6 84 4 74Z':'M4 72Q4 54 24 48L74 42Q96 46 96 64Q96 78 80 80L14 82Q4 80 4 72Z','#8f9a94')}${f('M14 62Q20 52 44 48Q28 56 24 70Z','#fff',.25)}${f('M84 80Q98 76 96 62Q88 72 60 78Z','#59665f',.5)}${lim(36,58,1)}${lim(62,54,1.2)}${lim(78,66,.8)}${dot(22,72,4,'#6fae7a',.8)}${dot(50,70,3,'#6fae7a',.7)}`,'slab');
}
export function grassTuft(h=110,n=9,tone=0){
  let d='';const cols=tone?['#3f9160','#57b072']:['#4aa66a','#6fc487'];
  for(let i=0;i<n;i++){const x=10+i*(60/(n-1)),lean=(i-(n-1)/2)*5+(i%2?5:-5),hh=h*(.62+((i*37)%40)/100);d+=`<path d="M${x-2.6} ${h}Q${x+lean*.4-3} ${h-hh*.5} ${x+lean} ${h-hh}Q${x+lean*.4+4} ${h-hh*.5} ${x+2.6} ${h}Z" fill="${cols[i%2]}" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/>`}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 0 100 ${h}" width="100" height="${h}" aria-hidden="true">${d}</svg>`;
}
export function crateSVG(){
  return svg('0 0 100 100',`${p('M12 40L88 40L84 90L16 90Z','#b98a5a')}${l('M16 56L84 56M17 74L83 74','#7d5a3a',2.5,.7)}${l('M30 42L32 88M70 42L68 88','#7d5a3a',5)}${f('M70 40L88 40L84 90L72 90Z','#7d5a3a',.35)}<g class="crate-lid">${p('M8 28L92 28L90 42L10 42Z','#c99a66')}${l('M30 29L30 41M70 29L70 41','#7d5a3a',4)}${l('M14 33L86 33','#fff',2,.35)}</g>${p('M40 60L60 60L60 74L40 74Z','#f1e6c8',2)}${l('M44 65L56 65M44 69L52 69','#7d5a3a',1.6)}`,'crate');
}
export function bellSVG(){
  return svg('0 0 100 100',`${l('M14 96L30 24M86 96L70 24M22 60L78 60',O,9)}${l('M14 96L30 24M86 96L70 24M22 60L78 60','#8a6548',5)}${p('M24 16L76 16L74 28L26 28Z','#8a6548',2.6)}<g class="bell-body">${p('M40 30L60 30Q62 52 74 68Q76 76 70 76L30 76Q24 76 26 68Q38 52 40 30Z','#f3c44f')}${l('M30 70L70 70','#c9952c',2.5)}${l('M43 36Q42 52 34 64','#fff',2.5,.7)}${c(50,82,5.5,'#c9952c',2.4)}${two2('M50 86L50 98')}</g>`,'bellbuoy');
}
const two2=d=>l(d,O,6)+l(d,'#e3cf9c',3);
export function satchelIcon(){return svg('0 0 100 100',l('M28 40Q30 10 50 10Q70 10 72 40','#8a5a3a',7)+p('M14 40Q50 28 86 40L80 86Q50 96 20 86Z','#dcb574')+p('M14 40Q50 28 86 40L84 58Q50 72 16 58Z','#c79650')+c(50,62,6,'#fff7e6',2.6),'icon')}
export function pearlIcon(){return svg('0 0 100 100',c(50,50,34,'#f8f4ea',5)+f('M50 84A34 34 0 0 0 83 42Q74 72 44 78Z','#c9c3d6',.7)+`<ellipse cx="38" cy="38" rx="9" ry="13" fill="#fff" transform="rotate(35 38 38)"/>`,'icon')}
export {itemSVG};
