
const rows = [
['🔦','Flashlight',16],['🪑','Folding chair',32,2],['🧊','Picnic cooler',48,2],
['☕','Coffee mug',12],['🫘','Coffee beans',18],['🫖','Gooseneck kettle',42,2],
['🧤','Garden gloves',14],['🪴','Basil plant',9],['🚿','Watering can',24],
['🎧','Headphones',56],['📻','Pocket radio',36],['🎙️','Microphone',44],
['🎲','Dice set',8],['🃏','Playing cards',10],['♟️','Chess set',28,2],
['🖌️','Paintbrush kit',16],['🎨','Watercolors',26],['📓','Sketchbook',12],
['🍳','Cast iron skillet',50,2],['🧂','Pepper mill',22],['🥄','Wooden spoons',10],
['🕶️','Sunglasses',18],['🏖️','Beach umbrella',60,2],['🩴','Flip-flops',14],
['🛠️','Tool kit',64,2],['📏','Tape measure',12],['🔩','Jar of bolts',8],
['📸','Film camera',76],['🖼️','Picture frame',14],['🎞️','Film roll',18],
['🧣','Wool scarf',24],['🧢','Ball cap',16],['🧦','Lucky socks',10],
['📚','Mystery novels',18,2],['🕯️','Reading candle',14],['💡','Desk lamp',36,2]
];
const collections=['Ready for a Camping Trip','Coffee Break','Kitchen Garden','Radio Hour','Game Night','Art Afternoon','Sunday Supper','Beach Day','Garage Workshop','Photo Walk','Cozy Weekend','Reading Nook'];
const tiers=[['Suitcase',6],['Closet',16,250],['Garage',40,1900],['Warehouse',100,4000],['Freight depot',160,6000],['Distribution hall',240,9000],['Bonded vault',360,14000],['Collector’s estate',540,22000]];
const key='pocketArcade.spending.v1', $=id=>document.getElementById(id);
const jobs=[['Errand runner',10,0],['Shop assistant',13,200],['Shift lead',16,500],['Store manager',21,1000],['Market director',30,2000]];
const departments=['Outdoor gear','Coffee','Gardening','Audio','Tabletop','Art supplies','Kitchenware','Beachwear','Hardware','Photography','Clothing','Books'];
extraDepartments.forEach(([set,dept,products])=>{collections.push(set);departments.push(dept);rows.push(...products)});
const group=id=>Math.floor(id/3);
const albums=collections.map((name,g)=>({name,needs:[0,1,2].map(j=>({id:g*3+j})),bonus:Math.ceil(rows.slice(g*3,g*3+3).reduce((sum,r)=>sum+r[2],0)/10)*5}));
for(const [name,pieces,bonus] of [
 ['Rain on Fleet Street',[[36,2],[37,3],[38,0]],185],['Gallery Noir',[[39,0],[40,1],[41,0]],225],
 ['Centre Court Whites',[[51,1],[52,1],[53,4]],180],['Plum Overnight',[[48,5],[49,5],[50,1]],180],
 ['Forest Ranger',[[60,2],[62,2],[38,3]],200],['Cherry on Top',[[31,7],[40,7],[52,0]],150],
 ['Golden Hour',[[27,6],[21,6],[48,3]],215],['Ocean Commute',[[42,4],[43,1],[44,4]],300],
 ['Archival Audio',[[54,null,2],[56,null,2],[9,null,2]],400]
])albums.push({name,needs:pieces.map(([id,color,min])=>({id,color,min})),bonus});
const originalCount=rows.length;
collectorReleases.forEach(([name,dept,requires,products])=>{
 const first=rows.length;rows.push(...products);collections.push(name);departments.push(dept);
 albums.push({name,requires,needs:products.map((_,j)=>({id:first+j})),bonus:products.reduce((sum,r)=>sum+r[2],0)});
});
const craftStart=rows.length;
registerCrafts();
const fiveMinutes=300000,boardInterval=3*fiveMinutes;
const clockSlot=(now=Date.now())=>Math.floor(now/fiveMinutes);
const boardSlot=(now=Date.now())=>Math.floor(now/boardInterval);
const localTime=t=>new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
function rareOffset(id){return (id-originalCount)%3}
function onShelf(id,slot=clockSlot()){return id<craftStart&&(id<originalCount||rareOffset(id)===slot%3)}
function nextOpening(id,slot=clockSlot()){return (slot+(rareOffset(id)-slot%3+3)%3)*fiveMinutes}
const rotatingThemes=[
 ['Sunday listening session',[54,56,72]],['Garden party',[69,70,8]],['Tea tasting',[75,76,3]],
 ['Street photography',[67,29,27]],['Repair café',[78,80,24]],['Map room',[81,82,35]]
];
function guestSet(slot){const [name,ids]=rotatingThemes[slot%rotatingThemes.length];return {name,needs:ids.map(id=>({id})),bonus:150+ids.reduce((n,id)=>n+rows[id][2],0)}}
const fading=new Set([4,7,29,66,69,75]);
const collectible=new Set([27,54,67,72,78,81]);
function vintage(x,now=Date.now()){return !fading.has(x.id)&&(collectible.has(x.id)||x.grade===3)&&now-x.boughtAt>=5400000}
function heldGrade(x){return Math.max(x.grade??0,vintage(x)?2:0)}
function retailPrice(id,grade=0){return Math.round(rows[id][2]*[1,1.15,1.45,2][grade])}
function ageOffer(x,now){
 const age=Math.max(0,now-x.boughtAt),retail=x.retail??retailPrice(x.id,x.grade),base=Math.floor(retail/2);
 if(fading.has(x.id)){const steps=Math.min(8,Math.floor(age/600000));return {value:Math.floor(base*(10-steps)/10),label:'Perishable · offer falls every 10 min, down to 20% of the opening offer.'}}
 if(collectible.has(x.id)||x.grade===3){const steps=Math.min(12,Math.floor(age/900000));return {value:Math.floor(retail*(5+steps)/10),label:(steps>=6?'Vintage · ':'Collector piece · ')+'offer rises every 15 min, up to 170% of full retail.'}}
 return {value:base,label:'Base resale is 50% of full retail.'}
}
function resale(x,now=Date.now()){
 const offer=ageOffer(x,now),event=eventFactor(x.id,3,now),condition=x.fault ? .4 : x.restored ? 1.3 : 1,buzz=1+(x.rated||0)*.08;
 return {value:Math.floor(offer.value*condition*event*buzz),label:offer.label+(x.fault?' As-is condition: −60%.':x.restored?' Restored: +30%.':'')+(x.rated>0?' Well reviewed: +8%.':x.rated<0?' Poorly reviewed: −8%.':'')+(event>1?' '+townEvent(now)[0]+' premium.':'')};
}
const costBasis=x=>x.paid+(x.parts||0)+(x.finishSpend||0)+(x.auctionFees||0);
function difference(paid,value){const delta=value-paid;return delta===0?'break even':'$'+Math.abs(delta)+' '+(delta>0?'profit':'loss')}
const fresh=()=>({consignments:{lots:[],history:[]},colorBox:{tubes:{},sold:[]},made:[],wishes:[],patron:0,visits:[0,0,0],auction:{price:0,closed:false},lockerOpened:false,job:0,rewarded:[],sound:false,cash:80,spent:0,tier:0,bag:[],sets:[],start:Date.now(),delivery:0,seed:Math.floor(Math.random()*4294967296),advanced:false,shifts:0,sort:'packed',order:0,ready:false,guestReady:null,guestClaimed:null,guestHistory:[],buyerReceipt:null,club:null,stamina:maxShifts,staminaAt:Date.now(),deliveryAt:0,guide:{sale:false,order:false,dismissed:false},unlocked:[],milestones:{garage:false},won:false,seenAt:null});
let state=fresh();
try{const s=JSON.parse(localStorage.getItem(key));if(s&&Array.isArray(s.bag)&&tiers[s.tier]){Object.assign(state,s);if(!('patron' in s))state.patron=null;migrate(s)}}catch{}
for(const item of state.bag){
 if(!Number.isFinite(item.boughtAt))item.boughtAt=Date.now();
 item.retail??=retailPrice(item.id,item.grade);
}
const ranks=[
 ['Browser',0,0],['Regular',25,10],['Insider',80,20],['Curator',200,35],['Market patron',450,50]
];
const contacts=[
 {key:'dealer',name:'Dealer introduction',description:'Save another 20% on your next 3 purchases, including sale items.',rank:0,cost:6,uses:3},
 {key:'broker',name:'Private buyer',description:'Earn 50% more on your next 2 sales.',rank:1,cost:10,uses:2},
 {key:'preview',name:'Backroom invitation',description:'Buy 1 timed release from the upcoming shelf before it opens. Regular shelf purchases keep the invitation.',rank:2,cost:12,uses:1}
];
function enroll(){
 if(state.club)return;
 const seen=[...new Set(state.bag.map(x=>x.id))];
 const total=seen.length*2+state.rewarded.length*10+state.order*8+(state.guestClaimed==null?0:12)+state.shifts*2;
 state.club={rank:0,points:total,lifetime:total,seen,dealer:0,broker:0,preview:0};
}
enroll();
function earn(points){state.club.points+=points;state.club.lifetime+=points}
function claimPoints(i){return i===-2?12:i===-1?8:10}
function purse(a){return Math.round(a.bonus*(1+ranks[state.club.rank][2]/100))}
function early(id,slot=clockSlot()){return state.club.preview>0&&!onShelf(id,slot)&&onShelf(id,slot+1)}
function netOffer(x){const offer=resale(x);return state.club.broker?{value:Math.floor(offer.value*1.5),label:offer.label+' Private buyer adds 50%.'}:offer}
function promoteRank(){
 const next=ranks[state.club.rank+1];if(!next||state.club.points<next[1])return;
 state.club.points-=next[1];state.club.rank++;clubUpdate('Promoted to '+next[0]+'. Your collection cash bonus is now '+next[2]+'%.',true);unlockNews.splice(0);
 const badge=$('clubOpen');badge.classList.remove('ranked');void badge.offsetWidth;badge.classList.add('ranked');celebrate('★ '+next[0],'Collector club rank up · collection cash +'+next[2]+'%');
}
function hire(c){
 const club=state.club;if(club.rank<c.rank||club.points<c.cost||club[c.key])return;
 club.points-=c.cost;club[c.key]=c.uses;clubUpdate(c.name+' active. '+c.description);
}
function clubUpdate(message,quiet){save();catalog();render();paintClub();$('clubMessage').textContent=message;if(!quiet)chime('upgrade')}
function paintClub(){
 const c=state.club,[title,,bonus]=ranks[c.rank],next=ranks[c.rank+1];
 $('clubTitle').textContent=title;$('standing').textContent=c.points+' points available · '+c.lifetime+' earned';
 $('standingPerk').textContent=bonus?'Permanent collection cash bonus +'+bonus+'%.':'Earn points by discovering products and completing collections or Advanced shifts.';
 const btn=$('rankUp');btn.hidden=!next;
 if(next){btn.disabled=c.points<next[1];btn.textContent='Become '+next[0]+' · '+next[1]+' pts';$('nextPerk').textContent='Next rank pays +'+next[2]+'% collection cash'+(c.rank<2?' and unlocks '+contacts[c.rank+1].name:'')+'.'}else $('nextPerk').textContent='Highest collector status reached.';
 $('contacts').replaceChildren(...contacts.map(contact=>{
  const row=document.createElement('article'),title=document.createElement('strong'),detail=document.createElement('small'),button=document.createElement('button');
  title.textContent=contact.name;detail.textContent=contact.description;
  const active=c[contact.key],locked=c.rank<contact.rank;
  button.textContent=active?active+' uses left':locked?'Unlock at '+ranks[contact.rank][0]:'Hire · '+contact.cost+' pts';
  button.disabled=Boolean(active||locked||c.points<contact.cost);button.onclick=()=>hire(contact);row.append(title,detail,button);return row;
 }));
}
$('clubOpen').onclick=()=>{paintClub();$('clubMessage').textContent='';$('clubDialog').showModal()};
$('rankUp').onclick=promoteRank;$('clubClose').onclick=()=>$('clubDialog').close();
const variant=id=>{const v=lot(id,state.delivery,state.seed);if(id>=originalCount)v.grade=Math.max(2,v.grade);return v};
let lastSlot=clockSlot();
function syncClock(){const slot=clockSlot();if(slot===lastSlot)return;lastSlot=slot;tickVillage();unlock();save();catalog();render()}

const regular=id=>retailPrice(id,variant(id).grade);
const itemName=x=>rows[x.id][1]+(x.color==null?' · Original issue':' · '+colorDescription(x.id,x.color));
function orderSet(){
 if(state.patron!=null)return patronOrder();
 const start=lot(0,state.order,state.seed).color+state.order*7;
 const needs=[0,1,2].map((j)=>{const id=(start+j*17)%originalCount;return {id,color:lot(id,state.order,state.seed^849).color}});
 return {name:'Dot’s standing request #'+(state.order+1),needs,bonus:120+needs.reduce((sum,r)=>sum+rows[r.id][2],0)};
}
function matches(x,r){return x.id===r.id&&(r.color==null||x.color===r.color)&&heldGrade(x)>=(r.min??0)}
function owns(r){return state.bag.some(x=>matches(x,r))}
function piecesFor(a){
 const selected=[];
 for(const r of a.needs){
  const piece=state.bag.find(x=>!x.trophy&&!selected.includes(x)&&matches(x,r));
  if(!piece)return null;
  selected.push(piece);
 }
 return selected;
}
function unpack(pieces){const sold=new Set(pieces);state.bag=state.bag.filter(x=>!sold.has(x))}
function bundleQuote(pieces){
 const now=Date.now(),brokerUses=Math.min(pieces.length,state.club.broker);
 const individual=pieces.map((x,i)=>Math.floor(resale(x,now).value*(i<brokerUses?1.5:1)));
 const subtotal=individual.reduce((sum,n)=>sum+n,0),bonus=Math.ceil(subtotal*.25);
 return {total:subtotal+bonus,bonus,individual,brokerUses,paid:pieces.reduce((sum,x)=>sum+costBasis(x),0)};
}
function previewBundle(a){
 const pieces=piecesFor(a);if(!pieces)return;
 const q=bundleQuote(pieces);$('bundleTitle').textContent=a.name;
 $('bundleList').replaceChildren(...pieces.map((x,i)=>{const li=document.createElement('li');
 li.textContent=itemName(x)+(x.edition?' · delivery '+x.edition:'')+' · paid $'+x.paid+(x.parts?' + $'+x.parts+' parts':'')+(x.finishSpend?' + $'+x.finishSpend+' pigments':'')+' · offer $'+q.individual[i];li.prepend(picOf(x));return li}));
 $('bundleInfo').textContent='Paid $'+q.paid+' in total · Set bonus +$'+q.bonus+' (25%) · '+difference(q.paid,q.total)+(q.brokerUses?' · Private buyer uses: '+q.brokerUses:'');
 $('bundleSell').textContent='Sell '+pieces.length+' items for $'+q.total;
 $('bundleSell').onclick=()=>{
  if(!$('bundleDialog').open||!pieces.every(x=>state.bag.includes(x)))return;
  $('bundleDialog').close();unpack(pieces);state.club.broker-=q.brokerUses;state.cash+=q.total;save();render();chime('sell');coins();
  notice(a.name+' sold for $'+q.total+' including $'+q.bonus+' set bonus · You paid $'+q.paid+' · '+difference(q.paid,q.total)+'.');
 };$('bundleDialog').showModal();
}
$('bundleKeep').onclick=()=>$('bundleDialog').close();
function unlock(){let added=0;albums.forEach((a,i)=>{if(state.rewarded.length>=(a.requires||0)&&!state.sets.includes(i)&&a.needs.every(owns)){state.sets.push(i);added++}});
 const slot=boardSlot();if(state.rewarded.length>=2&&state.guestReady==null&&state.guestClaimed!==slot&&guestSet(slot).needs.every(owns)){state.guestReady=slot;added++}
 return added}
function claim(i){
 if(i===-1)return;
 const guest=i===-2;
 if(guest?state.guestReady==null:!state.sets.includes(i)||state.rewarded.includes(i))return;
 const a=guest?guestSet(state.guestReady):albums[i];
 if(guest){state.guestClaimed=state.guestReady;rememberGuest(state.guestReady);state.guestReady=null}else state.rewarded.push(i);
 const cash=purse(a),points=claimPoints(i);state.cash+=cash;earn(points);unlock();save();render();chime('bonus');coins();notice(a.name+' claimed · +$'+cash+' · +'+points+' pts','bonus');
}
function rememberGuest(slot){const theme=slot%rotatingThemes.length;if(!state.guestHistory.includes(theme))state.guestHistory.push(theme)}
if(state.guestClaimed!=null)rememberGuest(state.guestClaimed);
function save(){if(importing)return;state.seenAt=Date.now();try{localStorage.setItem(key,JSON.stringify(state));if(saveFailed){saveFailed=false;$('saveWarn').hidden=true}}catch{if(!saveFailed){saveFailed=true;$('saveWarn').hidden=false;cue('bad')}}}
const size=i=>rows[i][3]||1;
const used=()=>state.bag.reduce((n,x)=>n+size(x.id),0)+state.consignments.lots.reduce((n,l)=>n+size(l.item.id),0);
function quote(i,now){
 const flash=saleInfo(now),retail=regular(i),price=Math.floor(retail*eventFactor(i,4,now)*(shopFault(i) ? .45 : 1));
 const sale=flash.open&&flash.ids.includes(i),subtotal=sale?Math.floor(price*(1-saleCut)):price;
 return {retail,shelf:price,cost:state.club.dealer?Math.floor(subtotal*.8):subtotal,seconds:sale?flash.seconds:0}}
let receiptTimer;
// Sound and haptics come from the shared arcade module.
function chime(which){cue({buy:'coin',work:'tap',bonus:'good',upgrade:'good',sell:'sell',pack:'card',error:'bad'}[which])}
function notice(msg,type='info',canOpen=false){
 clearTimeout(receiptTimer);$('receipt').hidden=false;$('receipt').className=type;
 $('notice').textContent=msg;$('pack').hidden=!canOpen;
 if(type==='error')chime('error');
 receiptTimer=setTimeout(()=>{$('receipt').hidden=true},type==='bonus'?12000:6500);
}
function motion(el,frames,ms){
 if(el.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)return el.animate(frames,{duration:ms,easing:'ease-out'});
}
function fly(i){
 const source=cards[i].button.closest('article').querySelector('.icon'),target=$('storage');
 const a=source.getBoundingClientRect(),b=target.getBoundingClientRect();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!source.animate)return;
 const ghost=document.createElement('span');ghost.className='parcel';ghost.append(pic(i,variant(i).color));ghost.setAttribute('aria-hidden','true');
 const x=Math.min(innerWidth-36,Math.max(0,a.left)),y=Math.max(b.bottom,Math.min(innerHeight-40,a.top));
 ghost.style.left=x+'px';ghost.style.top=y+'px';document.body.append(ghost);
 const anim=ghost.animate([{transform:'scale(1)'},{transform:'translate('+ (b.left+b.width/2-x)+'px,'+(b.top-y)+'px) scale(.35)',opacity:.2}],{duration:360,easing:'ease-in'});
 anim.onfinish=()=>ghost.remove();anim.oncancel=()=>ghost.remove();
}
function buy(i){if(i>=craftStart)return goPattern(i);if(!onShelf(i)&&!early(i)){syncClock();return notice('This release returns at '+localTime(nextOpening(i))+'.')}const q=quote(i,Date.now());
 if(q.cost!==Number(cards[i].button.dataset.price)){prices();return notice('Price changed. Check the new price before buying.')}
 if(used()+size(i)>tiers[state.tier][1])return notice('Needs '+size(i)+' slots. Sell an item or upgrade storage.','error',true);
 if(q.cost>state.cash)return notice('You need $'+(q.cost-state.cash)+' more. '+earnHint(),'error');
 const item={id:i,paid:q.cost,retail:regular(i),fault:shopFault(i),boughtAt:Date.now(),rated:cards[i].buzz||0,...variant(i)},wasReady=orderReady();if(q.seconds)state.guide.sale=true;state.cash-=q.cost;state.spent+=q.cost;state.bag.push(item);
 const discovery=!state.club.seen.includes(i);
 if(discovery){state.club.seen.push(i);earn(2)}
 if(state.club.dealer)state.club.dealer--;
 const usedPass=early(i);if(usedPass){state.club.preview--;catalog()}
 const priorOrder=state.order,count=unlock();save();render();fly(i);
 if(priorOrder!==state.order){chime('bonus');notice(state.buyerReceipt+(count?' · Collection ready to claim.':''),'bonus');return}chime(count?'bonus':'buy');
 notice(itemName(item)+' packed · −$'+q.cost+(discovery?' · First find +2 pts':'')+(regular(i)>q.cost?' · Saved $'+(regular(i)-q.cost):'')+(count?' · Collection ready! Open Collections to claim.':'')+(!wasReady&&orderReady()?' · Buyer order ready! Deliver it in Collections.':''),count?'bonus':'purchase',true);
}
const cards=rows.slice(0,craftStart).map(([,name],i)=>{const el=document.createElement('article');
 el.innerHTML='<span class="icon"></span><h3>'+name+'</h3><small>'+collections[group(i)]+' · '+size(i)+' slot'+(size(i)>1?'s':'')+'</small><strong class="variant"></strong><div class="tags"></div><button class="journal">Read reviews</button><span class="pricing"></span><small class="flip"></small><button class="buy"></button>';
 el.firstElementChild.append(pic(i,null,true));el.querySelector('.journal').onclick=()=>review(i);const button=el.lastElementChild;button.onclick=()=>buy(i);$('items').append(el);
 return {el,button,label:el.querySelector('.pricing'),flip:el.querySelector('.flip'),tags:el.querySelector('.tags'),badge:el.querySelector('.variant'),journal:el.querySelector('.journal')}});
function prices(){const now=Date.now();paintSale(now);cards.forEach(({button,label,flip,el},i)=>{if(el.hidden)return;const q=quote(i,now);button.dataset.price=q.cost;button.textContent='Buy · $'+q.cost;
 const labels=[];if(shopFault(i))labels.push('As-is −55%');if(eventFactor(i,4,now)<1)labels.push('Event −25%');
 if(q.seconds)labels.push('Flash sale −'+saleCut*100+'% · '+q.seconds+'s');
 if(state.club.dealer)labels.push('Dealer −20%');
 el.classList.toggle('onsale',q.seconds>0);label.className='pricing'+(q.seconds?' sale':'');label.textContent=labels.length?'Full retail $'+q.retail+' · '+labels.join(' · '):'Full retail $'+q.retail;
 const worth=resale({id:i,grade:variant(i).grade,retail:q.retail,fault:shopFault(i),rated:cards[i].buzz,boughtAt:now},now).value,gap=worth-q.cost;
 const text='Resells $'+worth+(gap<0?' · lose $'+(-gap)+' on a quick flip':gap>0?' · +$'+gap+' quick flip':' · breaks even');
 if(flip.textContent!==text){flip.textContent=text;flip.className='flip'+(gap<0?' loss':gap>0?' gain':'')}})}
function catalog(){let found=0;const term=$('search').value.trim().toLowerCase(),flash=saleInfo();
 cards.forEach((card,id)=>{const {el,badge,journal}=card;
 if(card.issue!==state.delivery){card.issue=state.delivery;card.feed=reviewJournal(id,state.delivery);if(shopFault(id)){card.feed.reviews.unshift({rating:2,body:workshop[id][1],by:'Dot · repair diary'});card.feed.average=(card.feed.reviews.reduce((n,r)=>n+r.rating,0)/card.feed.reviews.length).toFixed(1)}card.buzz=card.feed.average>=3.6?1:card.feed.average<=3.2?-1:0;journal.textContent='★ '+card.feed.average+' · '+card.feed.reviews.length+' reviews'+(card.buzz>0?' · resale ▲':card.buzz<0?' · resale ▼':'')}
 const v=variant(id),dept=departments[group(id)];
 badge.textContent=colorDescription(id,v.color)+' · '+grades[v.grade]+(shopFault(id)?' · As-is':'')+(id>=originalCount?(early(id)?' · Backroom preview':' · Timed release'):'');el.style.setProperty('--ink',inks[v.color]);
 el.hidden=Boolean((!onShelf(id)&&!early(id))||($('department').value==='sale'?!(flash.open&&flash.ids.includes(id)):$('department').value==='wishlist'?!state.wishes.some(w=>w.id===id&&wishMatch(w)):$('department').value==='timed'?id<originalCount:$('department').value&&$('department').value!==dept)||![rows[id][1],collections[group(id)],badge.textContent,dept].join(' ').toLowerCase().includes(term));if(!el.hidden)found++});
 $('empty').hidden=found>0;$('batch').textContent='Delivery '+(state.delivery+1)+' · '+found+' finds';$('releaseTime').textContent='Rare shelf changes at '+localTime((clockSlot()+1)*fiveMinutes);
 if(!found&&term){const missing=rows.slice(0,craftStart).findIndex((r,i)=>r[1].toLowerCase()===term&&!onShelf(i));$('empty').textContent=missing<0?'No finds match these filters.':rows[missing][1]+' returns at '+localTime(nextOpening(missing))+'.'}else $('empty').textContent=$('department').value==='sale'&&!flash.open?'No flash sale right now. The next one starts in '+flash.seconds+'s.':'No finds match these filters.';wishlistUI();scene($('eventScene'),'event'+townEvents.indexOf(townEvent()));$('townEvent').textContent=townEvent()[0]+' · '+townEvent()[1]+' until '+localTime((boardSlot()+1)*boardInterval);prices();tagCards()}
for(const dept of [...new Set(departments)].sort())$('department').add(new Option(dept,dept));
$('search').oninput=catalog;$('department').onchange=catalog;
function review(id){
 const {spec,reviews,average}=cards[id].feed;let page=0,ordered=reviews;
 function paint(){const entry=ordered[page];$('stars').textContent='★'.repeat(entry.rating)+'☆'.repeat(5-entry.rating);$('stars').setAttribute('aria-label',entry.rating+' out of 5 stars');$('reviewText').textContent=entry.body;$('reviewBy').textContent=entry.by+' · Review '+(page+1)+' of '+ordered.length}
 $('inspectFault').hidden=!shopFault(id);$('faultReport').textContent='';$('inspectFault').onclick=()=>{$('faultReport').textContent=workshop[id][0]+' · '+workshop[id][2]+' costs $'+partsCost({retail:regular(id)})+'. Buy as-is, then repair in Town.'};
 $('wishThis').hidden=!unlocked('wish');$('wishThis').onclick=()=>{$('reviews').close();$('wishProduct').value=id;$('wishColor').value=variant(id).color;$('wishGrade').value=variant(id).grade;$('wishForm').open=true;tab('town');$('wishForm').scrollIntoView({block:'nearest'})};
 $('reviewPic').replaceChildren(pic(id,variant(id).color));$('reviewTitle').textContent=rows[id][1];$('spec').textContent=spec+'. '+(shopFault(id)?'This copy is sold as-is. ':'')+resale({id,grade:variant(id).grade,fault:shopFault(id),boughtAt:Date.now()}).label;
 $('reviewMean').textContent=average+' / 5 · '+reviews.length+' shopper reviews'+(cards[id].buzz>0?' · Shoppers love it: copies bought this delivery resell for 8% more.':cards[id].buzz<0?' · Shoppers are lukewarm: copies bought this delivery resell for 8% less.':' · Middling word of mouth: no effect on resale.');$('reviewOrder').value='latest';
 $('reviewOrder').onchange=()=>{const sort=$('reviewOrder').value;ordered=sort==='latest'?reviews:[...reviews].sort((a,b)=>sort==='low'?a.rating-b.rating:b.rating-a.rating);page=0;paint()};
 $('prev').onclick=()=>{page=(page+ordered.length-1)%ordered.length;paint()};$('next').onclick=()=>{page=(page+1)%ordered.length;paint()};paint();$('reviews').showModal()}
$('reviewClose').onclick=()=>$('reviews').close();
function discard(index,sell,offer){const x=state.bag[index],value=sell?(offer??netOffer(x).value):0;if(x.trophy)return;if(sell&&state.club.broker)state.club.broker--;state.bag.splice(index,1);state.cash+=value;save();render();if(sell)coins();notice(sell?'Sold '+itemName(x)+' for $'+value+' · You paid $'+x.paid+' · '+difference(costBasis(x),value)+'.':'Tossed '+rows[x.id][1]+'.')}
function render(){paintDistrict();$('clubOpen').textContent=state.club.points;$('clubOpen').setAttribute('aria-label','Collector club, '+state.club.points+' points');const [tier,cap]=tiers[state.tier];paintWallet();$('score').textContent='$'+state.spent;$('space').textContent=tier+' '+used()+'/'+cap;
 $('tier').textContent='Your '+tier.toLowerCase();const next=tiers[state.tier+1];$('upgrade').replaceChildren();
 if(next){const b=document.createElement('button');b.textContent='Upgrade to '+next[0]+' · '+next[1]+' slots · $'+next[2];b.onclick=()=>{if(state.cash<next[2])return notice('Earn $'+(next[2]-state.cash)+' more to upgrade.','error');state.cash-=next[2];state.spent+=next[2];state.tier++;save();render();const opened=unlockNews.splice(0);notice('Moved into the '+next[0].toLowerCase()+'!'+(opened.length?' New in Town: '+opened.join(', ')+'.':''),'bonus');
  $('case').classList.remove('moved');void $('case').offsetWidth;$('case').classList.add('moved');if(!$('ending').open)celebrate('Moved into the '+next[0].toLowerCase()+'!',next[1]+' storage slots'+(opened.length?' · New in Town: '+opened.join(', '):''))};$('upgrade').append(b)}
 $('case').dataset.tier=state.tier;scene($('tierScene'),'tier'+state.tier);$('caseLabel').textContent=tier+' · '+used()+' / '+cap+' slots';
 $('stock').replaceChildren();
 const sorted=state.bag.map((item,index)=>({item,index}));
 const sortKey=x=>state.sort==='collection'?collections[group(x.id)]:state.sort==='type'?departments[group(x.id)]:'';
 if(state.sort!=='packed')sorted.sort(({item:a},{item:b})=>(state.sort==='rarity'?(heldGrade(b)-heldGrade(a)):sortKey(a).localeCompare(sortKey(b)))||rows[a.id][1].localeCompare(rows[b.id][1])||itemName(a).localeCompare(itemName(b)));
 $('sort').value=state.sort;
 sorted.forEach(({item,index})=>{
   const [,name]=rows[item.id],tile=document.createElement('button');
   tile.className=item.trophy?'packed displayed':'packed';tile.style.gridColumn='span '+size(item.id);
   tile.append(picOf(item));appendText(tile,'small',name);
   tile.style.borderBottom='5px solid '+(inks[item.color]||'#917959');tile.lastElementChild.textContent=(vintage(item)?'Vintage · ':'')+itemName(item);if(item.trophy)appendText(tile,'b','🏆 On display');tile.setAttribute('aria-label','Inspect '+itemName(item)+(item.trophy?' · on trophy shelf':''));tile.onclick=()=>inspect(index);$('stock').append(tile);
 });
 for(const l of state.consignments.lots){const slot=appendText($('stock'),'div','');slot.className='vacant onloan';slot.append(picOf(l.item),'At auction');slot.style.gridColumn='span '+size(l.item.id)}
 for(let n=used();n<Math.min(cap,used()+24);n++){
   const slot=document.createElement('div');slot.className='vacant';slot.setAttribute('aria-hidden','true');$('stock').append(slot);
 }
 function entry(a,i){const el=document.createElement('article'),done=i===-2?state.guestReady!=null:i===-1?orderReady():state.sets.includes(i),paid=i>=0&&state.rewarded.includes(i);
 const heading=document.createElement('h3');heading.textContent=a.name;if(i===-1){const buyer=state.patron??0,face=portrait({id:buyer}),top=document.createElement('div');top.className='buyerHead';top.append(face,heading);el.append(top)}else el.append(heading);
 const held=r=>i===-1?state.bag.some(x=>!x.trophy&&matches(x,r)):owns(r);
 for(const r of a.needs){const button=document.createElement('button');button.className='piece';button.textContent=(held(r)?'✓ ':'⌕ ')+rows[r.id][1]+(r.color==null?'':' · '+colorDescription(r.id,r.color))+(r.min?' · Rare or better':'');button.onclick=()=>{if(r.id>=craftStart)return goPattern(r.id);$('search').value=rows[r.id][1];$('department').value='';catalog();tab(false)};const shown=picWanted(r);if(!held(r))shown.classList.add('missing');button.prepend(shown);el.append(button)}
 const footer=document.createElement(done&&!paid?'button':'small');footer.textContent=paid?'✓ Claimed · $'+a.bonus:done?'Claim $'+purse(a)+' + '+claimPoints(i)+' pts':a.needs.filter(owns).length+'/3 held · $'+purse(a)+' + '+claimPoints(i)+' pts';if(done&&!paid){footer.className='buy';footer.onclick=()=>i===-1?openOrder():claim(i)}el.append(footer);
 if(i===-1)footer.textContent=orderWaiting()?'Order delivered · the next buyer arrives with the next delivery':done?'Review & deliver · $'+purse(a)+' + '+claimPoints(i)+' pts':a.needs.filter(held).length+'/3 held · Pays $'+purse(a)+' + '+claimPoints(i)+' pts';
 return el}
 $('commission').replaceChildren(entry(orderSet(),-1));
 $('buyerReceipt').textContent=state.buyerReceipt||'Hold all three requested items, then choose which copies to hand over. Nothing is sold without your say-so.';
 const completed=[...state.sets.map(i=>albums[i]),...state.guestHistory.map(theme=>guestSet(theme))];
 if(state.guestReady!=null&&!state.guestHistory.includes(state.guestReady%rotatingThemes.length))completed.push(guestSet(state.guestReady));
 $('completedLabel').textContent='Completed collections ('+completed.length+')';
 $('completedList').replaceChildren(...completed.map(a=>{
  const el=document.createElement('article'),h=document.createElement('h3'),detail=document.createElement('small'),b=document.createElement('button');
  h.textContent=a.name;const pieces=piecesFor(a);detail.textContent=a.needs.map(r=>(owns(r)?'✓ ':'')+rows[r.id][1]+(r.color==null?'':' · '+colorDescription(r.id,r.color))+(r.min?' (Rare+)':'')).join(' · ');
  b.disabled=!pieces;b.textContent=pieces?'Review bundle sale · +25%':a.needs.filter(owns).length+'/'+a.needs.length+' pieces in storage';
  b.onclick=()=>previewBundle(a);el.append(h,picRow(a.needs),detail,b);return el;
 }));

 const slot=boardSlot(), guest=$('guest');guest.replaceChildren();
 if(state.rewarded.length>=2){if(state.guestReady!=null||state.guestClaimed!==slot)guest.append(entry(guestSet(state.guestReady??slot),-2));
 $('boardTime').textContent=(state.guestReady!=null?'Guest reward held until claimed.':state.guestClaimed===slot?'Guest reward claimed. ':'Guest collection. ')+' Next rotation '+localTime((slot+1)*boardInterval)+'.';
 }else $('boardTime').textContent='Claim 2 permanent sets to open the rotating guest collection.';
 const locked=albums.filter(a=>(a.requires||0)>state.rewarded.length);
 $('progress').textContent=state.rewarded.length+' claimed'+(locked.length?' · Next: '+locked[0].name+' at '+locked[0].requires+' claimed.':' · All permanent collections unlocked.');
 $('sets').replaceChildren(...albums.map((a,i)=>({a,i})).filter(({a,i})=>!state.rewarded.includes(i)&&(a.requires||0)<=state.rewarded.length).sort((x,y)=>Number(state.sets.includes(y.i)&&!state.rewarded.includes(y.i))-Number(state.sets.includes(x.i)&&!state.rewarded.includes(x.i))).map(({a,i})=>entry(a,i)));
 $('buyerHistory').textContent=patrons.map((p,i)=>p.name+' · '+state.visits[i]+' orders').join('  /  ')+' · Regular status introduces Inez. Every third order from a buyer is their specialty, and bigger storage brings bigger orders.';
 const pending=Number(state.guestReady!=null)+state.sets.filter(i=>!state.rewarded.includes(i)).length+Number(orderReady());
 $('book').textContent='Collections'+(pending?' ('+pending+')':'');$('mode').textContent='Mode: '+(state.advanced?'Advanced':'Casual');$('mode').setAttribute('aria-pressed',state.advanced);
 prices();afterRender()}
function inspect(index){
 const item=state.bag[index];$('detailIcon').replaceChildren(picOf(item));$('itemTitle').textContent=itemName(item);
 $('itemInfo').textContent=(item.edition?grades[item.grade]+' · Delivery '+item.edition:'Original issue')+(vintage(item)?' · Vintage / '+grades[heldGrade(item)]:'')+' · Full retail $'+item.retail+(item.crafted?' · Build cost $':' · Paid $')+item.paid+' · '+size(item.id)+' storage slot'+(size(item.id)>1?'s':'');
 $('itemTrophy').textContent=item.trophy?'Take off trophy shelf':'Display on trophy shelf';$('itemTrophy').onclick=()=>{$('itemDialog').close();toggleTrophy(item)};
 $('consignItem').hidden=!unlocked('consign');$('consignItem').disabled=Boolean(item.trophy);$('consignItem').onclick=()=>{$('itemDialog').close();previewConsignment(item)};
 $('sellItem').disabled=$('tossItem').disabled=Boolean(item.trophy);
 if(item.crafted)$('itemInfo').textContent+=' · Materials: '+item.materials.join(', ')+' · Cost includes $'+item.fee+' assembly.';
 $('recolorItem').hidden=item.trophy||medium(item.id)==null||!unlocked('color');$('recolorItem').onclick=()=>{$('itemDialog').close();openColors(item)};
 if(item.finishSpend)$('itemInfo').textContent+=' · Original retail $'+item.baseRetail+' · Pigments $'+item.finishSpend;
 if(item.auctionFees)$('itemInfo').textContent+=' · Prior auction fees $'+item.auctionFees;
 if(item.parts)$('itemInfo').textContent+=' · Parts $'+item.parts;
 if(item.rated)$('itemInfo').textContent+=item.rated>0?' · Well reviewed':' · Poorly reviewed';
 const offer=netOffer(item);$('valuation').textContent=offer.label+' Current offer $'+offer.value+' · '+difference(costBasis(item),offer.value)+'.';
 $('sellItem').textContent='Sell for $'+offer.value;
 for(const [id,sell] of [['sellItem',true],['tossItem',false]]){
   $(id).onclick=()=>{const current=state.bag.indexOf(item);if(current<0||item.trophy)return;$('itemDialog').close();discard(current,sell,offer.value);chime(sell?'sell':'pack')};
 }
 $('itemDialog').showModal();chime('pack');
}
$('keepItem').onclick=()=>$('itemDialog').close();
function paintJobs(){
 const next=jobs[state.job+1];$('jobInfo').textContent=jobs[state.job][0]+' · $'+paycheck()+' per shift · Wallet $'+state.cash;
 $('jobs').replaceChildren(...jobs.map(([name,pay,cost],i)=>{
   const row=document.createElement('p');row.className=i===state.job?'current':'';
   row.textContent=name+' · $'+pay+'/shift'+(i===state.job?' · Current':i>state.job?' · $'+cost+' upgrade':' · Completed');return row;
 }));
 $('promote').hidden=!next;if(next)$('promote').textContent='Upgrade · $'+next[2];
}
$('settingsOpen').onclick=()=>$('settings').showModal();
$('settingsClose').onclick=()=>$('settings').close();
$('career').onclick=()=>{$('settings').close();paintJobs();$('jobMessage').textContent='';$('jobDialog').showModal()};
$('closeJob').onclick=()=>$('jobDialog').close();
$('promote').onclick=()=>{
 const next=jobs[state.job+1];if(!next)return;
 if(state.cash<next[2]){$('jobMessage').textContent='Earn $'+(next[2]-state.cash)+' more for this upgrade.';chime('error');return}
 state.cash-=next[2];state.spent+=next[2];state.job++;save();render();paintJobs();chime('upgrade');$('jobMessage').textContent='Promoted! Each shift now pays $'+next[1]+'.';
};
$('sound').onclick=()=>{if(!fxlib)return;fxlib.setSound(!fxlib.sound);render();cue('coin')};
$('pack').onclick=()=>{tab(true);$('receipt').hidden=true;chime('pack')};
function tab(view){for(const [button,panel,value] of [['shop','store',false],['storage','bin',true],['book','album','album'],['town','district','town']]){
 const active=value===view;$(panel).hidden=!active;$(button).setAttribute('aria-pressed',active)}$('shelves').scrollTop=0}
$('shop').onclick=()=>{if(!$('store').hidden&&($('department').value||$('search').value)){$('search').value='';$('department').value='';catalog()}tab(false)};$('storage').onclick=()=>tab(true);$('book').onclick=()=>tab('album');
$('sort').onchange=()=>{state.sort=$('sort').value;save();render()};
$('mode').onclick=()=>{state.advanced=!state.advanced;save();render();notice(state.advanced?'Advanced shifts pay half as much again, but a wrong answer forfeits that shift’s pay.':'Casual work pays with one tap per shift.')};
function paycheck(){return Math.round(jobs[state.job][1]*(state.advanced?1.5:1))}
function pay(){const amount=paycheck();state.cash+=amount;if(state.advanced)earn(2);save();render();cue('coin');motion($('work'),[{transform:'scale(.94)'},{transform:'scale(1)'}],250);const left=shiftsLeft();notice(jobs[state.job][0]+' shift · +$'+amount+' earned.'+(state.advanced?' +2 pts':'')+' · '+(left?left+' shift'+(left===1?'':'s')+' left':'Last shift used. Next in '+clock(nextShiftIn())+', or take a delivery'))}
function shuffle(list){for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}return list}
function shift(){
 const panel=$('shift');if(panel.open)return;
 const choices=$('answers'),status=$('shiftStatus');let finished=false;
 function complete(){if(finished||!panel.open)return;finished=true;state.shifts++;panel.close();pay()}
 // The shift is already spent, so a wrong answer costs its pay rather than offering another go.
 function fail(why){if(finished||!panel.open)return;finished=true;state.shifts++;panel.close();save();render();notice(why+' Shift pay forfeited.','error')}
 function options(list,act){choices.replaceChildren(...shuffle(list).map(value=>{const b=document.createElement('button');b.textContent=value;b.onclick=()=>{if(panel.open&&!finished)act(value)};return b}))}
 const mode=state.shifts%3;status.textContent='One try: a wrong answer forfeits this shift’s $'+paycheck()+'.';
 if(mode===0){const cost=11+Math.floor(Math.random()*29),change=50-cost;
 $('shiftTitle').textContent='Count the change';$('task').textContent='The basket costs $'+cost+'. The customer hands you $50. How much change is due?';
 options([change,change+5,change-3].map(n=>'$'+n),v=>v==='$'+change?complete():fail('The till is off: the change was $'+change+'.'))}
 else if(mode===1){const picks=shuffle(rows.map(r=>r[1])).slice(0,3);let step=0;
 $('shiftTitle').textContent='Pack the order';$('task').textContent='Pack in slip order: '+picks.join(' → ');
 options([...picks],v=>{if(v!==picks[step])return fail('Wrong parcel: '+picks[step]+' was next on the slip.');step++;if(step===3)complete();else{chime('pack');status.textContent=step+'/3 packed · Next: '+picks[step]}})}
 else{const id=Math.floor(Math.random()*rows.length),dept=departments[group(id)];
 $('shiftTitle').textContent='Route the delivery';$('task').textContent='Which department should receive the '+rows[id][1].toLowerCase()+'?';
 options([dept,...shuffle([...new Set(departments)].filter(d=>d!==dept)).slice(0,2)],v=>v===dept?complete():fail('Misrouted: that belonged in '+dept+'.'))}
 save();render();panel.showModal()}
$('leave').onclick=()=>{$('shift').close();notice('Left the shift early. No pay for that one.')};$('work').onclick=()=>{if($('shift').open)return;if(!spendShift())return tired();state.advanced?shift():pay()};
$('restart').onclick=()=>$('confirm').showModal();$('cancel').onclick=()=>$('confirm').close();$('reset').onclick=()=>{state=fresh();enroll();setupNeighborhood();syncUnlocks();lastBadge=null;$('search').value='';$('department').value='';catalog();save();render();tab(false);notice('Fresh start!');$('confirm').close()};
setupNeighbors();tickVillage();setupDistrict();setupExtras();unlock();save();catalog();tab(false);render();booted=true;setInterval(tick,500);welcomeBack();
