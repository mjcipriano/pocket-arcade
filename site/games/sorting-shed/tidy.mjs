// Tidy Three: pots are piled in stacks and only the top pot of a stack can be taken.
// A taken pot waits on a small rack; three pots of the same category on the rack clear away.
// Deals are checked by search, so there is always a way through that never overfills the rack.
import {rng,shuffle} from './rng.mjs';

// stacks: arrays of category indices, last = top. Returns an order of stack indices that clears everything, or null.
// `onRack` lists categories already waiting on the rack (for hints mid-game).
export function solve(stacks,rackSize,onRack=[]){
 const kinds=Math.max(-1,...stacks.flat(),...onRack)+1,memo=new Set(),path=[];
 const heights=stacks.map(s=>s.length),rack=Array(kinds).fill(0);let held=onRack.length;for(const c of onRack)rack[c]++;
 function go(){
  if(heights.every(h=>h===0))return held===0;
  const k=heights.join(',')+'/'+rack.join('');if(memo.has(k))return false;memo.add(k);
  for(let i=0;i<stacks.length;i++){
   if(!heights[i])continue;const c=stacks[i][heights[i]-1];
   const clears=rack[c]===2;
   if(!clears&&held+1>rackSize)continue;
   heights[i]--;if(clears){rack[c]=0;held-=2}else{rack[c]++;held++}
   path.push(i);
   // A full rack with nothing clearing is a dead end.
   if(held<rackSize||heights.every(h=>h===0)){if(go())return true}
   path.pop();heights[i]++;if(clears){rack[c]=2;held+=2}else{rack[c]--;held--}
  }
  return false;
 }
 return go()?[...path]:null;
}
export function deal(seed,{kinds=3,sets=2,stacks=5,rack=5}={}){
 for(let attempt=0;attempt<300;attempt++){
  const r=rng(seed+':'+attempt),pots=shuffle(Array.from({length:kinds*sets*3},(_,i)=>i%kinds),r);
  const piles=Array.from({length:stacks},()=>[]);pots.forEach((p,i)=>piles[i%stacks].push(p));
  const order=solve(piles,rack);
  // Skip deals that clear themselves no matter what you pick.
  if(order&&solve(piles,3)===null)return {stacks:piles,rack,solution:order,attempt};
 }
 throw Error('No solvable deal found for '+seed);
}
