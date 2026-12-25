import {fx} from '../../shared/feedback.mjs';
import {charts,chartAt,dailyChart,startRun,tiles,sail,canMove,canDock,cost,best,stars,neighbors} from './voyage.mjs';
import {piece,sea,cove,lift} from './art.mjs';
const $=id=>document.getElementById(id),key='pocket-arcade.tideline.v2';
const today=()=>new Date().toISOString().slice(0,10);
// The expedition slot keeps its original save shape; the daily chart has its own route.
let data={route:[],landed:[],records:[],banked:false,mode:'expedition',daily:{date:today(),route:[],banked:false,best:0}};
try{
 const d=JSON.parse(localStorage.getItem(key));
 if(d&&Array.isArray(d.landed)&&d.landed.length<400&&d.landed.every((v,i)=>Number.isInteger(v)&&v>=chartAt(i).quota)){
  data.landed=d.landed;data.route=Array.isArray(d.route)?d.route:[];data.banked=d.banked===true;
  if(Array.isArray(d.records))data.records=d.records.map(v=>Number.isInteger(v)?v:0);
 }
 if(d?.mode==='daily')data.mode='daily';
 if(d?.daily?.date===today()&&Array.isArray(d.daily.route))data.daily={date:today(),route:d.daily.route,banked:d.daily.banked===true,best:Number.isInteger(d.daily.best)?d.daily.best:0};
}catch{}
const daily=()=>data.mode==='daily';
const slot=()=>daily()?data.daily:data;
const chart=()=>daily()?dailyChart(data.daily.date):chartAt(data.landed.length);
function replay(){
 const s=slot(),c=chart();
 let run=startRun(c),valid=[];
 for(const n of s.route){
  if(!Number.isInteger(n)||!canMove(c,run,n))break;
  run=sail(c,run,n);valid.push(n);
 }
 s.route=valid;
 if(s.banked&&canDock(c,run))run.phase='landed';
 s.banked=run.phase==='landed';return run;
}
let run=replay(),moved=false;
function save(){
 try{localStorage.setItem(key,JSON.stringify(data))}catch{}
 const done=data.landed.length+(data.banked&&!daily()?1:0);
 if(done)fx.badge('tideline',done+' chart'+(done===1?'':'s')+' landed');
}
function refresh(){
 if(run.phase==='landed'){
  const s=slot();s.banked=true;
  if(daily())data.daily.best=Math.max(data.daily.best,run.pearls);
  else data.records[data.landed.length]=Math.max(data.records[data.landed.length]??0,run.pearls);
 }
 save();draw();
}
function move(n){
 const c=chart();
 if(!canMove(c,run,n))return;
 slot().route.push(n);run=sail(c,run,n);moved=true;
 const l=run.last;
 if(run.phase==='landed')fx.cue('win');
 else if(run.phase==='stranded')fx.cue('lose');
 else if(l.haul)fx.cue('coin',1+l.haul*.05);
 else if(l.buoy)fx.cue('good');
 else if(l.warped||l.pushed)fx.cue('whoosh');
 else fx.cue('water');
 refresh();
}
const arrows={'<':['←','west'],'>':['→','east'],'^':['↑','north'],'v':['↓','south']};
function symbol(t,empty,hidden){
 if(t==='H')return ['⚓','Harbor','harbor'];
 if(t==='#')return ['▲','Reef','rock'];
 if(t==='~')return ['≈','Shallows','shallow'];
 if(t==='W')return ['◎','Whirlpool','whirl'];
 if(arrows[t])return [arrows[t][0],'Current flowing '+arrows[t][1],'current'];
 if(!empty&&t==='B')return ['⚑','Supply buoy','buoy'];
 if(!empty&&/\d/.test(t))return hidden?['● ?','Pearl bed hidden by fog','pearl fog']:['● '+t,t+' pearls','pearl'];
 return ['∿','Open water','water'];
}
// Which painted piece stands on a square. Reefs alternate so clusters do not look stamped.
function pictured(t,n,empty,hidden){
 if(t==='H')return 'harbor';if(t==='#')return n>>1&1?'reef':'reef2';if(t==='~')return 'shallows';if(t==='W')return 'whirl';
 if(arrows[t])return 'current';if(!empty&&t==='B')return 'buoy';
 if(/\d/.test(t))return empty?'empty':hidden?'fog':'pearl'+Math.max(2,Math.min(5,Number(t)));
 return null;
}
const turn={'>':0,'v':90,'<':180,'^':270};
for(const el of document.querySelectorAll('[data-piece]'))el.prepend(piece(el.dataset.piece));
const starText=n=>'★'.repeat(n)+'☆'.repeat(3-n);
function draw(){
 const c=chart(),map=tiles(c),s=slot(),won=run.phase==='landed',failed=run.phase==='stranded',leg=data.landed.length,max=best(c);
 const finale=!daily()&&leg===charts.length-1;
 $('name').textContent=c.name;$('leg').textContent=daily()?'Daily':String(leg+1);$('haul').textContent=run.pearls+' / '+c.quota;$('time').textContent=run.time;
 $('objective').textContent='Deliver '+c.quota+' pearls to the harbor. Gold haul: '+c.gold+'. Perfect: '+max+'.';
 for(const b of document.querySelectorAll('#modes button'))b.setAttribute('aria-pressed',b.dataset.mode===data.mode);
 const water=daily()?new Date(data.daily.date).getUTCDate():leg;
 $('board').style.backgroundImage=sea(water);$('board').style.backgroundColor=lift(water);$('banner').style.setProperty('--cove',cove(water));
 const legend=[];
 if(map.includes('#'))legend.push(['reef','Reef']);if(map.includes('~'))legend.push(['shallows','Shallows −2']);if(map.includes('B'))legend.push(['buoy','Buoy +3']);
 if(/[<>^v]/.test(map))legend.push(['current','Current']);if(map.includes('W'))legend.push(['whirl','Whirlpool']);if(c.fog?.length)legend.push(['fog','Fog']);
 $('extraKey').replaceChildren(...legend.map(([name,text])=>{const el=document.createElement('span');el.append(piece(name),text);return el}));
 // Fog lifts from any pearl bed next to a square the boat has visited.
 const near=new Set((run.seen??[]).flatMap(p=>[p,...neighbors(p)]));
 $('board').replaceChildren(...Array.from(map,(t,n)=>{
  const boat=n===run.pos,hidden=c.fog?.includes(n)&&!near.has(n),[mark,label,kind]=symbol(t,run.taken.includes(n),hidden),legal=canMove(c,run,n);
  const b=document.createElement('button');b.className='tile '+(boat?'boat':kind)+(legal?' move':'');b.disabled=!legal;
  const name=pictured(t,n,run.taken.includes(n),hidden);
  if(boat){b.append(piece('boat','⛵'));if(name==='harbor'||name==='shallows'||name==='whirl'||name==='current')b.dataset.under=name}
  else if(name){
   const img=piece(name,mark);if(arrows[t])img.style.transform='rotate('+turn[t]+'deg)';b.append(img);
   if(kind.startsWith('pearl')){const count=document.createElement('b');count.className='count';count.textContent=hidden?'?':t;b.append(count)}
  }
  let after='';
  if(legal){
   // Preview the tide you would have left after this move, including buoys and currents.
   const next=sail(c,run,n),tide=document.createElement('i');
   tide.textContent=next.time;tide.className=next.phase==='stranded'?'risk':'';b.append(tide);
   after=', costs '+cost(t)+' tide, leaves '+next.time+(next.phase==='stranded'?', strands you':'');
  }
  if(boat&&moved&&run.last?.haul){const pop=document.createElement('span');pop.className='gain';pop.textContent='+'+run.last.haul;pop.setAttribute('aria-hidden','true');b.append(pop)}
  b.setAttribute('aria-label',(boat?'Your boat on ':'')+label+', row '+(1+Math.floor(n/5))+', column '+(1+n%5)+after);b.onclick=()=>move(n);
  if(boat&&moved&&run.last){
   const from=run.last.warped?run.pos:run.last.from;
   b.style.setProperty('--dx',from%5-n%5);b.style.setProperty('--dy',Math.floor(from/5)-Math.floor(n/5));
   b.classList.add(run.last.warped?'surface':'arrive');
  }
  return b;
 }));
 if(moved&&run.last?.haul){$('haul').classList.remove('pulse');void $('haul').offsetWidth;$('haul').classList.add('pulse')}
 moved=false;
 // Until the very first move, the legal squares pulse to show where to tap.
 $('board').classList.toggle('coach',!daily()&&leg===0&&!s.route.length&&!data.records.length);
 $('headline').classList.toggle('stars',won);
 const dock=canDock(c,run),needed=Math.max(0,c.quota-run.pearls),primary=$('primary');
 primary.hidden=!won&&!dock;
 primary.textContent=won?(daily()?'Sail today’s chart again':finale?'Sail on to open waters':'Sail to '+chartAt(leg+1).name):'Dock & bank '+run.pearls;
 $('undo').disabled=won||s.route.length===0;$('retry').hidden=won;$('share').hidden=!(daily()&&won);
 let heading,detail;
 if(won){
  const rating=stars(c,run.pearls);
  heading=(run.pearls>=max?'Perfect haul! ':run.pearls>=c.gold?'Gold haul landed! ':'Cargo delivered! ')+starText(rating);
  if(daily())detail=run.pearls+' of a possible '+max+' pearls. Today’s best: '+data.daily.best+'. A new chart arrives tomorrow.';
  else if(finale){const cargo=[...data.landed,run.pearls];detail='Expedition complete: '+cargo.reduce((a,b)=>a+b,0)+' pearls banked across three charts · '+cargo.filter((v,i)=>v>=charts[i].gold).length+'/3 gold hauls. Uncharted waters lie beyond.'}
  else detail=run.pearls+' pearls safely banked. '+(run.pearls>=max?'No route carries more.':run.pearls>=c.gold?'Gold reached — the perfect haul is '+max+'.':'Gold target was '+c.gold+'.');
 }else if(failed){heading='Caught by the tide';detail=(needed?'Still needed '+needed+' more pearls.':'Your hold met quota, but you needed to reach harbor.')+' Undo a move or try this chart again.'}
 else if(dock){heading='Safe in harbor';detail='Bank this haul, or spend your remaining tide chasing '+(run.pearls<c.gold?'gold.':run.pearls<max?'the perfect '+max+'.':'nothing more — this is the perfect haul.')}
 else if(!s.route.length){
  heading='Cast off';
  detail=daily()?'One chart for everyone today. The small number on each square is the tide you would have left.':leg===0?'Tap an outlined neighbor. Collect numbered pearls and reach the harbor before your 8 tide runs out.':map.includes('W')?'Whirlpools drag you to their twin.':c.fog?.length?'Fog hides pearl counts until you sail alongside.':/[<>^v]/.test(map)?'Currents carry you one extra square for free.':'Shallows cost 2 tide. A buoy restores 3 after you reach it.';
 }else{
  const l=run.last;
  heading=tiles(c)[run.pos]==='H'?'Harbor reached':l.haul?'Gathered '+l.haul+' pearls':l.buoy?'Buoy supplied +3 tide':l.warped?'Pulled through the whirlpool':l.pushed?'The current carried you':l.spent===2?'Crossed shallows · −2 tide':'Sailing';
  detail=needed?'Collect '+needed+' more pearl'+(needed===1?'':'s')+' and reach harbor.':'Quota aboard. Reach the harbor to bank your haul.';
 }
 const prize=won?'chest':failed?'wreck':'';
 if($('prize').dataset.name!==prize){$('prize').dataset.name=prize;$('prize').replaceChildren(...(prize?[piece(prize)]:[]))}
 $('headline').textContent=heading;$('detail').textContent=detail;
 $('record').textContent=daily()?'Today’s best · '+(data.daily.best||'—'):'Best hauls · '+(data.records.length?data.records.slice(-5).map(v=>v||'—').join(' / '):'—');
 $('sound').textContent=fx.sound?'♪ On':'♪ Off';$('sound').setAttribute('aria-pressed',fx.sound);
 $('fresh').hidden=daily();
}
$('primary').onclick=()=>{
 const c=chart(),s=slot();
 if(canDock(c,run)){run={...run,phase:'landed'};fx.cue('win');refresh();return}
 if(run.phase!=='landed')return;
 if(!daily())data.landed=[...data.landed,run.pearls];
 s.route=[];s.banked=false;run=startRun(chart());fx.cue('whoosh');refresh();
};
$('undo').onclick=()=>{const s=slot();if(!s.banked&&s.route.length){s.route.pop();run=replay();fx.cue('tap');refresh()}};
$('retry').onclick=()=>$('confirm').showModal();$('keep').onclick=()=>$('confirm').close();
$('restart').onclick=()=>{const s=slot();s.route=[];s.banked=false;run=startRun(chart());$('confirm').close();refresh()};
$('fresh').onclick=()=>{data.landed=[];data.route=[];data.banked=false;run=startRun(chart());$('confirm').close();refresh()};
$('guide').onclick=()=>$('manual').showModal();$('close').onclick=()=>$('manual').close();
$('sound').onclick=()=>{fx.setSound(!fx.sound);fx.cue('pop');draw()};
for(const b of document.querySelectorAll('#modes button'))b.onclick=()=>{
 if(data.mode===b.dataset.mode)return;
 data.mode=b.dataset.mode;run=replay();fx.cue('tap');refresh();
};
$('share').onclick=async()=>{
 const c=chart(),text='Tideline daily '+data.daily.date+' · '+data.daily.best+'/'+best(c)+' pearls '+starText(stars(c,data.daily.best));
 try{
  if(navigator.share)await navigator.share({text});
  else{await navigator.clipboard.writeText(text);$('detail').textContent='Copied: '+text}
 }catch{$('detail').textContent=text}
};
refresh();
