import {role,layer,mix,seedOf,nurseryTier} from '../acquire-all-the-plants/rules.mjs';
import {profile} from '../acquire-all-the-plants/husbandry.mjs';
export const modes=[
 ['Nursery Contracts','Complete three commissions on rising targets. Missed briefs cost lives.'],
 ['Garden League','Contest three beds against a rival who takes turns after yours. Win two beds for the ribbon.'],
 ['Festival Circuit','Pick a route across the festival map. Each stop has its own board, rival and reward. Lost matches cost lives.'],
 ['Conservatory Challenges','Protect two planted benches through four escalating waves.'],
 ['Daily Seed Draft','One scored attempt a day with a drafted loaner deck. Replays are practice.'],
 ['Study Table','Practice a competition skill to earn cards.']
];
export const subjects=['Floriculture','Nursery','Forestry','Propagation','Tools','Plant health'];
export const specials=[
 ['lens','Hand Lens','Tools','Tool','Reveal a case clue and draw a card. Returns next round.'],
 ['tray','Propagation Tray','Propagation','Tool','Copy an eligible plant from this bed into your hand. Returns after two rounds.'],
 ['shears','Pruning Shears','Tools','Tool','Tend an occupied bed for +1 care and remove one stress. Returns next round.'],
 ['cloth','Shade Cloth','Nursery','Technique','Guard this bed for three rounds and give it filtered light: shade lovers here score +2.'],
 ['mulch','Mulch Ring','Forestry','Technique','Guard this bed for two rounds, remove one stress and add one care.'],
 ['drain','Improve Drainage','Plant health','Technique','Remove two stress and add one care to a planted bed.'],
 ['wire','Floral Wire','Floriculture','Technique','Support an occupied display for +2 care.'],
 ['divide','Division','Propagation','Technique','Put a temporary copy of an eligible herbaceous perennial in hand.'],
 ['scout','Scout the Bench','Plant health','Technique','Reveal the case clue and draw two cards.'],
 ['stake','Support Stake','Nursery','Technique','Add one care and guard a planted bed this round.'],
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
export const signatures=[['Showpiece','Iris scores +1 on every bed that holds a showy flower.'],['Windbreak','Weather cannot stress Rowan’s beds that hold a canopy tree.'],['Cuttings','After rounds 2 and 4 Kit strikes a free cutting of a plant he is already growing.']];
export const ranks=[[0,'Apprentice grower','Garden League, Contracts and the Daily draft'],[60,'Journeyman grower','Master commissions in Nursery Contracts'],[120,'Senior grower','A fourth card in every reward pick · Contracts and Conservatory targets rise by 1'],[250,'Head grower','An extra life in Contracts and Festival runs'],[500,'Master gardener','A second Expert call each match']];
export const rankOf=xp=>ranks.reduce((n,x,i)=>xp>=x[0]?i:n,0);
export const collections=[
 {id:'floral',name:'Florist’s folio',need:12,test:p=>p.ref?.some(x=>x[0]==='F'),perk:'On Florist’s showcase boards your first plant arrives with +1 care.',kind:'Floral'},
 {id:'nursery',name:'Nursery ledger',need:12,test:p=>p.ref?.some(x=>x[0]==='N'),perk:'On Woodland entrance boards your first plant arrives with +1 care.',kind:'Landscape'},
 {id:'forest',name:'Forester’s herbarium',need:12,test:p=>p.ref?.some(x=>x[0]==='T'),perk:'On Forest restoration boards your first plant arrives with +1 care.',kind:'Forest'},
 {id:'kit',name:'Complete tool roll',need:8,test:p=>p.type==='Tool'||p.type==='Technique',perk:'Open every match with a five-card hand.'},
 {id:'clinic',name:'Clinic casebook',need:6,test:p=>p.type==='Case',perk:'Weather deals 1 less stress in the final round.'}
];
export function perks(s,all){const have=c=>all.filter(p=>s.owned[p.id]&&c.test(p)).length>=c.need,out={turf:[],rank:rankOf(s.xp)};for(const c of collections)if(have(c)){if(c.kind)out.turf.push(c.kind);else out[c.id]=true}return out}
export function random(r){r.seed=(Math.imul(r.seed,1664525)+1013904223)>>>0;return r.seed/4294967296}
const shuffled=(r,arr)=>mix(arr,()=>random(r));
export function fresh(){return {version:1,xp:0,owned:{},deck:[],recipes:{},ribbons:[],daily:{},missed:[],level:0,settings:{lists:[],custom:[],packs:[...subjects],difficulty:'Standard',strict:true},run:null,guide:0,sets:{},swaps:0}}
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
export const abilities={
 reserves:['Stored reserves','Its storage organ cancels 1 stress on this bed at judging.'],
 spring:['Early bloom','+1 if planted in round 1 or 2.'],
 summer:['Summer bloom','+1 if planted in round 2 or 3.'],
 autumn:['Late bloom','+2 if planted in round 3 or 4.'],
 dry:['Drought-proof','Weather deals 1 less stress to this bed.'],
 climb:['Climber','+1 with a Canopy or Middle companion to climb.'],
 spread:['Groundcover','Arrives with 1 care.'],
 conifer:['Windbreak','Weather deals 1 less stress to this bed.'],
 leafout:['Leaf-out','+1 if planted in round 1 or 2.'],
 anchor:['Anchor','+1 if it is the first plant in its bed.'],
 shrub:['Backbone','+1 with a Front-layer companion.'],
 foil:['Foil','+1 beside a showy flower.'],
 display:['Display','+1 while this bed has 2 or more care.'],
 keeper:['Easy keeper','Removes 1 stress when planted.']
};
const known=new Map();
export function ability(p){
 if(known.has(p.id))return known.get(p.id);
 let h;try{h=profile(p)}catch{}
 // A catalog entry the husbandry tables cannot describe still gets the plain default ability.
 if(!h?.tags){known.set(p.id,'keeper');return 'keeper'}
 const t=h.tags;
 const a=t.includes('Storage organ')?'reserves':h.bloom===0?'spring':h.bloom===1?'summer':h.bloom===2?'autumn':h.dry?'dry':t.includes('Climbing habit')?'climb':t.includes('Spreading habit')?'spread':p.form==='conifer'?'conifer':h.deciduous?'leafout':p.form==='tree'?'anchor':p.form==='shrub'?'shrub':t.includes('Foliage texture')?'foil':t.includes('Showy flowers')?'display':'keeper';
 known.set(p.id,a);return a;
}
export const rarity=p=>['','Limited stock: arrives with 1 care.','Rare stock: a prize specimen scores +1 for its bed.'][nurseryTier(p)];
export function power(p){if(!p||extra.has(p.id))return '';const [n,d]=abilities[ability(p)];return n+' · '+d}
export function trait(p){
 if(!p||extra.has(p.id))return '';
 const h=profile(p);return [layer(p),role(p),h.light==='filtered'?'Filtered light':h.light==='sun'?'Full sun':'Mixed light',...(h.dry?['Low water']:[])].join(' · ');
}
const division=p=>['Hosta','Astilbe','Hemerocallis','Iris','Hylotelephium','Rudbeckia','Echinacea','Brunnera'].includes(p.s.split(' ')[0]);
const showy=p=>role(p)!=='Foliage';
function suits(p,site){
 const h=profile(p);
 return site==='Part shade'?h.light==='filtered':site==='Low water'?h.dry:site==='Full sun'?h.light==='sun':site==='Open air'?h.tags.includes('Outdoors'):site==='Forestry'?p.ref.some(ref=>ref.startsWith('T')):site==='Fine texture'?['spray','cloud','fern','grass'].includes(p.form):site==='Showy flowers'?h.tags.includes(site):false;
}
function bed(){return {plants:[],care:0,stress:0,guard:0,shade:false,bonus:0}}
// sig is the rival whose signature applies to this bed (0 = Iris' Showpiece); -1 for the player.
export function score(b,goal,db,site,sig=-1){
 const ps=b.plants.map(id=>db.get(id)),ab=ps.map(ability);
 const fit=ps.some(p=>role(p)===goal||layer(p)===goal||(goal==='Conifer'&&p.form==='conifer')||(goal==='Understory'&&layer(p)!=='Canopy'));
 const combo=ps.some((p,i)=>profile(p).light==='filtered'&&(b.shade||ps.some((q,j)=>i!==j&&layer(q)==='Canopy')));
 const diversity=new Set(ps.map(p=>p.id)).size>1;
 let gift=b.bonus||0;
 ps.forEach((p,i)=>{const a=ab[i],others=ps.filter((_,j)=>j!==i);
  if(a==='climb'&&others.some(q=>layer(q)!=='Front')||a==='shrub'&&others.some(q=>layer(q)==='Front')||a==='foil'&&others.some(showy)||a==='display'&&b.care>=2)gift++});
 const stress=Math.max(0,b.stress-(ab.includes('reserves')?1:0));
 const rows=[['Specimens',ps.length],['Brief fit',fit?2:0],['Site match',ps.some(p=>suits(p,site))?1:0],['Layered shade',combo?2:0],['Variety',diversity?1:0],['Care',ps.length?Math.min(3,b.care):0],['Abilities',ps.length?Math.min(4,gift):0],['Prize specimen',ps.some(p=>nurseryTier(p)===2)?1:0],...(sig===0?[['Showpiece',ps.some(showy)?1:0]]:[]),['Stress',stress?-stress:0]];
 return {rows,total:Math.max(0,rows.reduce((n,x)=>n+x[1],0))};
}
// Planting applies arrival abilities; shared by the player and the rival.
function establish(b,id,round,db){
 const p=db.get(id),a=ability(p),first=!b.plants.length;b.plants.push(id);b.bonus??=0;
 if((a==='spring'||a==='leafout')&&round<=2||a==='summer'&&(round===2||round===3)||a==='anchor'&&first)b.bonus++;
 if(a==='autumn'&&round>=3)b.bonus+=2;
 if(a==='spread')b.care++;
 if(a==='keeper')b.stress=Math.max(0,b.stress-1);
 if(nurseryTier(p)===1)b.care++;
}
function draw(r){
 if(!r.draw.length){r.draw=shuffled(r,r.discard);r.discard=[]}
 if(r.draw.length)r.hand.push(r.draw.pop());
}
const waves=[1,2,2,3],surge=[2,2,3,3];
// Stress the forecast will deal to the threatened bed at the end of this round, before any guard.
export function threat(r,db,side='beds'){
 const b=r[side][r.target];if(!b?.plants.length)return 0;
 const ps=b.plants.map(id=>db.get(id));
 if(side==='foe'&&r.ref===1&&ps.some(p=>layer(p)==='Canopy'))return 0;
 let n=(r.mode===3?surge:waves)[r.round-1]??2;
 if(r.mode===3&&ps.some(p=>r.boss?!profile(p).dry:profile(p).tender))n++;
 if(ps.some(p=>['dry','conifer'].includes(ability(p))))n--;
 if(side==='beds'&&r.round===4&&r.perks?.clinic)n--;
 return Math.max(0,n);
}
function forecast(r){
 const planted=[0,1,2].filter(i=>r.beds[i].plants.length);
 r.target=planted.length&&random(r)<.8?shuffled(r,planted)[0]:Math.floor(random(r)*3);r.caseId=['mildew','wet','mites','aphids','rust','scorch'][Math.floor(random(r)*6)];r.clue=false}
export function begin(r,board,db,pool){
 r.board=board;r.phase='match';r.round=1;r.actions=2;r.beds=Array.from({length:3},bed);r.foe=Array.from({length:3},bed);r.hand=[];r.draw=shuffled(r,r.deck);r.discard=[];r.cool=[];r.expert=false;r.calls=0;r.selected=null;r.log='Choose a card, then a bed.';r.question=null;r.report=[];r.turf=!!r.perks?.turf?.includes(boards[board].kind);r.aid=0;
 for(let i=0;i<(r.perks?.kit?5:4);i++)draw(r);
 if(!r.hand.some(id=>db.has(id))){const i=r.draw.findIndex(id=>db.has(id));if(i>=0)[r.hand[0],r.draw[i]]=[r.draw[i],r.hand[0]]}
 const favored=p=>r.ref===0?showy(p):r.ref===1?layer(p)==='Canopy':profile(p).kinds.includes('Cutting');
 r.rivalPile=[...new Set([...shuffled(r,pool.filter(favored).map(p=>p.id)).slice(0,5),...shuffled(r,pool.map(p=>p.id))])].slice(0,12);r.rivalPile=shuffled(r,r.rivalPile);forecast(r);
}
const venues=[['Rose pavilion',1],['Arboretum gate',0],['Cut-flower market',1],['Fern gully',2],['Terrace gardens',0],['Timber show ring',2]];
export const stalls={tool:['Tool shed','Add a random tool to your run deck before the match.'],thin:['Potting bench','Remove one card from your run deck before the match.'],exam:['Field exam','Answer a question first: a correct answer earns a draft pick.'],rest:['Tea tent','Recover one life before the match.'],judge:['Grand judging','The rival tends beds between turns here. Win for a rare-stock reward.']};
export const stock=['Nursery stock','Floriculture stock','Forestry stock'];
export function festivalMap(r){
 const v=shuffled(r,venues),kinds=shuffled(r,['tool','exam','thin','rest']);
 const node=(k,j,stall,place)=>({name:place[0],board:place[1],ref:(r.ref+k+j)%3,stall});
 const second=v.slice(2).filter(x=>x[1]!==v[2][1])[0]||v[3];
 return [[node(0,0,kinds[0],v[0]),node(0,1,kinds[1],v.slice(1).find(x=>x[1]!==v[0][1]))],[node(1,0,kinds[2],v[2]),node(1,1,kinds[3],second)],[{name:'Grand marquee',board:2,ref:(r.ref+2)%3,stall:'judge'}]];
}
export function newRun(s,mode,pool,date,seed=Date.now(),own=null){
 const daily=mode===4,settings=s.settings,rank=rankOf(s.xp);
 const r={mode,step:1,wins:0,ref:s.level%3,difficulty:settings.difficulty,seed:daily?seedOf([date,settings.difficulty,...pool.map(p=>p.id),...settings.packs].join('/')):seed>>>0,deck:daily?[]:build(s,pool),phase:daily?'draft':'setup',date,reward:[],history:[],boss:s.level%2};
 r.dailyKey=date+'-'+r.seed;if(daily)r.ref=r.seed%3;
 r.tier=daily||rank<2?0:1;r.heat=mode===1?Math.min(2,Math.floor(s.level/3)):0;r.lives=(settings.difficulty==='Middle school'?3:2)+(rank>=3?1:0);r.losses=0;r.perks=daily?{turf:[],rank:0}:own||{turf:[],rank};
 if(mode===2){r.map=festivalMap(r);r.route=[];r.phase='path'}
 return r;
}
// Fill fields added after v1.0 so older saves and in-progress runs keep loading.
export function migrate(s){
 s.guide??=s.xp>0||s.ribbons.length||s.run?1:0;s.sets??={};s.swaps??=0;
 const r=s.run;if(!r)return s;
 r.tier??=0;r.heat??=0;r.lives??=2;r.losses??=0;r.perks??={turf:[],rank:0};r.history??=[];r.reward??=[];
 if(r.mode===2&&!r.map){r.map=festivalMap(r);r.route=[]}
 if(r.phase==='match'||r.phase==='result'){r.report??=[];r.calls??=r.expert?9:0;r.aid??=0;r.cool??=[];for(const b of [...r.beds||[],...r.foe||[]]){b.guard=Number(b.guard)||0;b.bonus??=0;b.care??=0;b.stress??=0}}
 return s;
}
export function options(r,pool,tools,n=3){
 if(!pool.length)return tools.slice(0,n);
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
// What happened is returned as r.did ('plant', 'care', 'guard' or 'card') so the UI can pick a cue.
export function play(r,index,i,db){
 const id=r.hand[index];if(!canPlay(r,id,i,db))return false;
 const b=r.beds[i];r.hand.splice(index,1);r.actions--;r.selected=null;
 if(db.has(id)){establish(b,id,r.round,db);if(r.turf){b.care++;r.turf=false}r.did='plant';r.log=db.get(id).n+' established at '+boards[r.board].beds[i]+'.';return true}
 r.did='care';
 if(['lens','scout'].includes(id)){r.clue=true;draw(r);if(id==='scout')draw(r);r.did='card'}
 else if(['tray','divide'].includes(id)){r.hand.push(b.plants.find(x=>id==='tray'?profile(db.get(x)).kinds.includes('Cutting'):division(db.get(x))));r.did='card'}
 else if(['cloth','mulch','stake'].includes(id)){b.guard=Math.max(b.guard||0,id==='cloth'?3:id==='mulch'?2:1);if(id==='cloth')b.shade=true;if(id==='mulch'){b.stress=Math.max(0,b.stress-1);b.care++}if(id==='stake')b.care++;r.did='guard'}
 else {b.care+=id==='wire'?2:1;b.stress=Math.max(0,b.stress-(id==='drain'?2:1));if(extra.get(id)?.type==='Case'&&id===r.caseId){r.actions++;r.clue=true}}
 if(extra.get(id)?.type==='Tool')r.cool.push({id,round:r.round+(id==='tray'?2:1)});else r.discard.push(id);
 r.log=extra.get(id).n+' used at '+boards[r.board].beds[i]+'.';return true;
}
export const canShelter=r=>r.phase==='match'&&!r.question&&r.actions>0&&r.beds[r.target].plants.length>0&&!r.beds[r.target].guard;
export function shelter(r){if(!canShelter(r))return false;r.beds[r.target].guard=1;r.actions--;r.selected=null;r.did='guard';r.log='You sheltered '+boards[r.board].beds[r.target]+' for this round.';return true}
export const versus=r=>[1,2,4].includes(r.mode);
// Contracts and Conservatory judge against a brief that rises with each stop, the difficulty and the grower's rank.
// Simulation showed a ranked-up grower fell under 45% at the last stop, so rank does not raise the final brief.
export function brief(r){return (r.mode===3?8:6+(r.step||1))+(r.difficulty==='Advanced'?1:r.difficulty==='Middle school'?-2:0)+(r.master?2:0)+(r.mode===0&&(r.step||1)>=3?0:r.tier||0)}
export function tally(r,db){
 return r.beds.map((b,i)=>{const goal=boards[r.board].beds[i],site=boards[r.board].sites[i],own=score(b,goal,db,site),foe=versus(r)?score(r.foe[i],goal,db,site,r.ref):null,target=foe?foe.total:brief(r);return {goal,...own,target,foe:foe?.rows,won:foe?own.total>target:own.total>=target}});
}
const turns={'Middle school':[1,1,1,1],Standard:[1,1,1,2],Advanced:[1,2,1,2]};
// Festival rivals escalate per stop: [turns per round, rounds with a free watering, extra cards in view].
const circuit={'Middle school':[[[1,1,1,1],[],0],[[1,1,1,1],[3],0],[[1,1,1,1],[1,2,3,4],0]],Standard:[[[1,1,1,2],[],0],[[1,1,1,2],[3],0],[[1,1,1,2],[1,2,3,4],0]],Advanced:[[[1,1,1,2],[3],0],[[1,1,1,2],[2,4],0],[[1,1,2,2],[4],0]]};
const stage=r=>r.mode===2?(circuit[r.difficulty]||circuit.Standard)[Math.min(3,r.step||1)-1]:null;
export function rivalActions(r){
 if(r.mode===2)return stage(r)[0][r.round-1];
 const heat=r.heat||0;return (turns[r.difficulty]||turns.Standard)[r.round-1]-(r.mode===4&&r.round===4&&r.difficulty!=='Middle school'?1:0)+(heat>=1&&r.round===3?1:0)+(heat>=2&&r.round===1?1:0)}
function rivalTurn(r,db,report){
 const who=rivals[r.ref].split(' · ')[0].split(' ')[0],B=boards[r.board],total=i=>score(r.foe[i],B.beds[i],db,B.sites[i],r.ref).total,mine=i=>score(r.beds[i],B.beds[i],db,B.sites[i]).total;
 const keen=r.difficulty==='Advanced'?0:r.difficulty==='Middle school'?2.5:.8,sight=(r.difficulty==='Advanced'?6:r.difficulty==='Middle school'?2:4)+(stage(r)?.[2]||0),kit=r.difficulty==='Middle school'?1:r.difficulty==='Advanced'?3:2;
 const say=(k,t,bed,planted=false)=>report.push({k,t,bed,planted});
 for(let n=rivalActions(r);n>0;n--){
  const moves=[];
  const weigh=(i,gain)=>{const gap=total(i)-mine(i);return gain*(gap>=-3&&gap<=1?1.4:gap>4?.6:1)+random(r)*keen};
  for(const i of [0,1,2]){const b=r.foe[i],before=total(i);
   if(b.plants.length<3)for(const id of r.rivalPile.slice(0,sight)){const trial=structuredClone(b);establish(trial,id,r.round,db);const gain=score(trial,B.beds[i],db,B.sites[i],r.ref).total-before;moves.push({v:weigh(i,gain),gain,i,id})}
   if(b.plants.length&&r.aid<kit){
    if(b.stress)moves.push({v:weigh(i,Math.min(2,b.stress)+(b.care<3?1:0))-.3,i,tool:'drain'});
    else if(b.care<3)moves.push({v:weigh(i,1)-.3,i,tool:'shears'});
    if(i===r.target&&!b.guard&&threat(r,db,'foe'))moves.push({v:weigh(i,threat(r,db,'foe'))-.1,i,tool:'cloth'});
   }
  }
  const m=moves.sort((a,b)=>b.v-a.v)[0];if(!m)break;
  const b=r.foe[m.i],before=total(m.i),place=B.beds[m.i]+' bed';
  if(m.id){establish(b,m.id,r.round,db);r.rivalPile.splice(r.rivalPile.indexOf(m.id),1);const gain=total(m.i)-before;say('rival',who+' plants '+db.get(m.id).n+' on the '+place+', '+(gain<0?'−'+-gain:'+'+gain)+'.',m.i,true)}
  else{r.aid++;
   if(m.tool==='cloth'){b.guard=1;say('rival',who+' pegs a shade cloth over the '+place+' to guard it.',m.i)}
   else{const was=b.stress;b.stress=Math.max(0,b.stress-(m.tool==='drain'?2:0));b.care++;say('rival',who+(m.tool==='drain'?' improves drainage on the ':' prunes the ')+place+', +'+(total(m.i)-before)+(was>b.stress?' and less stress':'')+'.',m.i)}
  }
 }
 if(stage(r)?.[1].includes(r.round)){const i=[0,1,2].filter(i=>r.foe[i].plants.length&&r.foe[i].care<3).sort((a,b)=>Math.abs(total(a)-mine(a))-Math.abs(total(b)-mine(b)))[0];if(i!==undefined){r.foe[i].care++;say('rival',who+' waters the '+B.beds[i]+' bed, +1.',i)}}
 if(r.ref===2&&r.round%2===0){
  const spots=[0,1,2].filter(i=>r.foe[i].plants.length&&r.foe[i].plants.length<3).map(i=>{const b=r.foe[i],id=b.plants.find(x=>profile(db.get(x)).kinds.includes('Cutting'))||b.plants[0];return {i,id}});
  const m=spots.sort((a,b)=>(total(a.i)-mine(a.i))-(total(b.i)-mine(b.i)))[0];
  if(m){const before=total(m.i);establish(r.foe[m.i],m.id,r.round,db);say('rival','Cuttings · '+who+' strikes a cutting of '+db.get(m.id).n+' on the '+B.beds[m.i]+' bed, +'+(total(m.i)-before)+'.',m.i,true)}
 }
}
export function endRound(r,db){
 if(r.phase!=='match'||r.question)return;
 const i=r.target,b=r.beds[i],goal=boards[r.board].beds[i],foe=r.foe[i],cause=extra.get(r.caseId)?.n||'Weather',report=[];
 if(versus(r))rivalTurn(r,db,report);
 const hit=threat(r,db);
 if(b.guard&&b.plants.length)report.push({k:'guard',t:'Your guard on '+goal+' held against '+cause+'.'});
 else if(hit){b.stress+=hit;report.push({k:'stress',t:cause+' struck your '+goal+' bed: +'+hit+' stress.',bed:i})}
 else report.push({k:'calm',t:b.plants.length?cause+' passed over your hardy '+goal+' bed.':cause+' found your '+goal+' bed empty.'});
 if(versus(r)){const who=rivals[r.ref].split(' ')[0],harm=threat(r,db,'foe');
  if(foe.plants.length&&foe.guard)report.push({k:'calm',t:who+'’s guard on '+goal+' held.'});
  else if(harm){foe.stress+=harm;report.push({k:'rivalstress',t:cause+' struck '+who+'’s '+goal+' bed: +'+harm+' stress.',bed:i})}
  else if(foe.plants.length&&r.ref===1)report.push({k:'calm',t:'Windbreak · '+who+'’s canopy shrugged off '+cause+'.'})}
 for(const x of [...r.beds,...r.foe])x.guard=Math.max(0,(Number(x.guard)||0)-1);
 r.report=report;r.log=report.at(-1)?.t||'';r.did='round';
 if(r.round===4){r.result=tally(r,db);r.won=r.result.filter(v=>v.won).length>=2;if(r.won)r.wins++;r.history.push(r.result.reduce((n,x)=>n+x.total,0));r.phase='result';return}
 r.round++;r.actions=2;r.hand.push(...r.cool.filter(x=>x.round<=r.round).map(x=>x.id));r.cool=r.cool.filter(x=>x.round>r.round);
 while(r.hand.length<4&&(r.draw.length||r.discard.length))draw(r);
 forecast(r);r.selected=null;
}
