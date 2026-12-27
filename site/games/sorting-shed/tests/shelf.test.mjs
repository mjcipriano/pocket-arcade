// node tests/shelf.test.mjs   Every dealt puzzle is solvable, and the reported par really solves it.
import assert from 'node:assert/strict';
import {deal,solve,solved,canMove,move,hint} from '../shelf.mjs';
const shapes=[{kinds:2,cap:3,minMoves:3},{kinds:3,cap:3,minMoves:5},{kinds:3,cap:4,minMoves:7},{kinds:4,cap:3,minMoves:8},{kinds:4,cap:4,minMoves:10}];
let worst=0;
for(const shape of shapes){
 const pars=[],t=Date.now();
 for(let n=1;n<=40;n++){
  const d=deal('shelf:'+n,shape);let s=d.state;
  assert.equal(s.length,shape.kinds+1,'one spare shelf');
  assert.equal(s.flat().length,shape.kinds*shape.cap);
  for(const [a,b] of d.solution){assert.ok(canMove(s,a,b,d.cap),'solution uses legal moves');s=move(s,a,b)}
  assert.ok(solved(s,d.cap),'solution reaches a tidy shelf');
  assert.equal(d.solution.length,d.par);assert.ok(d.par>=shape.minMoves);
  assert.deepEqual(deal('shelf:'+n,shape).state,d.state,'same seed, same deal');
  // The hint always makes progress: following hints solves it in exactly par moves.
  let h=d.state,steps=0;while(!solved(h,d.cap)){const m=hint(h,d.cap);assert.ok(m);h=move(h,m[0],m[1]);steps++;assert.ok(steps<=d.par)}
  assert.equal(steps,d.par);pars.push(d.par);
 }
 const ms=Date.now()-t;worst=Math.max(worst,ms/40);
 console.log(JSON.stringify(shape),'par min/avg/max',Math.min(...pars),(pars.reduce((a,b)=>a+b)/pars.length).toFixed(1),Math.max(...pars),'·',(ms/40).toFixed(0)+' ms per deal incl. hints');
}
assert.equal(solve([[0,1],[1,0],[]],2).length,3);
assert.equal(solve([[0,1,0],[1,0,1]],3),null,'no spare shelf: unsolvable');
console.log('shelf ok');
