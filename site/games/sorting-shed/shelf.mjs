// Shelf Shuffle: pots sit in rows on shelves and only the end pot of a shelf can move.
// A pot may go onto an empty shelf or next to a pot of the same category, if there is room.
// The puzzle is solved when every shelf is empty or full of one category.
// State: array of shelves, each an array of category indices, first = back of the shelf, last = the movable end.
import {rng,shuffle} from './rng.mjs';

export const canMove=(state,from,to,cap)=>from!==to&&state[from].length>0&&state[to].length<cap&&(state[to].length===0||state[to].at(-1)===state[from].at(-1));
export const solved=(state,cap)=>state.every(s=>s.length===0||(s.length===cap&&s.every(x=>x===s[0])));
export function move(state,from,to){const next=state.map(s=>[...s]);next[to].push(next[from].pop());return next}
const key=state=>state.map(s=>s.join('')).sort().join('|');
const settled=(s,cap)=>s.length===cap&&s.every(x=>x===s[0]);
// Breadth-first search for the fewest moves. Returns the list of [from,to] moves, or null if there is
// no solution within `limit` positions.
export function solve(start,cap,limit=250000){
 if(solved(start,cap))return [];
 const seen=new Set([key(start)]);let frontier=[{state:start,path:null}],count=1;
 const unwind=n=>{const out=[];for(let p=n;p;p=p.prev)out.push(p.move);return out.reverse()};
 while(frontier.length){
  const next=[];
  for(const node of frontier){
   const st=node.state;
   for(let i=0;i<st.length;i++){
    if(!st[i].length||settled(st[i],cap))continue;
    const single=st[i].every(x=>x===st[i][0]);let usedEmpty=false;
    for(let j=0;j<st.length;j++){
     if(!canMove(st,i,j,cap))continue;
     if(!st[j].length){if(usedEmpty||single)continue;usedEmpty=true} // empty shelves are interchangeable; moving a pure shelf to one changes nothing
     const state=move(st,i,j),k=key(state);if(seen.has(k))continue;
     const path={move:[i,j],prev:node.path};
     if(solved(state,cap))return unwind(path);
     seen.add(k);next.push({state,path});if(++count>limit)return null;
    }
   }
  }
  frontier=next;
 }
 return null;
}
// A legal next move toward the solution from any position (for the hint button).
export const hint=(state,cap)=>{const path=solve(state,cap,120000);return path&&path.length?path[0]:null};
// Deal a puzzle: `kinds` categories, `cap` pots of each, `kinds`+`spare` shelves. Re-deals from the
// seed until the solver proves it solvable in at least `minMoves`.
export function deal(seed,{kinds=3,cap=4,spare=1,minMoves=6}={}){
 for(let attempt=0;attempt<400;attempt++){
  const r=rng(seed+':'+attempt),pots=shuffle(Array.from({length:kinds*cap},(_,i)=>i%kinds),r);
  const state=Array.from({length:kinds+spare},(_,i)=>i<kinds?pots.slice(i*cap,i*cap+cap):[]);
  if(state.some(s=>settled(s,cap)))continue;
  const path=solve(state,cap);
  if(path&&path.length>=minMoves)return {state,cap,par:path.length,solution:path,attempt};
 }
 throw Error('No solvable deal found for '+seed);
}
