// node tests/levels.test.mjs   Every generator builds valid, repeatable puzzles from the real data.
import assert from 'node:assert/strict';
import {loadAll} from '../data.mjs';
import {byId,criteria,loopSide,loops} from '../criteria.mjs';
import {benchLevels,buildBench,buildMystery,buildLoop,buildShelf,buildTidy,buildDaily} from '../levels.mjs';
import {solve as solveShelf} from '../shelf.mjs';
import {solve as solveTidy} from '../tidy.mjs';
const data=await loadAll(),get=id=>data.byId.get(id);
const checkRound=(round,where)=>{const crit=byId[round.crit];assert.ok(round.items.length>=4,where+': enough items');assert.equal(new Set(round.items).size,round.items.length);
 for(const id of round.items){const c=crit.of(get(id));assert.ok(round.cats.includes(c),where+': '+id+' has no crate ('+c+')')}
 for(const c of round.cats)assert.ok(round.items.some(id=>crit.of(get(id))===c),where+': crate '+c+' gets nothing')};
const learned=[];
for(const level of benchLevels){
 for(const seed of [1,2,3]){
  const b=buildBench(level,data,{},seed,learned);assert.ok(b.rounds.length>=(level.mix?1:2),level.id+' has rounds');
  b.rounds.forEach((r,i)=>checkRound(r,level.id+'/'+seed+'/'+i));
  if(level.cats)for(const c of level.cats)assert.ok(byId[level.crit].cats.some(x=>x.id===c));
  assert.deepEqual(buildBench(level,data,{},seed,learned),b);
 }
 if(level.crit&&!learned.includes(level.crit))learned.push(level.crit);
}
assert.equal(learned.length,criteria.length,'every criterion is taught by some level');
for(let n=1;n<=40;n++){
 const m=buildMystery(n,data),crit=byId[m.crit];
 assert.equal(m.choices.length,4);assert.ok(m.choices.includes(m.crit));
 for(const c of m.cats){assert.equal(m.examples[c].length,2);for(const id of m.examples[c])assert.equal(crit.of(get(id)),c)}
 checkRound(m,'mystery '+n);assert.ok(!m.items.some(id=>Object.values(m.examples).flat().includes(id)));
 const l=buildLoop(n,data);assert.ok(l.items.length>=9);
 for(const id of l.items){const a=loopSide(l.def.a,get(id)),b=loopSide(l.def.b,get(id));assert.equal(l.answer[id],a&&b?'both':a?'a':b?'b':'none')}
 for(const k of ['a','b','both','none'])assert.ok(Object.values(l.answer).includes(k));
 const s=buildShelf(n,data);assert.ok(solveShelf(s.shelves.map(x=>x.map(p=>s.cats.indexOf(p.cat))),s.cap).length===s.par);
 for(const p of s.shelves.flat())assert.equal(byId[s.crit].of(get(p.id)),p.cat);
 assert.equal(new Set(s.shelves.flat().map(p=>p.id)).size,s.shelves.flat().length);
 const t=buildTidy(n,data);assert.ok(solveTidy(t.stacks.map(x=>x.map(p=>t.cats.indexOf(p.cat))),t.rack));
 for(const p of t.stacks.flat())assert.equal(byId[t.crit].of(get(p.id)),p.cat);
 assert.equal(new Set(t.stacks.flat().map(p=>p.id)).size,t.stacks.flat().length);
}
assert.ok(loops.length>=5);
for(let d=1;d<=28;d++){const day=buildDaily('2026-02-'+String(d).padStart(2,'0'),data);assert.equal(day.rounds.length,3);day.rounds.forEach((r,i)=>checkRound(r,'daily '+d+'/'+i));assert.deepEqual(buildDaily(day.date,data),day)}
console.log('levels ok:',benchLevels.length,'bench levels');
