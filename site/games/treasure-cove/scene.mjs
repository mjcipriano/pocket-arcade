// Layered backdrops for each dive area, drawn as SVG from a seed.
import {rng} from './rng.mjs';
import {W,H,floorY} from './layout.mjs';
const O='#27384f';
export const THEME={
  reef:{water:['#8fe6e0','#48bccb','#237f9f'],sand:['#f4e3b4','#e0c98f','#c9ae72'],far:'#2e97ad',rock:['#8e9db0','#66768c'],fish:['#ffb25c','#ff8a7a','#fff2a8'],ray:.5},
  kelp:{water:['#86dcc0','#35a495','#17686f'],sand:['#e2ddaa','#c4c184','#a3a369'],far:'#1f8279',rock:['#7f9a94','#587570'],fish:['#c9f08a','#ffd27a','#9be8d8'],ray:.42},
  wreck:{water:['#72c8dc','#2c88ad','#174f72'],sand:['#e0d6b4','#c2b68e','#a39670'],far:'#216f93',rock:['#8493a8','#5d6c84'],fish:['#ffd27a','#bfe0ff','#ff9f8a'],ray:.36},
  castle:{water:['#8fb4e8','#4e74bd','#2b4083'],sand:['#d9d0cc','#b8aeae','#968d92'],far:'#3b5ba0',rock:['#96a3c8','#6f7dab'],fish:['#ffe08a','#f5b3d0','#bfd4ff'],ray:.34},
  pools:{water:['#dffcf4','#93e4de','#4fb8ca'],sand:['#f8eac4','#e8d29c','#d3ba80'],far:'#5bbac6',rock:['#a3ada2','#76847c'],fish:['#fff2a8','#ffb25c','#c9f08a'],ray:.8},
  meadow:{water:['#cdf3c2','#66c99e','#258288'],sand:['#efe4b2','#d8cb8e','#baae72'],far:'#319c88',rock:['#93a69c','#687d74'],fish:['#fff2a8','#9be8d8','#ffd27a'],ray:.5},
  harbour:{water:['#93ccc6','#41929e','#1f5868'],sand:['#dbd4ba','#bfb798','#9f977a'],far:'#2c7684',rock:['#a0a8b2','#707a86'],fish:['#cfe6ff','#ffd27a','#e9e9e9'],ray:.3},
  grotto:{water:['#3c4190','#2b3076','#151b4a'],sand:['#9092c4','#6e70aa','#51538c'],far:'#252c6c',rock:['#5a609e','#3c417c'],fish:['#8ff2e6','#ffb3e6','#c9f08a'],ray:.1},
  trench:{water:['#4257a6','#212e70','#0d133c'],sand:['#9a9cc4','#7577a8','#55588a'],far:'#1a2760',rock:['#5a629c','#3d447a'],fish:['#8ff2e6','#c9a8ff','#fff2a8'],ray:.5},
};
const p=(d,f,sw=2.5,o=1)=>`<path d="${d}" fill="${f}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" opacity="${o}"/>`;
const f=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
const l=(d,c=O,w=2,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const dot=(x,y,r,c,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
const at=(x,y,body,s=1,rot=0)=>`<g transform="translate(${Math.round(x)} ${Math.round(y)}) scale(${s}) rotate(${rot})">${body}</g>`;
const CORAL=['#ff8f8a','#ffb26b','#f58fc0','#c79bf2','#ffd86b','#7fe0c8'];

// decorations are drawn with their base at (0,0), growing upward
function branchCoral(col,r){
  let d='';const arm=(x,y,a,len,depth)=>{const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;d+=`M${x.toFixed(0)} ${y.toFixed(0)}L${x2.toFixed(0)} ${y2.toFixed(0)}`;if(depth>0){arm(x2,y2,a-.5-r()*.3,len*.72,depth-1);arm(x2,y2,a+.45+r()*.3,len*.72,depth-1)}};
  arm(0,0,-Math.PI/2,34,3);
  return l(d,O,13)+l(d,col,8)+l(d,'#fff',2,.35);
}
const brainCoral=col=>p('M-44 0Q-48 -40 0 -44Q48 -40 44 0Z',col)+l('M-30 -8Q-24 -26 -8 -22Q-2 -34 12 -28Q26 -32 30 -12M-20 -4Q-10 -14 2 -8Q14 -16 22 -4','#fff',3,.45)+f('M-36 -10Q-34 -34 -4 -40Q-24 -30 -26 -8Z','#fff',.25);
const tubeSponge=col=>[-18,0,18].map((x,i)=>p(`M${x-9} 0L${x-11} ${-40-i*14}Q${x} ${-52-i*14} ${x+11} ${-40-i*14}L${x+9} 0Z`,col)+`<ellipse cx="${x}" cy="${-42-i*14}" rx="8" ry="4" fill="${O}" opacity=".55"/>`).join('');
const fanCoral=col=>{let d='';for(let i=-4;i<=4;i++)d+=`M0 0Q${i*6} -30 ${i*13} ${-62+Math.abs(i)*5}`;return f('M0 0Q-70 -30 -52 -58Q0 -84 52 -58Q70 -30 0 0Z',col,.35)+l(d,col,3.5)+l('M-40 -40Q0 -56 40 -40M-28 -24Q0 -36 28 -24',col,2.5)};
const anemone=col=>{let d='';for(let i=-4;i<=4;i++)d+=`M${i*4} -14Q${i*9} -30 ${i*8+3} -40`;return l(d,O,8)+l(d,col,5)+p('M-20 0Q-22 -18 0 -18Q22 -18 20 0Z','#e8739a')};
const grass=(col,r)=>{let d='';for(let i=0;i<5;i++){const x=-12+i*6;d+=`M${x} 0Q${x+r.range(-10,10)} ${-18} ${x+r.range(-8,8)} ${-r.range(26,44)}`}return l(d,col,4)};
const starfish=col=>p('M0 -16L5 -5L16 -5L7 2L11 14L0 7L-11 14L-7 2L-16 -5L-5 -5Z',col,2.2)+dot(0,-1,2,'#fff',.6);
const pebble=(c1,r)=>{const w=r.range(8,22);return `<ellipse cx="0" cy="-3" rx="${w.toFixed(0)}" ry="${(w*.55).toFixed(0)}" fill="${c1}" stroke="${O}" stroke-width="2" opacity=".9"/>`};
const boulder=(t,s)=>p('M-60 0Q-66 -40 -30 -56Q0 -80 36 -60Q68 -40 60 0Z',t.rock[0])+f('M-48 -14Q-46 -42 -16 -56Q-34 -36 -34 -12Z','#fff',.22)+f('M60 0Q68 -40 36 -60Q50 -30 30 0Z',t.rock[1],.6);
const crystal=col=>p('M-10 0L-14 -30L-4 -48L6 -30L4 0Z',col,2.2)+p('M4 0L8 -22L16 -30L22 -16L18 0Z',col,2.2)+f('M-10 -28L-4 -44L-2 -8Z','#fff',.5)+dot(0,-24,30,col,.18);

function arch(t){return p('M0 0Q10 -230 180 -250Q350 -230 372 0L296 0Q292 -130 184 -146Q88 -134 78 0Z',t.rock[0],3)+f('M22 -30Q30 -200 170 -232Q70 -190 62 -20Z','#fff',.18)+f('M372 0Q350 -230 180 -250Q310 -200 318 0Z',t.rock[1],.5)+at(60,-200,brainCoral('#f58fc0'),.6)+at(250,-226,brainCoral('#ffd86b'),.5)+at(150,-250,fanCoral('#ff8f8a'),.7)+at(330,-120,tubeSponge('#c79bf2'),.6)}
function wreck(){
  let planks='',ribs='';
  for(let i=1;i<6;i++)planks+=l(`M${30+i*8} ${-40*i}Q360 ${-52*i+20} ${700-i*6} ${-44*i}`,'#4d3528',2.5,.7);
  for(let i=0;i<6;i++)ribs+=l(`M${300+i*34} -8Q${292+i*34} -90 ${306+i*34} -168`,'#8a6548',9)+l(`M${300+i*34} -8Q${292+i*34} -90 ${306+i*34} -168`,'#a9805e',4);
  return `<g transform="rotate(-5)">`
   +l('M380 -250L470 -610',O,26)+l('M380 -250L470 -610','#7a573f',20)+l('M410 -470L560 -520',O,14)+l('M410 -470L560 -520','#7a573f',9)
   +p('M430 -480Q500 -440 548 -508Q520 -420 470 -380Q450 -420 430 -480Z','#e9e2cf',2.5,.85)+l('M452 -450Q476 -430 500 -446','#c9c0a8',2,.8)
   +p('M388 -590L470 -606L474 -566L392 -552Z','#8a6548')
   +p('M-90 -214L40 -250L44 -232L-84 -196Z','#7a573f')
   +p('M0 0Q10 -150 60 -250L700 -262Q760 -250 740 -150Q730 -40 690 0Z','#6f4f3c',3)
   +f('M286 -6Q276 -100 296 -176L500 -180Q510 -90 496 -6Z','#1d2c3f',.85)+ribs
   +planks+f('M60 -250L700 -262Q760 -250 740 -150Q700 -220 60 -226Z','#8a6548',.8)
   +p('M52 -270L708 -282L708 -258L56 -246Z','#9a7352')
   +[120,190,560,630].map(x=>`<circle cx="${x}" cy="-150" r="20" fill="#f3c44f" stroke="${O}" stroke-width="3"/><circle cx="${x}" cy="-150" r="12" fill="#1d3a55"/><circle cx="${x-4}" cy="-154" r="3" fill="#bfe6ff" opacity=".7"/>`).join('')
   +p('M560 -100L700 -104L698 -70L562 -66Z','#f1e6c8',2.5)+`<text x="630" y="-76" font-family="Georgia,serif" font-size="26" font-weight="700" fill="#5d3f2c" text-anchor="middle" letter-spacing="6">LARK</text>`
   +[80,150,240,540,600,680].map((x,i)=>dot(x,-30-i%3*24,5+i%2*3,'#d9e6c0',.75)).join('')
   +l('M100 -250Q94 -210 104 -180M640 -262Q648 -220 636 -196M220 -252Q226 -226 218 -206','#3f9160',5,.9)
   +`</g>`;
}
function castle(t){
  const stone=t.rock[0],dark=t.rock[1],glow='#ffe9a8';
  const tower=(x,w,h,roof)=>{
    let cren='';for(let i=0;i<4;i++)cren+=p(`M${x+i*w/4+2} ${-h}L${x+i*w/4+2} ${-h-22}L${x+(i+.55)*w/4} ${-h-22}L${x+(i+.55)*w/4} ${-h}Z`,stone,2.5);
    return p(`M${x} 0L${x+6} ${-h}L${x+w-6} ${-h}L${x+w} 0Z`,stone,3)+f(`M${x+w*.62} 0L${x+w*.62} ${-h}L${x+w-6} ${-h}L${x+w} 0Z`,dark,.55)+cren
     +(roof?p(`M${x-6} ${-h-22}L${x+w*.5} ${-h-150}L${x+w*.62} ${-h-110}L${x+w*.78} ${-h-96}L${x+w+6} ${-h-22}Z`,'#b96a7a',3)+f(`M${x+w*.5} ${-h-150}L${x+w*.62} ${-h-110}L${x+w*.78} ${-h-96}L${x+w+6} ${-h-22}L${x+w*.6} ${-h-22}Z`,'#8f4a62',.6):'')
     +p(`M${x+w/2-14} ${-h*.62}Q${x+w/2-14} ${-h*.62-40} ${x+w/2} ${-h*.62-44}Q${x+w/2+14} ${-h*.62-40} ${x+w/2+14} ${-h*.62}Z`,glow,2.5)+dot(x+w/2,-h*.62-20,34,glow,.16)
     +l(`M${x+16} ${-h*.3}L${x+40} ${-h*.3}M${x+30} ${-h*.82}L${x+56} ${-h*.82}M${x+w-52} ${-h*.44}L${x+w-26} ${-h*.44}`,dark,3,.7);
  };
  return tower(0,130,470,true)+tower(520,150,390,false)
   +p('M120 0L120 -300L140 -300L140 -322L170 -322L170 -300L200 -300L200 -322L230 -322L230 -300L260 -300L260 -322L290 -322L290 -300L320 -300L320 -322L350 -322L350 -300L380 -300L380 -322L410 -322L410 -300L440 -300L440 -322L470 -322L470 -300L530 -300L530 0L420 0L420 -150Q420 -230 325 -234Q230 -230 230 -150L230 0Z',stone,3)
   +f('M440 0L440 -300L530 -300L530 0Z',dark,.4)+l('M150 -250L200 -250M370 -270L430 -270M140 -120L190 -120M450 -90L500 -90M150 -190L180 -190',dark,3,.7)
   +l('M230 -150Q230 -230 325 -234Q420 -230 420 -150',dark,6,.6)
   +p('M610 0L620 -30L760 -30L770 0Z',stone,2.5)+p('M640 -30L650 -58L740 -58L750 -30Z',stone,2.5)
   +`<g transform="translate(790 -14) rotate(8)">${p('M0 0L0 -34L190 -34L190 0Z',stone,2.5)+l('M40 -34L40 0M90 -34L90 0M140 -34L140 0',dark,2.5,.7)+p('M186 -42L210 -42L210 8L186 8Z',stone,2.5)}</g>`
   +l('M30 -470Q20 -420 34 -380M560 -390Q570 -350 556 -320M300 -300Q306 -270 296 -250','#4aa66a',6,.9)+dot(90,-200,10,'#6fae7a',.6)+dot(600,-150,12,'#6fae7a',.6)+dot(180,-60,9,'#6fae7a',.6);
}
function anchor(){return l('M0 -150L0 -20M-50 -60Q-40 -10 0 -14Q40 -10 50 -60M-26 -118L26 -118',O,15)+l('M0 -150L0 -20M-50 -60Q-40 -10 0 -14Q40 -10 50 -60M-26 -118L26 -118','#7c8799',9)+`<circle cx="0" cy="-164" r="14" fill="none" stroke="${O}" stroke-width="12"/><circle cx="0" cy="-164" r="14" fill="none" stroke="#7c8799" stroke-width="6"/>`}

// ── round 2 landmarks ──
function rockStack(t,r){
  let b='';for(let i=0;i<9;i++){const x=r.range(-70,80),y=r.range(-120,-20);b+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="5" fill="#f1ecdf" stroke="${O}" stroke-width="1.6"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="1.8" fill="#55646f"/>`}
  let m='';for(let i=0;i<8;i++)m+=`<ellipse cx="${-60+i*9}" cy="${-14-(i%3)*7}" rx="7" ry="4" fill="#3d4f8f" stroke="${O}" stroke-width="1.6" transform="rotate(${-30+i*17} ${-60+i*9} ${-14-(i%3)*7})"/>`;
  return p('M-96 0Q-108 -70 -56 -112Q-24 -172 30 -152Q84 -164 100 -92Q124 -40 104 0Z',t.rock[0],3)+f('M-80 -30Q-78 -90 -30 -130Q-56 -80 -58 -24Z','#fff',.22)+f('M104 0Q124 -40 100 -92Q84 -130 60 -146Q86 -70 60 0Z',t.rock[1],.55)+l('M-20 -110Q0 -90 -6 -60M40 -120Q52 -90 44 -64',t.rock[1],3,.7)+b+m;
}
const wrack=r=>{let d='',dots='';const arm=(x,y,a,len,k)=>{const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;d+=`M${x.toFixed(0)} ${y.toFixed(0)}Q${(x+x2)/2+8} ${(y+y2)/2} ${x2.toFixed(0)} ${y2.toFixed(0)}`;if(k>0){arm(x2,y2,a-.45,len*.75,k-1);arm(x2,y2,a+.4,len*.75,k-1)}else dots+=dot(x2.toFixed(0),y2.toFixed(0),4.5,'#c9b85a')};arm(0,0,-Math.PI/2+r.range(-.2,.2),30,2);return l(d,O,9)+l(d,'#8a8a3c',5.5)+dots};
function dinghy(){
  return `<g transform="rotate(7)">`+p('M-10 6Q14 -74 120 -84L300 -88Q344 -74 336 -22Q326 8 306 14L24 16Z','#86b4c2',3)+f('M20 -30Q150 -44 334 -34Q332 0 306 14L24 16Q4 14 -6 4Z','#5f8f9f',.7)+l('M10 -40Q160 -56 336 -46M2 -14Q160 -28 334 -20','#3f6f80',2.5,.7)
   +p('M12 -66Q120 -96 300 -98Q340 -92 342 -74L300 -84L120 -80L16 -58Z','#f3ead0',2.5)+p('M100 -82L128 -84L132 -60L104 -58Z','#c9a77a',2.5)+p('M210 -86L238 -88L242 -64L214 -62Z','#c9a77a',2.5)
   +`<text x="250" y="-40" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#f3ead0" text-anchor="middle" letter-spacing="3">WREN</text>`
   +l('M60 -80L-60 20',O,10)+l('M60 -80L-60 20','#b98a5a',6)+p('M-76 16L-52 6L-40 30L-66 44Z','#b98a5a',2.5)+dot(60,-30,6,'#d9e6c0',.7)+dot(180,-8,5,'#d9e6c0',.7)+`</g>`;
}
function quay(t){
  let blocks='';for(let row=0;row<9;row++)for(let k=0;k<5;k++){const x=(row%2?-40:0)+k*86,y=-58-row*56;if(x<400-row*4)blocks+=l(`M${x} ${y}L${x} ${y+56}`,t.rock[1],2.5,.6)}
  for(let row=1;row<10;row++)blocks+=l(`M0 ${-row*56+0}L${404-row*2} ${-row*56}`,t.rock[1],2.5,.6);
  return p('M-10 20L-10 -540L372 -540L384 -520L392 -508L420 20Z',t.rock[0],3)+blocks+p('M-10 -556L392 -556L396 -536L-10 -536Z','#c2c8ce',3)
   +`<circle cx="300" cy="-300" r="16" fill="none" stroke="${O}" stroke-width="9"/><circle cx="300" cy="-300" r="16" fill="none" stroke="#7c8799" stroke-width="4"/>`+p('M290 -326L310 -326L310 -312L290 -312Z','#7c8799',2.5)
   +l('M120 -520L120 -60M170 -520L170 -60',O,8)+l('M120 -520L120 -60M170 -520L170 -60','#8a6548',4)+[...Array(9)].map((_,i)=>l(`M120 ${-480+i*50}L170 ${-480+i*50}`,O,7)+l(`M120 ${-480+i*50}L170 ${-480+i*50}`,'#8a6548',3.5)).join('')
   +l('M40 -540Q34 -480 46 -440M230 -540Q238 -500 226 -470M340 -200Q346 -160 336 -130','#4aa66a',6,.9)+dot(60,-120,10,'#6fae7a',.6)+dot(250,-380,12,'#6fae7a',.6)+dot(360,-80,9,'#6fae7a',.6);
}
const piling=(h,r)=>p(`M-16 10L-14 ${-h}Q0 ${-h-10} 14 ${-h}L16 10Z`,'#7a5a42',3)+f(`M4 10L4 ${-h-4}Q10 ${-h-4} 14 ${-h}L16 10Z`,'#55392a',.55)+l(`M-15 ${-h*.62}L15 ${-h*.66}M-15 ${-h*.62+9}L15 ${-h*.66+9}M-15 ${-h*.62+18}L15 ${-h*.66+18}`,'#e3cf9c',5)+l(`M-15 ${-h*.62}L15 ${-h*.66}`,O,1.2,.5)+[...Array(6)].map((_,i)=>`<circle cx="${(-10+i*4)}" cy="${-8-i%3*9}" r="3.6" fill="#f1ecdf" stroke="${O}" stroke-width="1.3"/>`).join('')+l(`M-8 ${-h+6}L-8 ${-h*.7}`,'#a98463',2,.7);
function lighthouse(){
  let panes='';for(let i=0;i<4;i++)panes+=p(`M${436+i*30} -112L${462+i*30} -110L${462+i*30} -16L${436+i*30} -14Z`,'#ffeaa0',2.5,.92);
  return `<g transform="rotate(-6)">`+p('M-6 -4L10 -150L24 -140L40 -152L52 -142L420 -116L420 -10Z','#f3eee2',3)
   +[[70,60],[190,60],[310,60]].map(([x,w])=>p(`M${x} ${-146+x*.085}L${x+w} ${-142+(x+w)*.085-4}L${x+w} ${-8+0}L${x} -6Z`,'#d9544f',2.5)).join('')
   +f('M-6 -4L420 -10L420 -40L0 -34Z','#27384f',.14)+e2(140,-80,12,20)+e2(264,-74,12,20)
   +p('M414 -128L436 -132L436 4L414 0Z','#4b4f63',3)+panes+dot(496,-62,70,'#fff2a8',.18)+l('M436 -62L556 -60',O,3)+p('M556 -122L572 -112L572 -8L556 2Z','#4b4f63',3)+p('M572 -100Q626 -80 628 -60Q626 -40 572 -20Z','#d9544f',3)+c2(634,-60,7)
   +l('M404 -150L404 22M392 -146L392 18',O,4)+l('M120 -136Q114 -100 124 -70M330 -122Q336 -90 326 -60','#4aa66a',5,.9)+`</g>`;
}
const e2=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#27384f" stroke="${O}" stroke-width="2.5"/><ellipse cx="${x-3}" cy="${y-5}" rx="3" ry="6" fill="#bfe6ff" opacity=".6"/>`;
const c2=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f3c44f" stroke="${O}" stroke-width="2.5"/>`;
const barrel=()=>p('M-22 0Q-30 -30 -22 -60L22 -60Q30 -30 22 0Z','#9a6a44',2.6)+l('M-26 -18L26 -18M-26 -44L26 -44','#4b4f63',4)+l('M-8 -58Q-12 -30 -8 -2M8 -58Q12 -30 8 -2','#6f472b',2,.7)+f('M-18 -54Q-22 -30 -18 -6L-12 -6Q-16 -30 -12 -54Z','#fff',.2);
const crateBox=()=>p('M-28 0L-28 -50L28 -50L28 0Z','#b98a5a',2.6)+l('M-28 -50L28 0M-28 -25L28 -25','#7d5a3a',3,.7)+l('M-28 -44L28 -44M-28 -6L28 -6','#7d5a3a',2.5,.6);
function ceiling(t,r){
  let d=`M0 0L0 150`,glow='';
  for(let x=0;x<W;x+=r.range(50,110)){const w=r.range(26,60),h=r.range(40,210);d+=`L${x.toFixed(0)} ${(150+r.range(-20,30)).toFixed(0)}L${(x+w/2).toFixed(0)} ${(150+h).toFixed(0)}L${(x+w).toFixed(0)} ${(150+r.range(-20,30)).toFixed(0)}`;
    if(r.chance(.6)){const gx=x+w/2+r.range(20,40),n=r.int(4,9),col=r.pick(['#8ff2e6','#b8f7a8','#c9a8ff']);for(let k=0;k<n;k++)glow+=dot(gx.toFixed(0),(170+k*16).toFixed(0),k===n-1?4:2.4,col,.5+.5*k/n);glow+=dot(gx.toFixed(0),(170+(n-1)*16).toFixed(0),14,col,.16)}}
  d+=`L${W} 150L${W} 0Z`;
  return `<path d="${d}" fill="${t.rock[1]}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`+f(`M0 0L0 90Q${W/4} 130 ${W/2} 96Q${W*.75} 60 ${W} 100L${W} 0Z`,'#1d2250',.55)+glow;
}
const column=(t,h)=>p(`M-60 20Q-30 -40 -34 ${-h*.5}Q-30 ${-h+60} -70 ${-h}L70 ${-h}Q30 ${-h+60} 34 ${-h*.5}Q30 -40 60 20Z`,t.rock[0],3)+f(`M4 20Q20 -40 14 ${-h*.5}Q20 ${-h+60} 50 ${-h}L70 ${-h}Q30 ${-h+60} 34 ${-h*.5}Q30 -40 60 20Z`,t.rock[1],.6)+l(`M-20 ${-h*.3}Q-14 ${-h*.5} -22 ${-h*.7}`,'#fff',3,.15);
const glowCap=col=>dot(0,-30,40,col,.16)+p('M-5 0L-4 -26L4 -26L5 0Z','#d9d6f2',2)+p('M-22 -24Q-20 -48 0 -50Q20 -48 22 -24Q0 -18 -22 -24Z',col,2.2)+dot(-8,-36,3,'#fff',.8)+dot(7,-32,2,'#fff',.8);

export function nearSVG(area,seed){
  const t=THEME[area],r=rng('near:'+area+':'+seed);
  let top=`M0 ${H}L0 ${floorY(area,0).toFixed(0)}`;for(let x=20;x<=W;x+=20)top+=`L${x} ${floorY(area,x).toFixed(0)}`;top+=`L${W} ${H}Z`;
  let back='',decor='',front='';
  const fy=x=>floorY(area,x);
  if(area==='reef'){back+=at(1180,fy(1280)+26,arch(t),1.05)+at(520,fy(520)+10,boulder(t),1.3)+at(1820,fy(1820)+10,boulder(t),1.5)}
  if(area==='kelp'){back+=at(900,fy(900)+12,boulder(t),1.8)+at(1500,fy(1500)+14,boulder(t),1.3)+at(1240,fy(1240)+6,anchor(),1.2,-14)+at(300,fy(300)+10,boulder(t),1.1)}
  if(area==='wreck'){back+=at(760,fy(1100)+40,wreck(),1.12)+at(300,fy(300)+10,boulder(t),1.2)}
  if(area==='castle'){back+=at(700,fy(1100)+26,castle(t),1.15)+at(280,fy(280)+10,boulder(t),1.1)}
  if(area==='trench'){
    back+=`<path d="M0 ${H}L0 ${fy(0)}L520 ${fy(520)}Q640 ${fy(640)+60} 700 ${H}Z" fill="${t.rock[1]}" stroke="${O}" stroke-width="3"/>`+l(`M120 ${fy(120)+60}L160 ${H-200}M300 ${fy(300)+50}L360 ${H-120}M470 ${fy(470)+60}L520 ${H-60}`,O,3,.35);
    for(const [x,c1] of [[900,'#8ff2e6'],[1150,'#c9a8ff'],[1400,'#8ff2e6'],[1700,'#ffb3e6'],[1880,'#c9a8ff'],[420,'#8ff2e6']])back+=at(x,fy(x)+6,crystal(c1),1.2+r()*.8);
    back+=at(1500,fy(1500)+12,boulder(t),1.7)+at(1050,fy(1050)+12,boulder(t),1.2);
  }
  if(area==='pools'){
    let surf=`M0 0L0 52`;for(let x=0;x<=W;x+=80)surf+=`Q${x+40} ${x%160?34:66} ${x+80} 52`;
    back+=f(surf+`L${W} 0Z`,'#ffffff',.55)+f(surf.replace(/52/g,'70').replace(/34/g,'56').replace(/66/g,'84')+`L${W} 0Z`,'#ffffff',.25);
    for(const [x,s2] of [[250,1.1],[640,1.5],[1010,1.2],[1330,1.7],[1700,1.3],[1930,1]])back+=at(x,fy(x)+16,rockStack(t,r),s2);
    for(let i=0;i<14;i++){const x=r.range(60,W-60);back+=at(x,fy(x)+6,wrack(r),r.range(.8,1.5))}
  }
  if(area==='meadow'){back+=at(1040,fy(1200)+34,dinghy(),1.25)+at(420,fy(420)+12,boulder(t),1.1)+at(1760,fy(1760)+12,boulder(t),1.4)}
  if(area==='harbour'){
    back+=at(0,fy(200)+10,quay(t),1);
    for(const [x,h] of [[520,380],[610,300],[1700,340],[1790,420],[1880,300]])back+=at(x,fy(x)+8,piling(h,r),1.2);
    back+=at(820,fy(1000)+24,lighthouse(),1.2)+at(690,fy(690)+8,barrel(),1.3)+at(736,fy(736)+10,barrel(),1.1,80)+at(1560,fy(1560)+8,crateBox(),1.3)+at(1610,fy(1610)+8,crateBox(),1,-8)+at(1586,fy(1586)-56,crateBox(),.9,6);
  }
  if(area==='grotto'){
    back+=ceiling(t,r)+at(620,fy(620)+10,column(t,fy(620)-150),1)+at(1380,fy(1380)+10,column(t,fy(1380)-140),1.15)+at(1860,fy(1860)+10,boulder(t),1.6);
    for(const [x,c1] of [[300,'#8ff2e6'],[520,'#c9a8ff'],[900,'#8ff2e6'],[1120,'#ffb3e6'],[1560,'#b8f7a8'],[1720,'#c9a8ff']])back+=at(x,fy(x)+6,crystal(c1),1+r()*.7);
    for(let i=0;i<16;i++){const x=r.range(80,W-80);back+=at(x,fy(x)+6,glowCap(r.pick(['#8ff2e6','#c9a8ff','#ffb3e6','#b8f7a8'])),r.range(.7,1.3))}
  }
  const n=area==='kelp'?16:area==='trench'||area==='grotto'?12:area==='meadow'?10:area==='harbour'?14:26;
  for(let i=0;i<n;i++){
    const x=r.range(60,W-60),y=fy(x)+r.range(2,10),s=r.range(.55,1.1),col=r.pick(CORAL),k=r();
    const glowy=area==='trench';
    let body=k<.22?branchCoral(col,r):k<.4?brainCoral(col):k<.55?tubeSponge(col):k<.7?fanCoral(col):k<.85?anemone(glowy?'#8ff2e6':'#ffd86b'):grass(area==='castle'?'#5c9a8a':'#4aa66a',r);
    if(area==='castle'||area==='wreck'||area==='harbour')body=k<.5?grass('#4aa66a',r):k<.75?anemone('#ffd86b'):body;
    if(area==='pools')body=k<.3?brainCoral(r.pick(['#8fd08a','#f58fc0','#c79bf2'])):k<.55?tubeSponge(col):grass('#5aa86a',r);
    if(area==='meadow')body=k<.8?grass(r.pick(['#4aa66a','#62b878','#3f9160']),r):anemone('#ffd86b');
    decor+=at(x,y,(glowy?dot(0,-24,36,col,.14):'')+body,s);
  }
  for(let i=0;i<34;i++){const x=r.range(20,W-20);front+=at(x,fy(x)+r.range(14,60),r.chance(.2)?starfish(r.pick(CORAL)):pebble(r.pick([t.sand[2],t.rock[0],'#f6efdd']),r))}
  let ripples='';for(let i=0;i<40;i++){const x=r.range(0,W),y=fy(x)+r.range(20,110);ripples+=l(`M${x.toFixed(0)} ${y.toFixed(0)}q14 -5 28 0`,t.sand[2],2.5,.55)}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${back}${decor}<path d="${top}" fill="${t.sand[0]}" stroke="${O}" stroke-width="3"/><path d="${top}" fill="${t.sand[1]}" opacity=".5" transform="translate(0 46)"/><path d="${top}" fill="${t.sand[2]}" opacity=".45" transform="translate(0 96)"/>${ripples}${front}</svg>`;
}
export function farSVG(area,seed,fw,fh){
  const t=THEME[area],r=rng('far:'+area+':'+seed);
  const hills=(base,amp,o,step=60)=>{let d=`M0 ${fh}L0 ${base}`;for(let x=0;x<=fw;x+=step)d+=`Q${x+step/2} ${base-r.range(0,amp)} ${x+step} ${base-r.range(0,amp*.4)}`;return f(d+`L${fw} ${fh}Z`,t.far,o)};
  let extra='';
  if(area==='kelp'||area==='reef')for(let i=0;i<(area==='kelp'?22:6);i++){const x=r.range(0,fw),h=r.range(fh*.3,fh*.85);extra+=l(`M${x} ${fh}Q${x+30} ${fh-h/2} ${x-10} ${fh-h}`,t.far,r.range(8,16),.45)}
  if(area==='castle')extra+=f(`M${fw*.55} ${fh}L${fw*.55} ${fh*.3}L${fw*.58} ${fh*.18}L${fw*.61} ${fh*.3}L${fw*.61} ${fh*.5}L${fw*.7} ${fh*.5}L${fw*.7} ${fh*.36}L${fw*.74} ${fh*.36}L${fw*.74} ${fh}Z`,t.far,.5)+f(`M${fw*.2} ${fh}L${fw*.2} ${fh*.5}Q${fw*.26} ${fh*.34} ${fw*.32} ${fh*.5}L${fw*.32} ${fh}L${fw*.3} ${fh}L${fw*.3} ${fh*.56}Q${fw*.26} ${fh*.46} ${fw*.22} ${fh*.56}L${fw*.22} ${fh}Z`,t.far,.45);
  if(area==='wreck')extra+=f(`M${fw*.5} ${fh*.8}L${fw*.56} ${fh*.2}L${fw*.57} ${fh*.8}Z`,t.far,.5)+f(`M${fw*.34} ${fh}Q${fw*.36} ${fh*.66} ${fw*.5} ${fh*.64}L${fw*.74} ${fh*.6}Q${fw*.8} ${fh*.8} ${fw*.76} ${fh}Z`,t.far,.5);
  if(area==='pools')for(let i=0;i<7;i++){const x=r.range(0,fw),h=r.range(fh*.2,fh*.5);extra+=f(`M${x-60} ${fh}Q${x-70} ${fh-h} ${x} ${fh-h-20}Q${x+70} ${fh-h} ${x+60} ${fh}Z`,t.far,.4)}
  if(area==='meadow')for(let i=0;i<70;i++){const x=r.range(0,fw),h=r.range(fh*.08,fh*.3);extra+=l(`M${x.toFixed(0)} ${fh}Q${(x+14).toFixed(0)} ${(fh-h/2).toFixed(0)} ${(x-6).toFixed(0)} ${(fh-h).toFixed(0)}`,t.far,5,.4)}
  if(area==='harbour'){for(let i=0;i<9;i++){const x=fw*.08+i*fw*.11+r.range(-20,20);extra+=f(`M${x-9} ${fh}L${x-7} ${fh*r.range(.25,.5)}L${x+7} ${fh*r.range(.25,.5)}L${x+9} ${fh}Z`,t.far,.5)}extra+=f(`M${fw*.3} 0Q${fw*.34} ${fh*.12} ${fw*.5} ${fh*.13}Q${fw*.66} ${fh*.12} ${fw*.7} 0Z`,'#143a4a',.45)}
  if(area==='grotto'){for(let i=0;i<14;i++){const x=r.range(0,fw),h=r.range(fh*.15,fh*.5),w=r.range(20,50);extra+=f(`M${x-w} 0L${x} ${h}L${x+w} 0Z`,t.far,.6)}for(let i=0;i<40;i++)extra+=dot(r.range(0,fw).toFixed(0),r.range(fh*.2,fh*.9).toFixed(0),r.range(1.5,3.5).toFixed(1),r.pick(['#8ff2e6','#c9a8ff','#b8f7a8']),.5)}
  if(area==='trench')extra+=`<circle cx="${fw*.6}" cy="${fh*.1}" r="${fh*.09}" fill="#f4f1ff" opacity=".5"/><circle cx="${fw*.6}" cy="${fh*.1}" r="${fh*.2}" fill="#c9d4ff" opacity=".12"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fw} ${fh}" width="${fw}" height="${fh}" aria-hidden="true">${extra}${hills(fh*.62,fh*.3,.35,110)}${hills(fh*.8,fh*.22,.55,80)}</svg>`;
}
