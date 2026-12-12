import {sectorEvent,phenomena} from './sector.mjs';
import {startRelay} from './relay.mjs';
import {career,sectorOf,allyLevel} from './career.mjs';
export const species=['Oracle','Warden','Salvager'];
export const names=['Oracle','Warden','Salvager','Moon','Crystal','Beacon','Wild','Portal'];
export const pays=[[5,12,40],[4,9,30],[3,7,22],[2,5,14],[2,4,12],[1,3,10]];
// Ally bonuses improve with bond level (1–5).
export const oraclePool=level=>level>=4?[2,3,5,8]:level>=2?[2,3,5,5]:[2,3,5];
export const oracleSpins=level=>4+(level>=3);
export const wardenSpins=level=>3+(level>=5);
export const wardenStart=level=>level>=3?[7]:[];
export const podPool=level=>[1,2,2,3,4].map(v=>v+Math.floor((level-1)/2));
export function allyPerk(alien,level){
  if(alien==='Oracle')return oracleSpins(level)+' free spins with '+oraclePool(level)[0]+'–'+oraclePool(level).at(-1)+'× line wins';
  if(alien==='Warden')return wardenSpins(level)+' free spins with stacking wilds'+(wardenStart(level).length?' · starts with '+wardenStart(level).length:'');
  return 'Pick a pod worth '+podPool(level)[0]+'–'+podPool(level).at(-1)+'× your bet';
}
export const lines=[[0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2]];
export const bets=[5,10,25,50];
const bag=[0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,3,4,4,4,4,4,5,5,5,5,5,6,7];
export const pick=(items,rng=Math.random)=>items[Math.floor(rng()*items.length)];
export function newGame(){
  return {credits:1000,bet:10,charge:0,free:0,mode:'',locked:[],bonus:false,pods:null,vault:250,best:0,last:0,
    board:Array.from({length:5},(_,c)=>Array.from({length:3},(_,r)=>(c+r*2)%6)),hits:[],message:'Five reels online. Ready to spin.'};
}
export function score(board,bet,factor=1){
  const hits=[];
  for(const [index,line] of lines.entries()){
    const symbols=line.map((row,col)=>board[col][row]);
    const id=symbols.find(s=>s!==6) ?? 0;
    if(id>=6) continue;
    let count=0;
    for(const symbol of symbols){if(symbol!==id && symbol!==6) break;count++;}
    if(count>=3) hits.push({line:index,count,amount:pays[id][count-3]*bet/5*factor});
  }
  return hits;
}
export function spin(s,rng=Math.random){
  if(s.relay || s.bonus || s.pods || (!s.free && s.credits<s.bet)) return false;
  const free=s.free>0, mode=free?s.mode:'', log=career(s), sector=sectorOf(s);
  if(free) s.free--; else {s.credits-=s.bet;s.vault+=Math.ceil(s.bet/5*(sector>=3?1.5:1));s.flight.spins++;log.spins++;log.wagered+=s.bet;}
  s.board=Array.from({length:5},()=>Array.from({length:3},()=>pick(bag,rng)));
  if(mode==='Warden'){
    for(const pos of s.locked) s.board[Math.floor(pos/3)][pos%3]=6;
    const empty=Array.from({length:15},(_,i)=>i).filter(i=>!s.locked.includes(i));
    const pos=pick(empty,rng);
    s.locked.push(pos);s.board[Math.floor(pos/3)][pos%3]=6;
  }
  const factor=mode==='Oracle'?pick(oraclePool(allyLevel(s,'Oracle')),rng):1;
  const original=s.board.map(reel=>[...reel]);
  s.event=free?null:sectorEvent(s,rng);
  s.beforeEvent=s.event?original:null;
  s.hits=score(s.board,s.bet,factor*(s.event?.factor??1));
  s.last=s.hits.reduce((sum,h)=>sum+h.amount,s.event?.credits??0);
  const portals=s.board.flat().filter(id=>id===7).length;
  const jackpot=portals>=4;
  if(jackpot){s.last+=s.vault;s.vault=250;log.vaults++;}
  if(s.event)log.events[s.event.kind]=true;
  // Portals and the contact meter resolve once, on the initial landing.
  // Bonus flights retain their own board rules, including Warden's locked wilds.
  s.drops=[];
  if(!free){
    let board=s.board,hits=s.hits;
    for(let level=2;hits.length && level<=(sector>=2?4:3);level++){
      const removed=new Set();
      for(const hit of hits)for(let c=0;c<hit.count;c++)removed.add(c*3+lines[hit.line][c]);
      board=board.map((col,c)=>{
        const kept=col.filter((_,r)=>!removed.has(c*3+r));
        const fresh=Array.from({length:3-kept.length},()=>Math.floor(rng()*6));
        return [...fresh,...kept];
      });
      hits=score(board,s.bet,level*(s.event?.factor??1));
      const amount=hits.reduce((sum,h)=>sum+h.amount,0);
      s.drops.push({board,hits,removed:[...removed],level,amount});
      if(amount)log.chain=Math.max(log.chain,level);
      s.last+=amount;
    }
    if(s.sectorStep%9===3)s.relay=startRelay(s.bet);
  }
  s.credits+=s.last;s.best=Math.max(s.best,s.last);
  log.won+=s.last;log.bestWin=Math.max(log.bestWin,s.last);log.ratio=Math.max(log.ratio,s.last/s.bet);s.flight.peak=Math.max(s.flight.peak,s.credits);
  if(!free){s.charge++;if(portals>=3 || s.charge>=8){s.charge=0;s.bonus=true;}}
  const chainWin=s.drops.reduce((sum,drop)=>sum+drop.amount,0);
  const details=s.hits.map(h=>'L'+(h.line+1)+' +'+h.amount).join(' · ');
  s.message=[s.event?phenomena[s.event.kind].name:'',jackpot?'Vault opened!':'',mode==='Oracle'?'Oracle ×'+factor:'',s.last?'Won '+s.last+' credits':'No line win',details,chainWin?'Gravity chain +'+chainWin:''].filter(Boolean).join(' · ');
  if(!s.free){s.mode='';s.locked=[];}
  return true;
}
export function contact(s,alien,rng=Math.random){
  if(!s.bonus || !species.includes(alien)) return;
  s.bonus=false;s.mode=alien;
  career(s).allies[alien]++;
  const level=allyLevel(s,alien);
  if(alien==='Salvager'){
    const pool=podPool(level);s.pods=[];
    while(s.pods.length<3){const i=Math.floor(rng()*pool.length);s.pods.push(pool.splice(i,1)[0]);}
    s.message='Pick one salvage pod.';
  } else {
    s.free=alien==='Oracle'?oracleSpins(level):wardenSpins(level);s.locked=alien==='Warden'?wardenStart(level):[];s.message=alien+' online · '+s.free+' free spins';
  }
}
export function openPod(s,i){
  if(!s.pods || !Number.isInteger(i) || i<0 || i>=3) return;
  const factor=s.pods[i],log=career(s);s.last=s.bet*factor;s.credits+=s.last;s.best=Math.max(s.best,s.last);
  log.won+=s.last;log.bestWin=Math.max(log.bestWin,s.last);s.flight.peak=Math.max(s.flight.peak,s.credits);
  s.message='Salvage pod ×'+factor+' · Won '+s.last+' credits';s.pods=null;s.mode='';s.hits=[];
}
