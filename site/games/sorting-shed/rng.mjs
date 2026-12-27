// Small seeded random helpers so every generated puzzle can be rebuilt from its seed.
export const hash=str=>Array.from(String(str)).reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619)>>>0,2166136261);
export function rng(seed){
 let a=(typeof seed==='number'?seed:hash(seed))>>>0||1;
 return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296};
}
export const pick=(list,r)=>list[Math.floor(r()*list.length)];
export function shuffle(list,r){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export const sample=(list,n,r)=>shuffle(list,r).slice(0,n);
