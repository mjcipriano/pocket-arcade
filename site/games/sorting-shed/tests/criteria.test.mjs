// node tests/criteria.test.mjs [--full]   Prints counts and samples per category and checks the rules hold.
import assert from 'node:assert/strict';
import {loadAll} from '../data.mjs';
import {criteria,pools,loops,loopSide,why} from '../criteria.mjs';
const full=process.argv.includes('--full'),{plants,items,all}=await loadAll();
assert.equal(new Set(all.map(r=>r.id)).size,all.length,'ids are unique');
let problems=0;
for(const crit of criteria){
 const ids=crit.cats.map(c=>c.id),records=crit.world==='plant'?plants:items,seen=new Map();
 for(const r of all){
  const c=crit.of(r);if(c==null)continue;
  assert.ok(ids.includes(c),crit.id+': '+r.id+' returned undeclared category '+c);
  assert.equal(r.kind,crit.world==='plant'?'plant':'item',crit.id+': wrong kind of record '+r.id);
  // Exclusive categories: a pure function gives one value, and it must give the same one every time.
  assert.equal(crit.of(r),c);assert.ok(!seen.has(r.id));seen.set(r.id,c);
  assert.ok(crit.mark(r,c),crit.id+': no mark for '+r.id);assert.ok(why(crit,r).includes(r.name));
 }
 const p=pools(crit,records);
 for(const id of ids)for(const r of p[id])for(const other of ids)if(other!==id)assert.ok(!p[other].includes(r),crit.id+': '+r.id+' in two categories');
 console.log('\n## '+crit.id+' — '+crit.name+'  ('+seen.size+' of '+records.length+')');
 for(const cat of crit.cats){
  const list=p[cat.id];if(list.length<3){problems++;console.log('  !! fewer than 3 in '+cat.id)}
  console.log('  '+cat.label+': '+list.length+(full?'\n     '+list.map(r=>r.name+' ['+r.id+']').join(', '):'  e.g. '+list.slice(0,10).map(r=>r.name).join(', ')));
  if(full&&crit.world==='plant')console.log('     genera: '+[...new Set(list.map(r=>r.genus))].sort().join(' '));
 }
}
console.log('\n## rope loops');
for(const l of loops){
 const n={a:0,b:0,both:0,none:0};
 for(const r of plants){const a=loopSide(l.a,r),b=loopSide(l.b,r);if(a==null||b==null)continue;n[a&&b?'both':a?'a':b?'b':'none']++}
 console.log('  '+l.a[2]+' × '+l.b[2]+':',JSON.stringify(n));
 for(const k of ['a','b','both','none'])if(n[k]<3){problems++;console.log('  !! region '+k+' has fewer than 3')}
}
assert.equal(problems,0,'every category and loop region needs enough records');
console.log('\ncriteria ok');
