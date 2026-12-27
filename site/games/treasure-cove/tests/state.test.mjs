// node tests/state.test.mjs   Save loading and migration never produce a broken cove.
import assert from 'node:assert/strict';
import {fresh,migrate,load,save,KEY,addInst,looseItems,gearValue} from '../state.mjs';
import {rng,dayKey} from '../rng.mjs';
const mem=()=>{const m=new Map();return {getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v))}};
assert.equal(KEY,'pocket-arcade.treasure-cove.v1');
// nothing, junk and wrong types all give a fresh game
for(const bad of [null,undefined,'','{oops',42,[],'[]','null',{v:1,inst:'no',place:7,gear:null,visitors:'x',goals:3}]){
  const s=migrate(bad);assert.deepEqual(s.shelves,['ledge','cubby']);assert.equal(s.place.ledge.length,5);assert.equal(s.pearls,0);assert.deepEqual(s.areas,['reef']);
}
// round trip
const st=mem(),a=fresh();a.pearls=17;const x=addInst(a,'cockle','reef',2);x.clean=true;a.place.ledge[1]=x.u;a.seen.cockle={n:1,best:2};a.gear.satchel=2;a.areas.push('kelp');a.decor.owned.push('lanterns');a.decor.on.push('lanterns');
save(a,st);const b=load(st);assert.deepEqual(b,migrate(JSON.parse(JSON.stringify(a))));assert.equal(b.pearls,17);assert.equal(b.place.ledge[1],x.u);assert.equal(gearValue(b,'satchel'),10);assert.deepEqual(b.decor.on,['lanterns']);
// repairs: unknown items dropped, bad placements cleared, duplicates removed, out of range clamped
const m=migrate({v:1,pearls:-5,nextU:1,inst:[{u:1,id:'cockle',q:9,from:'moon',clean:true},{u:1,id:'limpet',clean:true},{u:3,id:'not-a-thing'},{u:4,id:'conch',clean:true,from:'wreck'},{u:5,id:'whelk',clean:false},{u:6,id:'fig-face',clean:true,myst:true}],
  place:{ledge:[1,1,3,4,5,6,1],cubby:[4,null],jars:[1],ghost:[1]},shelves:['jars','ghost'],gear:{satchel:99,fin:-2},areas:['trench','nowhere'],decor:{owned:['lanterns','x'],on:['kelp-rug','lanterns']},
  visitors:{lent:[{u:4,back:3,who:'brine'},{u:77}],now:{who:'pockets',wish:'pair'}},bag:[5,99],goals:{active:['pair',5,'a','b','c']}});
assert.equal(m.pearls,0);assert.equal(m.inst.length,5);assert.equal(new Set(m.inst.map(i=>i.u)).size,5);
assert.equal(m.inst[0].q,2);assert.equal(m.inst[0].from,'reef');
assert.deepEqual(m.shelves,['ledge','cubby','jars']);
assert.deepEqual(m.place.ledge,[1,null,null,null,null],'duplicate, unknown, lent, dirty and mystery items are taken off shelves');
assert.deepEqual(m.place.cubby,[null,null,null,null,null],'a conch does not fit a cubby');
assert.deepEqual(m.place.jars,[null,null,null,null,null,null],'already placed elsewhere');
assert.equal(m.place.ghost,undefined);assert.equal(m.gear.satchel,3);assert.equal(m.gear.fin,0);assert.deepEqual(m.areas,['reef','trench']);
assert.deepEqual(m.decor,{owned:['lanterns'],on:['lanterns']});assert.equal(m.visitors.lent.length,1);assert.equal(m.inst.find(i=>i.u===4).lent,true);
assert.deepEqual(m.bag,[5]);assert.equal(m.goals.active.length,3);assert.ok(m.nextU>6);assert.ok(m.seen.cockle&&!m.seen['fig-face']&&!m.seen.whelk);
assert.equal(looseItems(m).length,4);
// v0 prototype saves are carried over
const old=migrate({pearls:9,items:[{id:'cockle',q:1,area:'reef'},{id:'teacup',q:2,area:'wreck'},{id:'gone'}],shelves:{ledge:[0,1,2]},journal:['cockle','teacup','zzz']});
assert.equal(old.pearls,9);assert.equal(old.inst.length,2);assert.deepEqual(old.place.ledge,[1,2,null,null,null]);assert.deepEqual(Object.keys(old.seen).sort(),['cockle','teacup']);assert.equal(old.tut.dive,true);
// migrate is stable
assert.deepEqual(migrate(m),m);assert.deepEqual(migrate(JSON.stringify(old)),old);
// seeded randomness repeats
const r1=rng('reef:2026-01-01:3'),r2=rng('reef:2026-01-01:3');for(let i=0;i<20;i++)assert.equal(r1(),r2());
assert.notEqual(rng('a')(),rng('b')());assert.match(dayKey(new Date(2026,0,5)),/^2026-01-05$/);
console.log('state ok');
// ── a real save from version 1.0 (79 items, five areas, nine shelves) loads untouched into the bigger game ──
import {readFileSync} from 'node:fs';
import {tidy,SHELF,nextShelf} from '../goals.mjs';
import {AREAS,ITEM} from '../items.mjs';
const v1=JSON.parse(readFileSync(new URL('./round1-save.json',import.meta.url),'utf8')),up=migrate(v1);
assert.equal(up.pearls,v1.pearls);assert.equal(up.inst.length,v1.inst.length);assert.deepEqual(up.inst.map(x=>[x.u,x.id,x.q,x.from]),v1.inst.map(x=>[x.u,x.id,x.q,x.from]));
assert.deepEqual(up.place,v1.place,'every placed find stays exactly where it was');assert.deepEqual(up.shelves,v1.shelves);
assert.deepEqual(up.seen,v1.seen);assert.deepEqual(up.sets,v1.sets);assert.deepEqual(up.bonuses,v1.bonuses);assert.deepEqual(up.goals,v1.goals);assert.deepEqual(up.gear,v1.gear);assert.deepEqual(up.decor,v1.decor);
assert.deepEqual(up.visitors,v1.visitors);assert.equal(up.dives,v1.dives);assert.equal(up.bestTidy,v1.bestTidy);assert.deepEqual(up.tut,v1.tut);
assert.deepEqual(up.areas,AREAS.filter(a=>v1.areas.includes(a.id)).map(a=>a.id),'areas already open stay open, whatever the new thresholds');
assert.deepEqual(up.hints,[]);assert.ok(Object.keys(up.seen).every(id=>ITEM[id]));
assert.equal(tidy(up.place,up.inst).placed,tidy(v1.place,v1.inst).placed);assert.ok(tidy(up.place,up.inst).score>=91,'new bonuses can only add sparkle');
assert.equal(nextShelf(up.shelves,up.bestTidy).id,'drawer','the first gallery shelf is waiting for a tidy cove');
const withNew=migrate({...v1,shelves:[...v1.shelves,'drawer','net'],place:{...v1.place,drawer:[7,null,null,null,null,null,null,null]},hints:['pools','pools',4]});
assert.equal(withNew.place.drawer[0],null,'a find cannot sit on two shelves');assert.equal(withNew.place.net.length,SHELF.net.n);assert.deepEqual(withNew.hints,['pools']);
console.log('round 1 save ok');
