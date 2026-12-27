// node tests/goals.test.mjs   Slot rules, display bonuses, tidy score, goals, sets and wishes.
import assert from 'node:assert/strict';
import {ITEMS,ITEM,SETS,FRIENDS,AREAS,HUES} from '../items.mjs';
import {SHELVES,fits,shelfBonuses,tidy,GOALS,GOAL,chooseGoals,setProgress,WISHES,wishMatches,chooseWish,nextShelf} from '../goals.mjs';
import {rng} from '../rng.mjs';
const it=(id,from='reef',q=1)=>({id,from,q});
const ids=b=>b.map(x=>x.id).sort();

// data is well formed
assert.ok(ITEMS.length>=60,'at least 60 items');
assert.equal(new Set(ITEMS.map(i=>i.id)).size,ITEMS.length,'unique ids');
for(const i of ITEMS){assert.ok(HUES.includes(i.col),i.id+' colour');assert.ok(i.areas.every(a=>AREAS.some(x=>x.id===a)),i.id+' areas');assert.ok(i.note,i.id+' note');
  assert.ok(SHELVES.some(s=>fits(i.id,s.id)),i.id+' fits some shelf')}
for(const s of SETS)for(const id of s.items)assert.ok(ITEM[id],'set item '+id);
for(const [a,b] of FRIENDS){assert.ok(ITEM[a]&&ITEM[b],a+'/'+b)}
for(const a of AREAS)assert.ok(ITEMS.filter(i=>i.areas.includes(a.id)).length>=8,a.id+' has a pool');
// every set can sit on at least one shelf
for(const s of SETS)assert.ok(SHELVES.some(sh=>sh.n>=s.items.length&&s.items.every(id=>fits(id,sh.id))),s.id+' fits on one shelf');

// slot rules
assert.ok(fits('glass-green','jars'));assert.ok(!fits('conch','jars'));assert.ok(!fits('conch','cubby'));
assert.ok(fits('locket','hooks'));assert.ok(!fits('locket','ledge'));assert.ok(fits('bottle-green','niche'));assert.ok(!fits('bottle-green','cubby'));
assert.ok(fits('locket','clam'));

// bonuses
assert.deepEqual(ids(shelfBonuses('ledge',[it('cockle'),it('cockle'),null,null,null])),['pair']);
assert.deepEqual(ids(shelfBonuses('ledge',[it('teacup'),it('saucer'),null,null,null])),['friends']);
assert.deepEqual(ids(shelfBonuses('ledge',[it('teacup'),null,it('saucer'),null,null])),[],'not adjacent');
let b=shelfBonuses('cubby',['scallop-coral','scallop-gold','scallop-violet','scallop-rose','scallop-white'].map(x=>it(x)));
assert.deepEqual(ids(b),['family','gradient','origin','set']);
b=shelfBonuses('cubby',['scallop-coral','scallop-gold','scallop-violet','scallop-rose','scallop-white'].map((x,i)=>it(x,i?'reef':'kelp')));
assert.ok(!ids(b).includes('origin'),'mixed places');
b=shelfBonuses('cubby',['scallop-gold','scallop-coral','scallop-violet','scallop-rose','scallop-white'].map(x=>it(x)));
assert.ok(!ids(b).includes('gradient'),'out of spectrum order');
b=shelfBonuses('jars',['glass-red','glass-amber','glass-green','glass-aqua','glass-cobalt','glass-lavender'].map(x=>it(x)));
assert.ok(['family','gradient','set'].every(x=>ids(b).includes(x)),'rainbow jars');
b=shelfBonuses('jars',['glass-lavender','glass-cobalt','glass-aqua','glass-green','glass-amber','glass-red'].map(x=>it(x)));
assert.ok(ids(b).includes('gradient'),'reverse rainbow counts');
b=shelfBonuses('ledge',['periwinkle','cockle','scallop-gold','whelk','conch'].map(x=>it(x)));
assert.ok(ids(b).includes('steps')&&ids(b).includes('family'));
b=shelfBonuses('ledge',['cockle','limpet','scallop-gold','limpet','cockle'].map(x=>it(x)));
assert.ok(ids(b).includes('mirror'));
b=shelfBonuses('ledge',['cockle','cockle','cockle','cockle','cockle'].map(x=>it(x)));
assert.ok(!ids(b).includes('mirror'),'five the same is a family, not a symmetry');
b=shelfBonuses('clam',[it('cockle'),it('crown'),it('cockle')]);
assert.ok(ids(b).includes('centre')&&ids(b).includes('mirror'));
assert.ok(!ids(shelfBonuses('ledge',[it('cockle'),it('crown'),it('cockle'),null,null])).includes('centre'));
assert.deepEqual(shelfBonuses('ledge',[null,null,null,null,null]),[]);

// tidy score
const inst=[{u:1,id:'cockle',from:'reef',q:1},{u:2,id:'cockle',from:'reef',q:2},{u:3,id:'limpet',from:'reef',q:0}];
let t=tidy({ledge:[1,2,null,null,null],cubby:[null,null,3,null,null]},inst);
assert.equal(t.placed,3);assert.equal(t.score,1+2+1+2);
assert.equal(tidy({ledge:[1,99,null,null,null]},inst).placed,1,'unknown uid ignored');
assert.equal(tidy({ghost:[1]},inst).placed,0,'unknown shelf ignored');
assert.equal(nextShelf(['ledge','cubby'],7),undefined);assert.equal(nextShelf(['ledge','cubby'],8).id,'jars');

// goals
assert.equal(new Set(GOALS.map(g=>g.id)).size,GOALS.length);
t=tidy({ledge:[null,null,null,null,null]},[]);
for(const g of GOALS)assert.equal(!!g.test(t),false,g.id+' is not met by an empty cove');
t=tidy({ledge:[1,2,null,null,null],cubby:[null,null,3,null,null]},inst);
assert.ok(GOAL.three.test(t)&&GOAL.pair.test(t)&&!GOAL.fill.test(t));
const five=['scallop-coral','scallop-gold','scallop-violet','scallop-rose','scallop-white'].map((id,i)=>({u:i+1,id,from:'reef',q:1}));
t=tidy({cubby:[1,2,3,4,5]},five);
assert.ok(GOAL.scallops.test(t)&&GOAL.shells.test(t)&&GOAL.family.test(t)&&GOAL.gradient.test(t)&&GOAL.origin.test(t)&&GOAL.set.test(t)&&GOAL.fill.test(t));
assert.ok(!GOAL.wreck.test(t)&&!GOAL.size.test(t));
const glass=['glass-red','glass-amber','glass-green','glass-aqua','glass-cobalt','glass-lavender'].map((id,i)=>({u:i+1,id,from:'reef',q:1}));
assert.ok(GOAL.rainbow.test(tidy({jars:[1,2,3,4,5,6]},glass))&&GOAL.jarglass.test(tidy({jars:[1,2,3,4,5,6]},glass)));
assert.ok(!GOAL.rainbow.test(tidy({jars:[2,1,3,4,5,6]},glass)));
const r=rng(5);
let active=chooseGoals([],[],['ledge','cubby'],['reef'],r);
assert.deepEqual(active,['three','fill','pair']);
assert.ok(!chooseGoals([],GOALS.slice(0,8).map(g=>g.id),['ledge','cubby'],['reef'],r).some(id=>GOAL[id].needs||GOAL[id].area),'locked goals never offered');
assert.equal(chooseGoals(['pair'],['three'],['ledge','cubby'],['reef'],r)[0],'pair','keeps an active goal');
assert.equal(chooseGoals([],GOALS.map(g=>g.id),['ledge','cubby'],['reef'],r).length,3,'goals come round again');

// sets
assert.equal(setProgress({'fig-face':{n:1},'fig-wing':{n:1}}).find(s=>s.id==='figurehead').done,true);
assert.equal(setProgress({teacup:{n:1}}).find(s=>s.id==='tea').have,1);

// wishes
const owned=[{u:1,id:'marble',from:'wreck',q:1},{u:2,id:'cockle',from:'reef',q:2},{u:3,id:'cockle',from:'reef',q:0},{u:4,id:'ammonite',from:'trench',q:1},{u:5,id:'crown',from:'castle',q:1},{u:6,id:'limpet',from:'reef',q:1}];
assert.deepEqual(wishMatches('blue-round',owned).map(x=>x.u),[1]);
assert.deepEqual(wishMatches('pair',owned).map(x=>x.u),[2,3]);
assert.deepEqual(wishMatches('oldest',owned).map(x=>x.u),[4]);
assert.deepEqual(wishMatches('small-shell',owned).map(x=>x.u),[2,3,6]);
assert.deepEqual(wishMatches('castle',owned).map(x=>x.u),[5]);
assert.deepEqual(wishMatches('pristine',owned).map(x=>x.u),[2]);
assert.deepEqual(wishMatches('tea',owned),[]);
for(let i=0;i<50;i++){const w=chooseWish(owned,rng(i));assert.ok(wishMatches(w,owned).length>0,'offered wish '+w+' can be granted')}
assert.equal(chooseWish([],rng(1)),null);
assert.equal(chooseWish([{u:1,id:'oyster',from:'wreck',q:1}],rng(1),['wreck','oldest','small-shell'])!==null,true);
for(const w of WISHES)assert.ok(ITEMS.some(i=>{const x={id:i.id,from:i.areas[0],q:2};return w.test(x,{owned:[x,{...x}]})}),w.id+' matches something');
console.log('goals ok');
// dive layouts: repeatable, solvable (grapes for the crab, a key or an eel for the chest), nothing stacked
import {layout,dailyTide,floorY,W,H,SIGNATURE} from '../layout.mjs';
for(const a of AREAS)for(let n=0;n<60;n++){
  const L=layout(a.id,'day:'+n,{tide:dailyTide('2026-01-'+(n%28+1)),dailyOpen:n%2===0}),L2=layout(a.id,'day:'+n,{tide:dailyTide('2026-01-'+(n%28+1)),dailyOpen:n%2===0});
  assert.deepEqual(L,L2,'same seed, same dive');
  assert.ok(L.spots.length>=14);
  for(const s of L.spots){if(s.decoy){assert.equal(s.item,null);continue}assert.ok(ITEM[s.item].areas.includes(a.id),s.item+' belongs in '+a.id);assert.ok(s.x>60&&s.x<W-60&&s.y<floorY(a.id,s.x)&&s.y>0)}
  if(L.spots.some(s=>s.type==='crab'))assert.ok(L.tokens.some(t=>t.kind==='grapes'));
  if(L.spots.some(s=>s.type==='chest'))assert.ok(L.tokens.some(t=>t.kind==='key')||L.creatures.some(c=>c.who==='moss'));
  if(SIGNATURE[a.id])assert.ok(L.spots.filter(s=>s.type===SIGNATURE[a.id]&&!s.decoy).length>=5,a.id+' has its signature finds');
  if(a.id==='harbour')assert.ok(L.tokens.some(t=>t.kind==='bell'));if(a.id==='grotto')assert.ok(L.creatures.some(c=>c.who==='glim'));
  const xs=[...L.spots,...L.tokens,...L.creatures.filter(c=>!['brine','pip','mellow','glim'].includes(c.who))].map(s=>s.x).sort((p,q)=>p-q);
  for(let i=1;i<xs.length;i++)assert.ok(xs[i]-xs[i-1]>=40,a.id+' '+n+': things '+(xs[i]-xs[i-1])+'px apart');
  assert.equal(L.drops.length,n%2===0?4:3);if(n%2===0)assert.ok(L.drops[0].daily);
}
const T1=layout('reef','x',{tutorial:true});assert.deepEqual(T1.spots.slice(0,3).map(s=>s.type+':'+s.item),['open:scallop-coral','buried:cockle','clam:pearl-white']);
assert.deepEqual(dailyTide('2026-03-03'),dailyTide('2026-03-03'));assert.ok(ITEM[dailyTide('2026-03-04').item]);
console.log('layout ok');
// ── round 2: bigger catalog, new areas, sets, bonuses, shelves ──
import {SHELF,BONUS,ROOMS,TOTAL} from '../goals.mjs';
import {TYPES} from '../layout.mjs';
assert.ok(TOTAL>=150,'about double the catalog');assert.equal(AREAS.length,9);assert.ok(SETS.length>=21);
assert.deepEqual(AREAS.map(a=>a.id),['reef','pools','kelp','meadow','wreck','harbour','castle','grotto','trench']);
for(let i=1;i<AREAS.length;i++){assert.ok(AREAS[i].need>AREAS[i-1].need,'thresholds rise');assert.ok(TYPES[AREAS[i].id])}
// an area can always be opened using only finds from the areas before it
for(let i=1;i<AREAS.length;i++){const before=new Set(AREAS.slice(0,i).map(a=>a.id));assert.ok(ITEMS.filter(x=>x.areas.some(a=>before.has(a))).length>=AREAS[i].need+12,AREAS[i].id+' is reachable with room to spare')}
for(const id of ['pools','meadow','harbour','grotto'])assert.ok(ITEMS.filter(i=>i.areas[0]===id).length>=10,id+' has finds of its own');
for(const i of ITEMS)if(['shell','curio','pearl'].includes(i.fam)&&i.fact)assert.ok(i.fact.length>30&&i.fact.endsWith('.'),i.id+' fact reads as a sentence');
assert.equal(ROOMS.length,2);assert.ok(SHELVES.filter(s=>s.room===1).length>=4);
assert.ok(fits('pawn','board')&&!fits('horn','board')&&fits('horn','net')&&!fits('pawn','net')&&fits('chain','pegs')&&fits('jingle','drawer')&&!fits('conch','drawer')&&fits('sceptre','sill')&&fits('sceptre','plinth'));
b=shelfBonuses('board',['pawn','rook','knight','bishop','queen'].map(x=>it(x,'castle')));
assert.ok(['set','family','origin','steps'].every(k=>ids(b).includes(k)),'chess set, small to tall');
b=shelfBonuses('ledge',[it('cockle'),it('glass-green'),it('fork'),it('goblet'),it('ammonite')]);
assert.ok(ids(b).includes('ages')&&ids(b).includes('variety'),'youngest to oldest, five families');
assert.ok(!ids(shelfBonuses('ledge',[it('cockle'),it('limpet'),it('fork'),it('goblet'),it('ammonite')])).includes('variety'));
assert.ok(!ids(shelfBonuses('ledge',[it('fork'),it('cockle'),it('glass-green'),it('goblet'),it('ammonite')])).includes('ages'));
assert.ok(ids(shelfBonuses('ledge',[1,2,3,4,5].map(()=>it('cockle','reef',2)))).includes('best'));
assert.ok(!ids(shelfBonuses('ledge',[it('cockle','reef',2),it('cockle','reef',2),it('cockle','reef',1),it('cockle','reef',2),it('cockle','reef',2)])).includes('best'));
assert.deepEqual(ids(shelfBonuses('ledge',[it('whelk'),it('whelk-left'),null,null,null])),['friends','set']);
for(const k of ['ages','variety','best'])assert.ok(BONUS[k].points>0);
const mk=(list,from='harbour')=>list.map((id,i)=>({u:i+1,id,from,q:1}));
t=tidy({ledge:[1,2,3,4,5]},mk(['plate','fork','knife','spoon','tankard']));assert.ok(GOAL.place.test(t));
t=tidy({ledge:[1,2,3,null,null]},mk(['sextant','dividers','chart-case']));assert.ok(GOAL.chart.test(t)&&!GOAL.place.test(t));
t=tidy({board:[1,2,3,4,5]},mk(['pawn','rook','knight','bishop','queen'],'castle'));assert.ok(GOAL.chess.test(t)&&GOAL['chess-board'].test(t)&&GOAL.castle.test(t));
t=tidy({cubby:[1,2,null,null,null]},mk(['whelk-left','whelk']));assert.ok(GOAL.handed.test(t));
t=tidy({cubby:[1,null,2,null,null]},mk(['whelk-left','whelk']));assert.ok(!GOAL.handed.test(t));
t=tidy({cubby:[1,2,3,4,5]},mk(['periwinkle','turban','sundial','whelk','murex'].sort((p,q)=>ITEM[p].size-ITEM[q].size),'reef'));assert.ok(GOAL['spiral-steps'].test(t));
t=tidy({drawer:[1,2,3,4,5,6,7,8]},mk(['jingle','coquina','chiton','pearl-seed','crinoid','amber','cockle','limpet'],'pools'));assert.ok(GOAL.drawer.test(t)&&GOAL.pools.test(t));
t=tidy({cubby:[1,2,3,4,5]},mk(['trilobite','belemnite','crinoid','amber','shark-tooth'],'grotto'));assert.ok(GOAL.fossils.test(t)&&GOAL.grotto.test(t));
assert.ok(!chooseGoals([],[],['ledge','cubby'],['reef'],rng(3)).some(id=>GOAL[id].area||GOAL[id].needs));
const own2=[{u:1,id:'whelk-left',from:'meadow',q:1},{u:2,id:'pumice',from:'harbour',q:1},{u:3,id:'pawn',from:'castle',q:1},{u:4,id:'lens',from:'harbour',q:1},{u:5,id:'keyhole',from:'pools',q:1},{u:6,id:'trilobite',from:'grotto',q:1}];
assert.deepEqual(wishMatches('lefty',own2).map(x=>x.u),[1]);assert.deepEqual(wishMatches('float',own2).map(x=>x.u),[2]);assert.deepEqual(wishMatches('chess',own2).map(x=>x.u),[3]);
assert.deepEqual(wishMatches('light',own2).map(x=>x.u),[4]);assert.deepEqual(wishMatches('hole',own2).map(x=>x.u),[5]);assert.deepEqual(wishMatches('fossil',own2).map(x=>x.u),[6]);assert.deepEqual(wishMatches('harbour',own2).map(x=>x.u),[2,4]);
console.log('round 2 ok');
