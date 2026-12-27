// Seeded dive layouts and the daily tide. Pure data: no DOM.
import {rng,hash} from './rng.mjs';
import {ITEMS,ITEM} from './items.mjs';
export const W=2000,H=1200;
export function floorY(area,x){
  let y=H-128+26*Math.sin(x/210)+14*Math.sin(x/90+2);
  if(area==='trench'){const t=Math.max(0,Math.min(1,(x-520)/260));y-=500*(1-t*t*(3-2*t))}
  if(area==='castle')y-=18*Math.sin(x/400+1);
  return y;
}
const TIDES=[
  {id:'amber',name:'Amber Tide',fam:'glass',text:'Sea glass is drifting in.'},
  {id:'pearl',name:'Pearl Tide',fam:'pearl',text:'The clams are generous today.'},
  {id:'tea',name:'Teatime Tide',fam:'ship',text:'Ship things are tumbling down.'},
  {id:'gold',name:'Golden Tide',fam:'coin',text:'Old coins glint in the current.'},
  {id:'shell',name:'Shell Tide',fam:'shell',text:'The best shells ride this tide.'},
  {id:'trinket',name:'Trinket Tide',fam:'jewel',text:'Something precious has come loose.'},
  {id:'old',name:'Long-ago Tide',fam:'relic',text:'The castle gives up a keepsake.'},
];
export function dailyTide(day){
  const r=rng('tide:'+day),tide=r.pick(TIDES);
  const pool=ITEMS.filter(i=>i.fam===tide.fam&&i.fit!=='hang'&&i.size<=3);
  return {...tide,day,item:r.pick(pool).id};
}
const QUALITY=r=>{const v=r();return v<.34?0:v<.8?1:2};
export function layout(area,seed,{tutorial=false,tide=null,seen={},dailyOpen=false}={}){
  const r=rng(area+':'+seed),pool=ITEMS.filter(i=>i.areas.includes(area));
  const want=(min,weights)=>{const list=pool.filter(i=>i.rare>=min);return r.weighted(list.length?list:pool,i=>weights[i.rare]*(seen[i.id]?1:1.7)*(tide&&i.fam===tide.fam?1.6:1))};
  let types=['open','open','open','open','open','buried','buried','buried','clam','clam','kelp','kelp','crab','chest'];
  if(area==='kelp')types.push('kelp','kelp');
  types=r.shuffle(types);
  if(tutorial)types=['open','buried','clam',...types.filter((t,i)=>!(t==='open'&&i===types.indexOf('open'))&&!(t==='buried'&&i===types.indexOf('buried'))&&!(t==='clam'&&i===types.indexOf('clam')))];
  const x0=tutorial?430:360,step=(W-140-x0)/(types.length-1),spots=[];
  types.forEach((type,i)=>{
    const x=Math.round(x0+step*i+(tutorial&&i<3?0:r.range(-step*.2,step*.2)));
    let item;
    if(type==='clam'){const pearl=pool.find(p=>p.fam==='pearl');item=pearl&&r.chance(tide?.fam==='pearl'?.9:.6)?pearl:r.pick(pool.filter(p=>p.fit==='tiny'))||pearl||pool[0]}
    else if(type==='chest')item=want(2,{1:0,2:2,3:3});
    else if(type==='crab')item=want(2,{1:0,2:3,3:1.5});
    else if(type==='open')item=want(1,{1:6,2:2,3:.4});
    else item=want(1,{1:3,2:3,3:1});
    if(tutorial&&i===0)item=ITEM['scallop-coral'];if(tutorial&&i===1)item=ITEM.cockle;if(tutorial&&i===2)item=ITEM['pearl-white'];
    spots.push({key:'s'+i,type,x,y:Math.round(floorY(area,x))-24,item:item.id,q:tutorial&&i<3?1:QUALITY(r)});
  });
  const used=spots.map(s=>s.x);
  const far=(avoid,lo=340)=>{for(let n=0;n<200;n++){const x=Math.round(r.range(lo,W-160));if((n>120||Math.abs(x-avoid)>320)&&used.every(u=>Math.abs(u-x)>(n>160?40:62))){used.push(x);return x}}const x=Math.round(r.range(lo,W-160));used.push(x);return x};
  const crab=spots.find(s=>s.type==='crab'),chest=spots.find(s=>s.type==='chest'),tokens=[],creatures=[];
  if(crab){const x=far(crab.x);tokens.push({key:'grapes',kind:'grapes',x,y:Math.round(floorY(area,x))-22})}
  const eelArea=['wreck','castle','trench'].includes(area);
  if(chest){const x=far(chest.x);if(eelArea)creatures.push({key:'moss',who:'moss',x,y:Math.round(floorY(area,x))-30});else tokens.push({key:'key',kind:'key',x,y:Math.round(floorY(area,x))-22})}
  creatures.push({key:'pip',who:'pip',x:300,y:Math.round(floorY(area,300))-150});
  creatures.push({key:'brine',who:'brine',x:Math.round(r.range(700,1300)),y:Math.round(floorY(area,1000))-r.range(330,420)});
  if(area!=='reef'){const x=far(-999,700);creatures.push({key:'inkwell',who:'inkwell',x,y:Math.round(floorY(area,x))-40,offer:want(2,{1:0,2:3,3:2}).id})}
  // things that fall from passing ships, in order
  const shipPool=ITEMS.filter(i=>(i.fam==='ship'||i.fam==='coin'||i.fam==='glass')&&i.rare<=2&&i.size<=3&&(i.areas.includes(area)||i.areas.includes('wreck')&&area!=='reef'));
  const drops=[];
  if(tide&&dailyOpen)drops.push({item:tide.item,q:2,daily:true});
  for(let i=0;i<3;i++)drops.push({item:r.weighted(shipPool.length?shipPool:pool,p=>tide&&p.fam===tide.fam?3:1).id,q:Math.max(1,QUALITY(r))});
  return {area,spots,tokens,creatures,drops,seed:hash(area+':'+seed)};
}
