// node tests/criteria.test.mjs [--full]   Prints counts and samples per category and checks the rules hold.
import assert from 'node:assert/strict';
import {loadAll} from '../data.mjs';
import {criteria,byId,pools,loops,loopSide,why,stated,contradicted} from '../criteria.mjs';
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
// ---- regressions from the content audit (round 2) ----
const P=id=>all.find(r=>r.id===id),is=(c,id)=>byId[c].of(P(id)),out=(c,...ids)=>{for(const id of ids)assert.equal(is(c,id),null,c+': '+id+' '+P(id)?.name+' must sit out')};
// Displayed names: no stray brackets or punctuation (A2).
for(const r of all){const n=r.name;assert.equal((n.match(/\(/g)||[]).length,(n.match(/\)/g)||[]).length,'unbalanced brackets: '+n);assert.ok(!/^[\s,;:.)\-]|[\s,;:(\-]$/.test(n),'stray punctuation: '+n)}
assert.equal(P('FO-disorder-8').name,'Climatic injury (snow, wind, frost, drought, hail)');
assert.ok(all.some(r=>r.name==='Canada thistle'));
// Samara is a fruit, not a seed (A1); conifer wording is true of yews and junipers (A3).
const fruit=byId.fruit,txt=c=>[c.lesson,c.look,...c.cats.flatMap(x=>[x.label,x.tip])].join(' ');
assert.ok(!/dry seed|Winged seed/.test(txt(fruit)));assert.match(txt(fruit),/samara is a dry, one-seeded fruit/);assert.match(fruit.mark(P('N104'),'samara'),/winged fruits/);
assert.ok(!/cone-bearing|seeds are borne in cones/.test(txt(byId.type)+txt(byId.conifer)));
for(const r of plants)if(/^(Taxus|Juniperus|Podocarpus|Cephalotaxus)/.test(r.latin))assert.notEqual(fruit.of(r),'cone',r.name+' has no woody cone');
// Mountain ash is a pome (B1); dry or waxy drupes sit out (B26).
assert.equal(is('fruit','UV96'),'pome');out('fruit','T67','FT37','N169');
// The trade-list criterion is gone (B2-B5).
assert.ok(!byId.track&&!loops.some(l=>l.a[0]==='list'||l.b[0]==='list'));
// Homoptera is shown as Hemiptera (A6).
for(const r of items)if(r.category==='insect'){assert.notEqual(r.order,'Homoptera');if(byId.meta.of(r))assert.ok(!/order Homoptera/.test(byId.meta.mark(r,byId.meta.of(r))))}
assert.match(byId.meta.mark(P('AG-insect-12'),'gradual'),/order Hemiptera \(the contest list prints the older name Homoptera\)/);
// Ambiguous plants sit out (B6-B25, B28, B29).
out('ever','L33','OR45');out('arr','F110','T21','F198');out('margin','F130','T73','F150','OR62','OR19','N111','L28','N202','OR9','GS30','GS35','F226','WA7','N169');
out('type','T33','OR54','T1','FM2','OR62');out('organ','F228');out('light','NC1','T64','L04','N120','GD26','F104');out('foliage','N155','FP12','T30');out('flower','L32');
out('mouth','AG-insect-32');
// General: where a record's own field marks name a category for a criterion, the assigned category is one of them.
let checked=0;
for(const crit of criteria)for(const r of all){const c=crit.of(r);if(c==null)continue;const st=stated(crit.id,r);if(st.length){checked++;assert.ok(!contradicted(crit.id,r,c),crit.id+': '+r.name+' is sorted as '+c+' but its field marks say '+st.join('/'))}}
console.log('\nfield marks agree with the category in '+checked+' stated cases');assert.ok(checked>300);
assert.equal(problems,0,'every category and loop region needs enough records');
console.log('\ncriteria ok');
