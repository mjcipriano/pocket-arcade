// node tests/tidy.test.mjs   Every Tidy Three deal can be cleared without overfilling the rack.
import assert from 'node:assert/strict';
import {deal,solve} from '../tidy.mjs';
for(const shape of [{kinds:3,sets:2,stacks:5,rack:5},{kinds:4,sets:2,stacks:6,rack:5},{kinds:4,sets:3,stacks:7,rack:5},{kinds:5,sets:2,stacks:7,rack:5}]){
 for(let n=1;n<=40;n++){
  const d=deal('tidy:'+n,shape),heights=d.stacks.map(s=>s.length),rack=[];
  assert.equal(d.stacks.flat().length,shape.kinds*shape.sets*3);
  for(const i of d.solution){
   assert.ok(heights[i]>0);const c=d.stacks[i][--heights[i]];rack.push(c);
   if(rack.filter(x=>x===c).length===3)for(let k=0;k<3;k++)rack.splice(rack.indexOf(c),1);
   assert.ok(rack.length<shape.rack||heights.every(h=>!h),'rack never jams');
  }
  assert.equal(rack.length,0);assert.ok(heights.every(h=>h===0));
  assert.deepEqual(deal('tidy:'+n,shape).stacks,d.stacks);
 }
 console.log(JSON.stringify(shape),'ok');
}
assert.equal(solve([[0,1,2],[0,1,2],[0,1,2]],2),null);
console.log('tidy ok');
