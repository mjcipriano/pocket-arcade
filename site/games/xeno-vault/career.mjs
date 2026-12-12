// Long-term progress that survives each flight: sectors, ally bonds, missions and lifetime stats.
export const fuelPerFlight=50;
export const sectors=[
  {name:'Outer orbit',at:0,perk:'Home sector. Standard rules.',color:'#7a8cff'},
  {name:'Ember Belt',at:40,perk:'Meteor showers forge four wilds instead of three.',color:'#ff9a62'},
  {name:'Glass Nebula',at:120,perk:'Gravity chains can climb to ×4.',color:'#7fe9d8'},
  {name:'Vault Gate',at:250,perk:'The orbital jackpot grows half again as fast.',color:'#ffd76a'}
];
const blank=()=>({spins:0,wagered:0,won:0,vaults:0,flights:0,bestFlight:0,bestWin:0,ratio:0,chain:1,lane:false,events:{},allies:{Oracle:0,Warden:0,Salvager:0},done:{}});
export function career(s){
  const base=blank(),c=s.career??{};
  s.career={...base,...c,events:{...c.events},allies:{...base.allies,...c.allies},done:{...c.done}};
  s.flight??={spins:0,peak:s.credits};
  return s.career;
}
export const sectorOf=s=>sectors.findLastIndex(sector=>sector.at<=(s.career?.spins??0));
// Bonds grow every third contact with the same ally, up to level 5.
export const allyLevel=(s,alien)=>Math.min(5,1+Math.floor((s.career?.allies?.[alien]??0)/3));
export const fuelLeft=s=>Math.max(0,fuelPerFlight-(s.flight?.spins??0));
export const missions=[
  {id:'survey',name:'Sector surveyor',goal:'Witness all six anomalies',reward:300,progress:c=>Object.keys(c.events).length+'/6',test:c=>Object.keys(c.events).length>=6},
  {id:'vault',name:'Vault breaker',goal:'Open the orbital jackpot',reward:500,test:c=>c.vaults>=1},
  {id:'chain',name:'Gravity well',goal:'Land a ×3 gravity chain',reward:200,test:c=>c.chain>=3},
  {id:'nova',name:'Supernova',goal:'Win 30× your bet on one spin',reward:300,test:c=>c.ratio>=30},
  {id:'envoy',name:'Diplomat',goal:'Make contact with all three allies',reward:200,progress:c=>Object.values(c.allies).filter(Boolean).length+'/3',test:c=>Object.values(c.allies).every(Boolean)},
  {id:'bond',name:'Old friends',goal:'Raise any ally to bond level 3',reward:300,test:c=>Object.values(c.allies).some(n=>n>=6)},
  {id:'lane',name:'Clear channel',goal:'Fill a whole Echo Relay lane',reward:150,test:c=>c.lane},
  {id:'rich',name:'High orbit',goal:'Finish a flight with 2,500 credits',reward:400,test:c=>c.bestFlight>=2500},
  {id:'veteran',name:'Deep space veteran',goal:'Fly 250 paid spins',reward:500,progress:c=>Math.min(250,c.spins)+'/250',test:c=>c.spins>=250}
];
// Pay out any missions completed since the last check and return them for the announcement.
export function settle(s){
  const c=career(s),earned=[];
  for(const m of missions)if(!c.done[m.id]&&m.test(c)){c.done[m.id]=true;s.credits+=m.reward;earned.push(m)}
  return earned;
}
