import {daySeason,price,nurseryTier,seedOf,formNames,storageOrgans,space} from './rules.mjs';

// A six-day season represents a temperate teaching garden. Unlisted taxa use
// neutral site conditions. Market traits are assigned only to supported groups.
const groups={
 indoor:'Aglaonema Cattleya Cissus Cycas Cymbidium Exacum Gibasis Hippeastrum Paphiopedilum Plerandra Saintpaulia Schlumbergera Sinningia Stephanotis Tillandsia Zamia Aechmea Alocasia Aloe Anthurium Aphelandra Araucaria Aspidistra Calathea Chamaedorea Chlorophytum Codiaeum Cordyline Crassula Dieffenbachia Dracaena Epipremnum Ficus Fittonia Gynura Heptapleurum Hoya Hypoestes Kalanchoe Maranta Monstera Nephrolepis Peperomia Phalaenopsis Philodendron Pilea Sansevieria Schefflera Spathiphyllum Syngonium Zamioculcas',
 shade:'Aspidistra Astilbe Aucuba Brunnera Caladium Camellia Cornus Helleborus Hosta Hydrangea Pachysandra Polystichum Tiarella',
 indirect:'Aglaonema Cissus Paphiopedilum Saintpaulia Schlumbergera Sinningia Aechmea Alocasia Anthurium Aphelandra Aspidistra Calathea Chamaedorea Chlorophytum Dieffenbachia Dracaena Epipremnum Fittonia Heptapleurum Hoya Maranta Monstera Nephrolepis Peperomia Phalaenopsis Philodendron Pilea Sansevieria Spathiphyllum Syngonium',
 sun:'Achillea Ageratum Aloe Antirrhinum Aristida Callistephus Canna Celosia Coreopsis Cosmos Crassula Dahlia Echinacea Echinocactus Gaillardia Gazania Gladiolus Gomphrena Helianthus Juniperus Lavandula Opuntia Petunia Pinus Portulaca Rudbeckia Sedum Sempervivum Tagetes Zinnia',
 dry:'Aloe Crassula Echeveria Echinocactus Hesperaloe Lavandula Opuntia Portulaca Sansevieria Sedum Sempervivum Yucca',
 moist:'Astilbe Calathea Colocasia Cyperus Fittonia Maranta Nephrolepis Taxodium',
 spring:'Cercis Crocus Forsythia Hyacinthus Muscari Narcissus Tulipa',
 summer:'Celosia Cosmos Dahlia Echinacea Gaillardia Gladiolus Helianthus Hibiscus Liatris Rudbeckia Tagetes Zinnia',
 autumn:'Chrysanthemum Hylotelephium Solidago',
 hardy:'Abies Acer Alnus Betula Carpinus Carya Cercis Chamaecyparis Cornus Fagus Fraxinus Ginkgo Hosta Larix Liquidambar Liriodendron Picea Pinus Platanus Populus Pseudotsuga Quercus Salix Taxodium Thuja Tilia Tsuga Ulmus',
 deciduous:'Acer Alnus Betula Carpinus Carya Cercis Fagus Fraxinus Ginkgo Larix Liquidambar Liriodendron Platanus Populus Salix Taxodium Tilia Ulmus',
 seed:'Ammi Anethum Aquilegia Callistephus Carthamus Centaurea Cercis Cleome Consolida Eucalyptus Matthiola Moluccella Papaver Scabiosa Amaranthus Abies Acer Ageratum Alnus Antirrhinum Betula Calendula Callistephus Celosia Cleome Coleus Coreopsis Cosmos Dianthus Echinacea Fagus Gaillardia Gomphrena Helianthus Impatiens Lavandula Liatris Lobularia Ocimum Petroselinum Picea Pinus Quercus Rudbeckia Salvia Tagetes Zinnia',
 cutting:'Aglaonema Cissus Gibasis Plerandra Saintpaulia Schlumbergera Sinningia Abelia Aucuba Begonia Buxus Camellia Coleus Crassula Epipremnum Ficus Fittonia Forsythia Fuchsia Hedera Hoya Hydrangea Hypoestes Lavandula Ocimum Pelargonium Peperomia Philodendron Pilea Plectranthus Pothos Salix Sedum Solenostemon Syngonium Tradescantia Vinca',
};
const genera=Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,new Set(v.split(' '))]));
export const sites=[
 {light:'mixed',name:'Open beds beside the cottage',detail:'Garden sun with afternoon shelter.'},
 {light:'filtered',warm:true,name:'Shaded potting porch',detail:'Enclosed windows keep tender foliage warm.'},
 {light:'sun',name:'Sunny cutting field',detail:'Open skies suit sun-loving flowers.'},
 {light:'sun',warm:true,name:'Heated glasshouse',detail:'Bright growing benches stay warm through winter.'},
 {light:'sun',name:'Irrigated nursery rows',detail:'Irrigation helps moisture-loving stock.'},
 {light:'filtered',name:'Woodland shade garden',detail:'A high canopy shelters shade plants.'},
 {light:'mixed',name:'Parkland arboretum',detail:'Mixed light and open ground for woody collections.'},
 {light:'filtered',warm:true,name:'Tropical conservatory',detail:'Filtered glass and warm, humid air suit tender foliage.'}
];
const profiles=new Map();
export function profile(p){
 if(profiles.has(p.id))return profiles.get(p.id);
 const genus=p.s.split(/\s+/)[0],has=k=>genera[k].has(genus);
 const tags=[formNames[p.form]],kinds=['Potted plant'];
 const indoor=has('indoor'),light=has('shade')||has('indirect')?'filtered':has('sun')?'sun':'mixed';
 if(indoor)tags.push('Indoors');else if(has('hardy')||has('sun')||has('shade')||p.ref.some(x=>x[0]==='T'))tags.push('Outdoors');
 if(has('shade'))tags.push('Part shade');if(has('indirect'))tags.push('Indirect light');if(has('sun'))tags.push('Full sun');
 if(has('dry'))tags.push('Low water');if(has('moist'))tags.push('Even moisture');
 // Autumn-flowering saffron crocus is an exception to spring crocuses.
 let bloom=/Crocus sativus/.test(p.s)?2:has('spring')?0:has('summer')?1:has('autumn')?2:null;
 if(bloom!==null)tags.push(['Spring bloom','Summer bloom','Autumn bloom'][bloom]);
 if(has('deciduous')||genus==='Hosta')tags.push('Spring leaf-out');
 if(storageOrgans[p.id])tags.push('Storage organ');
 if(['tree','conifer'].includes(p.form))tags.push('Canopy layer');
 if(['vine','trail','runner'].includes(p.form))tags.push(p.form==='vine'?'Climbing habit':'Spreading habit');
 if(['daisy','globe','spike','bulb','spathe','spray','cup','plume'].includes(p.form))tags.push('Showy flowers');
 if(['leaf','fern','rosette','grass','palm'].includes(p.form))tags.push('Foliage texture');
 if(p.ref.some(r=>r.startsWith('T')))tags.push('Forestry collection');
 if(['F164','F229','A34','F102','F126','F162','F189'].includes(p.id))tags.push('Annual');
 if(has('cutting'))kinds.push('Cutting');if(has('seed')&&!/[‘’×]|hybrid/i.test(p.s))kinds.push('Seed packet');
 const tender=indoor||tags.includes('Annual')||/^(Colocasia|Freesia|Gladiolus|Eustoma|Portulaca|Primula malacoides|Rhododendron simsii|Senecio rowleyanus|Cyclamen|Euphorbia milii|Pericallis|Allamanda|Alternanthera|Angelonia|Acalypha|Ageratum|Anigozanthos|Bursera|Chamelaucium|Chrysobalanus|Conocarpus|Cymbopogon|Echeveria|Echinocactus|Leucadendron|Leucospermum|Ocimum|Paphiopedilum|Rumohra|Swietenia|Alocasia|Amaranthus|Ananas|Annona|Asparagus|Begonia|Bismarckia|Bougainvillea|Breynia|Bupleurum|Caladium|Calibrachoa|Canna|Capsicum|Catharanthus|Celosia|Chamaedorea|Chrysophyllum|Coccoloba|Coffea|Coleus|Craspedia|Cuphea|Curcuma|Dahlia|Delonix|Dendrobium|Duranta|Euphorbia pulcherrima|Fuchsia|Gardenia|Gerbera|Gomphrena|Heliconia|Hibiscus rosa-sinensis|Impatiens|Ipomoea batatas|Justicia|Lantana|Mangifera|Mandevilla|Melaleuca|Nerium|Osteospermum|Pelargonium|Pentas|Petunia|Phoenix|Pleroma|Plumeria|Plumbago|Plectranthus|Protea|Ruellia|Salvia splendens|Solenostemon|Strelitzia|Syagrus|Tagetes|Thunbergia|Tradescantia|Washingtonia|Zantedeschia|Zingiber|Zinnia)(?: |$)/.test(p.s);
 const obj={tags,kinds,indoor,tender,light,bloom,dry:has('dry'),moist:has('moist'),deciduous:has('deciduous')||genus==='Hosta'};
 profiles.set(p.id,obj);return obj;
}
export function initialize(s){
 s.receipts??=[];s.sales??=0;s.points??=0;s.earned??=0;s.honors??=[];s.title??='Home gardener';s.lots??={};s.turn??=0;s.hut??={benches:2,trays:[]};s.area??=0;s.discovered??={};for(const id of Object.keys(s.owned))s.discovered[id.split('~')[0]]=true;
 for(const x of Object.values(s.owned)){x.age??=8;x.health??=100;x.watered??=s.day-1;x.seedDay??=s.day+2}
}
export function earn(s,n){s.points+=n;s.earned+=n}
export const level=s=>1+Math.floor(Math.sqrt(s.earned/35));
export const honors=[
 ['Market gardener',25,2,'Title'],['Copper watering can',45,2,'Award'],['Glasshouse keeper',80,3,'Title'],
 ['Blue ribbon rosette',120,3,'Award'],['Master plantsmith',220,4,'Title'],['Golden trowel',320,5,'Award'],
 ['Keeper of the arboretum',550,6,'Title'],['Founder’s show cup',850,7,'Award']
];
export function conditions(p,x,s){
 const t=profile(p),z=sites[x.zone],winter=daySeason(s.day)===3&&!z.warm;
 const cold=winter&&t.tender,dim=t.light!=='mixed'&&z.light!=='mixed'&&t.light!==z.light;
 const dry=s.day-x.watered>(t.dry?7:t.moist?2:4)+(x.zone===4||x.zone===7?3:0);
 return {cold,dim,dry,sleep:winter&&t.deciduous};
}
export function stage(p,x,s){
 if(!x.health)return 'Spent';
 if(x.health<=25)return 'Dying';
 if(x.health<=50)return 'Wilting';
 const c=conditions(p,x,s);if(c.cold)return 'Frost stress';if(c.sleep)return 'Dormant';
 if(x.age<2)return 'Sprout';
 if(x.age<5)return 'Young';
 if(profile(p).bloom===daySeason(s.day))return 'In bloom';
 return 'Mature';
}
export function productive(p,x,s){return x&&x.ready<=s.day&&['Mature','In bloom'].includes(stage(p,x,s))}
export function advance(s,map){
 s.day++;s.orders=[];s.turn=0;s.customer=null;
 for(const [id,x] of Object.entries(s.owned)){
  if(!x.health)continue;
  const c=conditions(map.get(id.split('~')[0]),x,s);
  const harm=(c.cold?27:0)+(c.dry&&!c.sleep?9:0)+(c.dim&&!c.sleep?3:0);
  x.health=Math.min(100,Math.max(0,x.health+(harm?-harm:3)));
  if(!c.sleep&&x.health>25)x.age+=harm?0.5:1;
 }
}
export function water(s,x,p){
 if(!x.health||x.watered===s.day)return false;
 const needed=s.day-x.watered>=2||x.health<90;x.watered=s.day;if(!p||!conditions(p,x,s).cold)x.health=Math.min(100,x.health+9);if(needed)earn(s,1);return true;
}
export function seedAge(p){return ['tree','conifer'].includes(p.form)?12:7}
export function seedReady(s,p){
 const x=s.owned[p.slot||p.id];return x&&x.age>=seedAge(p)&&s.day>=x.seedDay&&['Mature','In bloom'].includes(stage(p,x,s))&&!conditions(p,x,s).cold;
}
export function canPack(s,p,kind){
 if(!profile(p).kinds.includes(kind))return false;
 if(kind==='Seed packet')return seedReady(s,p);
 if(kind==='Potted plant'&&profile(p).kinds.includes('Cutting'))return false;
 return productive(p,s.owned[p.slot||p.id],s)&&!conditions(p,s.owned[p.slot||p.id],s).cold;
}
function addLot(s,id,kind,num){const lot=s.lots[id]??={};lot[kind]=(lot[kind]||0)+num}
export function propagate(s,p,kind){
 if(!canPack(s,p,kind))return false;
 const x=s.owned[p.slot||p.id];
 const established=x.age>=18&&x.health>=85;
 addLot(s,p.id,kind,(kind==='Seed packet'?3:kind==='Cutting'?2:1)+(established?1:0));
 if(kind==='Seed packet')x.seedDay=s.day+(seedAge(p)>7?8:5);
 else x.ready=s.day+2;
 earn(s,2);return true;
}
export function rootCutting(s,p){
 if(!profile(p).kinds.includes('Cutting')||!s.lots[p.id]?.Cutting||s.hut.trays.length>=s.hut.benches)return false;
 s.lots[p.id].Cutting--;const days=['shrub','tree','conifer'].includes(p.form)?5:3;
 s.hut.trays.push({id:p.id,start:s.day,finish:s.day+days});return true;
}
export function liftTray(s,index){
 const tray=s.hut.trays[index];if(!tray||s.day<tray.finish)return false;
 addLot(s,tray.id,'Potted plant',1);s.hut.trays.splice(index,1);earn(s,5);return true;
}
export function transplant(s,p,z,kind='Potted plant'){
 if(!['Seed packet','Potted plant'].includes(kind)||!space(s,z)||!s.lots[p.id]?.[kind])return false;
 s.plantSerial=(s.plantSerial||0)+1;
 const slot=s.owned[p.id]?p.id+'~'+s.plantSerial:p.id;
 s.owned[slot]={zone:z,age:kind==='Seed packet'?0:2,health:100,watered:s.day,ready:s.day+2,seedDay:s.day+5};
 s.discovered[p.id]=true;s.lots[p.id][kind]--;return true;
}
export function benchCost(s){return 45*(s.hut.benches/2)**2}
export function expandHut(s){
 const cost=benchCost(s);if(s.coins<cost)return false;s.coins-=cost;s.hut.benches+=2;return true;
}
export function inventory(s,pool){
 const beds=new Map();for(const slot of Object.keys(s.owned)){const id=slot.split('~')[0];if(!beds.has(id))beds.set(id,[]);beds.get(id).push(slot)}
 return pool.flatMap(p=>profile(p).kinds.flatMap(kind=>{
 const n=s.lots[p.id]?.[kind]||0,lines=n?[{p,kind,n,source:'packed'}]:[];
 if(kind==='Potted plant')for(const slot of beds.get(p.id)||[]){if(s.forcing?.id!==slot&&['Mature','In bloom'].includes(stage(p,s.owned[slot],s)))lines.push({p,kind,n:1,source:'garden',slot})}
 return lines;
 }));
}
export function stockStarter(s,pool){
 if(s.stallOpened)return;s.stallOpened=true;
 for(const p of pool.filter(p=>s.owned[p.id]))for(const kind of profile(p).kinds.filter(k=>k!=='Seed packet')){const lot=s.lots[p.id]??={};lot[kind]=(lot[kind]||0)+1}
}
export const dailyVisitors=s=>Math.min(10,5+Math.floor((level(s)-1)/2));
const shoppingNotes={'Spring leaf-out':'I want to see fresh leaves emerge in spring.','Part shade':'It will sit under a tree with afternoon shade.','Full sun':'The bed gets direct sun most of the day.','Low water':'I want something that can go between waterings.','Indoors':'I need something for inside my home.','Outdoors':'I’m planting outside.','Indirect light':'The room is bright, but the sun doesn’t reach the leaves.','Even moisture':'I can keep the soil evenly moist.','Spring bloom':'I want flowers in spring.','Summer bloom':'I want flowers in summer.','Autumn bloom':'I want flowers in autumn.','Foliage texture':'The leaves should be part of the display.'};
export function requestText(order){return order.needs.map(t=>shoppingNotes[t]||'I’m looking for '+t.toLowerCase()+'.').join(' ')}
const visitors=[['Rae','I’m choosing a plant for the library.'],['Ellis','I have a spot picked out at home.'],['Tess','I’m putting together a gift for a neighbor.'],['Jo','The garden club asked me to shop for them.'],['Wren','I brought a wish list to the market.'],['Milo','I’d love your help choosing something today.']];
export function customer(s,pool,all){
 const key=[s.day,s.turn,s.active].join('/');if(s.customer?.key===key)return s.customer;
 const items=inventory(s,pool);if(!items.length||s.turn>=dailyVisitors(s))return null;
 const rng=seedOf(key+' stall'),item=items[rng%items.length],traits=[...profile(item.p).tags].sort((a,b)=>seedOf(a+key)-seedOf(b+key));
 const needs=traits.slice(0,1+rng%Math.min(4,traits.length));
 const freq=all.filter(p=>needs.every(t=>profile(p).tags.includes(t))).length/all.length;
 const rare=freq<0.035?3:freq<0.12?2:1;
 const [name,greeting]=visitors[(s.day+s.turn)%visitors.length];
 return s.customer={key,name,greeting,needs,kind:item.kind,rare};
}
export function quote(order,p,kind){
 const fits=order.needs.filter(x=>profile(p).tags.includes(x)).length,valid=fits===order.needs.length&&kind===order.kind;
 const base=Math.round(price(p)*({'Cutting':.7,'Seed packet':.45,'Potted plant':1.25}[kind]));
 const requestBonus=5*order.needs.length**2+8*(order.rare-1),supplyBonus=[0,9,24][nurseryTier(p)],bonus=requestBonus+supplyBonus;
 return {fits,valid,base,bonus,requestBonus,supplyBonus,coins:base+bonus,points:3+2*order.needs.length+3*(order.rare-1)+2*nurseryTier(p)};
}
export function sell(s,order,p,kind,source='packed',slot=p.id){
 const q=quote(order,p,kind),lot=s.lots[p.id];if(order!==s.customer||!q.valid)return false;
 if(source==='garden'){
  if(slot.split('~')[0]!==p.id||kind!=='Potted plant'||!s.owned[slot]||s.forcing?.id===slot||!['Mature','In bloom'].includes(stage(p,s.owned[slot],s)))return false;
  delete s.owned[slot];
 }else{if(!lot?.[kind])return false;lot[kind]--}
 s.coins+=q.coins;earn(s,q.points);s.turn++;s.sales++;
 s.receipts.unshift({day:s.day,name:order.name,plant:p.n,kind,needs:order.needs,base:q.base,requestBonus:q.requestBonus,supplyBonus:q.supplyBonus,points:q.points});
 s.receipts.length=Math.min(s.receipts.length,25);s.customer=null;return q;
}
