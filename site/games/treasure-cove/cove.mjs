// The cove: the haul pile, cleaning, shelves (drag, tap-to-place, keyboard), tidy ideas,
// display bonuses, visitors and the before/after sweep.
import {fx} from '../../shared/feedback.mjs';
import {ITEM,ITEMS,FAMILIES,AREA,QUALITY,SIZES,SETS} from './items.mjs';
import {SHELVES,SHELF,ROOMS,fits,whyNot,BONUS,tidy,nextShelf,upcomingShelf,GOAL,chooseGoals,WISH,wishMatches,chooseWish,tradeValue,setProgress} from './goals.mjs';
import {looseItems,ownedClean,logLine,gearValue,DECOR,GEAR} from './state.mjs';
import {itemHTML,itemImage,creatureSVG,CREATURES,mermaidSVG} from './art.mjs';
import {caveSVG,slotDecor} from './cove-art.mjs';
import {rng} from './rng.mjs';

const esc=s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
const stars=q=>'★'.repeat(q+1)+'☆'.repeat(2-q);
const GIFTS={pockets:{shelf:'hooks',text:'a rail of brass hooks for the wall'},brine:{gear:'charm',text:'a tide charm, so dives last longer'},inkwell:{gear:'satchel',text:'an extra pocket sewn into your satchel'},pip:{gear:'brush',text:'a softer brush for sand and grime'},dapple:{decor:'starfish',text:'a cheerful starfish for the cove wall'},moss:{pearls:8,text:'a fistful of pearls'}};

export function showCove(root,ctx,{fromDive=false}={}){
  const {state}=ctx;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const byU=u=>state.inst.find(x=>x.u===u);
  let room=0,sel=null,drag=null,lastKeys=new Set(),suppressClick=false;
  const bonusKeys=t=>{const out=new Set();for(const [sh,list] of Object.entries(t.bonuses))for(const b of list)out.add(sh+':'+b.id+':'+(b.set||'')+':'+b.slots.join(','));return out};

  // ── arriving ──
  const back=state.visitors.lent.filter(l=>l.back<=state.dives);
  if(back.length){
    for(const l of back){const x=byU(l.u);if(x){x.lent=false;ctx.pearls(1);ctx.toast((CREATURES[l.who]?.name||'A friend')+' returned your '+ITEM[x.id].name+' with a thank-you pearl.')}}
    state.visitors.lent=state.visitors.lent.filter(l=>l.back>state.dives);
  }
  if(fromDive){
    state.sweep={place:JSON.parse(JSON.stringify(state.place)),score:tidy(state.place,state.inst).score};
    const owned=ownedClean(state);
    if(!state.visitors.now&&state.dives>=2&&owned.length>=3){
      const r=rng('visit:'+state.dives+':'+state.stats.found);
      if(r.chance(.85)){const who=r.pick(Object.keys(CREATURES).filter(k=>!state.visitors.last.slice(-2).includes(k)));const wish=chooseWish(owned,r,state.visitors.last);if(wish)state.visitors.now={who,wish,done:false}}
    }
  }
  if(state.visitors.now&&!WISH[state.visitors.now.wish])state.visitors.now=null;
  { // shelves earned by an earlier, tidier day (or added by an update) appear on arrival
    let ns;while((ns=nextShelf(state.shelves,state.bestTidy))){state.shelves=SHELVES.filter(s=>s.id===ns.id||state.shelves.includes(s.id)).map(s=>s.id);state.place[ns.id]=Array(SHELF[ns.id].n).fill(null);logLine(state,'A new shelf: '+ns.name+'.')}
  }
  refreshGoals();ctx.save();
  lastKeys=bonusKeys(tidy(state.place,state.inst));
  if(state.bag.length)pile();else shelves();

  function refreshGoals(){state.goals.active=chooseGoals(state.goals.active,state.goals.done,state.shelves,state.areas,rng('goals:'+state.goals.count))}

  // ── the pile ──
  function pile(){
    const r=rng('pile:'+state.dives);
    const dirty=state.bag.map(byU).filter(Boolean);
    root.innerHTML=`<div class="pilescene"><div class="pile-head"><h2>Today's haul</h2><p>${dirty.length?'Everything tumbles out of the satchel. Tap a find to clean it.':'All clean!'}</p></div>
      <div class="pile" style="--n:${dirty.length}">${dirty.map((x,i)=>`<button type="button" class="dirty" data-u="${x.u}" style="--r:${Math.round(r.range(-28,28))}deg;--d:${(i*.09).toFixed(2)}s;--x:${Math.round(r.range(-10,10))}px;--y:${Math.round(r.range(-8,12))}px" aria-label="A sandy find, number ${i+1}. Clean it."><span class="grimeart">${itemHTML(x.id)}</span></button>`).join('')}</div>
      <div class="pile-foot"><button type="button" class="primary" id="toShelves">${dirty.length?'Clean the rest later':'Arrange the shelves'}</button></div></div>`;
    root.querySelector('#toShelves').addEventListener('click',()=>shelves());
    for(const b of root.querySelectorAll('.dirty'))b.addEventListener('click',()=>clean(byU(+b.dataset.u)));
    if(dirty.length&&navigator.userActivation?.hasBeenActive)fx.cue('card');
    if(!state.tut.cove){ctx.coach('Home! Everything is covered in sand and barnacles. Tap a find, then rub it clean to see what it really is.',0,true)}
  }

  // ── cleaning ──
  async function clean(x){
    if(!x)return;
    document.querySelector('.covecoach')?.remove();
    const d=ITEM[x.id],img=await itemImage(x.id),isNew=!state.seen[x.id],mystery=d.mystery&&isNew;
    await ctx.dialog(`<div class="cleaner"><h2 class="clean-title">Something sandy…</h2><div class="clean-stage"><div class="clean-art">${itemHTML(x.id)}</div><canvas class="grime" width="280" height="280" role="img" aria-label="Sand and barnacles. Rub to clean."></canvas><div class="clean-shine" aria-hidden="true"></div></div>
      <div class="clean-bar" aria-hidden="true"><i></i></div><p class="clean-hint">Rub with a finger to clean it, or press <button type="button" class="plain polish">Polish</button></p><div class="clean-result" hidden></div></div>`,(dlg,done)=>{
      const cv=dlg.querySelector('.grime'),g=cv.getContext('2d'),cells=new Uint8Array(100),brushR=26*Math.sqrt(gearValue(state,'brush'));let cleared=0,finished=false;
      const r=rng('grime:'+x.u);
      g.fillStyle='#bfa672';g.beginPath();g.roundRect(6,6,268,268,60);g.fill();
      for(let i=0;i<70;i++){g.fillStyle=r.pick(['#a98f5c','#d1bb8a','#8f7a50','#c9b27c']);g.globalAlpha=.7;g.beginPath();g.ellipse(r.range(20,260),r.range(20,260),r.range(6,26),r.range(5,18),r()*3,0,6.3);g.fill()}
      g.globalAlpha=1;for(let i=0;i<12;i++){const bx=r.range(40,240),by=r.range(40,240),br=r.range(7,13);g.fillStyle='#e9e4d6';g.beginPath();g.arc(bx,by,br,0,6.3);g.fill();g.strokeStyle='#8a8573';g.lineWidth=2;g.stroke();g.fillStyle='#6f6a5c';g.beginPath();g.arc(bx,by,br*.35,0,6.3);g.fill()}
      if(img===null)cv.style.opacity=.9;
      const rub=(px,py,rad)=>{
        g.globalCompositeOperation='destination-out';g.beginPath();g.arc(px,py,rad,0,6.3);g.fill();g.globalCompositeOperation='source-over';
        for(let cy=0;cy<10;cy++)for(let cx=0;cx<10;cx++){const k=cy*10+cx;if(!cells[k]&&Math.hypot(cx*28+14-px,cy*28+14-py)<rad){cells[k]=1;cleared++}}
        dlg.querySelector('.clean-bar i').style.transform=`scaleX(${Math.min(1,cleared/62)})`;
        if(cleared>=62&&!finished)finish();
      };
      let down=false,lastTone=0;
      const pos=ev=>{const b=cv.getBoundingClientRect();return [(ev.clientX-b.left)*280/b.width,(ev.clientY-b.top)*280/b.height]};
      cv.addEventListener('pointerdown',ev=>{down=true;try{cv.setPointerCapture(ev.pointerId)}catch{};rub(...pos(ev),brushR)});
      cv.addEventListener('pointermove',ev=>{if(!down)return;rub(...pos(ev),brushR);const now=performance.now();if(now-lastTone>110){lastTone=now;fx.tone(500+cleared*6,.04,'triangle',.04)}});
      const up=()=>{down=false};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
      dlg.querySelector('.polish').addEventListener('click',()=>{fx.cue('tap');for(let i=0;i<4;i++)rub(r.range(30,250),r.range(30,250),58)});
      function finish(){
        finished=true;cv.classList.add('gone');dlg.querySelector('.clean-stage').classList.add('clean');dlg.querySelector('.clean-hint').hidden=true;dlg.querySelector('.clean-bar').hidden=true;fx.cue('good');
        if(mystery)identify(dlg,x,done,reveal);else reveal();
      }
      function reveal(asked=false){
        const res=dlg.querySelector('.clean-result');res.hidden=false;
        if(asked){x.clean=true;x.myst=true;state.bag=state.bag.filter(u=>u!==x.u);state.stats.cleaned++;ctx.save();
          dlg.querySelector('.clean-title').textContent='A mystery find';
          res.innerHTML=`<p>Set aside in the tray with a question mark. Old Brine knows old things. Or tap it in the tray to try again.</p><button type="button" class="primary" data-i="next">${state.bag.length?'Next find':'Done'}</button>`;
        }else{
          const extra=finishClean(x);
          dlg.querySelector('.clean-title').textContent=d.name;
          res.innerHTML=`<p class="q q${x.q}"><b>${QUALITY[x.q]}</b> <span aria-hidden="true">${stars(x.q)}</span> · ${FAMILIES[d.fam]} · from ${esc(AREA[x.from].name)}</p>${isNew?'<p class="new">New in the journal! +1 pearl</p>':''}<p>${esc(d.note)}</p>${isNew&&d.fact?`<p class="fact"><b>Did you know?</b> ${esc(d.fact)}</p>`:''}${extra}<button type="button" class="primary" data-i="next">${state.bag.length?'Next find':'Done'}</button>`;
        }
        ctx.say(dlg.querySelector('.clean-title').textContent+'. '+res.textContent);
        res.querySelector('button').focus();
      }
    });
    if(!state.tut.cove&&state.bag.length===0){state.tut.cove=true;ctx.save()}
    if(state.bag.length)pile();else shelves();
  }
  function identify(dlg,x,done,reveal){
    const d=ITEM[x.id],r=rng('myst:'+x.u);
    const decoys=r.shuffle(ITEMS.filter(i=>i.id!==d.id&&(i.mystery||i.fam===d.fam)&&i.fit===d.fit)).slice(0,2);
    const options=r.shuffle([d,...decoys]);
    const res=dlg.querySelector('.clean-result');res.hidden=false;
    dlg.querySelector('.clean-title').textContent='What could it be?';
    res.innerHTML=`<p>Compare its outline with these pages of the catalog.</p><div class="guess">${options.map(o=>`<button type="button" class="pick" data-g="${o.id}"><span class="pick-art">${itemHTML(o.id,{silhouette:true})}</span><span>${esc(o.name)}</span></button>`).join('')}</div><p class="guess-say" role="status"></p><button type="button" class="plain" data-g="">Ask a visitor later</button>`;
    for(const b of res.querySelectorAll('[data-g]'))b.addEventListener('click',()=>{
      if(b.dataset.g==='')return reveal(true);
      if(b.dataset.g===d.id){fx.cue('level');return reveal()}
      b.disabled=true;fx.tone(200,.1,'sine',.08);res.querySelector('.guess-say').textContent='Not quite. '+ITEM[b.dataset.g].name+' has a different outline. Look again.';
    });
  }
  function finishClean(x){
    const d=ITEM[x.id],isNew=!state.seen[x.id];let extra='';
    x.clean=true;x.myst=false;state.bag=state.bag.filter(u=>u!==x.u);state.stats.cleaned++;
    const s=state.seen[x.id]||(state.seen[x.id]={n:0,best:0});s.n++;s.best=Math.max(s.best,x.q);
    if(isNew){ctx.pearls(1);logLine(state,'Found a new kind: '+d.name+'.')}
    for(const set of setProgress(state.seen))if(set.done&&!state.sets.includes(set.id)){
      state.sets.push(set.id);ctx.pearls(set.pearls);logLine(state,'Completed the set "'+set.name+'".');
      let gift='';if(set.gift&&!state.decor.owned.includes(set.gift)){state.decor.owned.push(set.gift);state.decor.on.push(set.gift);gift=' and '+DECOR.find(x=>x.id===set.gift).name+' for the cove'}
      extra+=`<p class="new">Set complete: ${esc(set.name)}! +${set.pearls} pearls${esc(gift)}</p>`;fx.cue('win');
    }
    const unlocked=ctx.checkUnlocks();if(unlocked)extra+=`<p class="new">A new place to dive: ${esc(unlocked)}!</p>`;
    ctx.save();return extra;
  }

  // ── shelves ──
  function loc(u){for(const [sh,row] of Object.entries(state.place)){const i=row.indexOf(u);if(i>=0)return {shelf:sh,i}}return null}
  function shelves(){
    const t=tidy(state.place,state.inst),up=upcomingShelf(state.shelves);
    const loose=looseItems(state).filter(x=>x.clean&&!x.lent);
    const v=state.visitors.now;
    const selItem=sel!=null?byU(sel):null,selLoc=sel!=null?loc(sel):null;
    const prevScroll=root.querySelector('.shelves-scroll')?.scrollTop||0,trayScroll=root.querySelector('.tray')?.scrollLeft||0;
    const focusKey=document.activeElement?.dataset?.key;
    root.innerHTML=`<div class="cove${sel!=null?' selecting':''}">
     <div class="shelves-scroll">
      <section class="cave" aria-label="Nori's cove"><div class="cave-art">${caveSVG(state.decor.on)}</div><div class="cave-nori" aria-hidden="true">${mermaidSVG()}</div>
        ${v?`<button type="button" class="visitor" data-key="visitor"><span class="visitor-face">${creatureSVG(v.who)}</span><span class="visitor-say"><b>${esc(CREATURES[v.who].name)}</b> is at the window, hoping for ${esc(WISH[v.wish].text)}.</span></button>`:''}
        <div class="meter" role="img" aria-label="Tidy sparkle ${t.score}${up?', next shelf at '+up.at:''}"><span class="meter-n">✦ <b>${t.score}</b> tidy sparkle</span><div class="meter-bar"><i style="transform:scaleX(${up?Math.min(1,state.bestTidy/up.at).toFixed(3):1})"></i></div><span class="meter-next">${up?esc(up.name)+' at ✦ '+up.at:'Every shelf unlocked'}</span></div>
      </section>
      <section class="ideas" aria-label="Tidy ideas"><h2>Tidy ideas <small>optional, never required</small></h2><ul>${state.goals.active.map(id=>`<li><span>${esc(GOAL[id].text)}</span><b>+${GOAL[id].pearls} pearls</b></li>`).join('')}</ul></section>
      ${state.shelves.some(id=>SHELF[id].room)?`<div class="rooms" role="group" aria-label="Rooms of the cove">${ROOMS.map((name,i)=>`<button type="button" data-room="${i}" aria-pressed="${i===room}">${esc(name)} <small>${state.shelves.filter(id=>(SHELF[id].room||0)===i).reduce((n,id)=>n+state.place[id].filter(u=>u!=null).length,0)} placed</small></button>`).join('')}</div>`:''}
      <div class="shelves room${room}">${state.shelves.filter(id=>(SHELF[id].room||0)===room).map(id=>{
        const sh=SHELF[id],row=state.place[id],bon=t.bonuses[id]||[];
        const chips=[...new Map(bon.map(b=>[b.id+(b.set||''),b])).values()].map(b=>`<span class="chip">✦ ${esc(b.id==='set'?SETS.find(s=>s.id===b.set).name:BONUS[b.id].name)} +${BONUS[b.id].points}</span>`).join('');
        return `<section class="shelf ty-${sh.type}" data-shelf="${id}" aria-label="${esc(sh.name)}"><header><h3>${esc(sh.name)}</h3><small>${esc(sh.hint)}</small></header><div class="chips">${chips}</div><div class="slots n${sh.n}">${row.map((u,i)=>{
          const x=u!=null?byU(u):null,ok=selItem&&fits(selItem.id,id);
          const label=sh.name+', slot '+(i+1)+' of '+sh.n+': '+(x?ITEM[x.id].name+', '+QUALITY[x.q].toLowerCase():'empty')+(selItem?(ok?'. Place here':'. Does not fit'):'');
          return `<button type="button" class="slot${x?' filled':''}${selItem?(ok?' ok':' no'):''}${sel!=null&&u===sel?' picked':''}" data-shelf="${id}" data-i="${i}" data-key="${id}:${i}" aria-label="${esc(label)}">${slotDecor(sh.type,i,sh.n)}${x?`<span class="art q${x.q}">${itemHTML(x.id)}</span>`:''}${selItem&&ok&&!x?'<span class="fit" aria-hidden="true">＋</span>':''}</button>`}).join('')}</div></section>`}).join('')}
        ${up?`<p class="nextshelf">Next shelf: <b>${esc(up.name)}</b> when your tidy sparkle reaches ✦ ${up.at}${up.id==='hooks'?' (or as a gift from a friend)':''}.</p>`:''}
      </div>
     </div>
     <div class="traybar">
      <div class="selbar"${selItem?'':' hidden'}>${selItem?`<span class="sel-art">${itemHTML(selItem.id)}</span><span class="sel-text"><b>${esc(ITEM[selItem.id].name)}</b><small>${SIZES[ITEM[selItem.id].size]} · ${ITEM[selItem.id].col} · ${FAMILIES[ITEM[selItem.id].fam].toLowerCase()} · ${esc(AREA[selItem.from].name)} · ${QUALITY[selItem.q]}</small></span>${selLoc?'<button type="button" id="toTray">To tray</button>':''}<button type="button" id="selInfo" aria-label="About this find">ⓘ</button><button type="button" id="selCancel" aria-label="Put down">✕</button>`:''}</div>
      <div class="tray" role="group" aria-label="Sand tray: ${loose.length} loose finds">${loose.length?loose.map(x=>`<button type="button" class="loose${x.u===sel?' picked':''}${x.myst?' myst':''}" data-u="${x.u}" data-key="u${x.u}" aria-label="${x.myst?'A mystery find. Identify it.':esc(ITEM[x.id].name)+', '+QUALITY[x.q].toLowerCase()+(x.u===sel?', selected':'')}"><span class="art q${x.q}">${itemHTML(x.id,{silhouette:x.myst})}</span>${x.myst?'<i aria-hidden="true">?</i>':''}</button>`).join(''):'<p class="tray-empty">The sand tray is empty. Dive for more finds, or move things between shelves.</p>'}</div>
      <div class="covebtns">${state.bag.length?`<button type="button" id="pileBtn">Pile · ${state.bag.length} to clean</button>`:''}<button type="button" id="sweepBtn">Finish tidying</button><button type="button" id="shopBtn">Gear &amp; decor</button><button type="button" class="primary" id="diveBtn">Dive</button></div>
     </div></div>`;
    const sc=root.querySelector('.shelves-scroll');sc.scrollTop=prevScroll;root.querySelector('.tray').scrollLeft=trayScroll;
    if(!state.tut.place&&!shelves.told&&loose.length){shelves.told=true;document.querySelector('.covecoach')?.remove();ctx.coach('Now the fun part. Tap a find in the sand tray, then tap a shelf slot to place it. Or simply drag it there.')}
    if(focusKey)root.querySelector(`[data-key="${focusKey}"]`)?.focus({preventScroll:true});
    wire();
  }
  function wire(){
    const $=s=>root.querySelector(s);
    $('#diveBtn').addEventListener('click',()=>ctx.toMap());
    for(const b of root.querySelectorAll('[data-room]'))b.addEventListener('click',()=>{room=+b.dataset.room;fx.cue('card');shelves();root.querySelector(`[data-room="${room}"]`)?.focus({preventScroll:true});ctx.say(ROOMS[room]+'.')});
    $('#shopBtn').addEventListener('click',async()=>{await ctx.openShop();shelves()});
    $('#sweepBtn').addEventListener('click',sweep);
    $('#pileBtn')?.addEventListener('click',pile);
    $('.visitor')?.addEventListener('click',visitor);
    $('#selCancel')?.addEventListener('click',()=>select(null));
    $('#toTray')?.addEventListener('click',()=>move(sel,'tray'));
    $('#selInfo')?.addEventListener('click',()=>ctx.openJournal('collection',byU(sel).id));
    for(const b of root.querySelectorAll('.loose')){b.addEventListener('click',()=>{if(suppressClick)return;const x=byU(+b.dataset.u);if(x.myst)return retry(x);select(sel===x.u?null:x.u)});if(!byU(+b.dataset.u).myst)dragWire(b,+b.dataset.u)}
    for(const b of root.querySelectorAll('.slot')){
      const shelf=b.dataset.shelf,i=+b.dataset.i,u=state.place[shelf][i];
      b.addEventListener('click',()=>{if(suppressClick)return;if(sel!=null){if(u===sel)return select(null);return move(sel,{shelf,i})}if(u!=null)select(u)});
      if(u!=null)dragWire(b,u);
    }
    root.querySelector('.tray').addEventListener('click',ev=>{if(ev.target.closest('.loose')||suppressClick)return;if(sel!=null&&loc(sel))move(sel,'tray')});
  }
  function select(u){sel=u;if(u!=null){const x=byU(u),ok=state.shelves.filter(s=>fits(x.id,s)).map(s=>SHELF[s].name);fx.cue('tap');ctx.say('Picked up '+ITEM[x.id].name+'. It fits: '+(ok.join(', ')||'no shelf you have yet')+'.')}shelves()}
  async function retry(x){
    await ctx.dialog(`<div class="cleaner"><h2 class="clean-title">What could it be?</h2><div class="clean-stage clean"><div class="clean-art">${itemHTML(x.id)}</div></div><div class="clean-result"></div></div>`,(dlg,done)=>{
      identify(dlg,x,done,asked=>{const res=dlg.querySelector('.clean-result');if(asked)return done(null);const extra=finishClean(x);state.stats.cleaned--;dlg.querySelector('.clean-title').textContent=ITEM[x.id].name;res.innerHTML=`<p class="new">Identified! New in the journal.</p><p>${esc(ITEM[x.id].note)}</p>${ITEM[x.id].fact?`<p class="fact"><b>Did you know?</b> ${esc(ITEM[x.id].fact)}</p>`:''}${extra}<button type="button" class="primary" data-i="ok">Lovely</button>`;res.querySelector('button').focus()});
    });
    shelves();
  }
  function move(u,dest){
    const x=byU(u),from=loc(u);if(!x)return;
    if(dest==='tray'){if(from)state.place[from.shelf][from.i]=null;sel=null;fx.cue('card');ctx.say(ITEM[x.id].name+' back in the tray.');return settle()}
    if(!fits(x.id,dest.shelf)){fx.buzz(30);fx.tone(170,.09,'triangle',.08);ctx.toast(whyNot(x.id,dest.shelf));ctx.say(whyNot(x.id,dest.shelf));const b=root.querySelector(`.slot[data-shelf="${dest.shelf}"][data-i="${dest.i}"]`);b?.classList.add('shake');setTimeout(()=>b?.classList.remove('shake'),400);return}
    const occ=state.place[dest.shelf][dest.i];
    if(from)state.place[from.shelf][from.i]=null;
    state.place[dest.shelf][dest.i]=u;
    let swapped='';
    if(occ!=null&&occ!==u){if(from&&fits(byU(occ).id,from.shelf)){state.place[from.shelf][from.i]=occ;swapped=' Swapped with '+ITEM[byU(occ).id].name+'.'}else swapped=' '+ITEM[byU(occ).id].name+' went back to the tray.'}
    sel=null;fx.tone(620+dest.i*40,.09,'sine',.1);fx.buzz(8);
    ctx.say(ITEM[x.id].name+' placed on '+SHELF[dest.shelf].name+', slot '+(dest.i+1)+'.'+swapped);
    if(!state.tut.place){state.tut.place=true;document.querySelector('.covecoach')?.remove();ctx.coach('That is all there is to it. Arrange things any way you like. Tidy ideas are only suggestions, and some arrangements hide a sparkle bonus to discover.',8000)}
    settle({shelf:dest.shelf,i:dest.i});
  }
  function settle(placed){
    const t=tidy(state.place,state.inst),keys=bonusKeys(t),fresh=[...keys].filter(k=>!lastKeys.has(k));lastKeys=keys;
    const glow=[];
    for(const k of fresh){
      const [sh,id,set,slots]=k.split(':');const b=BONUS[id];
      for(const i of slots.split(','))glow.push([sh,+i]);
      const name=id==='set'?SETS.find(s=>s.id===set).name+' together':b.name;
      if(!state.bonuses.includes(id)){state.bonuses.push(id);ctx.pearls(2);logLine(state,'Discovered: '+b.name+'. '+b.line);ctx.toast('✦ Discovered: '+b.name+'! '+b.line+' +2 pearls',5200);fx.cue('level')}
      else{ctx.toast('✦ '+name+' +'+b.points);fx.cue(id==='set'?'level':'good')}
      ctx.say('Display bonus: '+name+'.');
    }
    for(const id of [...state.goals.active]){
      if(GOAL[id].test(t)){state.goals.done.push(id);state.goals.done=[...new Set(state.goals.done)];state.goals.count++;state.goals.active=state.goals.active.filter(g=>g!==id);ctx.pearls(GOAL[id].pearls);ctx.toast('Tidy idea done: '+GOAL[id].text+' +'+GOAL[id].pearls+' pearls',4200);fx.cue('sell')}
    }
    refreshGoals();
    if(t.score>state.bestTidy)state.bestTidy=t.score;
    let ns;while((ns=nextShelf(state.shelves,state.bestTidy))){unlockShelf(ns.id,'Your cove sparkles enough for a new shelf: '+ns.name+'!')}
    ctx.save();shelves();
    if(placed){const b=root.querySelector(`.slot[data-shelf="${placed.shelf}"][data-i="${placed.i}"]`);b?.classList.add('pop');b?.focus({preventScroll:true})}
    for(const [sh,i] of glow)root.querySelector(`.slot[data-shelf="${sh}"][data-i="${i}"]`)?.classList.add('glow');
    for(const k of fresh)root.querySelector(`.shelf[data-shelf="${k.split(':')[0]}"]`)?.classList.add('sparkle');
  }
  function unlockShelf(id,text){
    if(state.shelves.includes(id))return false;
    state.shelves=SHELVES.filter(s=>s.id===id||state.shelves.includes(s.id)).map(s=>s.id);state.place[id]=Array(SHELF[id].n).fill(null);
    logLine(state,'A new shelf: '+SHELF[id].name+'.');ctx.toast(text+(SHELF[id].room?' It is in the back gallery.':''),5200);fx.cue('win');return true;
  }

  // ── dragging (mouse and touch) ──
  function dragWire(node,u){
    let sx=0,sy=0,active=false,id=null;
    node.addEventListener('pointerdown',ev=>{if(ev.button)return;sx=ev.clientX;sy=ev.clientY;id=ev.pointerId;active=true;try{node.setPointerCapture(id)}catch{}});
    node.addEventListener('pointermove',ev=>{
      if(!active||ev.pointerId!==id)return;
      if(!drag&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>9){
        const ghost=document.createElement('div');ghost.className='ghost';ghost.innerHTML=itemHTML(byU(u).id);document.body.append(ghost);
        drag={u,ghost,node};document.querySelector('.covecoach')?.remove();node.classList.add('dragging');root.querySelector('.cove').classList.add('selecting');fx.cue('tap');
        const x=byU(u);for(const s of root.querySelectorAll('.slot'))s.classList.add(fits(x.id,s.dataset.shelf)?'ok':'no');
      }
      if(drag){ev.preventDefault();drag.ghost.style.transform=`translate(${ev.clientX}px,${ev.clientY}px)`;
        const over=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.slot,.tray');
        if(over!==drag.over){drag.over?.classList.remove('over');drag.over=over;over?.classList.add('over')}
        const sc=root.querySelector('.shelves-scroll'),b=sc.getBoundingClientRect();if(ev.clientY<b.top+46)sc.scrollTop-=10;else if(ev.clientY>b.bottom-30&&ev.clientY<b.bottom+10)sc.scrollTop+=10}
    });
    const end=ev=>{
      if(!active)return;active=false;
      if(!drag)return;
      const d=drag;drag=null;d.ghost.remove();suppressClick=true;setTimeout(()=>{suppressClick=false},60);
      const over=ev.type==='pointerup'?document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.slot,.tray'):null;
      sel=null;
      if(over?.classList.contains('slot'))move(d.u,{shelf:over.dataset.shelf,i:+over.dataset.i});
      else if(over?.classList.contains('tray')&&loc(d.u))move(d.u,'tray');
      else shelves();
    };
    node.addEventListener('pointerup',end);node.addEventListener('pointercancel',end);
  }

  // ── visitors ──
  async function visitor(){
    const v=state.visitors.now;if(!v)return;
    const who=CREATURES[v.who],wish=WISH[v.wish],owned=ownedClean(state),myst=state.inst.filter(x=>x.myst);
    const result=await ctx.dialog(`<div class="portrait">${creatureSVG(v.who)}</div><h2>${esc(who.name)} the ${who.kind}</h2><p class="speech">"I am looking for <b>${esc(wish.text)}</b>. Might you have such a thing?"</p><details><summary>A hint</summary><p>${esc(wish.hint)}</p></details>
      ${myst.length?`<button type="button" class="plain" data-v="identify">Ask ${esc(who.name)} about your ${myst.length>1?myst.length+' mystery finds':'mystery find'}</button>`:''}
      <p class="vsay" role="status">Choose one of your finds to offer.</p><div class="picks grid">${owned.map(x=>`<button type="button" class="pick" data-u="${x.u}" aria-label="${esc(ITEM[x.id].name)}, ${QUALITY[x.q].toLowerCase()}, from ${esc(AREA[x.from].name)}"><span class="pick-art">${itemHTML(x.id)}</span><span>${esc(ITEM[x.id].name)}</span></button>`).join('')}</div><div class="offer" hidden></div><button type="button" class="plain" data-i="">Maybe later</button>`,(dlg,done)=>{
      dlg.querySelector('[data-v="identify"]')?.addEventListener('click',ev=>{
        let extra='';for(const x of myst){extra+=`<p class="new">${esc(ITEM[x.id].name)}: ${esc(ITEM[x.id].note)}</p>`+finishClean(x);state.stats.cleaned--}
        ev.target.outerHTML=`<div class="told"><p>"Ah. I have seen these before."</p>${extra}</div>`;fx.cue('level');ctx.say('Mystery finds identified.');
      });
      for(const b of dlg.querySelectorAll('.pick[data-u]'))b.addEventListener('click',()=>{
        const x=byU(+b.dataset.u),good=wishMatches(v.wish,ownedClean(state)).some(o=>o.u===x.u),say=dlg.querySelector('.vsay'),offer=dlg.querySelector('.offer');
        for(const o of dlg.querySelectorAll('.pick'))o.classList.toggle('picked',o===b);
        if(!good){offer.hidden=true;fx.tone(200,.1,'sine',.08);say.textContent='"Hmm, the '+ITEM[x.id].name.toLowerCase()+' is lovely, but not quite what I meant." Hint: '+wish.hint;return}
        const tv=tradeValue(x),lv=Math.ceil(ITEM[x.id].value/2)+1;
        say.textContent='"Oh! '+ITEM[x.id].name+'. Yes, exactly that!"';fx.cue('good');
        offer.hidden=false;offer.innerHTML=`<button type="button" class="primary" data-deal="trade">Trade it · +${tv} pearls</button><button type="button" data-deal="lend">Lend it · +${lv} pearls, back after your next dive</button>`;
        for(const d of offer.querySelectorAll('[data-deal]'))d.addEventListener('click',()=>done({u:x.u,deal:d.dataset.deal,tv,lv}));
        offer.querySelector('button').focus();
      });
    });
    if(result&&result.u){
      const x=byU(result.u),at=loc(x.u);if(at)state.place[at.shelf][at.i]=null;
      let line;
      if(result.deal==='trade'){state.inst=state.inst.filter(i=>i.u!==x.u);ctx.pearls(result.tv);state.stats.traded++;line=who.name+' swims off delighted with the '+ITEM[x.id].name+'. +'+result.tv+' pearls.'}
      else{x.lent=true;state.visitors.lent.push({u:x.u,back:state.dives+1,who:v.who});ctx.pearls(result.lv);line=who.name+' borrows the '+ITEM[x.id].name+' and promises to bring it back after your next dive. +'+result.lv+' pearls.'}
      state.visitors.favours[v.who]=(state.visitors.favours[v.who]||0)+1;state.visitors.last.push(v.who,v.wish);state.visitors.last=state.visitors.last.slice(-4);state.visitors.now=null;
      logLine(state,line);fx.cue('sell');
      const gift=GIFTS[v.who];
      if(gift&&!state.visitors.gifts.includes(v.who)){
        state.visitors.gifts.push(v.who);let got=true;
        if(gift.shelf)got=unlockShelf(gift.shelf,who.name+' leaves a thank-you gift: '+gift.text+'!');
        else if(gift.gear){if(state.gear[gift.gear]<GEAR[gift.gear].levels.length-1)state.gear[gift.gear]++;else got=false}
        else if(gift.decor){if(!state.decor.owned.includes(gift.decor)){state.decor.owned.push(gift.decor);state.decor.on.push(gift.decor)}else got=false}
        else if(gift.pearls)ctx.pearls(gift.pearls);
        if(!got)ctx.pearls(5);
        line+=' A thank-you gift: '+(got?gift.text:'five pearls')+'.';logLine(state,who.name+' gave a gift: '+(got?gift.text:'five pearls')+'.');
      }
      ctx.toast(line,6000);ctx.say(line);lastKeys=bonusKeys(tidy(state.place,state.inst));
    }
    ctx.save();shelves();
  }

  // ── before / after sweep ──
  async function sweep(){
    const now=tidy(state.place,state.inst),before=state.sweep||{place:state.place,score:now.score};
    const mini=place=>`<div class="mini">${state.shelves.map(id=>`<div class="mini-row ty-${SHELF[id].type}">${(place[id]||Array(SHELF[id].n).fill(null)).map(u=>{const x=u!=null?byU(u):null;return `<span>${x?itemHTML(x.id):''}</span>`}).join('')}</div>`).join('')}</div>`;
    fx.cue('whoosh');
    const v=await ctx.dialog(`<h2>A sweep of the cove</h2><div class="sweep${reduced?' still':''}"><div class="sweep-pane after"><span class="tag">After</span>${mini(state.place)}</div><div class="sweep-pane before"><span class="tag">Before</span>${mini(before.place)}</div><i class="sweep-line" aria-hidden="true"></i></div>
      <p class="sweep-score">Tidy sparkle <b id="swFrom">${before.score}</b> → <b id="swTo">${before.score}</b></p><p>${now.score>before.score?'The cove is tidier than you found it. Lovely work.':now.score===before.score?'Just as you left it: calm and in its place.':'A different arrangement. It is your cove, after all.'}</p>
      <div class="row"><button type="button" data-i="stay">Keep tidying</button><button type="button" class="primary" data-i="dive">Dive again</button></div>`,(dlg)=>{setTimeout(()=>fx.countUp(dlg.querySelector('#swTo'),before.score,now.score,undefined,1200),reduced?0:900)});
    ctx.say('Tidy sparkle went from '+before.score+' to '+now.score+'.');
    state.sweep={place:JSON.parse(JSON.stringify(state.place)),score:now.score};ctx.save();
    if(v==='dive')ctx.toMap();
  }
  return {refresh:shelves};
}
