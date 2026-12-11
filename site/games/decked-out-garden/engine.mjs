import {role,layer,mix,seedOf,nurseryTier} from '../acquire-all-the-plants/rules.mjs';
import {profile} from '../acquire-all-the-plants/husbandry.mjs';
export const modes=[
 ['Nursery Contracts','Complete three commissions and draft between clients.'],
 ['Garden League','Contest three beds against a rival. Win two ribbons.'],
 ['Festival Circuit','Build a traveling deck across three branching festival stops.'],
 ['Conservatory Challenges','Protect two planted benches through four waves.'],
 ['Daily Seed Draft','Draft a loaner deck from today’s seeded card pool.'],
 ['Study Table','Practice a competition skill to earn cards.']
];
export const subjects=['Floriculture','Nursery','Forestry','Propagation','Tools','Plant health'];
export const specials=[
 ['lens','Hand Lens','Tools','Tool','Reveal a case clue and draw a card. Returns next round.'],
 ['tray','Propagation Tray','Propagation','Tool','Copy an eligible plant from this bed into your hand. Returns after two rounds.'],
 ['shears','Pruning Shears','Tools','Tool','Tend an occupied bed for +1 care and remove one stress. Returns next round.'],
 ['cloth','Shade Cloth','Nursery','Technique','Give this bed filtered light and protect against the next wave.'],
 ['mulch','Mulch Ring','Forestry','Technique','Protect the bed and remove one stress.'],
 ['drain','Improve Drainage','Plant health','Technique','Remove two stress and add one care to a planted bed.'],
 ['wire','Floral Wire','Floriculture','Technique','Support an occupied display for +2 care.'],
 ['divide','Division','Propagation','Technique','Put a temporary copy of an eligible herbaceous perennial in hand.'],
 ['scout','Scout the Bench','Plant health','Technique','Reveal the case clue and draw two cards.'],
 ['stake','Support Stake','Nursery','Technique','Add one care and protect a planted bed.'],
 ['mildew','Powdery Mildew','Plant health','Case','A white powdery coating spreads over the leaf.'],
 ['aphids','Aphid Colony','Plant health','Case','Soft-bodied insects cluster on new growth beside sticky honeydew.'],
 ['wet','Waterlogged Roots','Plant health','Case','Leaves wilt while the pot stays heavy and the root zone remains saturated.'],
 ['mites','Spider Mites','Plant health','Case','Fine stippling appears on leaves with delicate webbing underneath.'],
 ['rust','Rust','Plant health','Case','Raised orange-brown pustules release dusty spores.'],
 ['scorch','Leaf Scorch','Plant health','Case','Exposed margins turn dry and brown after hot, windy weather.']
];
export const extra=new Map(specials.map(([id,n,pack,type,clue])=>[id,{id,n,pack,type,clue}]));
export const boards=[
 {name:'Woodland entrance',beds:['Canopy','Middle','Front'],sites:['Open air','Part shade','Low water'],kind:'Landscape'},
 {name:'Florist’s showcase',beds:['Line','Focal','Filler'],sites:['Full sun','Showy flowers','Fine texture'],kind:'Floral'},
 {name:'Forest restoration',beds:['Canopy','Conifer','Understory'],sites:['Forestry','Low water','Part shade'],kind:'Forest'}
];
export const rivals=['Iris Bell · floral designer','Rowan Vale · woodland grower','Kit Moss · nursery propagator'];
export function random(r){r.seed=(Math.imul(r.seed,1664525)+1013904223)>>>0;return r.seed/4294967296}
const shuffled=(r,arr)=>mix(arr,()=>random(r));
export function fresh(){return {version:1,xp:0,owned:{},deck:[],recipes:{},ribbons:[],daily:{},missed:[],level:0,settings:{lists:[],custom:[],packs:[...subjects],difficulty:'Standard',strict:true,sound:false},run:null}}
export function allowed(s,db,sets){
 const cfg=s.settings,selected=sets.filter(a=>cfg.lists.includes(a.id)).flatMap(a=>a.ids);
 if(cfg.lists.includes('personal'))selected.push(...cfg.custom);
 const ids=new Set(selected);
 const plantPacks=cfg.packs.filter(n=>['Floriculture','Nursery','Forestry'].includes(n));
 if(!plantPacks.length)return [];
 return db.filter(p=>(!cfg.lists.length||ids.has(p.id))&&p.ref.some(x=>cfg.packs.includes(({F:'Floriculture',N:'Nursery',T:'Forestry'})[x[0]])||(!['F','N','T'].includes(x[0])&&plantPacks.length===3)));
}
export function availableTools(s){return specials.filter(x=>x[3]!=='Case'&&s.settings.packs.includes(x[2])).map(x=>x[0])}
export function starter(s,pool){
 if(!pool.length)return [];
 const favored=['F164','F160','N120','F168','N103','N114','F188','F162'];
 const order=[...new Set([...favored.filter(id=>pool.some(p=>p.id===id)),...pool.map(p=>p.id)])];
 const tools=availableTools(s).slice(0,4),out=tools.slice();
 while(out.length<12)out.push(order[(out.length-tools.length)%Math.min(order.length,8)]);
 return out;
}
export function build(s,pool){
 const playable=new Set([...pool.map(p=>p.id),...availableTools(s),...specials.filter(x=>x[3]==='Case'&&s.settings.packs.includes(x[2])).map(x=>x[0])]);
 const selected=s.deck.filter(id=>playable.has(id)).slice(0,12);
 const loan=starter(s,pool);while(selected.length<12&&loan.length)selected.push(loan[selected.length%loan.length]);
 return selected;
}
export function trait(p){
 if(!p||extra.has(p.id))return '';
 const h=profile(p);return [layer(p),role(p),h.light==='filtered'?'Filtered light':h.light==='sun'?'Full sun':'Mixed light',...(h.dry?['Low water']:[])].join(' · ');
}
const division=p=>['Hosta','Astilbe','Hemerocallis','Iris','Hylotelephium','Rudbeckia','Echinacea','Brunnera'].includes(p.s.split(' ')[0]);
function suits(p,site){
 const h=profile(p);
 return site==='Part shade'?h.light==='filtered':site==='Low water'?h.dry:site==='Full sun'?h.light==='sun':site==='Open air'?h.tags.includes('Outdoors'):site==='Forestry'?p.ref.some(ref=>ref.startsWith('T')):site==='Fine texture'?['spray','cloud','fern','grass'].includes(p.form):site==='Showy flowers'?h.tags.includes(site):false;
}
function bed(){return {plants:[],care:0,stress:0,guard:false,shade:false}}
export function score(b,goal,db,site){
 const ps=b.plants.map(id=>db.get(id));
 const fit=ps.some(p=>role(p)===goal||layer(p)===goal||(goal==='Conifer'&&p.form==='conifer')||(goal==='Understory'&&layer(p)!=='Canopy'));
 const combo=ps.some((p,i)=>profile(p).light==='filtered'&&(b.shade||ps.some((q,j)=>i!==j&&layer(q)==='Canopy')));
 const diversity=new Set(ps.map(p=>p.id)).size>1;
 const rows=[['Specimens',ps.length],['Brief fit',fit?2:0],['Site match',ps.some(p=>suits(p,site))?1:0],['Layered shade',combo?2:0],['Variety',diversity?1:0],['Care',ps.length?Math.min(3,b.care):0],['Stress',-b.stress]];
 return {rows,total:Math.max(0,rows.reduce((n,x)=>n+x[1],0))};
}
function draw(r){
 if(!r.draw.length){r.draw=shuffled(r,r.discard);r.discard=[]}
 if(r.draw.length)r.hand.push(r.draw.pop());
}
function forecast(r){
 const open=[0,1,2].filter(i=>r.foe[i].plants.length<3);
 const preferred=[1,0,2][r.ref],dest=versus(r)&&random(r)<.55&&open.includes(preferred)?preferred:shuffled(r,open)[0];
 r.target=dest??Math.floor(random(r)*3);r.caseId=['mildew','wet','mites','aphids','rust','scorch'][Math.floor(random(r)*6)];r.clue=false}
export function begin(r,board,db,pool){
 r.board=board;r.phase='match';r.round=1;r.actions=2;r.beds=Array.from({length:3},bed);r.foe=Array.from({length:3},bed);r.hand=[];r.draw=shuffled(r,r.deck);r.discard=[];r.cool=[];r.expert=false;r.selected=null;r.log='Choose a card, then a bed.';r.question=null;
 for(let i=0;i<4;i++)draw(r);
 if(!r.hand.some(id=>db.has(id))){const i=r.draw.findIndex(id=>db.has(id));if(i>=0)[r.hand[0],r.draw[i]]=[r.draw[i],r.hand[0]]}
 r.rivalPile=shuffled(r,pool.map(p=>p.id)).slice(0,12);forecast(r);
}
export function newRun(s,mode,pool,date,seed=Date.now()){
 const daily=mode===4,settings=s.settings;
 const r={mode,step:1,wins:0,ref:s.level%3,difficulty:settings.difficulty,seed:daily?seedOf([date,settings.difficulty,...pool.map(p=>p.id),...settings.packs].join('/')):seed>>>0,deck:daily?[]:build(s,pool),phase:daily?'draft':'setup',date,reward:[],history:[],boss:s.level%2};
 r.dailyKey=date+'-'+r.seed;if(daily)r.ref=r.seed%3;
 return r;
}
export function options(r,pool,tools,n=3){
 const candidates=shuffled(r,pool.map(p=>p.id)).sort((a,b)=>Number(nurseryTier({id:a})===2)-Number(nurseryTier({id:b})===2));
 const bucket=random(r)<.24?shuffled(r,pool.filter(p=>nurseryTier(p)>0).map(p=>p.id)):candidates;
 return [...new Set([bucket[0],shuffled(r,candidates)[0],shuffled(r,tools)[0],...shuffled(r,candidates),...tools].filter(Boolean))].slice(0,n);
}
export function canPlay(r,id,i,db){
 if(r.phase!=='match'||r.question||r.actions<=0||!r.hand.includes(id))return false;
 const b=r.beds[i];if(!b)return false;if(db.has(id))return b.plants.length<3;
 if(id==='tray'||id==='divide')return b.plants.some(x=>id==='tray'?profile(db.get(x)).kinds.includes('Cutting'):division(db.get(x)));
 return ['lens','scout','cloth','mulch'].includes(id)||b.plants.length>0;
}
export function play(r,index,i,db){
 const id=r.hand[index];if(!canPlay(r,id,i,db))return false;
 const b=r.beds[i];r.hand.splice(index,1);r.actions--;r.selected=null;
 if(db.has(id)){b.plants.push(id);r.log=db.get(id).n+' established.';return true}
 if(['lens','scout'].includes(id)){r.clue=true;draw(r);if(id==='scout')draw(r)}
 else if(['tray','divide'].includes(id)){r.hand.push(b.plants.find(x=>id==='tray'?profile(db.get(x)).kinds.includes('Cutting'):division(db.get(x))))}
 else if(['cloth','mulch','stake'].includes(id)){b.guard=true;if(id==='cloth')b.shade=true;if(id==='mulch')b.stress=Math.max(0,b.stress-1);if(id==='stake')b.care++}
 else {b.care+=id==='wire'?2:1;b.stress=Math.max(0,b.stress-(id==='drain'?2:1));if(extra.get(id)?.type==='Case'&&id===r.caseId){r.actions++;r.clue=true}}
 if(extra.get(id)?.type==='Tool')r.cool.push({id,round:r.round+(id==='tray'?2:1)});else r.discard.push(id);
 r.log=extra.get(id).n+' used at '+boards[r.board].beds[i]+'.';return true;
}
export const versus=r=>[1,2,4].includes(r.mode);
export function tally(r,db){
 return r.beds.map((b,i)=>{const goal=boards[r.board].beds[i],own=score(b,goal,db,boards[r.board].sites[i]),target=versus(r)?score(r.foe[i],goal,db,boards[r.board].sites[i]).total:(r.mode===3?2:3)+(r.difficulty==='Advanced'?1:0)+(r.master?1:0);return {goal,...own,target,won:versus(r)?own.total>target:own.total>=target}});
}
export function endRound(r,db){
 if(r.phase!=='match'||r.question)return;
 const i=r.target,b=r.beds[i],goal=boards[r.board].beds[i],foe=r.foe[i];
 if(versus(r)&&foe.plants.length<3){
  const intent=id=>{const p=db.get(id);return score({...foe,plants:[...foe.plants,id]},goal,db,boards[r.board].sites[i]).total+(r.ref===0&&role(p)==='Focal'||r.ref===1&&layer(p)==='Canopy'||r.ref===2&&profile(p).kinds.includes('Cutting')?1:0)};
  const cards=r.rivalPile.slice(0,r.difficulty==='Advanced'?8:r.difficulty==='Middle school'?1:4).sort((a,b)=>intent(b)-intent(a));
  if(cards.length){foe.plants.push(cards[0]);r.rivalPile.splice(r.rivalPile.indexOf(cards[0]),1)}
 }
 const susceptible=b.plants.some(id=>r.boss?!profile(db.get(id)).dry:profile(db.get(id)).tender);
 const loss=r.mode===3&&susceptible?2:1;
 if(b.plants.length&&!b.guard&&r.actions===0)b.stress+=loss;
 r.log=r.actions>0?'Reserved action sheltered the threatened bed.':b.guard?'Bed protection absorbed the forecast.':'The forecast passed over '+goal+'.';
 b.guard=false;
 if(r.round===4){r.result=tally(r,db);r.won=r.result.filter(v=>v.won).length>=2;if(r.won)r.wins++;r.history.push(r.result.reduce((n,x)=>n+x.total,0));r.phase='result';return}
 r.round++;r.actions=2;r.hand.push(...r.cool.filter(x=>x.round<=r.round).map(x=>x.id));r.cool=r.cool.filter(x=>x.round>r.round);
 while(r.hand.length<4&&(r.draw.length||r.discard.length))draw(r);
 forecast(r);r.selected=null;
}
