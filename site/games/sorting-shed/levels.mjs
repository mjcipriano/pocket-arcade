// Level lists and seeded generators for every mode. Generators only ever pick records for which
// the criterion gives a value, and always return plain data the screens can draw.
import {rng,shuffle,sample,pick,hash} from './rng.mjs';
import {criteria,byId,pools,loops,loopSide} from './criteria.mjs';
import {deal as dealShelf} from './shelf.mjs';
import {deal as dealTidy} from './tidy.mjs';

export const chapters=[
 {id:'seed',name:'The Seed Tray',blurb:'Big, easy-to-see differences.',levels:[
  {id:'b1',crit:'type',cats:['tree','conifer','grass'],title:'First tray',guided:true},
  {id:'b2',crit:'type',cats:['shrub','vine','palm','fern'],title:'Shrubs, vines, palms and ferns'},
  {id:'b3',crit:'ever'},{id:'b4',crit:'conifer'},{id:'b5',mix:true,title:'Mixed tray'}]},
 {id:'needle',name:'Needles & Leaflets',blurb:'Look closer at a single leaf.',levels:[
  {id:'b6',crit:'foliage'},{id:'b7',crit:'bundle'},{id:'b8',crit:'compound'},{id:'b9',crit:'ctype'},{id:'b10',mix:true,title:'Mixed tray'}]},
 {id:'leaf',name:'Leaf Detective',blurb:'The clues foresters use.',levels:[
  {id:'b11',crit:'arr'},{id:'b12',crit:'margin'},{id:'b13',crit:'oak'},{id:'b14',mix:true,title:'Mixed tray'}]},
 {id:'bloom',name:'Flowers & Fruit',blurb:'What a plant makes.',levels:[
  {id:'b15',crit:'flower',cats:['daisy','spike','umbel'],title:'Heads, spires and umbels'},
  {id:'b16',crit:'flower',cats:['spathe','orchid','daisy','spike'],title:'Spathes and orchids'},
  {id:'b17',crit:'fruit',cats:['acorn','samara','cone','berry'],title:'Acorns, keys, cones and berries'},
  {id:'b18',crit:'fruit',cats:['nut','pome','pod','samara'],title:'Nuts, pomes and pods'},
  {id:'b19',crit:'organ'},{id:'b20',mix:true,title:'Mixed tray'}]},
 {id:'grow',name:'Growing On',blurb:'Where and how each plant is grown.',levels:[
  {id:'b21',crit:'light'},{id:'b22',crit:'water'},{id:'b23',crit:'season'},{id:'b24',crit:'track'},{id:'b25',mix:true,title:'Mixed tray'}]},
 {id:'clinic',name:'Plant Clinic',blurb:'Bonus: weeds, insects and plant problems.',needStars:12,world:'item',levels:[
  {id:'x1',crit:'weed'},{id:'x2',crit:'cycle'},{id:'x3',crit:'mouth'},{id:'x4',crit:'meta'},{id:'x5',crit:'cause'},{id:'x6',mix:true,title:'Mixed clinic'}]}
];
export const benchLevels=chapters.flatMap(ch=>ch.levels.map((l,i)=>({...l,chapter:ch.id,world:ch.world||'plant',first:i===0,title:l.title||(l.crit?byId[l.crit].name:'Mixed tray')})));
export const levelById=Object.fromEntries(benchLevels.map(l=>[l.id,l]));

// Pick `n` records spread evenly over the categories, resurfacing earlier misses first.
function spread(crit,cats,records,n,r,missed=[]){
 const p=pools(crit,records,cats),out=[],names=new Set();
 const take=rec=>{if(!rec||names.has(rec.name))return false;names.add(rec.name);out.push(rec);return true};
 const lists=cats.map(c=>{const miss=p[c].filter(x=>missed.includes(x.id)),rest=p[c].filter(x=>!missed.includes(x.id));return [...shuffle(miss,r).slice(0,1),...shuffle(rest,r),...shuffle(miss,r).slice(1)]});
 for(let i=0,guard=0;out.length<n&&guard<n*8;guard++,i++){const list=lists[i%cats.length];take(list.shift())}
 return shuffle(out,r);
}
const usable=(crit,records,min=3)=>{const p=pools(crit,records);return crit.cats.map(c=>c.id).filter(c=>p[c].length>=min)};
const trim=(cats,max,r)=>cats.length>max?sample(cats,max,r):cats;
// stats: {critId:{right,wrong,missed:[ids]}}
const weakness=(stats,id)=>{const s=stats[id]||{right:0,wrong:0};return (s.wrong+1)/(s.right+s.wrong+2)};

export function buildBench(level,data,stats,seed,learned){
 const r=rng('bench:'+level.id+':'+seed),records=level.world==='item'?data.items:data.plants,rounds=[];
 const round=(cid,cats,n)=>{const crit=byId[cid];return {crit:cid,cats,items:spread(crit,cats,records,n,r,stats[cid]?.missed||[]).map(x=>x.id)}};
 const pastOf=()=>learned.filter(id=>byId[id].world===level.world&&id!==level.crit).sort((a,b)=>weakness(stats,b)-weakness(stats,a)||hash(a+seed)-hash(b+seed));
 if(level.mix){
  for(const cid of pastOf().slice(0,3))rounds.push(round(cid,trim(usable(byId[cid],records),3,r),5));
 }else{
  const crit=byId[level.crit],cats=level.cats||usable(crit,records);
  rounds.push(round(level.crit,cats,level.guided?6:Math.max(6,cats.length*2)));
  rounds.push(round(level.crit,cats,level.guided?6:8));
  const past=pastOf();if(past.length&&!level.guided)rounds.push({...round(past[0],trim(usable(byId[past[0]],records),3,r),4),review:true});
 }
 return {rounds};
}
// Criteria a mystery crate can use: ones whose categories show in the plant itself.
const mysteryOrder=['type','conifer','ever','foliage','compound','flower','arr','margin','fruit','bundle','ctype','organ'];
export function buildMystery(n,data){
 const r=rng('mystery:'+n),cid=mysteryOrder[(n-1)%mysteryOrder.length],crit=byId[cid],records=data.plants;
 const cats=trim(usable(crit,records,5),n<=4?2:3,r),p=pools(crit,records,cats),examples={},used=new Set();
 for(const c of cats){examples[c]=sample(p[c],2,r).map(x=>x.id);examples[c].forEach(id=>used.add(id))}
 const items=spread(crit,cats,records.filter(x=>!used.has(x.id)),cats.length*3,r).map(x=>x.id);
 // A wrong rule is only offered if it cannot also explain how the crates were filled.
 const everything=cats.flatMap(c=>[...examples[c],...items.filter(id=>crit.of(data.byId.get(id))===c)].map(id=>[c,data.byId.get(id)]));
 const explains=other=>{const seen=new Map(),taken=new Set();for(const [c,rec] of everything){const v=other.of(rec);if(v==null)return false;if(!seen.has(c)){if(taken.has(v))return false;seen.set(c,v);taken.add(v)}else if(seen.get(c)!==v)return false}return true};
 // Prefer wrong rules that at least apply to most of these plants, so every choice is worth a thought.
 const cover=o=>everything.filter(([,rec])=>o.of(rec)!=null).length/everything.length;
 const wrong=shuffle(criteria.filter(o=>o.world==='plant'&&o.id!==cid&&!explains(o)),r).sort((a,b)=>(cover(b)>.6)-(cover(a)>.6)).slice(0,3);
 return {crit:cid,cats,examples,items,choices:shuffle([crit,...wrong],r).map(c=>c.id)};
}
export function buildLoop(n,data){
 const def=loops[(n-1)%loops.length],r=rng('loop:'+n),region={a:[],b:[],both:[],none:[]},names=new Set();
 for(const rec of shuffle(data.plants,r)){
  const a=loopSide(def.a,rec),b=loopSide(def.b,rec);if(a==null||b==null||names.has(rec.name))continue;
  const k=a&&b?'both':a?'a':b?'b':'none';if(region[k].length<(k==='none'?2:3)){region[k].push(rec.id);names.add(rec.name)}
 }
 const answer={};for(const k in region)for(const id of region[k])answer[id]=k;
 return {def,items:shuffle(Object.keys(answer),r),answer};
}
const shelfShapes=[{kinds:2,cap:3,minMoves:3},{kinds:3,cap:3,minMoves:5},{kinds:3,cap:4,minMoves:8},{kinds:4,cap:3,minMoves:9},{kinds:3,cap:4,minMoves:10},{kinds:4,cap:4,minMoves:12}];
const shelfCrits=['type','ever','conifer','foliage','compound','arr','margin','fruit','flower','light','track'];
function castPots(n,kinds,per,crits,data,r,seedName){
 const options=crits.map(id=>byId[id]).filter(c=>usable(c,data.plants,per).length>=kinds);
 const crit=options[(n-1)%options.length],cats=sample(usable(crit,data.plants,per),kinds,r),p=pools(crit,data.plants,cats);
 const names=new Set(),cast=cats.map(c=>{const out=[];for(const rec of shuffle(p[c],r)){if(out.length<per&&!names.has(rec.name)){names.add(rec.name);out.push(rec.id)}}return out});
 return {crit:crit.id,cats,cast};
}
export function buildShelf(n,data){
 const shape=shelfShapes[Math.min(n-1,shelfShapes.length-1-(n>shelfShapes.length?(n%2):0))],r=rng('shelfcast:'+n);
 const {crit,cats,cast}=castPots(n,shape.kinds,shape.cap,shelfCrits,data,r);
 const d=dealShelf('shelf:'+n,shape),next=cats.map(()=>0);
 // Each dealt category index becomes a different plant of that category.
 const shelves=d.state.map(s=>s.map(k=>({id:cast[k][next[k]++],cat:cats[k]})));
 return {crit,cats,shelves,cap:d.cap,par:d.par};
}
const tidyShapes=[{kinds:3,sets:1,stacks:4,rack:4},{kinds:3,sets:2,stacks:5,rack:5},{kinds:4,sets:2,stacks:6,rack:5},{kinds:4,sets:2,stacks:6,rack:5},{kinds:5,sets:2,stacks:7,rack:5}];
const tidyCrits=['type','fruit','margin','foliage','track','type','fruit'];
export function buildTidy(n,data){
 const shape=tidyShapes[Math.min(n-1,tidyShapes.length-1)],r=rng('tidycast:'+n),per=shape.sets*3;
 const {crit,cats,cast}=castPots(n,shape.kinds,per,tidyCrits,data,r);
 const d=dealTidy('tidy:'+n,shape),next=cats.map(()=>0);
 return {crit,cats,rack:shape.rack,stacks:d.stacks.map(s=>s.map(k=>({id:cast[k][next[k]++],cat:cats[k]})))};
}
const dailyCrits=['type','ever','conifer','foliage','compound','arr','margin','flower','fruit','organ','light','track'];
export function buildDaily(date,data){
 const r=rng('daily:'+date),rounds=sample(dailyCrits,3,r).map(cid=>{const crit=byId[cid],cats=trim(usable(crit,data.plants,4),3,r);return {crit:cid,cats,items:spread(crit,cats,data.plants,5,r).map(x=>x.id)}});
 return {date,rounds};
}
