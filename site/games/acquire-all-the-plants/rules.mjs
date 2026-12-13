export const seasons=['Spring','Summer','Autumn','Winter'];
export const tracks={F:'Floriculture',N:'Nursery & landscape',T:'Forestry'};
export const zones=[
 ['Cottage garden',8,0,0],['Potting porch',10,70,3],['Cut-flower beds',18,140,7],['Glasshouse',26,240,12],['Nursery rows',40,400,20],['Woodland walk',55,650,32],['Arboretum',75,900,48],['Conservatory',400,1300,65]
];
export const storageOrgans={
 F106:'tuber',F117:'tuber',F118:'tuber',F123:'rhizome',F133:'corm',F137:'tuber',F140:'tuberous root',F157:'corm',F160:'corm',F167:'true bulb',F170:'true bulb',F175:'true bulb',F180:'true bulb',F187:'true bulb',F225:'true bulb',F228:'tuber',
 A08:'true bulb',A22:'true bulb',NC122:'true bulb',GS36:'true bulb',NC5:'corm',A09:'tuber',A28:'rhizome',GS17:'rhizome',GS33:'tuberous root'
};
export const organTip={'true bulb':'Fleshy leaf scales surround a compressed basal stem.','corm':'A corm is a solid swollen stem, rather than layers of fleshy scales.','rhizome':'A rhizome is a horizontal stem with nodes and buds.','tuber':'A tuber is a swollen underground stem or stem base with buds (eyes), and no papery tunic or basal plate.','tuberous root':'A thickened storage root supplies shoots from buds on the attached crown.'};
export const formNames={tree:'Broadleaf tree',conifer:'Conifer',shrub:'Woody shrub',vine:'Climber',runner:'Groundcover',trail:'Trailing plant',grass:'Blade clump',leaf:'Foliage plant',palm:'Palm-like crown',fern:'Feathery foliage',rosette:'Rosette',cactus:'Cactus',succulent:'Succulent',herb:'Leafy herb',bulb:'Bulb flower',spike:'Flower spike',plume:'Plume',orchid:'Orchid',spathe:'Spathe flower',cup:'Cup flower',spray:'Flower spray',cloud:'Fine flower cluster',globe:'Rounded flower head',mound:'Flowering mound',fruit:'Fruiting plant',daisy:'Composite flower head'};
export const starter=['F164','F162','F160','F188','N103','N114'];
export const seedOf=str=>Array.from(String(str)).reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619)>>>0,2166136261);
export const daySeason=d=>Math.floor((d-1)/6)%4;
export function price(p){return (p.ref.some(x=>x[0]==='T')?22:10)+seedOf(p.id)%38}
export function offerSeason(p){if(['F187','F170','F225','F175'].includes(p.id))return 2;if(storageOrgans[p.id])return 0;return seedOf(p.id+'stock')%4}
// Cut-flower roles taught in floral design, where the art form alone would mislead.
const roleOverride={F217:'Filler',GD27:'Filler',F161:'Filler',GD7:'Filler',F126:'Filler',GS10:'Filler',GS9:'Line',
 F171:'Focal',GD26:'Focal',N199:'Focal',GD99:'Focal',F219:'Focal',F158:'Focal',A18:'Focal',N115:'Focal',F206:'Focal',A29:'Focal',F150:'Focal',F177:'Focal',GD28:'Focal',F131:'Focal',A20:'Focal',F105:'Focal',A19:'Focal'};
// Entries a student could not fairly be asked to tell apart in a plain identification question.
export const genusOf=p=>p.s.replace(/^[×x]\s+/,'').split(/\s+/)[0].toLowerCase();
export const confusable=(a,b)=>a===b||genusOf(a)===genusOf(b)||a.n.toLowerCase()===b.n.toLowerCase()||a.s===b.s;
const generic=p=>/\b(spp?\.|hybrid|group|cultivars)/i.test(p.s)||p.s.trim().split(/\s+/).length===1;
// Distractor plants for `p`: other genera first; same-genus species only when a small pool leaves no choice.
export function distractors(pool,p){const far=pool.filter(q=>!confusable(p,q));if(new Set(far.map(q=>q.n)).size>=3)return far;return [...far,...pool.filter(q=>q!==p&&genusOf(q)===genusOf(p)&&q.s!==p.s&&q.n.toLowerCase()!==p.n.toLowerCase()&&!generic(q)&&!generic(p))]}
export function role(p){
 if(roleOverride[p.id])return roleOverride[p.id];
 if(['spike','plume'].includes(p.form))return 'Line';
 if(['cloud','spray'].includes(p.form))return 'Filler';
 if(['daisy','globe','cup','bulb','spathe','orchid','mound'].includes(p.form))return 'Focal';
 return 'Foliage';
}
export function layer(p){if(['tree','conifer'].includes(p.form))return 'Canopy';if(['shrub','palm','vine'].includes(p.form))return 'Middle';return 'Front'}
export const topics=['Name that plant','Botanical names','Field marks','Floriculture','Nursery bench','Forest ID','Bulbs & storage','Design roles'];
export function pick(list,rng=Math.random){return list[Math.floor(rng()*list.length)]}
export function mix(list,rng=Math.random){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// `size` is optional: callers that omit it keep the original five-plant round.
export function quiz(data,topic,misses=[],rng=Math.random,size=5){
 let pool=data;
 const track={'Floriculture':'F','Nursery bench':'N','Forest ID':'T'}[topic];
 if(track)pool=data.filter(p=>p.ref.some(r=>r.startsWith(track)));
 if(topic==='Bulbs & storage')pool=data.filter(p=>storageOrgans[p.id]);
 if(topic==='Design roles')pool=data.filter(p=>p.ref.some(r=>r[0]==='F'));
 const review=mix(pool.filter(p=>misses.includes(p.id)),rng).slice(0,Math.max(2,Math.round(size*.4)));
 const plants=mix([...review,...mix(pool.filter(p=>!review.includes(p)),rng).slice(0,size-review.length)],rng);
 return plants.map((p,i)=>{
  let kind=topic;if(track)kind=['Field marks','Botanical names','Name that plant'][i%3];
  let prompt,answer,others,why=p.clue;
  if(kind==='Bulbs & storage'){prompt='Which storage organ belongs to '+p.n+'?';answer=storageOrgans[p.id];others=Object.keys(organTip).filter(o=>!(o==='corm'&&['F106','F118','F137'].includes(p.id))&&!(o==='rhizome'&&p.id==='F228'));why=organTip[answer]+(p.id==='F228'?' Colored florist calla hybrids grow from tubers; the white calla (Zantedeschia aethiopica) is rhizomatous.':'')}
  else if(kind==='Design roles'){prompt='Which role does '+p.n+' fill in this studio’s planting palette?';answer=role(p);others=['Line','Filler','Focal','Foliage'];why=(roleOverride[p.id]?p.n+' is used as '+answer.toLowerCase()+' material in floral design.':formNames[p.form]+' is assigned to the '+answer.toLowerCase()+' palette for this game.')}
  else if(kind==='Botanical names'){prompt='Choose the botanical label for '+p.n+'.';answer=p.s;others=distractors(pool,p).map(q=>q.s)}
  else{prompt=kind==='Field marks'?p.clue:'Which common name belongs to '+p.s+'?';answer=p.n;others=distractors(pool,p).map(q=>q.n)}
  return {id:p.id,prompt,answer,options:mix([answer,...mix([...new Set(others)].filter(s=>s!==answer),rng).slice(0,3)],rng),why:p.n+' · '+p.s+'. '+why};
 });
}
export const designs=[
 {name:'Floral design show',brief:'Arrange a tall line stem, a focal bloom and a fine filler. Use three distinct plants and vary the display colors.',slots:['Line','Focal','Filler'],match:(p,s)=>role(p)===s,variety:p=>p.color},
 {name:'Nursery landscape plan',brief:'Place a canopy at the back, a woody middle layer, and a low foreground. Show three different growth forms.',slots:['Canopy','Middle','Front'],match:(p,s)=>layer(p)===s,variety:p=>p.form},
 {name:'Woodland exhibition',brief:'Plan a broadleaf canopy, a conifer collection and a companion understory. Include at least two forestry-list specimens.',slots:['Broadleaf','Conifer','Understory'],match:(p,s)=>s==='Broadleaf'?p.form==='tree':s==='Conifer'?p.form==='conifer':layer(p)!=='Canopy',forest:true}
];
export function judge(type,plants){
 const d=designs[type];const scores=plants.map((p,i)=>[d.slots[i],d.match(p,d.slots[i])?25:0]);
 scores.push(['Three distinct plants',new Set(plants.map(p=>p.id)).size===3?15:0]);
 scores.push([d.forest?'Two forestry specimens':'Palette variety',d.forest?(plants.filter(p=>p.ref.some(x=>x[0]==='T')).length>=2?10:0):new Set(plants.map(d.variety)).size>=3?10:0]);return scores;
}
export function exhibitPositions(type,style,shifts){
 const centers=type===0?[[[100,54],[140,31],[180,58]],[[108,38],[142,47],[182,63]],[[98,59],[140,41],[182,59]]]:
 [[[109,45],[165,68],[212,93]],[[200,42],[115,70],[160,96]],[[151,40],[212,68],[96,92]]];
 return centers[style].map(([x,y],i)=>[x+shifts[i][0],y+shifts[i][1]]);
}
export function judgeStaging(type,plants,style,shifts){
 const rows=judge(type,plants).map(([label,points],i)=>[label,i<3?points*.8:points]);
 const pts=exhibitPositions(type,style,shifts);
 const spacing=Math.min(...pts.flatMap(([x,y],i)=>pts.slice(i+1).map(([u,v])=>Math.hypot(x-u,y-v))));
 const form=type===0?pts[0][1]+6<pts[1][1]:pts[0][1]+10<pts[1][1]&&pts[1][1]+10<pts[2][1];
 rows.push(['Space around specimens',spacing>=33?7:spacing>=22?4:0],[type===0?'Line rises above focal flower':'Back-to-front depth',form?8:0]);
 return rows;
}
export const grade=score=>score>=90?'Gold':score>=70?'Silver':score>=50?'Bronze':'Exhibitor';
export function fresh(){return {v:1,coins:85,day:1,zones:1,glass:0,owned:Object.fromEntries(starter.map(id=>[id,{zone:0,ready:1}])),studied:{},mistakes:[],wins:[],best:{},orders:[],awards:[],session:null}}
export const count=s=>Object.keys(s.discovered??s.owned).length;
export function unlockZone(s){const next=zones[s.zones];if(!next||s.coins<next[2]||count(s)<next[3])return false;s.coins-=next[2];s.zones++;return true}
export function space(s,z){return Number.isInteger(z)&&z>=0&&z<s.zones&&Object.values(s.owned).filter(x=>x.zone===z).length<zones[z][1]}
// Stock rarity is an arcade supply rule, independent of conservation status.
export function nurseryTier(p){
 const rank=seedOf('nursery/'+p.id)%100;
 return rank<8?2:rank<32?1:0;
}
export const supplyNames=['Standard stock','Limited stock','Rare stock'];
export function market(data,s){
 const season=daySeason(s.day),available=data.filter(p=>offerSeason(p)===season&&(s.day+seedOf(p.id))%[1,2,3][nurseryTier(p)]===0),sorted=available.slice().sort((a,b)=>seedOf(a.id+'week'+s.day)-seedOf(b.id+'week'+s.day));
 return [...sorted.filter(p=>!s.owned[p.id]),...sorted.filter(p=>s.owned[p.id])].slice(0,9);
}
export function acquire(s,p,z,cost){if(s.owned[p.id]||!space(s,z)||s.coins<cost)return false;s.coins-=cost;s.owned[p.id]={zone:z,ready:s.day+2};if(s.discovered)s.discovered[p.id]=true;return true}
export function harvest(s,p){const x=s.owned[p.slot||p.id];if(!x||x.ready>s.day)return 0;const fee=5+Math.floor(price(p)/4)+(x.zone===3?s.glass*2:0);s.coins+=fee;x.ready=s.day+Math.max(1,3-(x.zone===3?s.glass:0));return fee}
export function milestones(s,total){
 const list=[[10,45],[25,90],[50,180],[100,350],[200,700],[total,1500]];const earned=[];
 for(const [goal,reward] of list)if(count(s)>=goal&&!s.awards.includes(goal)){s.awards.push(goal);s.coins+=reward;earned.push(goal+' specimens · +'+reward+' coins')}return earned;
}

export function benchMath(data,rng=Math.random){
 return mix(data,rng).slice(0,5).map((p,i)=>{
  const units=4+Math.floor(rng()*8),rows=3+Math.floor(rng()*4),unit=price(p);
  const tasks=[
   ['A florist orders '+units+' stems at '+unit+' coins each. What is the invoice total?',units*unit,'Multiply stem count by price per stem.'],
   ['A bed has '+rows+' rows with '+units+' planting positions per row. How many plants fill it?',rows*units,'Multiply rows by positions in each row.'],
   ['The nursery packs '+(rows*units)+' liners into trays of '+units+'. How many full trays are needed?',rows,'Divide total liners by tray capacity.'],
   ['An order for '+units+' specimens brings in '+(unit*units)+' coins. Production cost is '+(unit-5)+' per plant. What is the gross profit?',5*units,'Subtract the total production cost from sales revenue.'],
   ['A '+units+' m by '+rows+' m rectangular bed needs mulch. What is its surface area in square meters?',units*rows,'Area equals length times width.']
  ];
  const [prompt,value,why]=tasks[i],answer=String(value);
  return {id:p.id,prompt:p.n+' order · '+prompt,answer,options:mix([answer,String(value+units),String(value+units+2),String(Math.max(0,value-2))],rng),why,math:true};
 });
}
