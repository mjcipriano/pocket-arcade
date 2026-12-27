// Seeded dive layouts and the daily tide. Pure data: no DOM.
import {rng,hash} from './rng.mjs';
import {ITEMS,ITEM} from './items.mjs';
export const W=2000,H=1200;
export function floorY(area,x){
  let y=H-128+26*Math.sin(x/210)+14*Math.sin(x/90+2);
  if(area==='trench'){const t=Math.max(0,Math.min(1,(x-520)/260));y-=500*(1-t*t*(3-2*t))}
  if(area==='castle')y-=18*Math.sin(x/400+1);
  if(area==='pools')y+=-240+34*Math.sin(x/170+.6)+12*Math.sin(x/55);
  if(area==='meadow')y-=30*Math.sin(x/500);
  if(area==='harbour')y+=20*Math.sin(x/330)-(x<420?40*(1-x/420):0);
  return y;
}
// How high Nori can swim: the grotto has a rock ceiling.
export const ceilY=area=>area==='grotto'?250:50;
// What hides the finds in each area. Each newer area has one signature way of finding things.
const BASE=['open','open','open','open','open','buried','buried','buried','clam','clam','kelp','kelp','crab','chest'];
export const TYPES={reef:BASE,kelp:['open','open','open','buried','buried','buried','clam','clam','kelp','kelp','kelp','kelp','crab','chest'],wreck:BASE,castle:BASE,trench:BASE,
  pools:['open','open','open','open','rock','rock','rock','rock','rock','buried','buried','clam','crab','chest'],
  meadow:['open','open','open','grass','grass','grass','grass','grass','buried','buried','clam','clam','crab','chest'],
  harbour:['open','open','open','crate','crate','crate','crate','crate','buried','buried','kelp','clam','crab','chest'],
  grotto:['open','open','dark','dark','dark','dark','dark','dark','dark','buried','clam','clam','crab','chest']};
export const SIGNATURE={pools:'rock',meadow:'grass',harbour:'crate',grotto:'dark'};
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
  let types=r.shuffle(TYPES[area]||BASE);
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
  // put an extra thing in a roomy gap between the things already placed
  const far=(avoid,lo=340)=>{
    const below=used.filter(u=>u<lo),xs=[below.length?Math.max(...below):lo-56,...used.filter(u=>u>=lo).sort((p,q)=>p-q)],gaps=[];if(xs[xs.length-1]<W-220)xs.push(W-104);
    for(let i=1;i<xs.length;i++)gaps.push({mid:(xs[i]+xs[i-1])/2,w:xs[i]-xs[i-1]});
    let ok=gaps.filter(g=>g.w>=120&&Math.abs(g.mid-avoid)>320);if(!ok.length)ok=gaps.filter(g=>g.w>=120);
    const g=ok.length?r.pick(ok):gaps.sort((p,q)=>q.w-p.w)[0],x=Math.round(g.mid);used.push(x);return x};
  const crab=spots.find(s=>s.type==='crab'),chest=spots.find(s=>s.type==='chest'),tokens=[],creatures=[];
  if(crab){const x=far(crab.x);tokens.push({key:'grapes',kind:'grapes',x,y:Math.round(floorY(area,x))-22})}
  const eelArea=['wreck','castle','trench','harbour','grotto'].includes(area);
  if(chest){const x=far(chest.x);if(eelArea)creatures.push({key:'moss',who:'moss',x,y:Math.round(floorY(area,x))-30});else tokens.push({key:'key',kind:'key',x,y:Math.round(floorY(area,x))-22})}
  creatures.push({key:'pip',who:'pip',x:300,y:Math.round(floorY(area,300))-150});
  creatures.push({key:'brine',who:'brine',x:Math.round(r.range(700,1300)),y:Math.round(floorY(area,1000))-r.range(330,420)});
  if(area!=='reef'&&area!=='pools'){const x=far(-999,700);creatures.push({key:'inkwell',who:'inkwell',x,y:Math.round(floorY(area,x))-40,offer:want(2,{1:0,2:3,3:2}).id})}
  const onFloor=(key,who,lo=420,dy=30,extra={})=>{const x=far(-999,lo);creatures.push({key,who,x,y:Math.round(floorY(area,x))-dy,...extra})};
  if(area==='pools'){onFloor('tuck','tuck');onFloor('dot','dot',420,26)}
  if(area==='meadow'){
    creatures.push({key:'mellow',who:'mellow',x:Math.round(r.range(800,1400)),y:Math.round(floorY(area,1100))-150});
    for(let i=0;i<2;i++){const x=far(-999,380);spots.push({key:'g'+i,type:'grass',x,y:Math.round(floorY(area,x))-24,item:null,q:0,decoy:true})}
  }
  if(area==='harbour'){onFloor('clack','clack');const x=far(-999,520);tokens.push({key:'bell',kind:'bell',x,y:Math.round(floorY(area,x))-48})}
  if(area==='grotto'){creatures.push({key:'glim',who:'glim',x:400,y:Math.round(floorY(area,400))-190});onFloor('snip','snip',700,24)}
  // things that fall from passing ships, in order
  const later=!['reef','pools'].includes(area);
  const shipPool=ITEMS.filter(i=>(i.fam==='ship'||i.fam==='coin'||i.fam==='glass')&&i.rare<=2&&i.size<=3&&(i.areas.includes(area)||later&&i.areas.includes('wreck')));
  const drops=[];
  if(tide&&dailyOpen)drops.push({item:tide.item,q:2,daily:true});
  for(let i=0;i<3;i++)drops.push({item:r.weighted(shipPool.length?shipPool:pool,p=>tide&&p.fam===tide.fam?3:1).id,q:Math.max(1,QUALITY(r))});
  return {area,spots,tokens,creatures,drops,seed:hash(area+':'+seed)};
}
