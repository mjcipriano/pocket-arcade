// The Collection Journal (items, sets, discoveries) and the gear & decor shop.
import {fx} from '../../shared/feedback.mjs';
import {ITEMS,ITEM,FAMILIES,AREA,QUALITY,SIZES} from './items.mjs';
import {BONUS,setProgress,TOTAL} from './goals.mjs';
import {GEAR,DECOR,distinctSeen} from './state.mjs';
import {itemHTML} from './art.mjs';
const esc=s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));

export function openJournal(ctx,tab='collection',focusItem=null){
  const {state}=ctx;
  return ctx.dialog('<div class="journal"></div>',(dlg)=>{
    const box=dlg.querySelector('.journal');
    const draw=(t,item)=>{
      tab=t;
      const tabs=[['collection','Collection'],['sets','Sets'],['notes','Discoveries']].map(([id,name])=>`<button type="button" role="tab" aria-selected="${id===tab}" data-tab="${id}">${name}</button>`).join('');
      let body='';
      if(tab==='collection'){
        const d=item&&ITEM[item],s=d&&state.seen[item];
        const detail=d?(s?`<div class="entry"><div class="entry-art">${itemHTML(d.id)}</div><div><h3>${esc(d.name)}</h3><p class="meta">${FAMILIES[d.fam]} · ${SIZES[d.size]} · ${d.col} · found ${s.n}× · best: ${QUALITY[s.best]}</p><p class="meta">Look in: ${d.areas.map(a=>AREA[a].name).join(', ')}</p><p>${esc(d.note)}</p>${d.fact?`<p class="fact"><b>Did you know?</b> ${esc(d.fact)}</p>`:''}</div></div>`
          :`<div class="entry"><div class="entry-art">${itemHTML(d.id,{silhouette:true})}</div><div><h3>Not found yet</h3><p class="meta">${FAMILIES[d.fam]} · ${SIZES[d.size]}</p><p>Something with this outline is waiting in: ${d.areas.map(a=>AREA[a].name).join(', ')}.</p></div></div>`)
          :`<p class="entry-empty">Tap any page to read about it. Outlines are finds still waiting in the sea.</p>`;
        body=`<div class="entry-wrap" aria-live="polite">${detail}</div>`+Object.entries(FAMILIES).map(([fam,name])=>{
          const list=ITEMS.filter(i=>i.fam===fam),have=list.filter(i=>state.seen[i.id]).length;
          return `<h3 class="fam">${name} <small>${have} of ${list.length}</small></h3><div class="pages">${list.map(i=>`<button type="button" class="page${state.seen[i.id]?' have':''}${i.id===item?' on':''}" data-item="${i.id}" aria-label="${state.seen[i.id]?esc(i.name):'Not found yet: a '+SIZES[i.size]+' outline'}">${itemHTML(i.id,{silhouette:!state.seen[i.id]})}</button>`).join('')}</div>`}).join('');
      }
      if(tab==='sets')body=setProgress(state.seen).map(s=>`<div class="setrow${s.done?' done':''}"><h3>${esc(s.name)} <small>${s.have} of ${s.items.length}${s.done?' · complete ✓':''}</small></h3><div class="pages small">${s.items.map(id=>`<span class="page${state.seen[id]?' have':''}" title="${state.seen[id]?esc(ITEM[id].name):'Not found yet'}">${itemHTML(id,{silhouette:!state.seen[id]})}</span>`).join('')}</div><p class="meta">Reward: ${s.pearls} pearls${s.gift?' and '+esc(DECOR.find(d=>d.id===s.gift).name):''}. Bonus sparkle when the whole set shares a shelf.</p></div>`).join('');
      if(tab==='notes'){
        body=`<h3 class="fam">Display bonuses <small>${state.bonuses.length} of ${Object.keys(BONUS).length} discovered</small></h3><ul class="bonuslist">${Object.entries(BONUS).map(([id,b])=>state.bonuses.includes(id)?`<li class="have"><b>✦ ${esc(b.name)}</b> <small>+${b.points}</small><br>${esc(b.line)}</li>`:`<li><b>? ? ?</b><br>An arrangement still to be discovered.</li>`).join('')}</ul>
          <h3 class="fam">Nori's notes</h3><ul class="log">${state.log.length?state.log.slice().reverse().map(x=>`<li>${esc(x)}</li>`).join(''):'<li>Nothing written yet.</li>'}</ul>
          <p class="meta">Dives: ${state.dives} · finds carried home: ${state.stats.found} · cleaned: ${state.stats.cleaned} · traded: ${state.stats.traded}</p>`;
      }
      box.innerHTML=`<h2>Collection Journal <small>${distinctSeen(state)} of ${TOTAL} kinds</small></h2><div class="tabs" role="tablist">${tabs}</div><div class="jbody" role="tabpanel">${body}</div><button type="button" class="plain" data-i="">Close the journal</button>`;
      for(const b of box.querySelectorAll('[data-tab]'))b.addEventListener('click',()=>{draw(b.dataset.tab);box.querySelector('[aria-selected="true"]').focus()});
      for(const b of box.querySelectorAll('[data-item]'))b.addEventListener('click',()=>{fx.cue('card');const top=box.querySelector('.jbody').scrollTop;draw('collection',b.dataset.item);const jb=box.querySelector('.jbody');jb.scrollTop=0;box.querySelector('.page.on')?.focus({preventScroll:true});void top});
    };
    draw(tab,focusItem);
  });
}

export function openShop(ctx){
  const {state}=ctx;
  return ctx.dialog('<div class="shop"></div>',(dlg)=>{
    const box=dlg.querySelector('.shop');
    const draw=()=>{
      const gear=Object.entries(GEAR).map(([k,g])=>{const lv=state.gear[k],max=lv>=g.levels.length-1,cost=g.costs[lv];
        return `<li><div><b>${g.name}</b> <small>level ${lv+1} of ${g.levels.length}</small><br>${esc(g.text(g.levels[lv]))}${max?'':'<br><small>Next: '+esc(g.text(g.levels[lv+1]))+'</small>'}</div>${max?'<span class="best">Best ✓</span>':`<button type="button" data-gear="${k}"${state.pearls<cost?' disabled':''}>Upgrade · ${cost} pearls</button>`}</li>`}).join('');
      const decor=DECOR.map(d=>{const own=state.decor.owned.includes(d.id),on=state.decor.on.includes(d.id);
        return `<li><div><b>${esc(d.name)}</b><br>${esc(d.text)}</div>${own?`<button type="button" data-toggle="${d.id}" aria-pressed="${on}">${on?'On show ✓':'Put out'}</button>`:d.gift?'<span class="best">A reward</span>':`<button type="button" data-buy="${d.id}"${state.pearls<d.cost?' disabled':''}>Buy · ${d.cost} pearls</button>`}</li>`}).join('');
      box.innerHTML=`<h2>Gear &amp; decor <small>${state.pearls} pearls</small></h2><h3 class="fam">Dive gear</h3><ul class="shoplist">${gear}</ul><h3 class="fam">Cove decorations</h3><ul class="shoplist">${decor}</ul><button type="button" class="plain" data-i="">Close</button>`;
      const again=sel=>{draw();box.querySelector(sel)?.focus()};
      for(const b of box.querySelectorAll('[data-gear]'))b.addEventListener('click',()=>{const k=b.dataset.gear,cost=GEAR[k].costs[state.gear[k]];if(state.pearls<cost)return;ctx.pearls(-cost);state.gear[k]++;fx.cue('sell');ctx.say(GEAR[k].name+' upgraded. '+GEAR[k].text(GEAR[k].levels[state.gear[k]]));ctx.save();again(`[data-gear="${k}"]`)});
      for(const b of box.querySelectorAll('[data-buy]'))b.addEventListener('click',()=>{const d=DECOR.find(x=>x.id===b.dataset.buy);if(state.pearls<d.cost)return;ctx.pearls(-d.cost);state.decor.owned.push(d.id);state.decor.on.push(d.id);fx.cue('sell');ctx.say(d.name+' bought and put out in the cove.');ctx.save();again(`[data-toggle="${d.id}"]`)});
      for(const b of box.querySelectorAll('[data-toggle]'))b.addEventListener('click',()=>{const id=b.dataset.toggle;if(state.decor.on.includes(id))state.decor.on=state.decor.on.filter(x=>x!==id);else state.decor.on.push(id);fx.cue('tap');ctx.save();again(`[data-toggle="${id}"]`)});
    };
    draw();
  });
}
