// Save data: one JSON blob in localStorage. migrate() accepts anything (missing, older, damaged)
// and always returns a complete, self-consistent state.
import {ITEM,AREAS} from './items.mjs';
import {SHELVES,SHELF,fits} from './goals.mjs';
export const KEY='pocket-arcade.treasure-cove.v1';
export const VERSION=1;
export const GEAR={
  satchel:{name:'Satchel',levels:[6,8,10,12],costs:[10,22,40],text:n=>'Carries '+n+' finds per dive'},
  charm:{name:'Tide Charm',levels:[150,185,220,260],costs:[8,18,34],text:n=>'Dives last about '+Math.round(n/60*10)/10+' minutes'},
  fin:{name:'Tail Ribbon',levels:[1,1.15,1.3],costs:[12,26],text:n=>'Swim speed ×'+n},
  brush:{name:'Soft Brush',levels:[1,1.6,2.4],costs:[9,20],text:n=>n===1?'Brushes sand at a steady pace':'Brushes sand and grime '+(n>2?'much ':'')+'faster'},
};
export const DECOR=[
  {id:'lanterns',name:'Jelly Lanterns',cost:6,text:'Two soft lanterns that glow and bob.'},
  {id:'kelp-rug',name:'Kelp Rug',cost:5,text:'A woven green rug for the cove floor.'},
  {id:'coral-pot',name:'Potted Coral',cost:7,text:'A branch of pink coral in a clay pot.'},
  {id:'bubbles',name:'Bubble Stone',cost:8,text:'A stone that breathes a thread of bubbles.'},
  {id:'snail',name:'Button the Snail',cost:12,text:'A slow, round pet who patrols the floor.'},
  {id:'jelly',name:'Wisp the Jelly',cost:14,text:'A tiny glowing jelly who drifts about.'},
  {id:'shell-string',name:'Shell Garland',cost:0,gift:true,text:'A garland of scallops. Reward for the Five Scallops.'},
  {id:'glow-jar',name:'Rainbow Glow Jar',cost:0,gift:true,text:'A jar of coloured light. Reward for the Rainbow of Sea Glass.'},
  {id:'tea-table',name:'Tea Table',cost:0,gift:true,text:'A little table laid for two. Reward for the tea set.'},
  {id:'starfish',name:'Wall Starfish',cost:0,gift:true,text:'A cheerful star for the wall. A gift from Dapple.'},
];
export function fresh(){
  return {v:VERSION,pearls:0,seen:{},inst:[],nextU:1,place:{ledge:Array(5).fill(null),cubby:Array(5).fill(null)},shelves:['ledge','cubby'],
    gear:{satchel:0,charm:0,fin:0,brush:0},decor:{owned:[],on:[]},areas:['reef'],dives:0,bestTidy:0,bonuses:[],
    goals:{active:[],done:[],count:0},sets:[],visitors:{favours:{},gifts:[],lent:[],now:null,last:[]},tut:{dive:false,cove:false,place:false},
    daily:{date:'',caught:false},hints:[],log:[],bag:[],sweep:null,stats:{found:0,cleaned:0,traded:0}};
}
const int=(v,lo,hi,fallback)=>Number.isFinite(+v)?Math.max(lo,Math.min(hi,Math.round(+v))):fallback;
const list=v=>Array.isArray(v)?v:[];
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
export function migrate(raw){
  const s=fresh();
  let r=raw;
  if(typeof r==='string'){try{r=JSON.parse(r)}catch{r=null}}
  if(!r||typeof r!=='object')return s;
  // v0 (early prototype): {pearls, items:[{id,q,area}], shelves:{ledge:[index into items]}, journal:[ids]}
  if(!r.v&&Array.isArray(r.items)){
    const inst=r.items.map((x,i)=>({u:i+1,id:x?.id,q:x?.q,from:x?.area,clean:true}));
    const place={};
    for(const [k,v] of Object.entries(obj(r.shelves)))place[k]=list(v).map(i=>Number.isInteger(i)?i+1:null);
    r={v:1,pearls:r.pearls,inst,place,shelves:Object.keys(place),seen:Object.fromEntries(list(r.journal).filter(id=>ITEM[id]).map(id=>[id,{n:1,best:1}])),tut:{dive:true,cove:true,place:true}};
  }
  s.pearls=int(r.pearls,0,99999,0);
  const used=new Set();
  for(const x of list(r.inst)){
    if(!x||!ITEM[x.id])continue;
    let u=int(x.u,1,1e9,0);if(!u||used.has(u))u=Math.max(0,...used)+1;used.add(u);
    s.inst.push({u,id:x.id,q:int(x.q,0,2,1),from:AREAS.some(a=>a.id===x.from)?x.from:ITEM[x.id].areas[0],clean:x.clean!==false,myst:!!x.myst&&ITEM[x.id].mystery,lent:!!x.lent});
  }
  s.nextU=Math.max(int(r.nextU,1,1e9,1),Math.max(0,...used)+1);
  for(const [id,v] of Object.entries(obj(r.seen)))if(ITEM[id])s.seen[id]={n:int(v?.n,1,99999,1),best:int(v?.best,0,2,1)};
  for(const x of s.inst)if(x.clean&&!x.myst&&!s.seen[x.id])s.seen[x.id]={n:1,best:x.q};
  s.shelves=SHELVES.filter(sh=>sh.at===0||list(r.shelves).includes(sh.id)).map(sh=>sh.id);
  const by=new Map(s.inst.map(x=>[x.u,x])),placed=new Set();
  const lentNow=new Set(list(obj(r.visitors).lent).map(l=>l?.u));for(const x of s.inst)x.lent=lentNow.has(x.u);
  for(const id of s.shelves){
    const old=list(obj(r.place)[id]);
    s.place[id]=Array.from({length:SHELF[id].n},(_,i)=>{
      const u=old[i],x=by.get(u);
      if(!x||placed.has(u)||!x.clean||x.myst||x.lent||!fits(x.id,id))return null;
      placed.add(u);return u;
    });
  }
  for(const k of Object.keys(s.gear))s.gear[k]=int(obj(r.gear)[k],0,GEAR[k].levels.length-1,0);
  const decorIds=DECOR.map(x=>x.id);
  s.decor.owned=[...new Set(list(obj(r.decor).owned).filter(id=>decorIds.includes(id)))];
  s.decor.on=[...new Set(list(obj(r.decor).on).filter(id=>s.decor.owned.includes(id)))];
  s.areas=AREAS.filter(a=>a.id==='reef'||list(r.areas).includes(a.id)).map(a=>a.id);
  s.dives=int(r.dives,0,1e7,0);s.bestTidy=int(r.bestTidy,0,1e6,0);
  s.bonuses=[...new Set(list(r.bonuses).filter(x=>typeof x==='string'))];
  const g=obj(r.goals);s.goals={active:list(g.active).filter(x=>typeof x==='string').slice(0,3),done:[...new Set(list(g.done).filter(x=>typeof x==='string'))],count:int(g.count,0,1e6,0)};
  s.sets=[...new Set(list(r.sets).filter(x=>typeof x==='string'))];
  const v=obj(r.visitors);
  s.visitors={favours:Object.fromEntries(Object.entries(obj(v.favours)).map(([k,n])=>[k,int(n,0,9999,0)])),gifts:list(v.gifts).filter(x=>typeof x==='string'),
    lent:list(v.lent).filter(l=>l&&by.has(l.u)).map(l=>({u:l.u,back:int(l.back,0,1e7,0),who:String(l.who||'')})),
    now:v.now&&typeof v.now.who==='string'&&typeof v.now.wish==='string'?{who:v.now.who,wish:v.now.wish,done:!!v.now.done}:null,last:list(v.last).filter(x=>typeof x==='string').slice(-4)};
  for(const x of s.inst)x.lent=s.visitors.lent.some(l=>l.u===x.u);
  for(const k of Object.keys(s.tut))s.tut[k]=!!obj(r.tut)[k];
  const dly=obj(r.daily);s.daily={date:typeof dly.date==='string'?dly.date:'',caught:!!dly.caught};
  s.hints=[...new Set(list(r.hints).filter(x=>typeof x==='string'))];
  s.log=list(r.log).filter(x=>typeof x==='string').slice(-40);
  s.bag=list(r.bag).filter(u=>by.has(u));
  s.sweep=r.sweep&&typeof r.sweep==='object'&&obj(r.sweep.place)?{place:obj(r.sweep.place),score:int(r.sweep.score,0,1e6,0)}:null;
  const st=obj(r.stats);s.stats={found:int(st.found,0,1e7,0),cleaned:int(st.cleaned,0,1e7,0),traded:int(st.traded,0,1e7,0)};
  return s;
}
export function load(storage=globalThis.localStorage){try{return migrate(storage.getItem(KEY))}catch{return fresh()}}
export function save(state,storage=globalThis.localStorage){try{storage.setItem(KEY,JSON.stringify(state))}catch{}}
export const gearValue=(state,key)=>GEAR[key].levels[state.gear[key]];
export function addInst(state,id,from,q,extra={}){const x={u:state.nextU++,id,q,from,clean:false,myst:false,lent:false,...extra};state.inst.push(x);return x}
export function looseItems(state){const placed=new Set(Object.values(state.place).flat().filter(u=>u!=null));return state.inst.filter(x=>!placed.has(x.u))}
export function ownedClean(state){return state.inst.filter(x=>x.clean&&!x.myst&&!x.lent)}
export function distinctSeen(state){return Object.keys(state.seen).length}
export function logLine(state,text){state.log.push(text);if(state.log.length>40)state.log.shift()}
