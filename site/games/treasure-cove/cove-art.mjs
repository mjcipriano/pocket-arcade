// The cove backdrop (with decorations that can be switched on) and little slot ornaments.
import {hasPainted,paintedURL} from './art.mjs';
const O='#1f2c48';
const p=(d,f,sw=2.5,o=1)=>`<path d="${d}" fill="${f}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" opacity="${o}"/>`;
const f=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
const l=(d,c=O,w=2,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const dot=(x,y,r,c,o=1,cls='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"${cls?` class="${cls}"`:''}/>`;
const DECOR={
  'kelp-rug':()=>`<ellipse cx="150" cy="158" rx="92" ry="11" fill="#4aa66a" stroke="${O}" stroke-width="2.5"/><ellipse cx="150" cy="158" rx="70" ry="7" fill="none" stroke="#b9ecb0" stroke-width="2" stroke-dasharray="6 5"/><ellipse cx="150" cy="158" rx="44" ry="4" fill="#2f7f52" opacity=".7"/>`,
  lanterns:()=>[[70,54],[214,40]].map(([x,y],i)=>`<g class="lantern" style="animation-delay:${-i*1.3}s">${l(`M${x} 0L${x} ${y-16}`,'#8a6548',2)}${dot(x,y,26,'#ffe9a8',.22)}${p(`M${x-14} ${y}Q${x-14} ${y-18} ${x} ${y-18}Q${x+14} ${y-18} ${x+14} ${y}Z`,'#ffd98a')}${l(`M${x-9} ${y}q2 8 -1 14M${x} ${y}q2 9 0 17M${x+9} ${y}q-2 8 1 14`,'#ffd98a',2.5)}${dot(x-5,y-10,3,'#fff',.7)}</g>`).join(''),
  'coral-pot':()=>`<g transform="translate(34 0)">`+l('M246 142Q240 126 246 114M246 130Q256 124 258 112M246 134Q236 128 232 118',O,8)+l('M246 142Q240 126 246 114M246 130Q256 124 258 112M246 134Q236 128 232 118','#ff8fa8',4.5)+p('M234 142L258 142L254 162L238 162Z','#c9784f')+l('M234 147L258 147','#96532f',2)+'</g>',
  bubbles:()=>`<g transform="translate(-78 2)">`+p('M180 164Q178 150 192 150Q206 150 204 164Z','#8e9db0')+[0,1,2,3].map(i=>`<circle class="bub" style="animation-delay:${-i*.9}s" cx="${190+i%2*5}" cy="146" r="${2+i%2}" fill="none" stroke="#e6fbff" stroke-width="1.3"/>`).join('')+'</g>',
  snail:()=>`<g class="snail">${p('M92 164Q88 154 98 154L122 160Q124 166 118 166L96 166Z','#f3d9a8',2)}${`<circle cx="108" cy="153" r="10" fill="#e88f6a" stroke="${O}" stroke-width="2.5"/>`}${l('M108 153q4 -4 0 -6q-6 0 -5 6q2 6 8 3','#a8553a',2)}${l('M94 155L91 147M98 154L98 146',O,1.8)}${dot(91,146,1.6,O)}${dot(98,145,1.6,O)}</g>`,
  jelly:()=>`<g class="jelly">${dot(140,70,16,'#c9f2ff',.2)}${p('M130 72Q130 58 140 58Q150 58 150 72Z','#bfe9ff',2)}${l('M133 72q2 7 -1 12M140 72q2 8 0 15M147 72q-2 7 1 12','#bfe9ff',2)}${dot(137,66,1.4,O)}${dot(143,66,1.4,O)}</g>`,
  'shell-string':()=>l('M20 8Q110 44 200 16Q290 -6 384 22','#e9d9aa',2)+[[52,22,'#f2925c'],[96,30,'#f3c44f'],[142,29,'#a78bdc'],[188,19,'#f6f1e4'],[236,10,'#f5a3b5'],[286,7,'#f2925c'],[334,12,'#f3c44f']].map(([x,y,c])=>p(`M${x} ${y}L${x-9} ${y+13}Q${x} ${y+19} ${x+9} ${y+13}Z`,c,2)).join(''),
  'glow-jar':()=>dot(34,146,26,'#fff2a8',.2)+p('M24 132L44 132L46 164L22 164Z','#d9f4f2',2.2,.85)+p('M23 126L45 126L45 133L23 133Z','#b9803f',2.2)+[['#e2575a',160],['#f2925c',155],['#6fbf7a',150],['#62cfc4',145],['#4f86d9',140],['#a78bdc',136]].map(([c,y],i)=>dot(29+i%3*5,y,3.2,c)).join(''),
  'tea-table':()=>`<g transform="translate(146 2)">`+l('M40 166L44 150M82 166L78 150',O,4)+p('M30 142L92 142L90 150L32 150Z','#b07a4a')+p('M52 130L68 130Q68 142 60 142Q52 142 52 130Z','#f8f4ea',2)+l('M54 134L66 134','#3f62d2',1.8)+l('M60 127q3 -5 0 -9','#fff',1.6,.7)+'</g>',
  starfish:()=>`<g transform="translate(236 62) rotate(14)">${p('M0 -15L4.5 -5L15 -5L6.5 2L10 13L0 6.5L-10 13L-6.5 2L-15 -5L-4.5 -5Z','#ff9f6b',2.2)}${dot(-3,-1,1.3,O)}${dot(3,-1,1.3,O)}${l('M-2.5 3Q0 5 2.5 3',O,1.3)}</g>`,
};
export function caveSVG(on=[]){
  const painted=hasPainted('cove');
  let stal='';for(const [x,h] of [[30,26],[112,18],[170,30],[252,16],[366,24]])stal+=p(`M${x-12} 0L${x} ${h}L${x+12} 0Z`,'#22335a',2.2);
  const base=painted?`<image href="${paintedURL('cove')}" width="400" height="170" preserveAspectRatio="xMidYMid slice"/>`:
    `<rect width="400" height="170" fill="#2c3f6b"/>${f('M0 170L0 40Q60 6 200 10Q340 6 400 40L400 170Z','#3b5488')}${f('M30 170L30 70Q100 34 200 36Q300 34 370 70L370 170Z','#48649c',.7)}
    ${dot(318,80,62,'#1f2c48')}${dot(318,80,54,'#5fcfd6')}${f('M270 96Q300 80 330 92Q356 82 370 96A54 54 0 0 1 270 96Z','#2f96ae',.8)}${f('M282 112Q310 100 340 108Q356 104 364 110A54 54 0 0 1 282 112Z','#237f9f',.9)}
    ${f('M296 30L276 120L300 124L318 26Z','#fff',.16)}${f('M330 28L322 128L346 124L350 36Z','#fff',.12)}
    <g class="win-fish">${f('M300 70q8 -5 16 0q-8 5 -16 0zm-6 0l-5 -4l0 8z','#ffb25c')}${f('M330 92q6 -4 12 0q-6 4 -12 0zm-5 0l-4 -3l0 6z','#fff2a8')}</g>
    <circle cx="318" cy="80" r="58" fill="none" stroke="#6b83b5" stroke-width="5"/><circle cx="318" cy="80" r="58" fill="none" stroke="#fff" stroke-width="1.5" opacity=".25"/>
    ${stal}${f('M0 170L0 150Q100 140 200 146Q300 140 400 152L400 170Z','#e9d9aa')}${f('M0 170L0 160Q100 152 200 158Q300 152 400 162L400 170Z','#d1bb8a',.7)}
    ${f('M0 0L0 170L22 170Q8 90 30 0Z','#22335a')}${f('M400 0L400 170L384 170Q394 90 376 0Z','#22335a')}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${base}${Object.keys(DECOR).filter(k=>on.includes(k)).map(k=>DECOR[k]()).join('')}</svg>`;
}
export function slotDecor(type){
  if(type==='jar')return '<span class="jar" aria-hidden="true"></span>';
  if(type==='hook')return `<svg class="hookart" viewBox="0 0 40 30" aria-hidden="true"><circle cx="20" cy="6" r="5" fill="#f3c44f" stroke="${O}" stroke-width="2"/><path d="M20 10L20 20Q20 27 13 26" fill="none" stroke="${O}" stroke-width="6" stroke-linecap="round"/><path d="M20 10L20 20Q20 27 13 26" fill="none" stroke="#f3c44f" stroke-width="3" stroke-linecap="round"/></svg>`;
  if(type==='clam')return '<span class="pedestal" aria-hidden="true"></span>';
  return '';
}
