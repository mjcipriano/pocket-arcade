// Pacing, progression and feedback. Loaded before market.js; everything here runs once market.js has built the state.
let fxlib=null,booted=false,awaySince=null,saveFailed=false,importing=false;
// Shared arcade sound + haptics. Classic scripts resolve this against the page, so it is a no-op until loaded.
import('../../shared/feedback.mjs').then(m=>{fxlib=m.fx;if(booted)render()}).catch(()=>{});
// Browsers block sound and vibration before the first tap, so stay quiet until then.
function cue(name,pitch){if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;try{fxlib?.cue(name,pitch)}catch{}}
const money=n=>'$'+Math.round(n).toLocaleString('en-US');
const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function span(ms){const m=Math.max(1,Math.round(ms/60000));return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')}

// Older saves predate these fields. Defaults come from fresh(); this only fills in what depends on progress.
function migrate(s){
 awaySince=Number.isFinite(s.seenAt)?s.seenAt:null;
 if(!s.guide||typeof s.guide!=='object')state.guide={sale:false,order:false,dismissed:Boolean(s.spent>0||s.tier>0||s.order>0||s.bag.length)};
 if(!s.milestones||typeof s.milestones!=='object')state.milestones={garage:s.tier>=2};
 if(!Array.isArray(s.unlocked))state.unlocked=[];
 state.stamina=Number.isFinite(s.stamina)?Math.max(0,Math.min(maxShifts,s.stamina)):maxShifts;
 if(!Number.isFinite(s.staminaAt))state.staminaAt=Date.now();
 if(!Number.isFinite(s.deliveryAt))state.deliveryAt=0;
 if(!s.auction||typeof s.auction!=='object')state.auction={price:0,closed:false};
}

// Work shifts: a small pool that deliveries top up and that trickles back over real time.
const maxShifts=5,shiftRegen=150000,deliveryShifts=2,deliveryWait=75000,rushFees=[6,10,18,30,50,80,120,180];
function shiftsLeft(now=Date.now()){
 if(!(state.staminaAt<=now))state.staminaAt=now;
 if(state.stamina>=maxShifts){state.stamina=maxShifts;state.staminaAt=now;return maxShifts}
 const gained=Math.floor((now-state.staminaAt)/shiftRegen);
 if(gained>0){state.stamina=Math.min(maxShifts,state.stamina+gained);state.staminaAt=state.stamina>=maxShifts?now:state.staminaAt+gained*shiftRegen}
 return state.stamina;
}
function spendShift(){const now=Date.now();if(shiftsLeft(now)<1)return false;if(state.stamina>=maxShifts)state.staminaAt=now;state.stamina--;return true}
function nextShiftIn(now=Date.now()){return Math.max(1,Math.ceil((state.staminaAt+shiftRegen-now)/1000))}
function tired(){notice('Out of shifts. One returns in '+clock(nextShiftIn())+', and each delivery brings '+deliveryShifts+' more. Trade while you wait.','error')}
let shownShifts=null;
function paintWork(){
 const left=shiftsLeft(),b=$('work'),meter=$('workMeter');
 const label=left?(state.advanced?'Shift':'Work')+' +$'+paycheck():'Rest '+clock(nextShiftIn());
 if($('workLabel').textContent!==label)$('workLabel').textContent=label;
 if(meter.children.length!==maxShifts)meter.replaceChildren(...Array.from({length:maxShifts},()=>document.createElement('i')));
 [...meter.children].forEach((pip,i)=>{pip.classList.toggle('on',i<left);pip.classList.toggle('fill',shownShifts!=null&&i>=shownShifts&&i<left)});shownShifts=left;
 b.classList.toggle('spent',!left);b.setAttribute('aria-disabled',String(!left));
 b.setAttribute('aria-label',(state.advanced?'Play shift':'Work')+' for $'+paycheck()+'. '+left+' of '+maxShifts+' shifts left'+(left<maxShifts?', next in '+clock(nextShiftIn()):'')+'.');
}

// Deliveries arrive on a real-time timer. A paid rush skips the wait but brings no fresh shifts.
function deliveryIn(now=Date.now()){return state.deliveryAt>now?0:Math.max(0,Math.ceil((state.deliveryAt+deliveryWait-now)/1000))}
function takeDelivery(rush){
 const wait=deliveryIn(),fee=rushFees[state.tier];
 if(!wait)rush=false;
 else if(!rush)return notice('The next van arrives in '+clock(wait)+'. Rush one for $'+fee+', or keep trading.');
 else if(state.cash<fee)return notice('A rush delivery costs $'+fee+'. The next free van arrives in '+clock(wait)+'.','error');
 if(rush){state.cash-=fee;state.spent+=fee}else{shiftsLeft();state.stamina=Math.min(maxShifts,state.stamina+deliveryShifts);state.deliveryAt=Date.now()}
 closeConsignments();advanceVillage();state.delivery++;state.colorBox.sold=[];state.auction={price:0,closed:false};state.lockerOpened=false;
 save();catalog();render();cue('whoosh');motion($('items'),[{opacity:.4},{opacity:1}],300);
 notice(rush?'Rush delivery · −$'+fee+' · New stock, auction lot and locker.':'Delivery '+(state.delivery+1)+' unloaded · +'+deliveryShifts+' shifts · New stock, auction lot and locker.');
}
function paintDelivery(){
 const wait=deliveryIn(),b=$('delivery'),r=$('rush'),text=wait?'🚚 Next van '+clock(wait):'↻ Take delivery';
 if(b.textContent!==text)b.textContent=text;b.setAttribute('aria-disabled',String(Boolean(wait)));b.classList.toggle('waiting',Boolean(wait));
 r.hidden=!wait;const fee='Rush · $'+rushFees[state.tier];if(r.textContent!==fee)r.textContent=fee;r.disabled=state.cash<rushFees[state.tier];
 const close=$('closeRound'),label='Close round & take delivery'+(wait?' · van in '+clock(wait):'');if(close.textContent!==label)close.textContent=label;
}

// Flash sales: three picks per window, one of them always cheap enough for a small wallet.
const saleSpan=90000,saleOpen=60000,saleCut=.5,saleCache={key:'',ids:[]};
function saleInfo(now=Date.now()){
 const elapsed=Math.max(0,now-state.start),slot=Math.floor(elapsed/saleSpan),phase=elapsed%saleSpan,shelf=clockSlot(now),key=[slot,shelf,state.seed,state.start].join();
 if(saleCache.key!==key){
  const pool=[];for(let i=0;i<craftStart;i++)if(onShelf(i,shelf))pool.push(i);
  const cheap=pool.filter(i=>rows[i][2]<=30),ids=[cheap[neighborRoll(slot,900,cheap.length)]];
  for(let n=0;ids.length<3&&n<40;n++){const pick=pool[neighborRoll(slot,901+n,pool.length)];if(!ids.includes(pick))ids.push(pick)}
  saleCache.key=key;saleCache.ids=ids;
 }
 const open=phase<saleOpen;
 return {slot,open,ids:saleCache.ids,seconds:Math.ceil(((open?saleOpen:saleSpan)-phase)/1000)};
}
function paintSale(now){
 const s=saleInfo(now),b=$('saleBanner');
 const text=s.open?'Flash sale −'+saleCut*100+'% · '+s.ids.map(i=>rows[i][1]).join(' · ')+' · '+s.seconds+'s left':'Next flash sale in '+s.seconds+'s · three finds at half price';
 if(b.textContent!==text)b.textContent=text;const live=b.classList.contains('live');if(live!==s.open)b.className=s.open?'live enter':'';
}

// What a shelf item is worth to the people who want it.
function shopTags(id,now){
 const v={...variant(id),id,fault:shopFault(id),retail:regular(id),boughtAt:now,paid:0,rated:cards[id].buzz},tags=[];
 const order=orderSet(),want=order.needs.find(r=>matches(v,r));
 if(want&&!state.bag.some(x=>!x.trophy&&matches(x,want)))tags.push(['order',(state.patron==null?'Dot':patrons[state.patron].name)+' pays '+money(purse(order))+' for the set of 3']);
 const locals=state.village.people.filter(r=>!r.sold&&need(r).item===id);
 if(locals.length)tags.push(['local',identity(locals[0].id).name+(locals.length>1?' +'+(locals.length-1):'')+' wants this · pays about '+money(Math.max(...locals.map(r=>deal(r,v).value)))]);
 const sets=[];
 albums.forEach((a,i)=>{
  if((a.requires||0)>state.rewarded.length||state.sets.includes(i))return;
  const r=a.needs.find(n=>matches(v,n)&&!owns(n));if(!r)return;
  const held=a.needs.filter(owns).length;
  if(held===a.needs.length-1)sets.unshift(['set','Completes '+a.name+' · +'+money(purse(a))]);else if(held)sets.push(['piece',a.name+' · '+held+'/'+a.needs.length+' held']);
 });
 const slot=boardSlot(now);
 if(state.rewarded.length>=2&&state.guestReady==null&&state.guestClaimed!==slot){const g=guestSet(slot),r=g.needs.find(n=>matches(v,n)&&!owns(n));if(r&&g.needs.filter(owns).length===2)sets.unshift(['set','Completes guest set · +'+money(purse(g))])}
 return [...tags,...sets].slice(0,3);
}
function tagCards(){
 const now=Date.now();
 cards.forEach((card,id)=>{if(card.el.hidden)return;const tags=shopTags(id,now),key=tags.map(t=>t.join(':')).join('|');
  if(card.tagKey===key)return;card.tagKey=key;card.tags.replaceChildren(...tags.map(([kind,text])=>{const el=document.createElement('span');el.className='tag '+kind;el.textContent=text;return el}))});
}

// Buyer orders are handed over deliberately: pick the copy, see the trade, then confirm.
function preciousNote(x){
 if(vintage(x))return 'vintage';
 if(!fading.has(x.id)&&(collectible.has(x.id)||x.grade===3))return 'still gaining value';
 if(x.restored)return 'restored';
 if(x.crafted)return 'handmade';
 const recipe=unlocked('maker')&&patterns.find((r,i)=>!state.made.includes(craftStart+i)&&state.made.length>=r.level&&r.needs.some(n=>n.id===x.id&&craftMatches(x,n)));
 return recipe?'ingredient for '+recipe.name:'';
}
function orderChoices(a){return a.needs.map(r=>state.bag.filter(x=>!x.trophy&&matches(x,r)).sort((p,q)=>Number(Boolean(preciousNote(p)))-Number(Boolean(preciousNote(q)))||resale(p).value-resale(q).value))}
// One buyer per delivery: after an order is handed over, the next buyer rides in with the next van.
function orderWaiting(){return state.orderAfter!=null&&state.delivery<=state.orderAfter}
function orderReady(){return !orderWaiting()&&(Boolean(state.ready)||orderChoices(orderSet()).every(list=>list.length))}
function deliverOrder(pieces){
 const a=orderSet();if(orderWaiting())return;
 if(pieces){if(pieces.length!==a.needs.length||new Set(pieces).size!==pieces.length||!pieces.every((x,j)=>state.bag.includes(x)&&!x.trophy&&matches(x,a.needs[j])))return}
 else if(!state.ready)return; // Older saves can hold a locked-in reward after the matching pieces were sold.
 const paid=pieces?pieces.reduce((sum,x)=>sum+costBasis(x),0):0;
 if(pieces)unpack(pieces);
 const cash=purse(a),points=claimPoints(-1);state.cash+=cash;earn(points);state.order++;if(pieces)orderFriendship(state.patron,pieces);advancePatron();state.ready=false;state.guide.order=true;state.orderAfter=state.delivery;coins();
 state.buyerReceipt=a.name+(pieces?' sold · '+pieces.length+' items · You paid $'+paid+' · '+difference(paid,cash):' · Prior earned reward')+' · +$'+cash+' · +'+points+' pts';
 unlock();save();render();cue('sell');notice(state.buyerReceipt,'bonus');
}
// Passing costs nothing but time: the next buyer comes with the next delivery, and this one returns later with the same request.
function passOrder(){
 if(orderWaiting())return;
 const who=state.patron==null?'Dot':patrons[state.patron].name;state.patron=state.patron==null?0:(state.patron+1)%(state.club.rank>=1?3:2);state.orderAfter=state.delivery;state.ready=false;
 save();render();cue('card');notice(who+' will come back later with the same request. The next buyer arrives with the next delivery.');
}
function openOrder(){
 const a=orderSet(),lists=orderChoices(a),body=$('orderBody'),dlg=$('orderDialog');if(orderWaiting())return;
 if(!lists.every(list=>list.length)){if(state.ready)deliverOrder(null);return}
 $('orderTitle').textContent=a.name;body.replaceChildren();
 const selects=lists.map((options,j)=>{
  const r=a.needs[j],label=appendText(body,'label',rows[r.id][1]+(options.length>1?' · '+options.length+' copies':''));label.className='craftIngredient';label.prepend(picWanted(r));
  const select=document.createElement('select');label.append(select);
  // Ordinary copies sort first. If every copy is guarded, nothing is pre-selected: the player has to pick one.
  if(preciousNote(options[0]))select.add(new Option('Only guarded copies · choose one to hand over',''));
  options.forEach((x,k)=>{const note=preciousNote(x);select.add(new Option(itemName(x)+' · paid $'+costBasis(x)+' · worth $'+resale(x).value+(note?' · ⚠ '+note:''),k))});
  return select;
 });
 function update(){
  if(selects.some(s=>s.value==='')){$('orderInfo').textContent='⚠ '+selects.map((s,j)=>s.value===''?rows[a.needs[j].id][1]:null).filter(Boolean).join(', ')+': every copy you hold is vintage, restored, still gaining value or a recipe ingredient. Choose one yourself to go ahead, or keep them.';$('orderSell').textContent='Choose copies first';$('orderSell').disabled=true;$('orderSell').onclick=null;return}
  $('orderSell').disabled=false;const pieces=selects.map((s,j)=>lists[j][Number(s.value)||0]),paid=pieces.reduce((sum,x)=>sum+costBasis(x),0),apart=pieces.reduce((sum,x)=>sum+resale(x).value,0),cash=purse(a);
  const flagged=pieces.map(x=>[x,preciousNote(x)]).filter(([,note])=>note);
  $('orderInfo').textContent='You paid $'+paid+' · Sold one by one: $'+apart+' · This order: $'+cash+' ('+difference(paid,cash)+') + '+claimPoints(-1)+' pts.'+(flagged.length?' ⚠ You are handing over '+flagged.map(([x,note])=>rows[x.id][1]+' ('+note+')').join(', ')+'.':'');
  $('orderSell').textContent='Deliver '+pieces.length+' items for $'+cash;
  $('orderSell').onclick=()=>{if(!dlg.open)return;dlg.close();deliverOrder(pieces)};
 }
 selects.forEach(s=>s.onchange=update);update();if(!dlg.open)dlg.showModal();
}

// Town opens up as the player trades up. Anything already used stays open.
const townPanels=[
 {key:'neighbors',el:'neighborhoodPanel',name:'Neighborhood directory',tier:0},
 {key:'wish',el:'wishForm',name:'Wishlist',tier:1,held:()=>state.wishes.length>0},
 {key:'auction',el:'auctionPanel',name:'Live thrift auction',tier:1,held:()=>state.auction.price>0||Boolean(state.auction.closed)},
 {key:'bench',el:'benchPanel',name:'Restoration workbench',tier:1,held:()=>state.bag.some(x=>x.fault||x.restored)},
 {key:'locker',el:'lockerPanel',name:'Mystery storage locker',tier:2,held:()=>Boolean(state.lockerOpened)},
 {key:'consign',el:'saleRoom',name:'Your auction lots',tier:2,held:()=>state.consignments.lots.length>0||state.consignments.history.length>0},
 {key:'color',el:'colorStudio',name:'Color studio',tier:2,held:()=>Object.values(state.colorBox.tubes).some(d=>d.length)||state.colorBox.sold.length>0||state.bag.some(x=>x.finishSpend)},
 {key:'maker',el:'maker',name:'Maker workshop',tier:3,rank:2,held:()=>state.made.length>0}
];
let unlockNews=[];
const unlocked=key=>state.unlocked.includes(key);
const unlockHint=p=>'unlocks at '+tiers[p.tier][0]+(p.rank==null?'':' or '+ranks[p.rank][0]+' rank');
function lockedNote(key){const p=townPanels.find(x=>x.key===key);notice(p.name+' '+unlockHint(p)+'.')}
function syncUnlocks(){
 const opened=[];
 for(const p of townPanels)if(!unlocked(p.key)&&(state.tier>=p.tier||(p.rank!=null&&state.club.rank>=p.rank)||p.held?.())){state.unlocked.push(p.key);opened.push(p.name)}
 return opened;
}
function paintLocks(){
 const box=$('townLocked');box.replaceChildren();
 for(const p of townPanels){const open=unlocked(p.key),el=$(p.el);if(open&&el.hidden&&booted)el.classList.add('reveal');el.hidden=!open;if(!open){const row=appendText(box,'p',p.name+' ');row.prepend(glyph('lock'));appendText(row,'small',unlockHint(p))}}
}

// First-run checklist.
const guideSteps=[
 ['Buy a flash-sale item','Tap the yellow flash sale banner in the Shop: three finds at half price for 60 seconds, every 90. At half price a quick resale about breaks even, and anyone who wants the item pays you a profit.',()=>state.guide.sale,()=>{$('search').value='';$('department').value='sale';catalog();tab(false)}],
 ['Fill an order','Shop cards show who wants what. A buyer in Collections pays about $100 over shelf price for three items (one order per delivery), and neighbors in Town pay more than the shelf price for one.',()=>state.guide.order||state.order>0,()=>tab('album')],
 ['Claim a set','Hold all three pieces of a collection at once, claim its cash in Collections, then sell the pieces or keep them for a buyer.',()=>state.rewarded.length>0,()=>tab('album')],
 ['Upgrade storage',()=>'Trade the suitcase for a '+tiers[1][1]+'-slot closet in Storage for $'+tiers[1][2]+'. It opens the wishlist, live auction and workbench in Town.',()=>state.tier>0,()=>tab(true)]
];
function paintGuide(){
 const box=$('guide'),g=state.guide,done=guideSteps.map(s=>Boolean(s[2]()));
 if(!g.dismissed&&done.every(Boolean)){g.dismissed=true;save();setTimeout(()=>celebrate('Checklist complete','You know the ropes. Next stop: a garage.','good'),0)}
 box.hidden=Boolean(g.dismissed);$('guideShow').hidden=!g.dismissed||done.every(Boolean);if(g.dismissed)return;
 const next=done.indexOf(false);$('guideTitle').textContent='Getting started · '+done.filter(Boolean).length+'/'+guideSteps.length;
 $('guideSteps').replaceChildren(...guideSteps.map(([title,hint,,go],i)=>{
  if(i!==next){const line=document.createElement('p');line.className=done[i]?'done':'';line.textContent=(done[i]?'✓ ':(i+1)+'. ')+title;return line}
  const b=document.createElement('button');b.className='next';b.textContent=(i+1)+'. '+title;appendText(b,'small',typeof hint==='function'?hint():hint);b.onclick=()=>{cue('tap');go()};return b;
 }));
}

// Small celebrations and the two big ones.
let cheerTimer,cheerBusy=0;
function celebrate(title,detail,sound='level'){
 const wait=cheerBusy-Date.now();if(wait>0){setTimeout(()=>celebrate(title,detail,sound),wait+50);return}
 cheerBusy=Date.now()+2600;
 const box=$('cheer');box.replaceChildren();appendText(box,'strong',title);if(detail)appendText(box,'span',detail);
 for(let i=0;i<12;i++){const bit=appendText(box,'i',['✦','●','★','◆'][i%4]);bit.setAttribute('aria-hidden','true');bit.style.left=(4+i*8)+'%';bit.style.animationDelay=(i%5)*70+'ms';bit.style.color=inks[2+i%6]}
 // A popover sits in the top layer, so the cheer also shows above an open dialog such as the collector club.
 box.hidden=false;try{if(box.matches(':popover-open'))box.hidePopover();box.showPopover?.()}catch{}
 box.classList.remove('go');void box.offsetWidth;box.classList.add('go');cue(sound);
 clearTimeout(cheerTimer);cheerTimer=setTimeout(()=>{try{box.hidePopover?.()}catch{}box.hidden=true},4600);
}
function netWorth(now=Date.now()){return state.cash+state.bag.reduce((n,x)=>n+resale(x,now).value,0)+state.consignments.lots.reduce((n,l)=>n+resale(l.item,now).value,0)}
function showEnding(win){
 const worth=netWorth();
 scene($('endingArt'),win?'estate':'garage');$('endingArt').replaceChildren(...win?[glyph('trophy')]:[]);$('endingArt').className=win?'win':'';
 $('endingKicker').textContent=win?'THE WHOLE MARKET':'MILESTONE';
 $('endingTitle').textContent=win?'Every album complete, and an estate to keep it in':'You traded up to a garage!';
 $('endingText').textContent=win?'You started with $80 and one suitcase. Final score: '+money(worth)+' net worth. The market stays open for as long as you like.':'One suitcase became forty slots of your own. The locker, color studio and your own auction lots are now open in Town. Next: fill every album and reach the '+tiers[tiers.length-1][0]+'.';
 const list=$('endingStats');list.replaceChildren();
 for(const line of ['Net worth '+money(worth),'Albums claimed '+state.rewarded.length+' / '+albums.length,'Buyer orders filled '+state.order,'Total spent '+money(state.spent),'Time since opening day '+span(Date.now()-state.start)])appendText(list,'li',line);
 cue(win?'win':'level');if(!$('ending').open)$('ending').showModal();
}
function checkMilestones(){
 if(state.tier>=2&&!state.milestones.garage){state.milestones.garage=true;save();showEnding(false)}
 if(!state.won&&state.tier===tiers.length-1&&albums.every((a,i)=>state.rewarded.includes(i))){state.won=true;state.wonAt=Date.now();save();showEnding(true)}
}
let shownCash=null,lastBadge=null;
function paintWallet(){
 const el=$('wallet'),to=state.cash;
 if(shownCash===to)return;
 if(shownCash==null||!fxlib){cancelAnimationFrame(el._count);el.textContent='$'+to}
 else{fxlib.countUp(el,shownCash,to,v=>'$'+Math.round(v),450);el.classList.remove('gain','loss');void el.offsetWidth;el.classList.add(to>shownCash?'gain':'loss')}
 shownCash=to;
}
function paintBadge(worth){
 const tier=tiers[state.tier][0];
 if(!fxlib||(lastBadge&&lastBadge.tier===tier&&lastBadge.won===Boolean(state.won)&&Math.abs(worth-lastBadge.worth)<Math.max(25,lastBadge.worth*.05)))return;
 lastBadge={tier,worth,won:Boolean(state.won)};fxlib.badge('spending-all-my-money',(state.won?'★ ':'')+'Net worth '+money(worth)+' · '+tier);
}
// Short, non-blocking flourishes. All of them are skipped under prefers-reduced-motion.
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let tapX=null,tapY=null;
addEventListener('pointerdown',e=>{tapX=e.clientX;tapY=e.clientY},{capture:true,passive:true});
function coins(){
 if(tapX==null||calm()||!document.body.animate||document.querySelector('dialog[open]'))return;
 const w=$('wallet').getBoundingClientRect(),dx=w.left+w.width/2-tapX,dy=w.top+w.height/2-tapY;
 for(let i=0;i<5;i++){
  const c=document.createElement('span');c.className='parcel coin';c.append(glyph('coin'));c.setAttribute('aria-hidden','true');c.style.left=(tapX-11)+'px';c.style.top=(tapY-11)+'px';document.body.append(c);
  const a=c.animate([{transform:'translate('+(i*10-20)+'px,'+(i%2?-12:4)+'px) scale(1)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) scale(.55)',opacity:.4}],{duration:300,delay:i*20,easing:'ease-in',fill:'backwards'});
  a.onfinish=a.oncancel=()=>c.remove();
 }
}
function stampAuction(){const s=$('auctionStamp');s.classList.remove('thud');void s.offsetWidth;s.classList.add('thud')}
// What to do when the wallet is empty: always name the next source of money and when it arrives.
function earnHint(now=Date.now()){
 const left=shiftsLeft(now),wait=deliveryIn(now),ways=[];
 if(left)ways.push('work a shift ('+left+' left)');
 if(state.bag.some(x=>!x.trophy))ways.push('sell something from Storage');
 if(!left)ways.push('wait '+clock(nextShiftIn(now))+' for the next shift');
 ways.push(wait?'take the free van in '+clock(wait)+' for '+deliveryShifts+' shifts':'take the free delivery now for '+deliveryShifts+' shifts');
 const text=ways.join(', or ');return text[0].toUpperCase()+text.slice(1)+'.';
}
function paintStuck(now=Date.now()){
 const el=$('stuck');let text='';
 if(!shiftsLeft(now)){
  let cheapest=Infinity;cards.forEach((card,i)=>{if(onShelf(i))cheapest=Math.min(cheapest,quote(i,now).cost)});
  if(state.cash<cheapest){
   const lots=state.consignments.lots.length,shelf=state.bag.some(x=>x.trophy)&&!state.bag.some(x=>!x.trophy);
   text='Out of cash and shifts. '+earnHint(now)+(lots?' Your '+lots+' auction lot'+(lots>1?'s pay':' pays')+' out when the van arrives.':'')+(shelf?' Pieces on the trophy shelf can be taken down and sold.':'');
  }
 }
 el.hidden=!text;if(el.textContent!==text)el.textContent=text;
}
// Runs at the end of every render().
function afterRender(){
 checkMilestones();const worth=netWorth();$('worth').textContent='Net worth '+money(worth);paintBadge(worth);
 paintWork();paintDelivery();paintStuck();
 const opened=syncUnlocks();
 if(opened.length){save();unlockNews.push(...opened);if(booted)setTimeout(()=>{if(!unlockNews.length)return;const names=unlockNews.splice(0);celebrate('New in Town',names.join(' · '),'good')},0);else unlockNews=[]}
 paintLocks();paintGuide();tagCards();$('orderPass').hidden=orderWaiting()||orderReady();
 const fill=state.village.people.filter(canFill).length,ready=unlocked('auction')&&state.auction.live;
 $('town').textContent='Town'+(fill?' ('+fill+')':'')+(ready?' 🔨':'');
 const on=fxlib?fxlib.sound:true;$('sound').textContent=on?'Sound on':'Sound off';$('sound').setAttribute('aria-pressed',String(on));
 $('saveWarn').hidden=!saveFailed;
}

// Timers use the wall clock, so say what changed while the player was away.
function agedValue(x,t){return Math.floor(ageOffer(x,t).value*(x.fault ? .4 : x.restored ? 1.3 : 1)*(1+(x.rated||0)*.08))}
function welcomeBack(){
 const then=awaySince,now=Date.now();awaySince=null;
 if(!then||now-then<600000||$('welcome').open)return;
 let up=0,down=0;const gains=[],losses=[],aged=[];
 for(const x of [...state.bag,...state.consignments.lots.map(l=>l.item)]){
  const d=agedValue(x,now)-agedValue(x,then);
  if(d>0){up+=d;gains.push([d,rows[x.id][1]])}else if(d<0){down-=d;losses.push([-d,rows[x.id][1]])}
  if(vintage(x,now)&&!vintage(x,then))aged.push(rows[x.id][1]);
 }
 const top=list=>list.sort((a,b)=>b[0]-a[0]).slice(0,3).map(([d,name])=>name+' $'+d).join(', ')+(list.length>3?' and '+(list.length-3)+' more':'');
 const lines=[];
 if(up)lines.push('📈 Collector pieces gained '+money(up)+' in resale value: '+top(gains)+'.');
 if(aged.length)lines.push('🕰 Now vintage: '+aged.slice(0,4).join(', ')+'.');
 if(down)lines.push('🥀 Perishables lost '+money(down)+': '+top(losses)+'. Sell them soon.');
 if(!up&&!down)lines.push(state.bag.length?'Nothing in storage changed value.':'Storage is empty and waiting.');
 lines.push('💼 '+shiftsLeft(now)+' of '+maxShifts+' work shifts ready.'+(deliveryIn(now)?'':' A free delivery van is waiting.'));
 lines.push('📣 Today: '+townEvent(now)[0]+' · '+townEvent(now)[1]+'.');
 $('welcomeTitle').textContent='You were away '+span(now-then);
 $('welcomeList').replaceChildren(...lines.map(line=>{const li=document.createElement('li');li.textContent=line;return li}));
 $('welcome').showModal();cue(up>=down?'good':'tick');
}

// Save export / import.
function openSaves(){$('settings').close();$('saveText').value=JSON.stringify(state);$('saveStatus').textContent='';$('saveDialog').showModal()}
function importSave(){
 const status=$('saveStatus');let s;
 try{s=JSON.parse($('saveText').value.trim())}catch{status.textContent='That text is not a complete save. Paste the whole export.';cue('bad');return}
 if(!s||typeof s!=='object'||!Array.isArray(s.bag)||!tiers[s.tier]||!Number.isFinite(s.cash)||!s.bag.every(x=>x&&rows[x.id])){status.textContent='That does not look like a Spending All My Money save.';cue('bad');return}
 try{importing=true;localStorage.setItem(key,JSON.stringify(s));location.reload()}catch{importing=false;status.textContent='This device would not store the save.';cue('bad')}
}
function setupExtras(){
 $('delivery').onclick=()=>takeDelivery(false);$('rush').onclick=()=>takeDelivery(true);
 $('saleBanner').onclick=()=>{$('search').value='';$('department').value=$('department').value==='sale'?'':'sale';catalog()};
 $('orderKeep').onclick=()=>$('orderDialog').close();$('orderPass').onclick=passOrder;
 $('guideDismiss').onclick=()=>{state.guide.dismissed=true;save();render();notice('Checklist hidden. Bring it back from ⚙ settings.')};
 $('guideShow').onclick=()=>{state.guide.dismissed=false;save();$('settings').close();render()};
 $('welcomeClose').onclick=()=>$('welcome').close();$('endingClose').onclick=()=>$('ending').close();
 $('saveOpen').onclick=openSaves;$('saveWarnOpen').onclick=openSaves;$('saveClose').onclick=()=>$('saveDialog').close();$('saveImport').onclick=importSave;
 $('saveCopy').onclick=async()=>{const box=$('saveText');box.value=JSON.stringify(state);box.select();let ok=false;try{await navigator.clipboard.writeText(box.value);ok=true}catch{try{ok=document.execCommand('copy')}catch{}}$('saveStatus').textContent=ok?'Copied to the clipboard.':'Select the text and copy it by hand.'};
 $('saveDownload').onclick=()=>{try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='spending-all-my-money-save.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);$('saveStatus').textContent='Save file downloaded.'}catch{$('saveStatus').textContent='Download is not available here. Copy the text instead.'}};
 $('saveFile').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{$('saveText').value=await file.text();$('saveStatus').textContent='Loaded '+file.name+'. Press “Replace my game” to use it.'}catch{$('saveStatus').textContent='That file could not be read.'}e.target.value=''};
 addEventListener('pagehide',()=>save());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)save();else{awaySince=state.seenAt;welcomeBack();render()}});
 syncUnlocks();
}
let lastSaleKey='';
function tick(){
 const now=Date.now();
 if(lastSlot!==clockSlot(now))syncClock();
 auctionTick(now);paintWork();paintDelivery();paintStuck(now);
 const s=saleInfo(now),saleKey=s.slot+(s.open?'o':'c');
 if(saleKey!==lastSaleKey){const first=!lastSaleKey;lastSaleKey=saleKey;if($('department').value==='sale')catalog();if(!first&&s.open&&!$('store').hidden)cue('pop')}
 if(!$('store').hidden)prices();
}
