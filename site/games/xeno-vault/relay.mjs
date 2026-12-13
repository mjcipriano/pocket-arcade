export const routes=['Vela','Lyra','Draco'];
export function startRelay(stake){
  return {stake,scans:3,lanes:[[0,0,0],[0,0,0],[0,0,0]],lastLane:-1};
}
export function relayValue(relay){
  return relay.lanes.reduce((total,row)=>total+row.reduce((a,b)=>a+b,0)+(row.every(Boolean)?3:0),0)*relay.stake/5;
}
export function scanLane(state,lane,rng=Math.random){
  const relay=state.relay;
  if(!relay || !Number.isInteger(lane) || !relay.lanes[lane]?.includes(0))return false;
  relay.lanes[lane]=relay.lanes[lane].map(value=>value || (rng()<.45?1+Math.floor(rng()*3):0));
  relay.lastLane=lane;
  if(relay.lanes[lane].every(Boolean)&&state.career)state.career.lane=true;
  relay.scans--;
  const award=relayValue(relay);
  state.message=routes[lane]+' scanned · '+award+' credits stored';
  if(!relay.scans){
    state.credits+=award;state.best=Math.max(state.best,award);state.last=award;
    if(state.career){state.career.won+=award;state.career.bestWin=Math.max(state.career.bestWin,award);}
    if(state.flight)state.flight.peak=Math.max(state.flight.peak,state.credits);
    state.relay=null;state.message='Relay transmitted · '+award+' credits collected';
  }
  return true;
}
