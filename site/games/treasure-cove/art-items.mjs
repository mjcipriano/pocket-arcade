// Item art: one drawing per item id, all in a 100×100 box with the same ink outline,
// flat colour, one shade and one highlight so the set reads as hand-illustrated.
// To swap in painted art, see art.mjs (painted files listed in art/painted.json win over these).
const O='#27384f';
export const PAL={
  red:['#e2575a','#b83a48','#ff9c94'],orange:['#f2925c','#cf6a3f','#ffc79c'],gold:['#f3c44f','#c9952c','#fff0a8'],
  green:['#6fbf7a','#3f9160','#b9ecb0'],aqua:['#62cfc4','#2f9d9c','#c2f5e8'],blue:['#4f86d9','#2f5cab','#a9cdf7'],
  violet:['#a78bdc','#7a5cb3','#d9c8f7'],pink:['#f5a3b5','#d6728e','#ffd6dd'],white:['#f6f1e4','#d3cbb9','#ffffff'],
  grey:['#b9c2c9','#8a959f','#e6edf1'],brown:['#c49a6c','#96693f','#ecd2a8'],black:['#4b4f63','#2f3246','#8e93ad'],
};
const SILVER=['#cfd8de','#93a1ad','#f4f8fa'],GOLD=PAL.gold,WOOD=['#b07a4a','#7d5231','#d9a878'],STONE=['#aab3b3','#7c8888','#d5dcda'],CREAM=['#f3e4c4','#d1b081','#fff8e6'];
const p=(d,f,sw=3)=>`<path d="${d}" fill="${f}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
const f=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
const l=(d,c=O,w=2,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const c=(x,y,r,fill,sw=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${O}" stroke-width="${sw}"/>`;
const dot=(x,y,r,fill,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${o}"/>`;
const e=(x,y,rx,ry,fill,sw=3,rot=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${O}" stroke-width="${sw}"${rot?` transform="rotate(${rot} ${x} ${y})"`:''}/>`;
const hi=(x,y,rx,ry,rot=-30,o=.65)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}" transform="rotate(${rot} ${x} ${y})"/>`;
const g=(body,t)=>`<g transform="${t}">${body}</g>`;
const R=n=>Math.round(n*10)/10;
const pt=(cx,cy,r,deg)=>[R(cx+r*Math.cos(deg*Math.PI/180)),R(cy+r*Math.sin(deg*Math.PI/180))];

function fan(cx,cy,r,a0,a1,ribs,bulge){ // scalloped rim from angle a0 to a1; returns {rim path, points}
  const pts=[];for(let i=0;i<=ribs;i++)pts.push(pt(cx,cy,r,a0+(a1-a0)*i/ribs));
  let d='';for(let i=1;i<=ribs;i++){const m=pt(cx,cy,r+bulge,a0+(a1-a0)*(i-.5)/ribs);d+=`Q${m} ${pts[i]} `}
  return {d,pts};
}
function scallop([b,s,h]){
  const {d,pts}=fan(50,80,64,204,336,8,7);
  let ribs='';for(let i=1;i<8;i++)ribs+=l(`M50 78L${pts[i]}`,s,2.2);
  let bands='';for(const r of [26,42,56]){const a=pt(50,80,r,210),z=pt(50,80,r,330);bands+=l(`M${a}A${r} ${r} 0 0 1 ${z}`,h,2.5,.55)}
  return g(p('M32 74L68 74L72 88L28 88Z',s,3.6)+l('M36 80L64 80',O,1.5,.4)+p(`M42 80L${pts[0]} ${d}L58 80Q50 86 42 80Z`,b,3.6)+bands+ribs+hi(34,40,5,11,28,.45),'translate(9 6) scale(.82)');
}
function glass([b,s,h],shape){
  const shapes=['M22 58Q16 34 40 24Q66 14 80 36Q88 56 70 72Q44 86 22 58Z','M18 46Q22 22 50 22Q84 24 82 50Q78 78 46 76Q16 72 18 46Z','M30 26Q54 12 76 30Q86 48 68 74Q46 86 24 66Q14 44 30 26Z','M14 62Q18 44 44 30Q70 18 86 30Q88 46 66 62Q40 80 22 78Q12 72 14 62Z','M50 16Q62 18 80 70Q78 82 60 82Q30 84 22 74Q18 64 36 30Q42 16 50 16Z'];
  const d=shapes[shape%5];
  return `<path d="${d}" fill="${b}" stroke="${s}" stroke-width="3.5" stroke-linejoin="round" opacity=".94"/>`+g(f(d,h,.55),'translate(13 11) scale(.72)')+l('M30 40Q38 28 54 27',"#fff",3.5,.75)+dot(60,58,2,'#fff',.6)+dot(42,62,1.5,'#fff',.5)+dot(66,44,1.5,'#fff',.5)+l('M56 68Q66 64 72 54',s,2,.5);
}
function pearl([b,s,h],tint){
  return c(50,52,30,b)+f('M50 82A30 30 0 0 0 79 44Q72 70 44 76Q46 82 50 82Z',s,.6)+dot(56,58,16,tint,.22)+hi(39,40,9,13,35,.85)+dot(62,66,3.5,'#fff',.5);
}
function coin([b,s,h],emblem,rough){
  const rim=rough?'M50 14Q70 13 82 30Q90 48 82 66Q72 86 50 86Q28 88 17 68Q10 48 20 30Q30 14 50 14Z':'';
  return (rough?p(rim,b):c(50,50,36,b))+`<circle cx="50" cy="50" r="28" fill="none" stroke="${s}" stroke-width="2.5"/>`+emblem+l('M26 36Q34 22 50 20','#fff',3,.6);
}
function ringBand([b,s,h]){return `<ellipse cx="50" cy="60" rx="26" ry="24" fill="none" stroke="${O}" stroke-width="15"/><ellipse cx="50" cy="60" rx="26" ry="24" fill="none" stroke="${b}" stroke-width="9"/>`+l('M30 76Q50 90 70 76',s,4,.8)+l('M30 46Q38 36 50 35','#fff',3,.8)}
function key([b,s,h],clover){
  const bow=clover?c(50,16,9,b)+c(38,28,9,b)+c(62,28,9,b)+dot(50,25,6,b)+dot(50,16,3.5,'#0000')+c(50,25,3.5,'#1d3a4a55',2):`<circle cx="50" cy="24" r="13" fill="none" stroke="${O}" stroke-width="12"/><circle cx="50" cy="24" r="13" fill="none" stroke="${b}" stroke-width="6"/>`;
  return p('M46 36L54 36L54 84L46 84Z',b)+p('M54 66L68 66L68 72L62 72L62 76L68 76L68 84L54 84Z',b)+bow+p('M44 38L56 38L56 44L44 44Z',s)+l('M48 46L48 80','#fff',1.8,.5);
}
function button([b,s,h],holes){return c(50,50,34,b)+`<circle cx="50" cy="50" r="25" fill="${h}" stroke="${s}" stroke-width="2.5" opacity=".9"/>`+holes+l('M26 38Q34 22 52 20','#fff',3,.6)}
function bottle([b,s,h],extra,round){
  const body=round?'M42 8L58 8L58 30Q80 40 80 64Q80 90 50 90Q20 90 20 64Q20 40 42 30Z':'M43 6L57 6L57 30Q70 38 70 52L70 86Q70 92 64 92L36 92Q30 92 30 86L30 52Q30 38 43 30Z';
  return `<path d="${body}" fill="${b}" stroke="${O}" stroke-width="3" stroke-linejoin="round" opacity=".93"/>`+extra+p('M40 6L60 6L60 13L40 13Z',s)+l(round?'M30 58Q30 46 40 40':'M37 54L37 82','#fff',3.5,.6)+f(round?'M50 88Q76 86 78 62Q70 82 50 84Z':'M60 50L68 52L68 88L60 88Z',s,.5);
}
function cutleryHandle(){return p('M45 52Q44 78 46 90Q50 95 54 90Q56 78 55 52Z',SILVER[0])+l('M50 60L50 84',SILVER[1],2,.7)+dot(50,88,2,SILVER[1])}

const draw={
  'scallop-coral':()=>scallop(PAL.orange),'scallop-gold':()=>scallop(PAL.gold),'scallop-violet':()=>scallop(PAL.violet),'scallop-white':()=>scallop(PAL.white),'scallop-rose':()=>scallop(PAL.pink),
  cockle(){
    const {d,pts}=fan(50,54,36,130,410,11,5);let ribs='';for(let i=1;i<11;i++)ribs+=l(`M50 78Q${pt(50,54,14,130+280*i/11)} ${pts[i]}`,CREAM[1],2.2);
    return p(`M${pts[0]} ${d}Q60 92 50 90Q40 92 ${pts[0]}Z`,CREAM[0])+ribs+p('M40 82Q50 72 60 82Q56 92 50 90Q44 92 40 82Z','#e3c391')+l('M24 44A30 30 0 0 1 76 44',PAL.brown[0],3,.45)+hi(34,34,5,10,35,.5);
  },
  limpet(){
    let s='';for(const x of [16,28,40,52,64,76,86])s+=l(`M54 26L${x} ${76+Math.sin((x-10)/80*Math.PI)*8}`,'#8b6b4f',3,.7);
    return p('M10 72Q16 40 48 24Q56 20 62 26Q88 48 90 72Q50 92 10 72Z','#d9d4c6')+s+l('M10 72Q50 92 90 72',O,3)+c(54,26,3.5,'#f3ead8',2)+hi(36,44,4,9,40,.45);
  },
  periwinkle(){
    return p('M24 44Q26 26 40 20Q46 12 54 18Q78 20 84 46Q90 76 60 84Q28 88 22 62Q20 52 24 44Z','#6f6a72')+l('M26 46Q46 34 66 40',O,2.2,.6)+l('M36 24Q46 22 56 26',O,2.2,.6)+l('M24 60Q50 48 82 56','#4d4953',2.5,.7)+e(62,68,13,10,'#f1dfc4',2.5,-20)+f('M54 66Q62 60 72 66Q64 70 54 66Z','#3a2f3b',.8)+hi(40,36,4,7,40,.4);
  },
  cowrie(){
    let spots='';for(const [x,y,r] of [[36,36,5],[52,28,4],[66,38,5],[42,52,4.5],[58,50,5.5],[72,54,4],[30,56,3.5],[48,66,4],[64,66,3.5],[54,40,3]])spots+=dot(x,y,r,'#6b4226',.85);
    return e(50,54,38,28,'#f3e6cc',3,-8)+g(`<ellipse cx="50" cy="48" rx="34" ry="22" fill="#d79a58"/>`,'rotate(-8 50 50)')+spots+hi(36,34,12,5,-18,.7)+l('M16 62Q48 86 86 54','#b98a57',2.5,.6);
  },
  'moon-snail'(){
    return p('M14 56Q12 28 40 20Q52 10 62 20Q88 26 88 56Q86 86 52 88Q18 88 14 56Z','#efe3cd')+l('M40 20Q28 30 34 40Q50 34 62 20',O,2.2,.7)+l('M16 50Q40 36 70 40Q84 44 88 54','#c9a77a',3,.7)+l('M18 66Q44 52 86 64','#d9bf98',2.5,.6)+c(48,24,4,'#b98c62',2)+p('M56 60Q72 50 82 62Q82 80 62 84Q52 76 56 60Z','#8c6247',2.5)+hi(32,44,6,11,35,.5);
  },
  'sand-dollar'(){
    let petals='',holes='';
    for(let i=0;i<5;i++){const a=-90+i*72;petals+=g(`<path d="M50 46Q43 34 50 18Q57 34 50 46Z" fill="#e9dcc0" stroke="#bfa983" stroke-width="2"/>`+l('M50 42L50 24','#bfa983',1.3,.8),`rotate(${a+90} 50 50)`);const h=pt(50,50,31,a+36);holes+=e(h[0],h[1],2,5,'#cdbb98',0,a+126)}
    return c(50,50,39,'#f6efdd')+`<circle cx="50" cy="50" r="33" fill="none" stroke="#e2d6bb" stroke-width="2"/>`+petals+holes+dot(50,50,3.5,'#bfa983')+l('M22 36Q30 18 50 14','#fff',3,.8);
  },
  auger(){
    let w='';for(let i=0;i<7;i++){const y=22+i*10,wd=5+i*2.6;w+=l(`M${50-wd} ${y+3}Q50 ${y+9} ${50+wd} ${y-1}`,PAL.orange[1],2.4)+dot(50-wd*.3,y+1,1.6,'#fff4e0',.9)}
    return p('M50 4Q56 30 72 82Q66 96 50 96Q34 96 28 82Q44 30 50 4Z','#f6c08a')+w+p('M50 84Q62 80 66 86Q62 95 50 95Z','#8a5236',2.2)+l('M44 22Q38 50 34 76','#fff',2.5,.5);
  },
  mussel(){
    return g(p('M50 6Q76 24 78 58Q78 88 54 94Q28 90 26 62Q26 30 50 6Z','#3d4f8f')+l('M38 60Q52 44 68 56','#6f87c9',2.5,.8)+l('M32 72Q52 54 74 68','#6f87c9',2.5,.7)+l('M34 84Q52 68 72 80','#8fa5dc',2.5,.6)+l('M44 26Q50 22 58 28','#6f87c9',2,.7)+hi(42,40,4,14,10,.4)+f('M54 92Q76 86 77 60Q70 82 50 88Z','#25305e',.6),'rotate(24 50 50)');
  },
  razor(){
    return g(p('M36 6Q50 2 64 6L66 92Q50 98 34 92Z','#c9b07a')+f('M52 6L64 7L66 92L54 95Z','#9a7d4c',.6)+l('M38 24L64 20','#7f6a43',2,.7)+l('M37 44L65 40','#7f6a43',2,.7)+l('M36 64L65 60','#7f6a43',2,.7)+l('M36 82L66 78','#7f6a43',2,.7)+l('M42 10L41 88','#fff',2.5,.5),'rotate(18 50 50)');
  },
  'top-shell'(){
    return p('M50 8Q78 44 92 78Q50 94 8 78Q22 44 50 8Z','#f7d3d6')+l('M40 26Q50 30 60 24',PAL.pink[1],3)+l('M30 44Q50 52 70 42',PAL.pink[1],3.5)+l('M19 62Q50 74 81 60',PAL.pink[1],4)+l('M36 34Q50 40 65 33','#fff',2,.7)+l('M24 54Q50 64 76 52','#fff',2,.7)+f('M8 78Q50 94 92 78Q50 86 8 78Z',O,.25)+hi(40,30,3,8,25,.5)+dot(50,10,2,PAL.pink[1]);
  },
  abalone(){
    let holes='';for(let i=0;i<6;i++){const q=pt(50,52,31,150+i*22);holes+=e(q[0],q[1],3.4,2.4,'#3d4a52',1.5,i*20)}
    return e(50,52,42,33,'#8f7b6a',3,-12)+g(`<ellipse cx="52" cy="54" rx="34" ry="25" fill="#7fd6cc"/><path d="M22 58Q40 30 82 46Q84 60 70 72Q40 60 22 58Z" fill="#b6a3e6" opacity=".7"/><path d="M30 66Q52 46 82 56Q76 72 60 78Q40 76 30 66Z" fill="#f7b3c9" opacity=".7"/><path d="M44 72Q60 60 78 64Q70 78 56 80Z" fill="#fff3b8" opacity=".7"/>`,'rotate(-12 50 52)')+l('M54 50Q64 44 70 52Q68 62 58 60',PAL.aqua[1],2.5,.8)+holes+hi(40,44,10,4,-25,.7);
  },
  urchin(){
    let b='';for(let i=0;i<7;i++){const x=20+i*10,bow=(i-3)*5;b+=l(`M50 16Q${x+bow} 50 ${50+(i-3)*9} 84`,i%2?'#9a7fc4':PAL.green[1],i%2?5:2,.75)}
    let bumps='';for(const [x,y] of [[28,40],[26,56],[32,70],[42,34],[40,52],[42,70],[58,34],[60,52],[58,70],[72,40],[74,56],[68,70]])bumps+=dot(x,y,2.4,'#f3fbe8',.95);
    return e(50,52,40,35,'#a9d7a0')+b+bumps+c(50,18,5,'#58705a',2)+f('M12 60Q50 96 88 60Q80 86 50 87Q20 86 12 60Z',PAL.green[1],.45)+hi(30,34,5,9,40,.5);
  },
  whelk(){
    return p('M46 4Q58 12 60 22Q74 28 76 44Q80 62 66 80Q60 92 52 97Q46 92 46 82Q24 76 24 52Q24 34 38 24Q40 12 46 4Z','#c9cdc4')+l('M38 24Q50 30 60 22',O,2.4,.7)+l('M28 40Q50 46 75 40',O,2.2,.6)+l('M40 14Q48 18 56 14',O,2,.6)+l('M30 34Q50 40 72 33','#9aa39a',2.5,.6)+l('M26 54Q40 60 52 56','#9aa39a',2.5,.6)+p('M52 50Q68 46 70 62Q64 78 54 92Q48 84 50 70Q48 58 52 50Z','#f0c9a6',2.5)+f('M56 56Q64 54 64 64Q60 76 55 84Q54 66 56 56Z','#b57f5e',.7)+hi(36,46,4,10,15,.5);
  },
  conch(){
    let knobs='';for(const [x,y] of [[22,40],[32,30],[44,24],[56,26]])knobs+=p(`M${x-5} ${y+6}L${x} ${y-7}L${x+6} ${y+5}Z`,'#f0d2b0',2.5);
    return p('M40 6L50 20Q64 20 70 30Q96 30 94 58Q92 86 62 94Q50 98 44 92Q14 86 12 56Q12 34 30 24Z','#f3dcc0')+knobs+l('M40 8Q36 18 30 24',O,2,.6)+p('M54 34Q86 28 88 58Q84 84 58 90Q46 86 48 64Q44 46 54 34Z','#f7a8b4',2.5)+f('M58 44Q76 40 78 58Q74 76 60 82Q56 72 58 62Q54 50 58 44Z','#d96f8c',.75)+l('M60 40Q80 38 83 56','#fff',3,.7)+l('M16 52Q28 60 44 58','#d1ae85',2.5,.7)+l('M18 66Q30 74 44 74','#d1ae85',2.5,.7)+hi(26,44,4,8,30,.5);
  },
  oyster(){
    return p('M30 12Q52 4 70 16Q90 26 88 52Q90 78 66 90Q42 98 24 80Q8 62 14 40Q16 20 30 12Z','#aab0b3')+l('M26 28Q50 16 76 30Q84 50 74 70','#7f8a90',2.5,.8)+l('M30 44Q50 32 68 44Q72 58 64 70','#7f8a90',2.5,.8)+l('M36 58Q50 48 58 58','#7f8a90',2.5,.8)+l('M22 60Q30 78 50 84','#dfe5e6',3,.7)+l('M24 22Q40 12 56 14','#eef2f2',3,.7)+f('M66 90Q90 78 88 52Q80 76 56 86Z','#6f797f',.5)+dot(46,70,2,'#eef2f2',.8);
  },
  nautilus(){
    let st='';for(const [a,b2,cx,cy] of [[20,44,30,26],[34,24,50,16],[56,16,70,22],[74,26,86,40],[84,44,90,60],[82,62,82,78]])st+=`<path d="M${a} ${b2}Q${(a+cx)/2+4} ${(b2+cy)/2+10} ${cx} ${cy}" fill="none" stroke="#d9703f" stroke-width="5" stroke-linecap="round" opacity=".9"/>`;
    return p('M12 62Q8 26 44 12Q80 6 92 44Q98 80 62 90Q50 92 46 82Q62 82 66 66Q66 50 50 50Q36 52 36 66Q22 74 12 62Z','#f7ecd6')+st+p('M12 62Q22 74 36 66Q36 52 50 50Q66 50 66 66Q62 82 46 82Q24 86 12 62Z','#fdf6e6',2.5)+l('M42 62Q48 56 56 60Q60 68 54 74','#c9a77a',2.5)+dot(50,66,3,'#c9a77a')+hi(30,30,4,10,50,.5);
  },
  'glass-frost':()=>glass(['#eef4f0','#bccbc6','#ffffff'],0),'glass-amber':()=>glass(['#d98d3a','#a86220','#f6c888'],1),'glass-green':()=>glass(['#57b06c','#2f7f4c','#aee6b4'],2),
  'glass-aqua':()=>glass(['#7fdcd2','#44a8a4','#d2fbf2'],1),'glass-cobalt':()=>glass(['#3f62d2','#263f98','#93aef5'],0),'glass-lavender':()=>glass(['#c2a8ee','#8f73c4','#ebdcff'],2),'glass-red':()=>glass(['#d94452','#a02537','#ff9d9d'],1),
  marble(){return c(50,52,32,'#bfe9f2')+f('M30 40Q50 30 62 46Q72 60 60 74Q50 62 40 60Q28 54 30 40Z','#3f62d2',.85)+f('M44 34Q64 30 72 48Q66 44 56 46Q48 44 44 34Z','#7fdcd2',.9)+l('M38 68Q50 78 64 70','#2f5cab',3,.6)+hi(38,38,7,11,35,.85)+dot(64,68,3,'#fff',.6)},
  'pearl-white':()=>pearl(['#f8f4ea','#c9c3d6','#fff'],'#f5a3b5'),'pearl-pink':()=>pearl(['#f9c3cf','#d98aa3','#fff'],'#fff0a8'),'pearl-gold':()=>pearl(['#f6d27a','#c99a3a','#fff'],'#ff9c94'),'pearl-black':()=>pearl(['#4d4f6b','#26283d','#fff'],'#62cfc4'),
  'coin-copper':()=>coin(['#c98052','#93532f','#f0b48c'],l('M50 30L50 68M38 40L62 40M36 58Q50 74 64 58','#93532f',3.5)+c(50,30,4,'#c98052',2.5)),
  'coin-silver':()=>coin(SILVER,`<circle cx="50" cy="50" r="13" fill="none" stroke="${SILVER[1]}" stroke-width="3"/>`+l('M50 28L50 72M28 50L72 50M34 34L66 66M66 34L34 66',SILVER[1],2.8)+dot(50,50,4,SILVER[1])),
  'coin-gold':()=>coin(GOLD,l('M50 30L50 70M30 50L70 50',GOLD[1],6)+dot(36,36,3,GOLD[1])+dot(64,36,3,GOLD[1])+dot(36,64,3,GOLD[1])+dot(64,64,3,GOLD[1]),true),
  'coin-holed':()=>coin(['#7fb39a','#4a8570','#c2e6d2'],p('M42 42L58 42L58 58L42 58Z','#1f4a5c',2.5)+l('M50 26L50 34M50 66L50 74M26 50L34 50M66 50L74 50','#4a8570',3.5)+dot(34,34,3,'#c98052',.7)+dot(68,62,4,'#c98052',.6)),
  'coin-crown':()=>coin(GOLD,p('M34 60L32 40L42 50L50 34L58 50L68 40L66 60Z',GOLD[2],2.5)+l('M34 66L66 66',GOLD[1],3.5)+dot(50,34,2.5,'#e2575a')),
  'ring-gold':()=>ringBand(GOLD),
  'ring-ruby':()=>ringBand(GOLD)+p('M38 34L44 22L56 22L62 34L50 46Z','#e2575a')+f('M44 22L56 22L50 32Z','#ff9c94',.9)+l('M38 34L62 34','#b83a48',1.8),
  locket(){return l('M28 4Q30 22 46 30M72 4Q70 22 54 30',GOLD[1],3)+c(50,30,5,'none',3)+`<circle cx="50" cy="30" r="5" fill="none" stroke="${GOLD[0]}" stroke-width="1.5"/>`+p('M50 92Q18 68 20 50Q22 36 36 36Q46 36 50 46Q54 36 64 36Q78 36 80 50Q82 68 50 92Z',GOLD[0])+l('M50 46L50 88',GOLD[1],2,.7)+f('M50 92Q82 68 80 50Q74 70 50 84Z',GOLD[1],.5)+p('M50 74Q38 64 40 58Q42 54 46 56Q49 57 50 61Q51 57 54 56Q58 54 60 58Q62 64 50 74Z','#ff9c94',2)+hi(32,50,4,8,30,.6)},
  necklace(){
    let beads='';for(let i=0;i<=12;i++){const t=i/12,x=16+68*t,y=14+70*Math.sin(Math.PI*t)**.9;beads+=c(R(x),R(y),i===6?7:5.2,'#f8f4ea',2.2)+dot(R(x-1.5),R(y-1.8),1.6,'#fff')}
    return l('M16 4L16 14M84 4L84 14',GOLD[1],3)+beads+p('M46 86L50 96L54 86Z',GOLD[0],2);
  },
  brooch(){
    let leaves='';for(let i=0;i<10;i++)leaves+=g(p('M50 6Q58 14 50 24Q42 14 50 6Z',GOLD[0],2.2),`rotate(${i*36} 50 50)`);
    return leaves+c(50,50,29,GOLD[1])+e(50,50,22,22,'#3fae7a',2.5)+f('M36 44L50 32L64 44L50 50Z','#8fe0b0',.9)+f('M36 56L50 68L64 56L50 50Z','#2a7f58',.8)+l('M36 44L64 44M36 56L64 56M50 32L50 68','#2a7f58',1.4,.6)+hi(42,40,4,6,30,.7);
  },
  tiara(){return p('M8 72Q50 44 92 72L88 80Q50 56 12 80Z',SILVER[0])+p('M22 62L28 38L38 54L50 20L62 54L72 38L78 62Q50 46 22 62Z',SILVER[0])+c(50,24,5.5,'#62cfc4',2.2)+c(28,40,4,'#4f86d9',2)+c(72,40,4,'#4f86d9',2)+c(50,48,4,'#4f86d9',2)+l('M16 74Q50 52 84 74','#fff',2,.7)+dot(48,22,1.5,'#fff')},
  fork(){return cutleryHandle()+p('M34 8L39 8L40 30L44 30L45 8L49 8L50 8L51 8L55 8L56 30L60 30L61 8L66 8Q67 40 58 50L57 54L43 54L42 50Q33 40 34 8Z',SILVER[0])+l('M38 34Q50 44 62 34',SILVER[1],2,.7)+l('M37 12L38 30','#fff',1.8,.7)},
  spoon(){return p('M46 46Q45 78 47 90Q50 94 53 90Q55 78 54 46Z',SILVER[0])+p('M50 8Q66 10 66 30Q66 50 50 52Q34 50 34 30Q34 10 50 8Z',SILVER[0])+e(50,30,10,15,SILVER[1],0)+hi(45,24,3,8,10,.7)+dot(50,86,2,SILVER[1])},
  knife(){return cutleryHandle()+p('M44 54L44 12Q44 6 50 6Q60 10 60 34L58 54Z',SILVER[0])+l('M48 14L48 50','#fff',2,.7)+l('M44 54L58 54',SILVER[1],3)},
  'bottle-green':()=>bottle(['#4f9a62','#2c6b43','#aee6b4'],f('M36 60L64 60L64 78L36 78Z','#f3e4c4',.85)+l('M40 66L60 66M40 72L54 72','#96693f',1.8,.7)),
  'bottle-blue':()=>bottle(['#7fb8e6','#3f78b8','#d6ecfb'],g(p('M36 50L64 50L64 76L36 76Z','#f6ecd2',2.2)+l('M36 56L64 56M36 70L64 70','#c9a77a',1.8)+l('M48 50L48 76','#e2575a',3),'rotate(-18 50 62)'),true).replace('M40 6L60 6L60 13L40 13Z','M41 2L59 2L58 14L42 14Z').replace(`fill="#3f78b8"`,`fill="#b07a4a"`),
  'key-iron':()=>key(['#5c6577','#3a4152','#aab3c4'],false),'key-brass':()=>key(GOLD,true),
  'button-brass':()=>button(GOLD,l('M50 34L50 64M40 42L60 42M38 56Q50 70 62 56',GOLD[1],3.5)+c(50,32,3.5,GOLD[2],2)),
  'button-bone':()=>button(CREAM,c(42,42,4,'#5d4a3a',1.5)+c(58,42,4,'#5d4a3a',1.5)+c(42,58,4,'#5d4a3a',1.5)+c(58,58,4,'#5d4a3a',1.5)+p('M76 26L86 34L80 40Z','#1f4a5c00',0)),
  compass(){return `<circle cx="50" cy="14" r="7" fill="none" stroke="${O}" stroke-width="7"/><circle cx="50" cy="14" r="7" fill="none" stroke="${GOLD[0]}" stroke-width="3"/>`+c(50,56,36,GOLD[0])+c(50,56,27,'#fbf6e6',2.5)+l('M50 33L50 38M50 74L50 79M27 56L32 56M68 56L73 56',O,2.2)+p('M50 56L44 52L62 36Z','#e2575a',1.8)+p('M50 56L56 60L38 76Z','#4f86d9',1.8)+dot(50,56,3,O)+l('M22 44Q28 28 44 22','#fff',3,.65)+f('M50 92A36 36 0 0 0 85 62Q72 84 50 86Z',GOLD[1],.6)},
  spyglass(){return g(p('M38 62L62 62L64 94L36 94Z','#7a5134')+p('M40 34L60 34L62 62L38 62Z',GOLD[0])+p('M42 10L58 10L60 34L40 34Z','#7a5134')+p('M39 4L61 4L61 12L39 12Z',GOLD[0])+p('M34 88L66 88L66 96L34 96Z',GOLD[0])+l('M44 38L43 60','#fff',2.5,.6)+l('M46 14L45 32','#d9a878',2.2,.6)+l('M42 66L41 86','#d9a878',2.2,.6)+l('M38 62L62 62M40 34L60 34',O,2.5),'rotate(38 50 50)')},
  teacup(){return `<path d="M72 40Q92 38 90 54Q88 68 68 66" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M72 40Q92 38 90 54Q88 68 68 66" fill="none" stroke="#f8f4ea" stroke-width="4" stroke-linecap="round"/>`+p('M12 30L76 30Q78 64 58 78L30 78Q10 64 12 30Z','#f8f4ea')+e(44,30,32,7,'#fdfaf1',3)+e(44,31,25,4,'#c98a52',0)+p('M28 78L60 78L64 86L24 86Z','#e6dfcd')+l('M18 44Q30 54 44 44Q58 54 72 44','#3f62d2',3)+dot(31,60,3,'#3f62d2')+dot(44,62,3,'#3f62d2')+dot(57,60,3,'#3f62d2')+l('M18 36Q18 58 30 70','#fff',2.5,.8)},
  saucer(){return e(50,56,42,20,'#f8f4ea')+`<ellipse cx="50" cy="55" rx="33" ry="14" fill="none" stroke="#3f62d2" stroke-width="3"/>`+e(50,56,17,7,'#ece5d3',2.2)+l('M14 50Q24 40 44 38','#fff',3,.8)+f('M8 58Q50 86 92 58Q88 72 50 76Q12 72 8 58Z','#d3cbb9',.7)+dot(26,56,2,'#3f62d2')+dot(74,56,2,'#3f62d2')+dot(50,44,2,'#3f62d2')+dot(50,68,2,'#3f62d2')},
  teapot(){return `<path d="M26 46Q6 40 10 58Q14 74 30 70" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M26 46Q6 40 10 58Q14 74 30 70" fill="none" stroke="#5a8fde" stroke-width="4" stroke-linecap="round"/>`+p('M72 56Q84 52 88 36L96 40Q94 62 76 72Z','#4f86d9')+p('M24 60Q24 34 52 34Q80 34 80 60Q80 86 52 86Q24 86 24 60Z','#4f86d9')+p('M34 36Q52 22 70 36Z','#6a9be6')+c(52,24,5,'#f3c44f',2.5)+l('M30 52Q52 62 74 52','#f8f4ea',3)+dot(40,68,3,'#f8f4ea')+dot(52,71,3,'#f8f4ea')+dot(64,68,3,'#f8f4ea')+hi(36,46,4,9,30,.6)+f('M52 86Q80 86 80 60Q74 80 50 82Z','#2f5cab',.6)},
  'sugar-bowl'(){return `<path d="M22 50Q6 48 10 60Q14 68 24 66M78 50Q94 48 90 60Q86 68 76 66" fill="none" stroke="${O}" stroke-width="8" stroke-linecap="round"/><path d="M22 50Q6 48 10 60Q14 68 24 66M78 50Q94 48 90 60Q86 68 76 66" fill="none" stroke="#f8f4ea" stroke-width="3.5" stroke-linecap="round"/>`+p('M20 44L80 44Q82 74 62 84L38 84Q18 74 20 44Z','#f8f4ea')+p('M22 44Q50 22 78 44Z','#fdfaf1')+c(50,27,5,'#3f62d2',2.5)+l('M26 56Q38 64 50 56Q62 64 74 56','#3f62d2',3)+p('M36 84L64 84L66 90L34 90Z','#e6dfcd')+l('M26 48Q26 66 36 76','#fff',2.5,.8)},
  'music-box'(){return p('M12 40L72 30L90 40L90 78L30 90L12 78Z','#a8433f')+p('M12 40L30 52L30 90L12 78Z','#7d2f33')+p('M12 40L72 30L90 40L30 52Z','#3a2630')+p('M12 40L20 10L80 2L72 30Z','#c25a50')+p('M22 14L74 7L69 27L18 35Z','#f3c44f',2)+g(e(52,40,18,5,'#f3c44f',2)+l('M40 40L64 40','#c9952c',1.5),'rotate(-9 52 40)')+l('M90 58L98 56L98 66',O,3)+c(98,68,3,'#f3c44f',2)+dot(34,58,2.5,'#f3c44f')+dot(86,46,2.5,'#f3c44f')+dot(34,84,2.5,'#f3c44f')+dot(86,72,2.5,'#f3c44f')+l('M36 70L84 60','#f3c44f',2,.8)+l('M30 16Q44 10 62 9','#fff',2,.6)},
  'fig-face'(){return p('M22 44Q14 12 50 8Q86 12 80 46Q82 66 72 80L60 92L50 86L40 94L28 80Q20 66 22 44Z',WOOD[0])+p('M32 46Q30 24 50 22Q70 24 68 46Q68 66 50 76Q32 66 32 46Z',WOOD[2],2.5)+l('M38 46Q42 50 46 46M54 46Q58 50 62 46',O,2.5)+l('M50 48L48 58L52 58',WOOD[1],2)+l('M44 64Q50 68 56 64','#96493f',2.5)+l('M24 40Q18 20 40 14M30 26Q42 14 58 16M76 40Q82 22 62 14M22 56Q20 70 30 80M78 56Q80 70 72 80',WOOD[1],2.5)+dot(40,54,3,'#e2917a',.5)+dot(60,54,3,'#e2917a',.5)+dot(34,18,1.5,'#f3c44f')+dot(64,20,1.5,'#f3c44f')+hi(40,34,3,7,20,.35)},
  'fig-wing'(){return p('M10 72Q10 30 46 12Q74 2 92 14Q84 22 86 30Q76 34 78 44Q66 46 68 58Q56 58 56 70Q44 68 42 80L30 76L24 88Z',WOOD[0])+l('M22 62Q30 34 60 20M34 66Q42 44 70 30M46 68Q52 54 72 42',WOOD[1],2.8)+l('M16 56Q20 34 44 18',WOOD[2],3,.8)+dot(52,28,2.2,'#f3c44f')+dot(66,22,1.8,'#f3c44f')+dot(40,44,2,'#f3c44f')+dot(60,44,1.6,'#f3c44f')+dot(30,58,1.8,'#f3c44f')+f('M42 80L56 70Q56 58 68 58Q58 64 52 78Z',WOOD[1],.5)},
  bell(){return `<path d="M40 16Q40 4 50 4Q60 4 60 16" fill="none" stroke="${O}" stroke-width="8"/><path d="M40 16Q40 4 50 4Q60 4 60 16" fill="none" stroke="${GOLD[1]}" stroke-width="3.5"/>`+c(50,86,7,GOLD[1],2.5)+p('M36 16L64 16Q66 44 84 70Q86 80 78 80L22 80Q14 80 16 70Q34 44 36 16Z',GOLD[0])+l('M22 72L78 72',GOLD[1],3)+l('M34 26L66 26',GOLD[1],2.5)+l('M38 30Q36 50 26 66','#fff',3,.65)+f('M60 16L64 16Q66 44 84 70Q86 80 78 80L66 80Q70 50 60 16Z',GOLD[1],.5)},
  watch(){return `<circle cx="50" cy="10" r="6" fill="none" stroke="${O}" stroke-width="6"/><circle cx="50" cy="10" r="6" fill="none" stroke="${GOLD[0]}" stroke-width="2.5"/>`+p('M45 16L55 16L55 24L45 24Z',GOLD[1],2.5)+c(50,58,35,GOLD[0])+c(50,58,27,'#fbf6e6',2.5)+l('M50 35L50 39M50 77L50 81M27 58L31 58M69 58L73 58',O,2)+l('M50 58L64 58',O,3)+l('M50 58L58 70',O,3.5)+dot(50,58,3,O)+l('M24 46Q30 32 44 26','#fff',3,.65)+f('M50 93A35 35 0 0 0 84 64Q72 86 50 87Z',GOLD[1],.6)},
  hourglass(){return p('M32 16Q32 40 46 50Q32 60 32 84L68 84Q68 60 54 50Q68 40 68 16Z','#d9f1f4')+f('M36 84Q36 68 50 62Q64 68 64 84Z','#e6c078')+f('M42 34Q50 40 58 34Q54 44 50 48Q46 44 42 34Z','#e6c078')+l('M50 48L50 62','#e6c078',2)+p('M22 6L78 6L78 16L22 16Z',WOOD[0])+p('M22 84L78 84L78 94L22 94Z',WOOD[0])+l('M26 16L26 84M74 16L74 84',O,6)+l('M26 16L26 84M74 16L74 84',WOOD[2],2.5)+l('M38 22Q38 34 44 42','#fff',2.5,.8)},
  goblet(){return p('M24 8L76 8Q78 40 56 50L56 72Q70 76 72 88L28 88Q30 76 44 72L44 50Q22 40 24 8Z',GOLD[0])+e(50,9,26,5,GOLD[2],3)+c(50,60,6,GOLD[1],2.5)+c(36,26,4.5,'#e2575a',2)+c(50,30,4.5,'#4f86d9',2)+c(64,26,4.5,'#3fae7a',2)+l('M30 14Q30 32 40 42','#fff',3,.65)+f('M66 8L76 8Q78 40 56 50L56 46Q70 36 66 8Z',GOLD[1],.55)+l('M30 84L70 84',GOLD[1],2.5)},
  crown(){return p('M14 78L10 40L28 54L36 26L50 50L64 26L72 54L90 40L86 78Z',GOLD[0])+p('M12 72L88 72L86 86L14 86Z',GOLD[1])+l('M10 40Q4 30 10 22M10 40Q16 30 12 20',PAL.pink[1],4)+l('M36 26Q30 16 34 8M36 26Q42 16 40 6',PAL.pink[1],4)+l('M64 26Q58 16 60 6M64 26Q70 16 66 8',PAL.pink[1],4)+l('M90 40Q84 30 88 20M90 40Q96 30 90 22',PAL.pink[1],4)+c(30,79,4,'#f8f4ea',2)+c(50,79,5,'#62cfc4',2)+c(70,79,4,'#f8f4ea',2)+l('M20 68L22 52','#fff',2.5,.6)+c(50,52,3.5,'#e2575a',1.8)},
  candlestick(){return p('M42 8L58 8L57 22L43 22Z','#f6ecd2')+l('M50 8L50 2',O,2.5)+p('M30 22L70 22Q68 32 50 32Q32 32 30 22Z',SILVER[0])+p('M46 32L54 32L56 50L52 56L56 70L44 70L48 56L44 50Z',SILVER[0])+p('M44 70L56 70Q60 84 76 86L76 94L24 94L24 86Q40 84 44 70Z',SILVER[0])+c(50,56,6,SILVER[0],2.5)+l('M47 34L47 48M34 88Q44 84 47 74','#fff',2.2,.7)+f('M54 32L56 50L52 56L56 70Q60 84 76 86L76 94L58 94Q56 70 52 32Z',SILVER[1],.5)+f('M44 10Q46 16 43 20L42 8Z','#e6d7b2',.9)},
  knight(){return p('M30 86Q34 70 34 56Q22 60 16 50Q20 34 36 22L36 10L46 18Q70 16 76 44Q78 66 72 86Z','#f4f0e6')+p('M22 84L80 84L84 94L18 94Z','#dcd6c6')+c(34,34,3,O,0)+l('M18 50Q24 52 28 48',O,2.2)+l('M52 22Q66 30 68 50Q68 68 64 82','#c9c2b0',3,.9)+l('M46 20Q56 28 56 40M50 34Q60 40 60 52','#c9c2b0',2.5,.8)+l('M40 24Q30 34 26 42','#fff',2.5,.9)+f('M60 86Q66 60 62 30Q78 44 72 86Z','#bdb6a6',.5)},
  tile(){
    let sq='';const cols=['#62cfc4','#2f9d9c','#c2f5e8','#4f86d9','#f6f1e4'];
    const pat=[[0,0,2,0,0,1],[0,2,4,2,0,0],[2,4,3,4,2,0],[1,3,3,3,4,2],[0,1,3,1,1,4],[0,0,1,0,0,1]];
    for(let r=0;r<6;r++)for(let k=0;k<6;k++)sq+=`<rect x="${16+k*11.6}" y="${16+r*11.6}" width="10" height="10" rx="2" fill="${cols[pat[r][k]]}"/>`;
    return g(p('M10 10L90 10L90 78L78 90L10 90Z','#d9cdb0')+sq.replace(/<rect x="74" y="74"[^>]*>/,'')+l('M14 14L86 14','#fff',2,.6),'rotate(-6 50 50)');
  },
  signet(){return p('M36 44Q26 20 50 8Q74 20 64 44Z','#a8433f')+p('M38 44L62 44L60 60L40 60Z',GOLD[0])+p('M26 60L74 60L78 80L22 80Z',GOLD[0])+e(50,82,28,9,'#b83a48',3)+l('M40 80L44 76L50 82L56 76L60 80','#7d2333',2.2)+hi(42,24,4,9,20,.5)+l('M30 66L70 66',GOLD[1],2.5)+f('M56 10Q74 22 64 44L56 44Q64 26 56 10Z','#7d2f33',.5)},
  'glass-shard'(){return p('M50 4L88 50L50 96L12 50Z','#53606b')+f('M50 14L68 36L50 46L32 36Z','#c2a8ee')+f('M72 42L80 50L56 82L54 54Z','#f5a3b5')+f('M28 42L20 50L44 82L46 54Z','#f3c44f')+f('M50 52L52 86L50 88L48 86Z','#62cfc4')+f('M34 40L50 50L66 40L50 50Z','#fff')+l('M50 46L50 52M32 36L20 50M68 36L80 50','#53606b',3)+l('M42 22L36 32','#fff',2.5,.8)+l('M26 50L34 62','#fff',2,.6)},
  harp(){return p('M22 90L26 10Q30 4 38 8Q60 20 84 16Q90 18 88 26L40 86Q34 94 22 90Z',GOLD[0])+p('M32 80L34 24Q56 34 74 30Z','#12384a22',0)+f('M33 78L35 24Q56 34 74 30Z','#1f4a5c',.28)+l('M40 28L40 70M50 31L50 56M60 32L60 43','#fdf6e6',2)+l('M68 31L66 36',"#fdf6e6",1.6,.7)+l('M28 16L26 84','#fff',2.5,.6)+c(30,12,4,GOLD[1],2)+c(84,21,3.5,GOLD[1],2)+l('M44 80Q62 58 82 30',GOLD[1],2.5,.8)},
  gargoyle(){return p('M8 52Q10 30 34 26L40 12L50 26Q74 26 84 40L96 34L94 56L96 74L82 66Q70 82 44 80Q30 80 22 72L8 72L14 62Z',STONE[0])+p('M8 52L22 58L8 72L14 62Z','#3d4a52',2.5)+c(30,44,5.5,STONE[2],2.5)+dot(30,44,2.2,O)+l('M44 36Q52 52 44 68',STONE[1],2.5)+l('M56 38Q62 50 58 64M68 42Q72 50 70 60',STONE[1],2.5,.8)+p('M52 80L50 92L66 92L64 78Z',STONE[1],2.5)+l('M36 30Q54 28 70 34','#fff',2.5,.5)+dot(62,72,2,'#6f9a6a',.8)+dot(78,48,2.5,'#6f9a6a',.7)+dot(20,36,2,'#6f9a6a',.7)},
  'sea-bean'(){return e(50,52,38,32,'#7a4a2e',3,-10)+l('M16 60Q20 84 52 84Q84 80 86 50','#2f1f1c',6,.9)+l('M18 60Q22 80 52 80Q80 76 84 52','#c49a6c',1.5,.8)+hi(38,36,12,6,-25,.5)+dot(62,60,2,'#a8744c',.8)},
  purse(){return l('M28 24Q20 10 8 8M72 24Q80 10 92 8M28 78Q20 92 10 94M72 78Q80 92 90 94','#3b3340',4)+p('M30 18Q50 24 70 18Q78 50 70 82Q50 76 30 82Q22 50 30 18Z','#55465a')+l('M38 26Q34 50 38 74M50 28L50 72M62 26Q66 50 62 74','#2f2633',2.2,.8)+hi(40,40,3,12,5,.3)+f('M60 20Q72 22 70 82Q62 78 58 78Q66 50 60 20Z','#2f2633',.5)},
  ammonite(){
    let ribs='';for(let i=0;i<16;i++){const a=-150+i*20,q=pt(50,52,39,a),m=pt(50,52,24,a+8);ribs+=l(`M${q}Q${pt(50,52,32,a+10)} ${m}`,'#7d6a52',2.5,.85)}
    return c(50,52,40,'#b7a184')+ribs+c(50,52,23,'#c9b596',2.5)+l('M50 40Q62 42 62 54Q60 64 50 64Q42 62 42 54Q44 48 50 48Q54 50 54 54','#7d6a52',2.8)+p('M84 34Q96 46 90 62L76 56Q78 46 72 40Z','#9a8468',2.5)+l('M20 38Q28 20 48 14','#fff',3,.45)+dot(30,70,2,'#e9dcc0',.7)+dot(68,76,1.6,'#e9dcc0',.7);
  },
  'shark-tooth'(){return p('M22 30Q50 34 78 30L52 94Q50 96 48 94Z','#4b4f63')+p('M14 12Q30 8 40 16Q50 22 60 16Q70 8 86 12Q88 28 78 32Q50 38 22 32Q12 28 14 12Z','#8f8676')+l('M28 38L32 48M34 52L38 62M40 66L44 76M72 38L68 48M66 52L62 62M60 66L56 76','#8e93ad',2,.8)+l('M44 40L48 80','#8e93ad',3,.6)+l('M22 16Q32 14 40 20','#fff',2.5,.4)},
  moonstone(){return e(50,54,34,28,'#e9f1f6',3,-8)+f('M24 58Q36 36 64 34Q78 40 78 54Q60 44 40 56Q30 62 24 58Z','#7fb2f2',.75)+f('M40 70Q60 60 78 58Q70 76 50 78Z','#b9a8f2',.5)+hi(38,42,9,5,-25,.9)+dot(64,66,3,'#fff',.7)},
};
export const ITEM_IDS=Object.keys(draw);
// Shared drawing kit, so more items can be added from other files (see art-items2.mjs).
export const kit={O,p,f,l,c,dot,e,hi,g,pt,fan,glass,pearl,coin,ringBand,PAL,SILVER,GOLD,WOOD,STONE,CREAM};
export function register(more){Object.assign(draw,more);ITEM_IDS.push(...Object.keys(more))}
const cache=new Map();
export function itemBody(id){if(!cache.has(id))cache.set(id,(draw[id]||(()=>c(50,50,30,'#ccc')))());return cache.get(id)}
// Full standalone SVG (also used as a data URL for canvas and <img>).
export function itemSVG(id,{silhouette=false,title=''}={}){
  const body=itemBody(id);
  const inner=silhouette?`<g filter="url(#sil)">${body}</g>`:`<ellipse cx="50" cy="95" rx="30" ry="4" fill="#0b2a3a" opacity=".16"/>${body}`;
  const defs=silhouette?'<defs><filter id="sil"><feColorMatrix values="0 0 0 0 .12  0 0 0 0 .26  0 0 0 0 .36  0 0 0 .55 0"/></filter></defs>':'';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 104 104" class="ti"${title?` role="img" aria-label="${title}"`:' aria-hidden="true"'}>${defs}${inner}</svg>`;
}
