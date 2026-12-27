// Small seeded random helpers so dive layouts and the daily tide are repeatable.
export function hash(text){let h=2166136261;for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
export function rng(seed){
  let a=typeof seed==='string'?hash(seed):seed>>>0;
  const next=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  next.int=(lo,hi)=>lo+Math.floor(next()*(hi-lo+1));
  next.range=(lo,hi)=>lo+next()*(hi-lo);
  next.pick=list=>list[Math.floor(next()*list.length)];
  next.chance=p=>next()<p;
  next.shuffle=list=>{const out=[...list];for(let i=out.length-1;i>0;i--){const j=Math.floor(next()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out};
  next.weighted=(list,weight)=>{let total=0;for(const x of list)total+=weight(x);let r=next()*total;for(const x of list){r-=weight(x);if(r<=0)return x}return list[list.length-1]};
  return next;
}
export function dayKey(date=new Date()){return date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0')}
