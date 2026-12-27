// Pure rules for the cove: which slot takes what, display bonuses, tidy score,
// optional sorting goals, sets and visitor wishes. No DOM in here, so Node can test it.
import {ITEM,ITEMS,HUES,SETS,isFriend,FAMILIES,AREA} from './items.mjs';

export const SHELVES=[
  {id:'ledge',name:'Rock Ledge',type:'ledge',n:5,at:0,hint:'Takes anything that stands or sits.'},
  {id:'cubby',name:'Shell Cubbies',type:'cubby',n:5,at:0,hint:'Small things only.'},
  {id:'jars',name:'Sea-glass Jars',type:'jar',n:6,at:8,hint:'Tiny things: glass, pearls, coins, buttons.'},
  {id:'cubby2',name:'Lower Cubbies',type:'cubby',n:5,at:20,hint:'Small things only.'},
  {id:'niche',name:'Bottle Niches',type:'niche',n:5,at:34,hint:'Tall things stand here.'},
  {id:'hooks',name:'Hook Rail',type:'hook',n:5,at:50,hint:'Things that hang: keys, lockets, bells.'},
  {id:'rack',name:'Driftwood Rack',type:'rack',n:5,at:70,hint:'Wide and tall things.'},
  {id:'clam',name:'Giant Clam Display',type:'clam',n:3,at:95,hint:'A showpiece and two companions.'},
  {id:'alcove',name:'Castle Alcove',type:'ledge',n:5,at:125,hint:'Takes anything that stands or sits.'},
  // round 2: the back gallery, a second room so the main cave stays uncluttered
  {id:'drawer',name:'Specimen Drawer',type:'drawer',n:8,at:150,room:1,hint:'Eight little compartments for tiny and small things.'},
  {id:'sill',name:'Window Sill',type:'sill',n:6,at:180,room:1,hint:'Takes anything that stands or sits.'},
  {id:'pegs',name:'Rope and Pegs',type:'hook',n:6,at:210,room:1,hint:'Things that hang: keys, chains, charms.'},
  {id:'board',name:'Chessboard Table',type:'board',n:5,at:245,room:1,hint:'Small things, one to a square.'},
  {id:'net',name:'Net Hammock',type:'net',n:4,at:280,room:1,hint:'Big, wide and awkward things.'},
  {id:'plinth',name:'Lighthouse Plinths',type:'niche',n:5,at:320,room:1,hint:'Tall things stand here.'},
];
export const ROOMS=['The main cave','The back gallery'];
export const SHELF=Object.fromEntries(SHELVES.map(s=>[s.id,s]));
const ACCEPT={ledge:['tiny','small','wide','tall'],cubby:['tiny','small'],jar:['tiny'],hook:['hang'],niche:['tall','small'],rack:['small','wide','tall'],clam:['tiny','small','wide','tall','hang'],
  drawer:['tiny','small'],sill:['tiny','small','wide','tall'],board:['tiny','small'],net:['wide','tall']};
export function fits(itemId,shelfId){const d=ITEM[itemId],s=SHELF[shelfId];return !!d&&!!s&&ACCEPT[s.type].includes(d.fit)}
export function whyNot(itemId,shelfId){const s=SHELF[shelfId];return ITEM[itemId].name+' does not fit the '+s.name+'. '+s.hint}

export const BONUS={
  pair:{name:'Matching pair',points:2,line:'Two of a kind side by side look twice as good.'},
  friends:{name:'Good neighbours',points:2,line:'Some things simply belong next to each other.'},
  family:{name:'One family',points:5,line:'A full shelf of one family feels calm and complete.'},
  origin:{name:'A tale of one place',points:4,line:'A shelf of finds from a single place tells its story.'},
  gradient:{name:'Colour gradient',points:6,line:'Colours in spectrum order melt into one another.'},
  steps:{name:'Size steps',points:5,line:'Small to large, like a staircase.'},
  mirror:{name:'Symmetry',points:5,line:'The same from the left as from the right.'},
  set:{name:'Together again',points:8,line:'A whole set on one shelf sparkles.'},
  centre:{name:'Centrepiece',points:6,line:'A rare thing flanked by a matching pair.'},
  ages:{name:'Through the ages',points:5,line:'Youngest to oldest: shell, ship, castle, fossil.'},
  variety:{name:'Cabinet of curiosities',points:5,line:'A full shelf where every find is from a different family.'},
  best:{name:'Best in show',points:5,line:'A full shelf of nothing but pristine finds.'},
};
const hue=id=>HUES.indexOf(ITEM[id].col);
const monotone=v=>v.every((x,i)=>!i||x>=v[i-1])||v.every((x,i)=>!i||x<=v[i-1]);
// row: array of {id,from,q} or null, one entry per slot, left to right.
export function shelfBonuses(shelfId,row){
  const out=[],n=row.length,filled=row.filter(Boolean),full=filled.length===n&&n>0;
  for(let i=0;i+1<n;i++){
    const a=row[i],b=row[i+1];if(!a||!b)continue;
    if(a.id===b.id)out.push({id:'pair',slots:[i,i+1]});
    else if(isFriend(a.id,b.id))out.push({id:'friends',slots:[i,i+1]});
  }
  const ids=new Set(filled.map(x=>x.id));
  for(const set of SETS)if(set.items.every(id=>ids.has(id)))out.push({id:'set',set:set.id,slots:row.map((x,i)=>x&&set.items.includes(x.id)?i:-1).filter(i=>i>=0)});
  if(full){
    const all=row.map((_,i)=>i);
    if(new Set(row.map(x=>ITEM[x.id].fam)).size===1)out.push({id:'family',slots:all});
    if(row.every(x=>x.from)&&new Set(row.map(x=>x.from)).size===1)out.push({id:'origin',slots:all});
    const hues=row.map(x=>hue(x.id));
    if(new Set(hues).size>=Math.min(4,n)&&monotone(hues))out.push({id:'gradient',slots:all});
    const sizes=row.map(x=>ITEM[x.id].size);
    if(new Set(sizes).size>=3&&monotone(sizes))out.push({id:'steps',slots:all});
    if(n>=3&&ids.size>1&&row.every((x,i)=>x.id===row[n-1-i].id))out.push({id:'mirror',slots:all});
    const ages=row.map(x=>ITEM[x.id].age);
    if(new Set(ages).size>=3&&monotone(ages))out.push({id:'ages',slots:all});
    if(n>=5&&new Set(row.map(x=>ITEM[x.id].fam)).size===n)out.push({id:'variety',slots:all});
    if(n>=4&&row.every(x=>x.q===2))out.push({id:'best',slots:all});
    if(SHELF[shelfId]?.type==='clam'&&row[0].id===row[2].id&&row[0].id!==row[1].id&&ITEM[row[1].id].rare===3)out.push({id:'centre',slots:all});
  }
  return out;
}
// place: {shelfId:[uid|null]}, inst: array of {u,id,from,q}. Returns rows of item records.
export function rowsOf(place,inst){
  const by=new Map(inst.map(x=>[x.u,x])),rows={};
  for(const [shelf,slots] of Object.entries(place))if(SHELF[shelf])rows[shelf]=slots.map(u=>u==null?null:by.get(u)||null);
  return rows;
}
export function tidy(place,inst){
  const rows=rowsOf(place,inst),bonuses={};let score=0,placed=0;
  for(const [shelf,row] of Object.entries(rows)){
    for(const x of row)if(x){placed++;score+=1+(x.q===2?1:0)}
    bonuses[shelf]=shelfBonuses(shelf,row);
    for(const b of bonuses[shelf])score+=BONUS[b.id].points;
  }
  return {score,placed,bonuses,rows};
}
export function nextShelf(unlocked,best){return SHELVES.find(s=>!unlocked.includes(s.id)&&s.at<=best)}
export function upcomingShelf(unlocked){return SHELVES.find(s=>!unlocked.includes(s.id))}

// ── optional sorting goals ──
const has=(t,shelf,id)=>(t.bonuses[shelf]||[]).some(b=>b.id===id);
const any=(t,id,extra=()=>true)=>Object.keys(t.rows).some(s=>has(t,s,id)&&extra(t.rows[s],s));
const fullRows=t=>Object.values(t.rows).filter(r=>r.length&&r.every(Boolean));
export const GOALS=[
  {id:'three',text:'Place three finds on any shelf',pearls:2,test:t=>t.placed>=3},
  {id:'fill',text:'Fill every slot of one shelf',pearls:2,test:t=>fullRows(t).length>=1},
  {id:'pair',text:'Set a matching pair side by side',pearls:3,test:t=>any(t,'pair')},
  {id:'family',text:'Fill a shelf with a single family',pearls:3,test:t=>any(t,'family')},
  {id:'shells',text:'A whole shelf of nothing but shells',pearls:3,test:t=>any(t,'family',r=>ITEM[r[0].id].fam==='shell')},
  {id:'size',text:'Line a shelf up by size, small to large',pearls:4,test:t=>any(t,'steps')},
  {id:'gradient',text:'Arrange a shelf as a colour gradient',pearls:4,test:t=>any(t,'gradient')},
  {id:'origin',text:'A shelf of finds from a single place',pearls:3,test:t=>any(t,'origin')},
  {id:'friends',text:'Put two things together that belong together',pearls:3,test:t=>any(t,'friends')},
  {id:'mirror',text:'Make one shelf symmetrical',pearls:4,test:t=>any(t,'mirror')},
  {id:'scallops',text:'The five scallop colours in one row',pearls:6,test:t=>Object.values(t.bonuses).flat().some(b=>b.set==='scallops')},
  {id:'jarglass',text:'Sea glass in every jar',pearls:4,needs:'jars',test:t=>has(t,'jars','family')&&ITEM[t.rows.jars[0].id].fam==='glass'},
  {id:'rainbow',text:'A rainbow row of sea glass in the jars',pearls:8,needs:'jars',test:t=>has(t,'jars','gradient')&&t.rows.jars.every(x=>ITEM[x.id].fam==='glass')},
  {id:'three-full',text:'Fill three whole shelves',pearls:5,needs:'jars',test:t=>fullRows(t).length>=3},
  {id:'wreck',text:'A shelf of wreck finds only',pearls:4,area:'wreck',test:t=>any(t,'origin',r=>r[0].from==='wreck')},
  {id:'tea',text:'Lay out the tea set together',pearls:8,area:'wreck',test:t=>Object.values(t.bonuses).flat().some(b=>b.set==='tea')},
  {id:'coins',text:'A coin run: five different coins in a row',pearls:8,area:'castle',test:t=>Object.values(t.bonuses).flat().some(b=>b.set==='coins')},
  {id:'hooks',text:'Hang something on every hook',pearls:4,needs:'hooks',test:t=>!!t.rows.hooks&&t.rows.hooks.every(Boolean)},
  {id:'tall',text:'Stand the niches in height order',pearls:5,needs:'niche',test:t=>has(t,'niche','steps')},
  {id:'castle',text:'A shelf of castle finds only',pearls:5,area:'castle',test:t=>any(t,'origin',r=>r[0].from==='castle')},
  {id:'centre',text:'Give the giant clam a rare centrepiece flanked by a pair',pearls:8,needs:'clam',test:t=>has(t,'clam','centre')},
  {id:'set',text:'Display any complete set on one shelf',pearls:5,test:t=>any(t,'set')},
  // round 2
  {id:'spiral-steps',text:'A size-ordered row of spiral shells',pearls:6,test:t=>any(t,'steps',r=>r.every(x=>ITEM[x.id].shape==='spiral'))},
  {id:'handed',text:'Left- and right-handed whelks side by side',pearls:6,area:'meadow',test:t=>Object.values(t.rows).some(r=>r.some((x,i)=>x&&r[i+1]&&[x.id,r[i+1].id].sort().join()==='whelk,whelk-left'))},
  {id:'ages',text:'Order a shelf from youngest to oldest',pearls:5,area:'wreck',test:t=>any(t,'ages')},
  {id:'variety',text:'A shelf where every find is from a different family',pearls:5,area:'kelp',test:t=>any(t,'variety')},
  {id:'best',text:'A whole shelf of pristine finds',pearls:6,test:t=>any(t,'best')},
  {id:'pools',text:'A shelf of rock-pool finds only',pearls:4,area:'pools',test:t=>any(t,'origin',r=>r[0].from==='pools')},
  {id:'meadow',text:'A shelf of seagrass-meadow finds only',pearls:4,area:'meadow',test:t=>any(t,'origin',r=>r[0].from==='meadow')},
  {id:'harbour',text:'A shelf of harbour finds only',pearls:5,area:'harbour',test:t=>any(t,'origin',r=>r[0].from==='harbour')},
  {id:'grotto',text:'A shelf of grotto finds only',pearls:6,area:'grotto',test:t=>any(t,'origin',r=>r[0].from==='grotto')},
  {id:'place',text:'Lay a full place setting: plate, fork, knife, spoon and tankard',pearls:8,area:'harbour',test:t=>Object.values(t.bonuses).flat().some(b=>b.set==='place')},
  {id:'chart',text:'Set out the chart table: sextant, dividers and chart case',pearls:8,area:'harbour',test:t=>Object.values(t.bonuses).flat().some(b=>b.set==='chart-table')},
  {id:'chess',text:'Stand the five chess pieces together',pearls:10,area:'castle',test:t=>Object.values(t.bonuses).flat().some(b=>b.set==='chess')},
  {id:'chess-board',text:'Fill the chessboard table with chess pieces',pearls:8,needs:'board',test:t=>!!t.rows.board&&t.rows.board.every(x=>x&&ITEM[x.id].tags.includes('chess'))},
  {id:'drawer',text:'Fill the specimen drawer with natural finds',pearls:8,needs:'drawer',test:t=>!!t.rows.drawer&&t.rows.drawer.every(x=>x&&['shell','curio','pearl'].includes(ITEM[x.id].fam))},
  {id:'pegs',text:'Hang something on every peg',pearls:5,needs:'pegs',test:t=>!!t.rows.pegs&&t.rows.pegs.every(Boolean)},
  {id:'fossils',text:'A shelf of fossils, older than anything else you own',pearls:8,area:'grotto',test:t=>fullRows(t).some(r=>r.every(x=>ITEM[x.id].age===6))},
];
export const GOAL=Object.fromEntries(GOALS.map(g=>[g.id,g]));
// Choose up to three active goals: unfinished ones first, in a gentle order; once all are done they come round again.
export function chooseGoals(active,done,shelves,areas,random){
  const open=g=>(!g.needs||shelves.includes(g.needs))&&(!g.area||areas.includes(g.area));
  const keep=active.filter(id=>GOAL[id]&&open(GOAL[id])).slice(0,3);
  let pool=GOALS.filter(g=>open(g)&&!done.includes(g.id)&&!keep.includes(g.id));
  if(pool.length+keep.length<3)pool=pool.concat(random.shuffle(GOALS.filter(g=>open(g)&&done.includes(g.id)&&!keep.includes(g.id))));
  // the first few stay in list order so early goals are the simple ones
  const early=pool.slice(0,4),late=random.shuffle(pool.slice(4));
  return keep.concat(early.map(g=>g.id),late.map(g=>g.id)).slice(0,3);
}

// ── sets ──
export function setProgress(seen){return SETS.map(s=>({...s,have:s.items.filter(id=>seen[id]).length,done:s.items.every(id=>seen[id])}))}

// ── visitor wishes ──
// ctx: {owned:[inst...]} (clean, identified items the player has). test(inst, ctx)
const d=x=>ITEM[x.id];
export const WISHES=[
  {id:'blue-round',text:'something blue and round',hint:'Blue or sea-green, and round like a ball or a cup.',test:x=>['blue','aqua'].includes(d(x).col)&&d(x).shape==='round'},
  {id:'pair',text:'one of a pair that match',hint:'Something you own two or more of. You keep its twin.',test:(x,c)=>c.owned.filter(o=>o.id===x.id).length>=2},
  {id:'oldest',text:'the oldest thing you own',hint:'Fossils beat castle relics, relics beat ship things, and shells are the youngest.',test:(x,c)=>d(x).age===Math.max(...c.owned.map(o=>d(o).age))},
  {id:'small-shell',text:'your smallest shell',hint:'A shell, and none of your shells is smaller.',test:(x,c)=>d(x).fam==='shell'&&d(x).size===Math.min(...c.owned.filter(o=>d(o).fam==='shell').map(o=>d(o).size))},
  {id:'fan',text:'a shell with little ears by the hinge',hint:'Ears by the hinge means a scallop.',test:x=>d(x).tags.includes('scallop')},
  {id:'spiral',text:'something that winds in a spiral',hint:'A snail-like coil.',test:x=>d(x).shape==='spiral'},
  {id:'glass',text:'a piece of the sea\'s own frosted glass',hint:'Sea glass, any colour.',test:x=>d(x).fam==='glass'&&d(x).shape==='smooth'},
  {id:'reef',text:'something that came from the reef',hint:'Check where each find came from.',test:x=>x.from==='reef'},
  {id:'wreck',text:'something that sank with the Lark',hint:'Anything found at the wreck.',test:x=>x.from==='wreck'},
  {id:'castle',text:'something from the drowned castle',hint:'Anything found in the castle ruins.',test:x=>x.from==='castle'},
  {id:'tea',text:'something for a tea party',hint:'Cup, saucer, pot, bowl or spoon.',test:x=>d(x).tags.includes('tea')},
  {id:'time',text:'something that tells the time',hint:'It ticks, runs or rings the hours.',test:x=>d(x).tags.includes('time')},
  {id:'way',text:'something to find my way with',hint:'For pointing north or seeing far.',test:x=>d(x).tags.includes('way')},
  {id:'shiny',text:'something that shines',hint:'Pearls, gold and jewels shine.',test:x=>d(x).tags.includes('shiny')},
  {id:'music',text:'something that makes music',hint:'It rings, hums or plays.',test:x=>d(x).tags.includes('music')},
  {id:'holds',text:'something that could hold water',hint:'A cup, bottle, pot or bowl.',test:x=>d(x).tags.includes('holds')},
  {id:'pristine',text:'a find in pristine condition',hint:'Clean a find and look at its quality.',test:x=>x.q===2},
  {id:'red',text:'something red or pink',hint:'Rosy, ruby or coral pink.',test:x=>['red','pink'].includes(d(x).col)},
  {id:'green',text:'something green',hint:'Green as kelp.',test:x=>d(x).col==='green'},
  {id:'golden',text:'something golden',hint:'Gold in colour, whatever it is made of.',test:x=>d(x).col==='gold'},
  // round 2
  {id:'pools',text:'something from the rock pools',hint:'Anything found in the Low-tide Pools.',test:x=>x.from==='pools'},
  {id:'meadow',text:'something from the seagrass meadow',hint:'Anything found in the Seagrass Meadow.',test:x=>x.from==='meadow'},
  {id:'harbour',text:'something from the drowned harbour',hint:'Anything found in the Drowned Harbour.',test:x=>x.from==='harbour'},
  {id:'grotto',text:'something from the glowing grotto',hint:'Anything found in the Glow Grotto.',test:x=>x.from==='grotto'},
  {id:'chess',text:'a piece for my chess game',hint:'Pawn, rook, knight, bishop or queen.',test:x=>d(x).tags.includes('chess')||x.id==='knight'},
  {id:'fossil',text:'something turned to stone long ago',hint:'A fossil: the very oldest kind of find.',test:x=>d(x).age===6},
  {id:'light',text:'something that gives or bends light',hint:'A lantern, a prism or a candlestick.',test:x=>d(x).tags.includes('light')||x.id==='candlestick'},
  {id:'hole',text:'something with a hole right through it',hint:'A ring, a holed coin, a keyhole limpet.',test:x=>d(x).tags.includes('hole')||['coin-holed','ring-gold','ring-ruby','ring-signet','bracelet'].includes(x.id)},
  {id:'float',text:'something that floats',hint:'Driftwood, pumice, a cuttlebone, a glass float.',test:x=>d(x).tags.includes('float')||x.id==='sea-bean'},
  {id:'lefty',text:'a shell that opens on the left',hint:'Only the lightning whelk does.',test:x=>x.id==='whelk-left'},
  {id:'any-shell',text:'any shell you can spare',hint:'Any shell at all.',test:x=>d(x).fam==='shell'},
];
export const WISH=Object.fromEntries(WISHES.map(w=>[w.id,w]));
export function wishMatches(wishId,owned){const w=WISH[wishId],ctx={owned};return w?owned.filter(x=>w.test(x,ctx)):[]}
// Only offer wishes the player can grant right now, so a visitor is never impossible.
export function chooseWish(owned,random,avoid=[]){
  const ok=WISHES.filter(w=>w.id!=='any-shell'&&wishMatches(w.id,owned).length>0);
  const fresh=ok.filter(w=>!avoid.includes(w.id));
  const pool=fresh.length?fresh:ok;
  if(pool.length)return random.pick(pool).id;
  return wishMatches('any-shell',owned).length?'any-shell':null;
}
export function tradeValue(x){return ITEM[x.id].value*2+1+(x.q||0)}
export function describe(x){const i=ITEM[x.id];return i.name+', '+FAMILIES[i.fam].toLowerCase()+', '+i.col+', from '+(AREA[x.from]?.name||'somewhere')}
export const TOTAL=ITEMS.length;
