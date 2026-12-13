export const charts=[
 {name:'Lantern Cove',tide:8,quota:6,gold:9,rows:['..3.#','.#..H','..2.3','2#.#.','S.4..']},
 {name:'The Shallows',tide:10,quota:9,gold:14,rows:['3~4.H','.#.2~','2B.#3','.#3..','S4.~2']},
 {name:'Northlight Sound',tide:11,quota:12,gold:19,rows:['.5~.H','.#.4~','3B#B4','~#.2.','S4~5.']}
];
// Tiles: . water · # reef · ~ shallows · B buoy · 1-9 pearls · S start · H harbor
// < > ^ v currents carry the boat one more square · W whirlpools come in linked pairs.
const dirs={'<':-1,'>':1,'^':-5,'v':5};
export const tiles=c=>c.rows.join('');
export const startRun=c=>{const pos=tiles(c).indexOf('S');return {pos,time:c.tide,pearls:0,taken:[],phase:'sailing',seen:[pos],last:null}};
export function neighbors(pos){
 return [pos-5,pos+5,...(pos%5?[pos-1]:[]),...(pos%5<4?[pos+1]:[])].filter(n=>n>=0&&n<25);
}
export const cost=tile=>tile==='~'?2:1;
// Where the boat ends up after entering square n: currents push, then a whirlpool may pull it under.
export function drift(map,n){
 let pos=n,pushed=0,warped=false;
 for(let i=0;i<5&&dirs[map[pos]];i++){
  const d=dirs[map[pos]],q=pos+d;
  if(q<0||q>=25||(Math.abs(d)===1&&Math.floor(q/5)!==Math.floor(pos/5))||map[q]==='#')break;
  pos=q;pushed++;
 }
 if(map[pos]==='W'){
  const other=map.indexOf('W')===pos?map.lastIndexOf('W'):map.indexOf('W');
  if(other!==pos){pos=other;warped=true}
 }
 return {pos,pushed,warped};
}
export function canMove(c,s,n){const t=tiles(c)[n];return s.phase==='sailing'&&neighbors(s.pos).includes(n)&&t!=='#'&&cost(t)<=s.time}
export function canDock(c,s){return tiles(c)[s.pos]==='H'&&s.pearls>=c.quota&&s.phase==='sailing'}
export function sail(c,s,n){
 if(!canMove(c,s,n))return s;
 const map=tiles(c),end=drift(map,n),t=map[end.pos],fresh=!s.taken.includes(end.pos),haul=fresh&&/\d/.test(t)?Number(t):0,buoy=fresh&&t==='B',spent=cost(map[n]);
 const next={...s,pos:end.pos,time:s.time-spent+(buoy?3:0),pearls:s.pearls+haul,taken:haul||buoy?[...s.taken,end.pos]:s.taken,
  seen:[...(s.seen??[]),n,end.pos],last:{from:s.pos,entered:n,haul,buoy,spent,pushed:end.pushed,warped:end.warped}};
 if(next.time===0&&canDock(c,next))next.phase='landed';
 else if(!neighbors(next.pos).some(i=>canMove(c,next,i))&&!canDock(c,next))next.phase='stranded';
 return next;
}
// Largest haul that can still reach harbor, found by searching every route. Cached on the chart.
export function best(c){
 if(Number.isInteger(c.max))return c.max;
 const map=tiles(c),special=[...map].flatMap((t,i)=>/\d|B/.test(t)?[i]:[]),bit=new Map(special.map((p,i)=>[p,1<<i]));
 const value=mask=>special.reduce((sum,p,i)=>sum+(mask>>i&1&&map[p]!=='B'?Number(map[p]):0),0);
 const seen=new Set(),stack=[[map.indexOf('S'),c.tide,0]];
 let max=-1;
 while(stack.length){
  const [pos,time,mask]=stack.pop(),id=(mask*25+pos)*64+time;
  if(seen.has(id))continue;
  seen.add(id);
  if(map[pos]==='H')max=Math.max(max,value(mask));
  for(const n of neighbors(pos)){
   const t=map[n];
   if(t==='#'||cost(t)>time)continue;
   const end=drift(map,n).pos,b=bit.get(end)??0,fresh=b&&!(mask&b);
   stack.push([end,time-cost(t)+(fresh&&map[end]==='B'?3:0),mask|b]);
  }
 }
 return c.max=max;
}
export function seeded(text){
 let h=2166136261;for(const ch of text){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}
 return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
}
// Level 1 adds buoys, 2 currents, 3 fog, 4 whirlpools. Every chart is solved before it is offered.
export function generate(seed,level,name){
 for(let attempt=0;attempt<200;attempt++){
  const r=seeded(seed+'#'+attempt),int=n=>Math.floor(r()*n),cells=Array(25).fill('.');
  const [s,h]=[[20,4],[0,24],[24,0],[4,20]][int(4)];
  cells[s]='S';cells[h]='H';
  const place=(count,make)=>{for(let i=0;i<count;i++){const open=cells.flatMap((t,p)=>t==='.'?[p]:[]);if(!open.length)return;cells[open[int(open.length)]]=make()}};
  place(3+int(3),()=>'#');
  place(6+int(3),()=>'2233344455'[int(10)]);
  place(2+int(3),()=>'~');
  if(level>=1)place(1+int(2),()=>'B');
  if(level>=2)place(level===2?3:1+int(3),()=>'<>^v'[int(4)]);
  if(level===4||(level>4&&r()<.6))place(2,()=>'W');
  const pearls=cells.flatMap((t,p)=>/\d/.test(t)?[p]:[]);
  const fog=level>=3?pearls.filter(()=>r()<(level===3?.6:.4)):[];
  const chart={name,tide:8+Math.min(3,level)+int(2),rows:[0,1,2,3,4].map(y=>cells.slice(y*5,y*5+5).join('')),fog,generated:true};
  const max=best(chart),total=pearls.reduce((sum,p)=>sum+Number(cells[p]),0);
  if(max<10||max>=total)continue;
  chart.quota=Math.round(max*.6);chart.gold=Math.min(max-1,Math.round(max*.85));
  return chart;
 }
 return {...charts[2],name};
}
const waters=['Gull Reach','Saltmarsh Run','Amber Shoals','Kelp Narrows','Moonwake Bay','Cinder Strait','Heron Flats','Drift Hollow','Stormglass Deep','Pilot’s Folly','Brine Lantern','Farthest Light'];
const made=new Map();
export function chartAt(i){
 if(i<charts.length)return charts[i];
 if(!made.has(i))made.set(i,generate('open-water-'+i,Math.min(i-1,6),waters[(i-charts.length)%waters.length]));
 return made.get(i);
}
export function dailyChart(date){
 const id='daily-'+date;
 if(!made.has(id))made.set(id,generate(id,2+seeded(id)()*4|0,'Daily tide · '+date.slice(5)));
 return made.get(id);
}
export const stars=(c,pearls)=>pearls>=best(c)?3:pearls>=c.gold?2:pearls>=c.quota?1:0;
