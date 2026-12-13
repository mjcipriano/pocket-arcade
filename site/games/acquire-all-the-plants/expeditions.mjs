import {daySeason, mix, nurseryTier, pick, space, confusable} from './rules.mjs';
import {earn, profile} from './husbandry.mjs';

export const routes=[
 {name:'Meadow margins',note:'Follow the edge of the teaching beds for sun-loving plants and seasonal blooms.',zone:2,match:p=>profile(p).light==='sun'||profile(p).bloom!==null},
 {name:'Woodland nursery',note:'Trace the shaded paths between tree saplings and woodland stock.',zone:5,match:p=>p.ref.some(r=>r.startsWith('T'))||profile(p).tags.includes('Part shade')},
 {name:'Historic glasshouse',note:'Survey the sheltered benches for tender foliage and climbing plants.',zone:7,match:p=>profile(p).indoor},
 {name:'Exchange garden',note:'Search the community teaching collection. Every species in your study set can turn up here.',zone:0,match:()=>true}
];
export const treatments=[
 ['Dry root ball','Rehydrate the root ball','The root ball feels light and dry. Water drains through the pot immediately.'],
 ['Waterlogged medium','Improve drainage','The pot stays heavy. Water pools around the root ball after irrigation.'],
 ['Exposure stress','Provide temporary shelter','The plant wilted after the move from a sheltered bench into bright, windy conditions.']
];
export const markers=['Bridge','Gate','Bench','Pond'];
export function journal(s){return s.expeditions??={trip:null,ward:[],log:[],releases:0,usageDay:0,used:0}}
export const capacity=s=>2+Math.min(3,Math.floor(journal(s).releases/3));
export const tickets=s=>journal(s).usageDay===s.day?2-journal(s).used:2;
// Seasoned rescuers get longer trails and more convincing lookalikes.
export const trailLength=s=>3+Math.min(2,Math.floor(journal(s).releases/3));
export const labelCount=s=>4+Math.min(2,Math.floor(journal(s).releases/4));
function trail(length,rng){const path=[];while(path.length<length){const m=pick(markers,rng);if(m!==path[path.length-1]&&(path.length>=markers.length||!path.includes(m)))path.push(m)}return path}
export function depart(s,route,pool,rng=Math.random){
 const j=journal(s),list=pool.filter(routes[route].match);
 if(j.trip||tickets(s)<=0||!list.length)return false;
 if(j.usageDay!==s.day){j.usageDay=s.day;j.used=0}j.used++;
 const rare=list.filter(p=>nurseryTier(p)===2),seek=rare.length&&rng()<Math.min(.45,.13+j.releases*.025);
 const available=seek?rare:list,seasonal=available.filter(p=>profile(p).bloom===daySeason(s.day));
 const target=pick(seasonal.length&&rng()<.35?seasonal:available,rng);
 const alike=p=>2*Number(p.form===target.form)+Number(p.color===target.color);
 // Same-genus entries are left out: the field mark shown is often true of both.
 const strict=pool.filter(p=>!confusable(target,p)),peers=mix(strict.length>=3?strict:pool.filter(p=>p.n!==target.n&&p.s!==target.s),rng),ranked=[...peers].sort((a,b)=>alike(b)-alike(a));
 // Lookalikes (same form and colour) crowd the labels as rescues are established.
 const total=labelCount(s),close=Math.min(total-1,1+Math.floor(j.releases/2));
 const choices=[target];for(const p of [...ranked.slice(0,close),...peers]){if(!choices.some(q=>q.n===p.n))choices.push(p);if(choices.length===total)break}
 j.trip={route,id:target.id,choices:mix(choices,rng).map(p=>p.id),path:trail(trailLength(s),rng),step:0,stage:'map',errors:0,wrong:[],day:s.day};
 return true;
}
export function walk(s,mark){
 const t=journal(s).trip;if(t?.stage!=='walk')return false;
 if(t.path[t.step]!==mark){t.errors++;t.stage='map';return false}
 if(++t.step===t.path.length)t.stage='identify';
 return true;
}
export function identify(s,id){
 const t=journal(s).trip;
 if(t?.stage!=='identify'||!t.choices.includes(id)||t.wrong.includes(id))return false;
 if(id!==t.id){t.wrong.push(id);return false}
 t.stage='collect';return true;
}
export function finish(s,rescue){
 const j=journal(s),t=j.trip;
 if(t?.stage!=='collect'||(rescue&&j.ward.length>=capacity(s)))return false;
 const points=Math.max(2,8-Math.min(3,t.errors)-t.wrong.length);
 if(rescue)j.ward.push({id:t.id,health:20,care:(s.day+t.route+t.errors)%treatments.length,last:0});
 earn(s,points);j.log.unshift({id:t.id,route:t.route,day:s.day,rescue,points});j.log.length=Math.min(40,j.log.length);j.trip=null;return true;
}
export function tend(s,index,action){
 const x=journal(s).ward[index];if(!x||x.health===100||x.last===s.day||action!==x.care)return false;
 x.health=Math.min(100,x.health+40);x.care=(x.care+1)%treatments.length;x.last=s.day;return true;
}
export function plantRescue(s,index,zone){
 const j=journal(s),x=j.ward[index];if(x?.health!==100||!space(s,zone))return false;
 let slot=x.id;while(s.owned[slot]){s.plantSerial=(s.plantSerial||0)+1;slot=x.id+'~'+s.plantSerial}
 s.owned[slot]={zone,health:100,age:2,watered:s.day,ready:s.day+2,seedDay:s.day+6};
 s.discovered[x.id]=true;j.releases++;j.ward.splice(index,1);earn(s,10);return true;
}
