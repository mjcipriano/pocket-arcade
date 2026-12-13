import {fresh,zones} from './rules.mjs';
import {initialize} from './husbandry.mjs';
import {markers,routes,treatments} from './expeditions.mjs';
export const backupText=s=>JSON.stringify({game:'acquire-all-the-plants',format:1,savedAt:new Date().toISOString(),progress:s},null,2);
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const int=(x,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const str=x=>typeof x==='string';
const list=(x,test)=>Array.isArray(x)&&x.every(test);
export function readBackup(text,byId){
 if(text.length>6000000)throw Error('This file is too large for a garden backup.');
 const file=JSON.parse(text,(k,v)=>{if(['__proto__','constructor','prototype'].includes(k))throw Error('Invalid backup key.');return v});
 if(file?.game!=='acquire-all-the-plants'||file.format!==1||file.progress?.v!==1)throw Error('Choose a version 1 Acquire All the Plants backup.');
 const s=file.progress,id=x=>byId.has(x),slot=x=>str(x)&&id(x.split('~')[0]),check=v=>{if(!v)throw Error('This backup contains incomplete or invalid progress.')};
 check(int(s.day,1)&&int(s.zones,1,zones.length)&&int(s.coins)&&obj(s.owned));
 for(const [key,x] of Object.entries(s.owned))check(slot(key)&&obj(x)&&int(x.zone,0,s.zones-1)&&int(x.ready)&&[x.age,x.health].every(v=>v===undefined||Number.isFinite(v)&&v>=0));
 for(const key of ['studied','best','lots','discovered','showPrizes'])if(s[key]!==undefined)check(obj(s[key]));
 for(const key of ['points','earned','sales','turn','plantSerial','glass'])if(s[key]!==undefined)check(int(s[key]));
 for(const key of ['orders','awards','mistakes','wins','custom','receipts','bowlRecent','bowlMisses','honors'])if(s[key]!==undefined)check(Array.isArray(s[key]));
 for(const [key,lot] of Object.entries(s.lots||{}))check(id(key)&&obj(lot)&&Object.values(lot).every(n=>int(n)));
 for(const a of s.custom||[])check(obj(a)&&str(a.id)&&a.id.startsWith('class-')&&str(a.name)&&list(a.ids,id)&&!a.url);
 if(s.area!==undefined)check(int(s.area,0,s.zones-1));
 if(s.hut)check(int(s.hut.benches,1)&&list(s.hut.trays,x=>obj(x)&&id(x.id)&&int(x.start)&&int(x.finish)));
 if(s.forcing)check(slot(s.forcing.id)&&int(s.forcing.day)&&int(s.forcing.pay));
 const question=q=>obj(q)&&(!q.id||id(q.id))&&str(q.prompt)&&str(q.answer)&&str(q.why)&&list(q.options,str);
 if(s.session){const r=s.session;check(list(r.qs,question)&&r.qs.length&&int(r.i,0,r.qs.length-1)&&int(r.hits)&&(!r.results||list(r.results,x=>obj(x)&&str(x.station))))}
 check(list(s.bowlMisses||[],question)&&list(s.receipts||[],r=>obj(r)&&list(r.needs,str)));
 if(s.customer)check(list(s.customer.needs,str)&&str(s.customer.kind));
 for(const w of s.wins||[]){check(obj(w));if(w.exhibit){const e=w.exhibit;check(int(e.type,0,2)&&int(e.style,0,2)&&list(e.ids,id)&&e.ids.length===3&&list(e.shifts,v=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite))&&e.shifts.length===3)}}
 if(s.expeditions){
  const j=s.expeditions,route=n=>int(n,0,routes.length-1);
  check(obj(j)&&int(j.releases)&&int(j.used,0,2)&&int(j.usageDay)&&list(j.ward,x=>obj(x)&&id(x.id)&&int(x.health,0,100)&&int(x.last)&&int(x.care,0,treatments.length-1))&&list(j.log,x=>obj(x)&&id(x.id)&&route(x.route)));
  if(j.trip){const t=j.trip;check(route(t.route)&&id(t.id)&&list(t.choices,id)&&t.choices.includes(t.id)&&list(t.path,m=>markers.includes(m))&&t.path.length>=3&&t.path.length<=6&&int(t.step,0,t.path.length)&&int(t.errors)&&list(t.wrong,id)&&['map','walk','identify','collect'].includes(t.stage)&&(['walk','map'].includes(t.stage)?t.step<t.path.length:t.step===t.path.length))}
 }
 for(const key of ['quizDay','stall','today','goals','tour','ledger','seen','cardStats','stationStats'])if(s[key]!==undefined)check(obj(s[key]));
 for(const key of ['festivals','setRewards'])if(s[key]!==undefined)check(Array.isArray(s[key]));
 for(const key of ['answerStreak','saleStreak'])if(s[key]!==undefined)check(int(s[key]));
 const restored={...fresh(),...s};initialize(restored);return restored;
}
