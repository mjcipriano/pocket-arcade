import * as E from './engine.mjs';
import {icon as draw} from '../acquire-all-the-plants/art.mjs';
import {mix,nurseryTier,quiz} from '../acquire-all-the-plants/rules.mjs';
import {events,eventRound,eventSkills} from '../acquire-all-the-plants/competitions.mjs';
import {fx} from '../../shared/feedback.mjs';
import * as TA from './treeart.mjs';
import * as PA from './plantart.mjs';
import {plates} from './plates/index.mjs';
import {variants} from './newsets.mjs';
import {uiArt,icon as ico,face,burst,moment,fitNames} from './ui.mjs';
// One front door for drawn plates: forest cards come from treeart, the other converted sets from plantart.
const ART={has:id=>TA.hasTree(id)||PA.hasArt(id),url:id=>TA.hasTree(id)?TA.plateURL(id):PA.plateURL(id,db.get(id)?.color,E.setOf(db.get(id))),marks:id=>TA.hasTree(id)?TA.marks(id):PA.features(id),describe:id=>TA.hasTree(id)?TA.describe(id):PA.describe(id)};
// New catalog entries may have no sprite for their form: show a lettered tile instead of breaking the view.
function icon(p,top=false,size=64){try{const c=draw(p,top,size);if(c)return c}catch{}const t=document.createElement('span');t.className='tile';t.textContent=(p?.n||'?').slice(0,1);t.style.width=t.style.height=size+'px';t.style.fontSize=size*.5+'px';t.setAttribute('aria-label',(p?.n||'Plant')+' illustration unavailable');return t}
const folder='../acquire-all-the-plants/';
const [catalog,lists]=await Promise.all(['catalog','sets'].map(async n=>{const response=await fetch(folder+n+'.json');if(!response.ok)throw Error('Plant collection unavailable');return response.json()}));
// The shared catalog keeps growing: tolerate entries with missing fields rather than failing to open.
const plants=(Array.isArray(catalog)?catalog:[]).filter(p=>p&&typeof p.id==='string'&&p.n&&!E.extra.has(p.id)&&(!p.type||/plant/i.test(p.type))).map(p=>typeof p.s==='string'&&Array.isArray(p.ref)&&p.form&&typeof p.clue==='string'?p:{...p,s:typeof p.s==='string'&&p.s?p.s:String(p.n),ref:Array.isArray(p.ref)&&p.ref.length?p.ref:[p.id],form:p.form||'leaf',clue:typeof p.clue==='string'?p.clue:''}),sets=(Array.isArray(lists)?lists:[]).filter(a=>a&&a.id&&Array.isArray(a.ids));
const db=new Map([...plants,...variants(plants)].map(p=>[p.id,p])),cards=new Map([...db,...E.extra]);
document.documentElement.style.setProperty('--wood-motif','url("'+TA.motif('wood')+'")');document.documentElement.style.setProperty('--west-motif','url("'+TA.motif('west')+'")');
const key='pocket-arcade:decked-out-garden:v1',el=(tag,text='',cls='')=>Object.assign(document.createElement(tag),{textContent:text,className:cls});
const $=id=>document.getElementById(id),view=$('view'),dlg=$('dialog');
function group(cls,...children){const c=el('div','',cls);c.append(...children);return c}
function btn(t,fn,cls='',disabled=false){const b=el('button',t,cls);b.disabled=disabled;b.onclick=fn;return b}
function select(label,values,current,change){const l=el('label',label),d=el('select');for(const item of values){const [v,n]=Array.isArray(item)?item:[item,item];const o=el('option',n);o.value=v;d.append(o)}d.value=current;d.onchange=()=>change(d.value);l.append(d);return l}
function dialog(title,...nodes){dlg.replaceChildren(group('bar',el('h2',title),btn('Close',()=>dlg.close())),...nodes);if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function note(t){if(dlg.open){let alert=dlg.querySelector('[role=status]');if(!alert){alert=el('p');alert.setAttribute('role','status');dlg.append(alert)}alert.textContent=t;alert.scrollIntoView({block:'nearest'});return}toast(t)}
// Messages take turns in one place instead of covering the header or each other.
const queue=[];
function toast(t,cls=''){if(queue.some(x=>x[0]===t))return;queue.push([t,cls]);if(queue.length===1)showToast()}
function showToast(){const n=$('notice');if(!queue.length){n.textContent='';n.className='';return}n.textContent=queue[0][0];n.className=queue[0][1];setTimeout(()=>{queue.shift();showToast()},queue.length>2?1900:2900)}
const pool=()=>E.allowed(s,plants,sets),stock=()=>s.settings.strict?pool():plants.filter(p=>E.allowed({...s,settings:{...s.settings,lists:[]}},[p],[]).length);
const tools=()=>E.availableTools(s);
let pendingAdd=null,deckSet='All sets',deckTerm='',binderSet='';
let s=E.fresh(),flash='',lost='',hold=false,tab='Play',binderTerm='',binderKind='Collected',binderPage=0,addSlot=null,mode=0,studyEvent='Floriculture',studySkill='All event skills';
function validate(x){
 if(x?.version!==1||!x.settings||!Array.isArray(x.settings.lists)||!Array.isArray(x.settings.custom)||!Array.isArray(x.settings.packs)||!['Middle school','Standard','Advanced'].includes(x.settings.difficulty)||!Number.isSafeInteger(x.xp)||x.xp<0||!x.owned||!x.recipes||!x.daily||!Array.isArray(x.ribbons)||!Array.isArray(x.missed)||!Array.isArray(x.deck)||x.deck.length!==12||!x.deck.every(id=>cards.has(id))||!Object.entries(x.owned).every(([id,n])=>cards.has(id)&&Number.isSafeInteger(n)&&n>0)||!Object.values(x.recipes).every(d=>Array.isArray(d)&&d.length===12&&d.every(id=>cards.has(id))))throw Error('Invalid card collection.');
 const r=x.run;if(r){
 if(!Number.isInteger(r.mode)||!E.modes[r.mode]||!Array.isArray(r.deck)||!r.deck.every(id=>cards.has(id))||!['setup','match','result','reward','draft','path','study','end'].includes(r.phase))throw Error('Invalid run.');
 if(r.phase==='match'&&(!E.boards[r.board]||![r.hand,r.discard,r.draw].every(a=>Array.isArray(a)&&a.every(id=>cards.has(id)))||![r.foe,r.beds].every(a=>a?.length===3&&a.every(b=>Array.isArray(b.plants)&&b.plants.every(id=>db.has(id))))))throw Error('Invalid board.');
 }
 return x;
}
// A save that cannot be read is copied aside untouched and never overwritten silently.
const backupKey=key+':unreadable';
try{const raw=localStorage.getItem(key);if(raw){try{s=E.migrate(validate(JSON.parse(raw)))}catch(e){
 s=E.fresh();lost=e?.message||'Unreadable save.';
 try{const old=localStorage.getItem(backupKey);if(old&&old!==raw)localStorage.setItem(backupKey+':'+Date.now(),old);localStorage.setItem(backupKey,raw);localStorage.removeItem(backupKey+':seen')}catch{hold=true}}}
 if(!lost&&localStorage.getItem(backupKey)&&!localStorage.getItem(backupKey+':seen'))lost='Unreadable save.'}catch{}
if(!s.deck.length){s.deck=E.starter(s,pool());for(const id of s.deck)s.owned[id]=(s.owned[id]||0)+1}
// Set rewards pay for progress from here on: thresholds a collection already meets when sets arrive are marked, not paid.
if(!s.setBase){s.setBase=1;for(const k of Object.keys(E.sets)){const list=[...cards.values()].filter(p=>E.setOf(p)===k),have=list.filter(p=>s.owned[p.id]).length;s.setRewards[k]=[.25,.5,1].filter(f=>have>=Math.ceil(list.length*f)).length}}
const rankIndex=()=>E.rankOf(s.xp),rank=()=>E.ranks[rankIndex()][1];
function save(){if(hold)return;try{localStorage.setItem(key,JSON.stringify(s))}catch{note('Save storage is full. Export your deck in Settings.')}fx.badge('decked-out-garden','Rank '+(rankIndex()+1)+' · '+Object.keys(s.owned).length+' cards')}
function update(){claimSets();save();render()}
function gain(n){if(!n)return;const before=rankIndex();s.xp+=n;if(rankIndex()>before){earn(40,'promotion');const [,title,unlock]=E.ranks[rankIndex()];moment({art:'rank',kicker:'Promotion',title,text:unlock+'.',cue:()=>fx.cue('level')})}}
function claimSets(){
 for(const k of Object.keys(E.sets)){const list=[...cards.values()].filter(p=>E.setOf(p)===k),have=list.filter(p=>s.owned[p.id]).length;while((s.setRewards[k]||0)<3&&have>=Math.ceil(list.length*[.25,.5,1][s.setRewards[k]||0])){const n=s.setRewards[k]||0;s.setRewards[k]=n+1;earn(E.setPay(k)[n],E.sets[k][2]+' set '+['quarter','half','complete'][n]);if(n===2){grantPack('premium',E.sets[k][0]+' complete');moment({art:'set',kicker:'Set complete',title:E.sets[k][0],text:'Every card in the set is yours. A Show Bench Selection is waiting in the Shop.',cue:()=>fx.cue('win')})}}}
for(const c of E.collections)if(!s.sets[c.id]&&[...cards.values()].filter(p=>s.owned[p.id]&&c.test(p)).length>=c.need){s.sets[c.id]=1;s.xp+=25;earn(30,c.name);moment({art:'set',kicker:'Collection complete · +25 XP',title:c.name,text:c.perk,cue:()=>fx.cue('good')})}}
const myPerks=()=>E.perks(s,[...cards.values()]);
// Field sketches: the pixel sprite is trimmed to its drawn area so CSS can scale it by whole numbers and keep every pixel square.
function sketch(p){const src=icon(p,false,48);try{const d=src.getContext('2d').getImageData(0,0,src.width,src.height).data,W=src.width;let x0=W,y0=src.height,x1=-1,y1=-1;
 for(let y=0;y<src.height;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<0)return src;const c=document.createElement('canvas');c.width=x1-x0+1;c.height=y1-y0+1;c.getContext('2d').drawImage(src,-x0,-y0);c.style.setProperty('--w',c.width);c.style.setProperty('--h',c.height);c.setAttribute('role','img');c.setAttribute('aria-label',p.n+' field sketch');return c}catch{return src}}
const artIDs=[...E.painted,'lens','tray','shears','cloth'];
function atlas(i,cols,rows,file,cls){const a=el('span','',cls);a.style.backgroundImage='url('+file+')';a.style.backgroundSize=cols*100+'% '+rows*100+'%';a.style.backgroundPosition=(i%cols)*100/(cols-1)+'% '+Math.floor(i/cols)*100/(rows-1)+'%';a.setAttribute('aria-hidden','true');return a}
// Painted plates, one style per set. If the file cannot load (offline, say) the card falls back to its drawn art.
function painted(id){const p=cards.get(id),a=el('span','','plate tree'),img=new Image();img.alt='';img.decoding='async';img.draggable=false;
 img.onerror=()=>a.replaceWith(picture(id,true));img.src=new URL('plates/'+id+'.webp',import.meta.url).href;a.append(img);
 a.setAttribute('role','img');a.setAttribute('aria-label',p.n+(ART.has(id)?': '+ART.describe(id):''));return a}
function picture(id,drawn=false){if(!drawn&&plates.has(id))return painted(id);const i=artIDs.indexOf(id);if(i>=0)return atlas(i,4,3,'specimens.webp','plate');
 // Forest cards carry a drawn botanical plate built from their identification traits.
 if(db.has(id)&&ART.has(id)){const a=el('span','','plate tree'),img=new Image();img.src=ART.url(id);img.alt='';img.decoding='async';img.draggable=false;a.append(img);a.setAttribute('role','img');a.setAttribute('aria-label',db.get(id).n+': '+ART.describe(id));return a}if(db.has(id)){const a=el('span','','plate pixel t'+E.tierOf(db.get(id)));a.append(sketch(db.get(id)));return a}
 const k=['mildew','aphids','wet','mites','rust','scorch','mulch','drain','wire','divide','scout','stake'].indexOf(id);return atlas(k<0?15:k,4,4,'fieldkit.webp','plate')}
const name=id=>cards.get(id)?.n||id;
const grownIn=id=>s.run&&s.run.mode!==4?!!s.run.grown?.includes(id):!s.run&&!!s.grown[id];
function gem(t,label=false){const g=el('span',E.tiers[t][1],'gem t'+t);if(label)g.append(el('em',' '+E.tiers[t][0]));g.setAttribute('aria-hidden','true');return g}
function setMark(id,label=true){const k=E.setOf(cards.get(id)),m=el('span','','setmark');m.append(ico(k,E.sets[k][1]));if(label)m.append(' '+E.sets[k][2]);m.setAttribute('aria-hidden','true');return m}
const petal=n=>'❀ '+n;
// ---- Attached card detail: one popover, anchored to and pointing at the tapped card, used everywhere cards appear. ----
const tip=$('detail');let opened=null;
function anchorOf(){return opened&&document.querySelector('[data-k="'+opened.key+'"]')}
function closeDetail(refocus=false){const a=anchorOf();if(a){a.classList.remove('lit');a.removeAttribute('aria-describedby');a.setAttribute('aria-expanded','false');if(refocus)a.focus({preventScroll:true})}opened=null;tip.hidden=true;tip.replaceChildren()}
function place(focus=false){
 const a=anchorOf();if(!a){closeDetail();return}
 const nodes=opened.build?opened.build():opened.bed!==undefined?bedFacts(s.run,opened.bed):facts(opened.id,opened.ctx||{});
 const arrow=el('span','','arrow'),shut=btn('×',()=>closeDetail(true),'shut');shut.setAttribute('aria-label','Close card details');
 tip.className='detail '+(opened.id?'t'+E.tierOf(cards.get(opened.id))+' set-'+E.setOf(cards.get(opened.id)):'plain');const body=group('dbody',shut,...nodes);tip.replaceChildren(arrow,body);tip.hidden=false;
 a.classList.add('lit');a.setAttribute('aria-describedby','detail');a.setAttribute('aria-expanded','true');
 settle();
 if(focus)(tip.querySelector('button.primary:not(:disabled)')||shut).focus({preventScroll:true})}
// Positions the open detail against its card; called again on scroll and resize without rebuilding it.
function settle(){
 const a=anchorOf(),body=tip.firstChild?.nextSibling,arrow=tip.firstChild;if(!a||!body)return;
 const r=a.getBoundingClientRect(),vw=document.documentElement.clientWidth,vh=innerHeight,top0=$('nav').getBoundingClientRect().top<vh?56:8,room=$('nav').getBoundingClientRect().top-8,w=Math.min(372,vw-16);
 tip.style.width=w+'px';body.style.maxHeight=(room-top0)+'px';
 const h=tip.offsetHeight,left=Math.max(8,Math.min(vw-w-8,r.left+r.width/2-w/2)),below=room-r.bottom,above=r.top-top0;
 // Prefer sitting directly under or over the card; when neither side has room, overlap the card's lower edge so the two still touch.
 // If the card sits mid-screen with room on neither side, nudge the page once so it has room underneath.
 if(below<h+10&&above<h+10&&!opened.nudged){opened.nudged=true;const by=r.top-top0-8;if(Math.abs(by)>4&&room-top0-r.height-8>=h+10){scrollBy({top:by,behavior:'instant'});return settle()}}
 const under=below>=h+10||below>=above,top=Math.max(top0,Math.min(room-h,under?r.bottom+8:r.top-h-8));
 tip.style.left=left+'px';tip.style.top=top+'px';tip.dataset.side=top>=r.bottom?'under':top+h<=r.top?'over':'on';
 arrow.style.left=Math.max(14,Math.min(w-14,r.left+r.width/2-left))+'px'}
function openDetail(anchor,what){if(opened&&opened.key===anchor.dataset.k){closeDetail();return false}closeDetail();opened={key:anchor.dataset.k,...what};place(true);return true}
addEventListener('pointerdown',e=>{if(!opened||tip.contains(e.target))return;const a=anchorOf();if(a&&a.contains(e.target))return;closeDetail()},true);
addEventListener('keydown',e=>{if(!opened)return;if(e.key==='Escape'){e.preventDefault();closeDetail(true)}
 else if(e.key==='Tab'&&tip.contains(document.activeElement)){const f=[...tip.querySelectorAll('button:not(:disabled)')];if(!e.shiftKey&&document.activeElement===f.at(-1)||e.shiftKey&&document.activeElement===f[0]){e.preventDefault();closeDetail(true)}}});
for(const type of ['scroll','resize'])addEventListener(type,()=>{if(opened&&!tip.hidden)settle()},{passive:true});
function playOn(r,i){const id=r.hand[r.selected];if(!id||!E.canPlay(r,id,i,db))return;const from=view.querySelector('.hand .chosen .plate')?.getBoundingClientRect();closeDetail();E.play(r,r.selected,i,db);fx.cue({plant:'plant',care:'water',guard:'pop',card:'card'}[r.did]||'tap');flash='play'+i;update();fly(id,from,i);view.querySelector('[data-k=bed'+i+']')?.focus({preventScroll:true})}
// What a card says, laid out the same way wherever it is opened. ctx: play (hand index in a match), acts [[label,fn,cls,disabled]], versus (id it would replace).
function facts(id,ctx={}){
 const p=cards.get(id),plant=db.has(id),t=E.tierOf(p),grown=grownIn(id),r=s.run,out=[];
 const head=group('dhead',picture(id),group('dname',el('strong',p.n+(grown?' ＋':'')),el('small',plant?E.guilds[E.guild(p)][0]+' guild · '+E.trait(p).split(' · ').slice(0,2).join(' · '):p.type+' · '+p.pack),group('chips',chip('Cost ',E.cost(id),'Action cost','cost'),gem(t,true),setMark(id))));
 out.push(head,el('p',plant?'✦ '+E.power(p).replace(' · ',' — '):p.clue,'power'));
 if(ART.has(id)&&!artIDs.includes(id)){const big=picture(id),marks=el('ul','','marks');for(const x of ART.marks(id))marks.append(el('li',x));out.push(group('study',big,marks),el('small',p.clue,'edge'))}
 if(p.set)out.push(el('small',p.clue,'edge'));
 if(plant&&t)out.push(el('small',E.tiers[t][1]+' '+E.rarity(p),'edge'));
 const words=[...(plant?['Guild',...(E.guild(p)==='bloom'?['Chain']:[])]:[...(E.cost(id)?[]:['Quick']),...(p.type==='Tool'?['Returns']:[]),...(['cloth','mulch','stake'].includes(id)?['Guard']:[])]),...(grown?['Cultivated']:[])];
 {const box=el('small','','words');words.forEach((w,n)=>box.append(el('b',w),' — '+E.keywords[w]+(n<words.length-1?' ':'')));out.push(box)}
 if(ctx.play!==undefined&&r?.phase==='match'){const board=E.boards[r.board],now=E.tally(r,db),row=group('plays');row.setAttribute('role','group');row.setAttribute('aria-label','Play '+p.n+' on a bed');
  r.beds.forEach((b,i)=>{const can=E.canPlay(r,id,i,db);let gain=0;if(can){const trial=structuredClone(r);E.play(trial,ctx.play,i,db);gain=E.tally(trial,db)[i].total-now[i].total}
   const why=can?'':r.actions<E.cost(id)?'no actions':plant?'full':'needs a plant',x=btn('',()=>playOn(r,i),can?'primary':'',!can);x.append(el('b',board.beds[i]),el('small',can?(gain>0?'+'+gain+' point'+(gain===1?'':'s'):gain<0?gain+' points':'no points now')+(i===r.target&&!b.guard?' · ⚠':''):why));x.setAttribute('aria-label',can?'Play on '+board.beds[i]+', '+(gain>=0?'plus ':'minus ')+Math.abs(gain)+(i===r.target&&!b.guard?', forecast bed':''):board.beds[i]+' unavailable: '+why);row.append(x)});
  out.push(el('small','Play on a bed · points it scores there now','lead'),row)}
 if(ctx.versus&&cards.has(ctx.versus)){const q=cards.get(ctx.versus),qp=db.has(ctx.versus);out.push(group('versus',el('small','Replaces','lead'),el('strong',q.n),el('small',(qp?E.guilds[E.guild(q)][0]+' · ✦ '+E.power(q).replace(' · ',' — '):q.type+' · '+q.clue)+' · '+E.tiers[E.tierOf(q)][0]),el('small',plant&&qp?(E.guild(p)===E.guild(q)?'Same guild.':'Changes guild: '+E.guilds[E.guild(q)][0]+' → '+E.guilds[E.guild(p)][0]+'.')+' '+(t>E.tierOf(q)?'Higher rarity.':t<E.tierOf(q)?'Lower rarity.':'Same rarity.'):plant!==qp?(plant?'Swaps a care card for a plant.':'Swaps a plant for a care card.'):'','hint')))}
 const acts=group('actions',...(ctx.acts||[]).map(([label,fn,cls,off])=>btn(label,fn,cls||'',!!off)),btn('Full notes',()=>{closeDetail();inspect(id)},'more'));out.push(acts);
 return out}
function bedFacts(r,i){const v=E.tally(r,db)[i],own=r.beds[i],board=E.boards[r.board];
 return [group('dhead',group('dname',el('strong',v.goal+' bed · '+v.total+(E.versus(r)?' : ':' / ')+v.target),el('small',board.sites[i]+' · care '+own.care+' · stress '+own.stress+(own.guard?' · guarded '+own.guard+' round'+(own.guard>1?'s':''):'')))),
  ...(own.plants.length?own.plants.map(x=>{const row=el('p','','power');row.append(el('b',name(x)+' '),'✦ '+E.power(db.get(x)).replace(' · ',' — '));return row}):[el('p','Empty planting space. Tap a hand card, then this bed.','power')]),
  el('small',rowsText(v.rows),'edge'),...(v.foe?[el('small',E.rivals[r.ref].split(' ')[0]+' · '+(r.foe[i].plants.map(name).join(', ')||'empty')+(r.foe[i].plants.length?' · '+rowsText(v.foe):''),'edge')]:[el('small','Target '+v.target,'edge')])]}
// Card face: set band, cost and rarity over the art, then name, type line and ability. Sizes: mini (hand), std (grids), full (packs and details).
// Tapping a card opens its attached detail; acts are the buttons shown there ([label,fn,cls,disabled]). raw is for the hand, which also selects.
function card(id,acts,size='std',ctx={},raw=null){
 size=size===true?'mini':size||'std';
 const p=cards.get(id),plant=db.has(id),t=E.tierOf(p),grown=grownIn(id),g=plant?E.guild(p):'',st=E.setOf(p),price=el('span',String(E.cost(id)),'cost');
 const b=btn('',()=>{if(raw){raw(b);return}fx.cue('tap');openDetail(b,{id,ctx:{...ctx,acts:typeof acts==='function'?acts():acts||[]}})},'card t'+t+' '+size+' set-'+st+(grown?' grown':''));
 price.setAttribute('aria-hidden','true');b.dataset.tier=E.tiers[t][0];b.dataset.k=ctx.k||'card:'+id+':'+size;b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');
 const art=group('art',picture(id),price,gem(t,size!=='mini'));
 // A herbarium-style label ties painted plates and field sketches together as one set.
 if(size!=='mini'){const tag=el('span','','label');tag.append(el('i',plant?p.s:p.pack),el('b',plant?(artIDs.includes(id)||ART.has(id)?'plate':'sketch'):'kit'));tag.setAttribute('aria-hidden','true');art.append(tag)}
 const band=group('band',setMark(id,size!=='mini'));
 b.append(band,art,el('strong',p.n+(grown?' ＋':'')),el('small',plant?E.guilds[g][0]+(size==='mini'?'':' · '+E.trait(p).split(' · ')[0]):p.type+(p.type==='Tool'&&size!=='mini'?' · Returns':''),'kind'),el('small',plant?'✦ '+E.abilities[E.ability(p)][0]:E.cost(id)?'':'Quick · free to play','gift'));
 if(size==='full')b.append(el('small',plant?E.abilities[E.ability(p)][1]:p.clue,'rules'));
 b.setAttribute('aria-label',[p.n+(grown?', cultivated':''),E.tiers[t][0]+(plant?' plant card':' '+p.type.toLowerCase()+' card')+', '+E.sets[st][0]+' set, costs '+E.cost(id)+' action'+(E.cost(id)===1?'':'s'),plant?E.guilds[g][0]+' guild, '+E.trait(p).replaceAll(' · ',', '):'',plant?E.power(p).replace(' · ',': '):p.clue,plant&&t?E.rarity(p):'',ART.has(id)&&!artIDs.includes(id)?'Field marks: '+ART.describe(id):''].filter(Boolean).map(x=>x.replace(/\.$/,'')).join('. '));return b}
function sprout(id,size){const p=db.get(id),t=E.tierOf(p),w=el('span','','sprout t'+t);if(plates.has(id)){const pic=painted(id);pic.classList.add('habit');pic.style.width=pic.style.height=size+'px';w.append(pic)}else if(TA.hasTree(id)){const img=new Image();img.src=TA.habitURL(id);img.alt=p.n;img.style.height=size+'px';img.className='habit';w.append(img)}else if(PA.hasArt(id)){const img=new Image();img.src=ART.url(id);img.alt=p.n;img.style.height=img.style.width=size+'px';img.className='habit plate';w.append(img)}else w.append(icon(p,false,size));if(t>1)w.append(gem(t));return w}
// ---- Wallet ----
let gains=[];
function earn(n,why){if(!n||n<0)return;s.petals+=n;gains.push([n,why])}
function showGains(){
 const purse=$('purse'),was=+purse.dataset.n||0;purse.dataset.n=s.petals;purse.setAttribute('aria-label',s.petals+' petals');
 if(!gains.length){purse.textContent=s.petals;return}
 const total=gains.reduce((n,x)=>n+x[0],0),why=[...new Set(gains.map(x=>x[1]))].slice(0,3).join(' · ');gains=[];
 fx.countUp(purse,Math.min(was,s.petals-total),s.petals,v=>String(Math.round(v)),700);purse.classList.remove('bump');void purse.offsetWidth;purse.classList.add('bump');
 toast('+'+total+' ❀ '+why,'gain');setTimeout(()=>fx.cue('coin'),250)}
// ---- Packs ----
function wrapper(kind,cls=''){const info=E.packInfo(kind),k=info.set||kind,w=el('span','','wrap w-'+k+' '+cls),sym=info.set?E.sets[info.set][1]:kind==='premium'?'❖':'❀';
 w.classList.add('painted');w.style.setProperty('--pack','url("'+uiArt('pack-'+k)+'")');w.append(el('span','','crimp'),el('span',sym,'seal'),el('b',info.name),el('small',info.n+' cards'),el('span','','crimp foot'));w.setAttribute('aria-hidden','true');return w}
const feature=()=>E.featured(today()),priceOf=kind=>kind===feature()?45:E.packInfo(kind).price;
function buyPack(kind,openNow){const cost=priceOf(kind);if(s.petals<cost)return;s.petals-=cost;s.packs[kind]=(s.packs[kind]||0)+1;fx.cue('coin');closeDetail();if(openNow)startOpen(kind);else{update();note(E.packInfo(kind).name+' stored with your sealed packs.')}}
function grantPack(kind,why){s.packs[kind]=(s.packs[kind]||0)+1;setTimeout(()=>note('Sealed pack earned · '+E.packInfo(kind).name+(why?' · '+why:'')+'. Open it in the Shop.'),900)}
function startOpen(kind){
 if(!(s.packs[kind]>0))return;s.packs[kind]--;if(!s.packs[kind])delete s.packs[kind];
 const roll=E.rollPack(kind,{owned:s.owned,pity:s.pity},[...cards.values()]);s.pity=roll.pity;let pressed=0;
 // Cards are banked the moment the seal breaks, so closing the game mid-reveal loses nothing. A third copy is pressed into petals.
 const flags=roll.ids.map(id=>{const have=s.owned[id]||0;if(have>=2){const v=E.pressed[E.tierOf(cards.get(id))];pressed+=v;s.petals+=v;return 'dup'}award(id);if(!have)s.fresh=[id,...s.fresh.filter(x=>x!==id)].slice(0,12);return have?'copy':'new'});
 s.opening={kind,ids:roll.ids,flags,shown:[],stage:'sealed',pressed};tab='Shop';closeDetail();update();window.scrollTo(0,0)}
function reveal(o,i){if(o.shown.includes(i))return;o.shown.push(i);const t=E.tierOf(cards.get(o.ids[i]));fx.cue(t>=3?'level':t===2?'good':o.flags[i]==='new'?'pop':'card',1+t*.08);flash='flip'+i;if(t>=2)setTimeout(()=>burst(view.querySelector('[data-k=pull'+i+']'),t>=3?44:22),calm()?0:260);if(o.shown.length===o.ids.length)o.stage='summary'}
function opening(o){
 const info=E.packInfo(o.kind);
 if(o.stage==='sealed'){const big=wrapper(o.kind,'big'),tear=btn('Tear it open',()=>{big.classList.add('torn');fx.cue('whoosh');setTimeout(()=>{o.stage='dealt';flash='deal';update()},calm()?0:420)},'primary');tear.dataset.k='tear';
  view.append(el('h1',info.name),el('p',info.promise+'.'),group('stage',big),group('actions',tear,btn('Reveal everything',()=>{o.stage='summary';o.shown=o.ids.map((_,i)=>i);fx.cue('card');update()})));return}
 const done=o.stage==='summary',fresh=o.flags.filter(x=>x==='new').length;
 view.append(el('h1',done?'Packet opened':info.name),el('p',done?fresh+' new card'+(fresh===1?'':'s')+(o.pressed?' · duplicates pressed for '+petal(o.pressed):'')+'. Tap a card to read it or add it to your deck.':'Tap each card to turn it over. The best card is dealt last.'));
 const grid=group('dealt');
 o.ids.forEach((id,i)=>{const up=o.shown.includes(i),slot=group('slot'+(flash==='deal'?' dealin':'')+(flash==='flip'+i?' flip glow'+E.tierOf(cards.get(id)):''));slot.style.animationDelay=(flash==='deal'?i*.08:0)+'s';
  if(up){slot.append(card(id,[...(s.run?[]:[['Add to deck',()=>{closeDetail();pendingAdd=id;tab='Deck';render();window.scrollTo(0,0)},'primary']])],'std',{k:'pull'+i}),el('small',o.flags[i]==='new'?'New!':o.flags[i]==='dup'?'Duplicate · pressed for '+petal(E.pressed[E.tierOf(cards.get(id))]):'Second copy','flag '+o.flags[i]))}
  else{const st=E.setOf(cards.get(id)),b=btn('',()=>{reveal(o,i);update()},'back set-'+st);b.dataset.k='pull'+i;b.classList.add('painted');b.style.setProperty('--back','url("'+uiArt('back-'+st)+'")');b.append(el('small',E.sets[st][2]));b.setAttribute('aria-label','Face-down '+E.sets[st][0]+' card '+(i+1)+' of '+o.ids.length+'. Reveal');slot.append(b)}
  grid.append(slot)});
 view.append(grid);
 if(!done)view.append(group('actions',btn('Reveal all',()=>{o.ids.forEach((_,i)=>{if(!o.shown.includes(i))o.shown.push(i)});o.stage='summary';fx.cue('good');flash='deal';update()},'primary')));
 else view.append(group('actions',...(s.packs[o.kind]?[btn('Open another · '+s.packs[o.kind]+' left',()=>{s.opening=null;startOpen(o.kind)},'primary')]:[]),btn('Done',()=>{s.opening=null;update()},s.packs[o.kind]?'':'primary')));
}
function shop(){
 if(s.opening){opening(s.opening);return}
 const f=feature(),left=E.pityAt-s.pity;
 view.append(group('bar',el('h1','Seed shop'),el('b',petal(s.petals),'wallet')),el('p','Petals (❀) are earned by playing: every match, milestone, correct study answer and pressed duplicate pays some. Nothing here costs real money.'),
 el('p',left<=0?'Bad-luck protection · your next plant packet holds a guaranteed Rare or better.':'Bad-luck protection · '+left+' more plant packet'+(left===1?'':'s')+' without a Rare and the next one guarantees it.','signature'),
 disclose('Odds and rules',el('p','Each card: Common '+E.odds[0]+'%, Uncommon '+E.odds[1]+'%, Rare '+E.odds[2]+'%, Heirloom '+E.odds[3]+'%. A guaranteed slot is rolled Uncommon 78 / Rare 18 / Heirloom 4, or Rare 80 / Heirloom 20 for a Rare-or-better guarantee.'),el('p','Half of all cards are drawn from cards you do not own yet when the rarity allows. You keep every card; a third copy is pressed into petals instead (Common '+E.pressed.join(', ').replace(/, (\d+), (\d+), (\d+)$/,', Uncommon $1, Rare $2, Heirloom $3')+').'),el('p','Today’s featured packet is a set packet at 45 instead of 60. It changes daily; there is no countdown and it will come round again.')));
 const stock=Object.entries(s.packs).filter(x=>x[1]>0);
 if(stock.length){view.append(el('h2','Your sealed packs'));const inv=group('shelf');for(const [kind,n] of stock){const b=btn('',()=>startOpen(kind),'shelfitem');b.dataset.k='inv:'+kind;b.append(wrapper(kind),el('b','×'+n,'tag'),el('small','Tap to open'));b.setAttribute('aria-label','Open '+E.packInfo(kind).name+', '+n+' sealed');inv.append(b)}view.append(inv)}
 view.append(el('h2','On the shelf'));const shelf=group('shelf');
 for(const kind of [f,...E.packKinds.filter(k=>k!==f)]){const info=E.packInfo(kind),cost=priceOf(kind),b=btn('',()=>openDetail(b,{build:()=>[group('dhead',wrapper(kind,'thumb'),group('dname',el('strong',info.name),el('small',info.promise+'.'),el('small',info.set?E.sets[info.set][3]+' '+[...cards.values()].filter(p=>E.setOf(p)===info.set&&s.owned[p.id]).length+' of '+[...cards.values()].filter(p=>E.setOf(p)===info.set).length+' collected.':'Any plant set.'))),el('small','Per card: Common '+E.odds[0]+'% · Uncommon '+E.odds[1]+'% · Rare '+E.odds[2]+'% · Heirloom '+E.odds[3]+'%'+(kind==='shed'?' (the shed holds only Common and Uncommon).':'.'),'edge'),group('actions',btn('Buy · '+petal(cost),()=>buyPack(kind,false),'',s.petals<cost),btn('Buy and open',()=>buyPack(kind,true),'primary',s.petals<cost)),...(s.petals<cost?[el('small','You need '+(cost-s.petals)+' more petals.','hint')]:[])]}),'shelfitem'+(kind===f?' featured':''));
  b.dataset.k='shelf:'+kind;b.setAttribute('aria-haspopup','dialog');b.append(wrapper(kind),el('small',info.promise),el('b',(kind===f?'Featured today · ':'')+petal(cost),'tag'));b.setAttribute('aria-label',info.name+', '+info.promise+', '+cost+' petals'+(kind===f?', featured today':''));shelf.append(b)}
 view.append(shelf);
}
function inspect(id){
 const p=cards.get(id),plant=db.has(id),t=E.tierOf(p),grown=grownIn(id);
 const detail=plant?disclose('Compare field views',group('comparison',...['Side','Overhead'].map((label,i)=>{const f=el('figure');f.append(icon(p,!!i,90),el('figcaption',label));return f}))):el('span');
 const words=[...(plant?['Guild',...(E.guild(p)==='bloom'?['Chain']:[])]:[...(E.cost(id)?[]:['Quick']),...(p.type==='Tool'?['Returns']:[]),...(['cloth','mulch','stake'].includes(id)?['Guard']:[])]),...(grown?['Cultivated']:[])];
 const face=group('specimen t'+t,picture(id)),badge=el('p','','tierline');badge.append(gem(t,true),el('span',' · '+(plant?E.guilds[E.guild(p)][0]+' guild':p.type)+' · costs '+E.cost(id)));
 const fee=E.growCost(p),can=!s.run&&s.owned[id]&&!s.grown[id];
 dialog(p.n+(grown?' ＋':''),face,badge,el('i',p.s||p.type),el('p',p.clue),el('p',plant?E.trait(p):p.type==='Case'?'Equip as a reference. Treat one stress and gain one care. During a matching case, refund the action.':p.pack),...(plant?[el('p','✦ '+E.power(p),'gift'),...(E.rarity(p)?[el('p',E.tiers[t][1]+' '+E.rarity(p),'gift')]:[])]:[]),
 group('words',...words.map(w=>{const row=el('small');row.append(el('b',w),' — '+E.keywords[w]);return row})),
 ...(can?[btn('Cultivate · '+fee+' compost (you have '+s.compost+')',()=>{s.compost-=fee;s.grown[id]=true;fx.cue('level');update();inspect(id);note(p.n+' is now cultivated.')},'primary',s.compost<fee)]:grown?[el('p','Cultivated · '+(plant?'scores +1 when planted.':'also draws a card when played.'),'gift')]:[]),
 el('small',plant?[E.tiers[t][0],p.ref.filter(x=>!x.includes(':')).join(' / ')].filter(Boolean).join(' · '):'Decked Out Garden'),detail)}
const focusables=()=>[...document.querySelectorAll('#view button,#view input,#view select,#view textarea,#view summary,#nav button')];
const focusKey=n=>n.dataset.k||n.tagName+':'+(n.getAttribute('aria-label')||n.textContent||n.placeholder||'').slice(0,48);
function render(){
 // Rebuilding the view drops keyboard focus, so remember where it was and put it back.
 const act=document.activeElement,inside=act&&(view.contains(act)||$('nav').contains(act)||tip.contains(act)),before=inside?focusables():[],at=before.indexOf(act),fk=inside?focusKey(act):'';
 view.replaceChildren();if(window.parent!==window)document.querySelector('header>b').textContent='♧ '+rank();$('xp').textContent=s.xp+' XP';showGains();$('prefs').onclick=settings;
 $('nav').replaceChildren(...['Play','Deck','Binder','Shop'].map(n=>{const packs=n==='Shop'?Object.values(s.packs).reduce((a,b)=>a+b,0):0,b=btn(n+(packs?' ·'+packs:''),()=>{closeDetail();tab=n;addSlot=null;if(n!=='Deck')pendingAdd=null;render();window.scrollTo(0,0)},tab===n?'active':'');b.prepend(ico(n.toLowerCase()));b.dataset.k='tab'+n;if(packs)b.setAttribute('aria-label','Shop, '+packs+' sealed pack'+(packs===1?'':'s'));if(tab===n)b.setAttribute('aria-current','page');return b}));
 if(tab==='Deck')deckView();else if(tab==='Binder')binder();else if(tab==='Shop')shop();else if(s.run)runView();else home();
 const screen=tab+(tab==='Play'&&s.run?s.run.phase+s.run.step+(s.run.night||''):'');if(screen!==render.screen&&!calm()){view.classList.remove('enter');void view.offsetWidth;view.classList.add('enter');clearTimeout(render.t);render.t=setTimeout(()=>view.classList.remove('enter'),260)}render.screen=screen;
 view.classList.toggle('in-match',!!view.querySelector('.dock'));document.body.classList.toggle('docked',!!view.querySelector('.dock'));fitNames(view);
 flash='';
 if(opened){if(anchorOf()&&!dlg.open)place(inside&&tip.contains(act)||opened.fresh);else closeDetail();if(opened)delete opened.fresh}
 if(inside&&!dlg.open&&!(opened&&tip.contains(document.activeElement))){const now=focusables().filter(n=>!n.disabled),same=now.filter(n=>focusKey(n)===fk),near=list=>list.sort((a,b)=>Math.abs(now.indexOf(a)-at)-Math.abs(now.indexOf(b)-at))[0];
  const next=near(same)||view.querySelector('.primary:not(:disabled)')||now[Math.min(at,now.length-1)];if(next)next.focus({preventScroll:true});else view.focus({preventScroll:true})}
}
const today=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const dayKey=date=>'day:'+date;
function home(){
 if(lost){const copy=btn('Download the unreadable save',downloadLost),ok=btn(hold?'Start fresh and overwrite':'Dismiss',()=>{if(hold){hold=false}try{localStorage.setItem(backupKey+':seen','1')}catch{}lost='';update()});
  const box=group('alert',el('strong','Your saved collection could not be read'),el('p',hold?'This device has no room to keep a copy, so nothing will be saved over it until you choose to start fresh. Download it first if you can.':'An untouched copy is kept on this device and can be downloaded here or from Settings → Backup & transfer. You are now playing a fresh collection.'),copy,ok);box.setAttribute('role','alert');view.append(box)}
 view.append(el('h1','Choose your game'));
 if(!s.guide)view.append(group('alert coachcard',el('strong','New here? Play a guided first match'),el('p','Five short steps walk you through cards, beds, the forecast and your rival. You can skip the guide at any time.'),btn('Start guided match',()=>{mode=1;begin(s.level%3,0)},'primary'),btn('Skip the guide',()=>{s.guide=1;update()})));
 const grid=group('modes');E.modes.forEach(([n,d],i)=>{const b=btn('',()=>{mode=i;setup()},'mode');const done=i===4&&s.daily[dayKey(today())],extra=i===1?leagues[Math.min(2,Math.floor(s.level/3))]+' · '+s.level+' series won':i===3&&s.best.conservatory?'Best streak · '+s.best.conservatory+' night'+(s.best.conservatory===1?'':'s'):'';b.append(atlas(i,3,2,'festival.webp','venue'),group('caption',el('strong',n),el('small',done?(done.open?'Today’s attempt is under way.':'Scored today · '+done.score+(done.won?' · ribbon':'')+'. Replays are practice.'):d),...(extra?[el('small',extra,'gift')]:[])));grid.append(b)});view.append(grid);
 const at=rankIndex(),next=E.ranks[at+1];
 view.append(disclose('Grower’s ladder · '+rank()+(next?' · '+(next[0]-s.xp)+' XP to '+next[1]:''),...E.ranks.map(([xp,title,unlock],i)=>el('p',(i<=at?'✔ ':'○ ')+title+' · '+xp+' XP · '+unlock,i<=at?'':'dim'))));
 if(s.ribbons.length)view.append(disclose('Ribbon book · '+s.ribbons.length,...s.ribbons.slice(-15).reverse().map(x=>el('p',x))));
}
function downloadLost(){try{const raw=localStorage.getItem(backupKey)||(hold?localStorage.getItem(key):null);if(!raw){note('No unreadable save is stored.');return}const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),a=el('a');a.href=url;a.download='decked-out-garden-unreadable-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)}catch{note('Unable to download the copy.')}}
function disclose(label,...nodes){const d=el('details');d.append(el('summary',label),...nodes);return d}
function begin(board,boss,practice=false){
 const date=today(),r=E.newRun(s,mode,stock(),date,Date.now(),myPerks());s.run=r;r.boss=boss;
 if(mode===5){r.subject=studyEvent;try{r.qs=questions(r,studyEvent,studySkill,5)}catch{r.qs=[]}if(!r.qs.length){s.run=null;note('Choose a different skill or study list.');return}r.phase='study';r.index=0;r.hits=0}
 else if(mode===4){r.practice=practice;if(!practice)s.daily[dayKey(date)]={score:0,won:false,open:true};r.reward=E.options(r,stock(),[]);r.phase='draft'}
 else if(mode!==2){if(mode===0)r.patron=['hosepipe','gale','purist'][Math.floor(E.random(r)*3)];E.begin(r,board,db,stock())}
 dlg.close();fx.cue('whoosh');update();window.scrollTo(0,0)}
function setup(){
 if(studyEvent==='Review misses'&&!s.missed.some(q=>!q.id||pool().some(p=>p.id===q.id)))studyEvent='Floriculture';
 let board=mode===1?s.level%3:0,boss=0;const opts=[atlas(mode,3,2,'festival.webp','banner'),el('p',E.modes[mode][1]),el('small',pool().length+' study plants · '+s.settings.difficulty)];
 const probe={mode,step:1,difficulty:s.settings.difficulty,tier:rankIndex()>=2?1:0},lives=(s.settings.difficulty==='Middle school'?3:2)+(rankIndex()>=3?1:0);
 if(mode===0)opts.push(el('p','Three commissions. Each bed must reach the client’s target: '+[1,2,3].map(step=>E.brief({...probe,step})+(step===1?' (two feature beds '+E.brief({...probe,step},0)+')':'')).join(', then ')+'. Commissions pay coins. Between clients you visit one yard stop: tea break, potting shed, compost heap, plant market or a lane event. The third client is a patron with a house rule. You have '+lives+' lives; a missed brief costs one and earns no card.'),select('First client',E.boards.map((b,i)=>[i,b.name]),board,v=>board=+v));
 if(mode===1){const [sig,rule]=E.signatures[s.level%3],tier=Math.min(2,Math.floor(s.level/3)),beaten=s.level>=9?3:s.level%3,decks=['Bloom chain · showy flowers planted in bursts; presses any bed you contest','Canopy & shade · trees, extra tools and guards; hard to shift','Border cuttings · sees more of his bench and copies his own plants'];
  const ladder=el('ol','','ladder');leagues.forEach((n,i)=>{const li=el('li','',i<tier?'done':i===tier?'now':'ahead');li.append(el('strong',(i<tier?'✔ ':'')+n),el('small',i===tier?E.rivals.map((x,k)=>(k<beaten?'✔ ':k===s.level%3?'▶ ':'○ ')+x.split(' ')[0]).join('  ')+(i<2?' · beat all three to be promoted':' · top tier'):i<tier?'Cleared':'Rivals take '+(i===1?'one':'two')+' extra turn'+(i===1?'':'s')+' a match'));ladder.append(li)});ladder.setAttribute('aria-label','League ladder');
  opts.push(ladder,group('series',face(s.level%3),el('strong','Next: '+E.rivals[s.level%3])),el('p','Deck · '+decks[s.level%3]+'.'),el('p','Signature · '+sig+': '+rule,'gift'),el('p','Best of three matches. Out-score the rival on two of three beds; a tie stays with the rival.'))}
 if(mode===2)opts.push(el('p','Choose one of two venues at each stop, then face the Grand marquee under a house rule. Stalls change the stop: tool shed, potting bench, field exam, tea tent, keepsake tent (a passive item for the whole run) or a champion’s stand (a harder rival for an extra keepsake). Rivals tend their beds more often at later stops. You have '+lives+' lives; a lost match costs one and earns no card.'));
 if(mode===3)opts.push(el('p','Endless nights. Each bench must score '+E.brief({...probe,night:1})+' on the first night, and the target climbs every second night. Waves deal 2, 2, 3, then 3 stress, plus 1 on a tender plant in frost or a plant without the low-water trait in heat. Every night you hold adds a hazard that stays for the rest of the run. One failed night ends it.'),el('p','Best streak · '+(s.best.conservatory||0)+' night'+(s.best.conservatory===1?'':'s')+'. Each night held pays 1 compost; every second night a seed packet.','gift'),select('Challenge',[['0','Glasshouse Breakdown · frost'],['1','Summer Lockdown · heat']],boss,v=>boss=+v));
 const played=s.daily[dayKey(today())];
 if(mode===4){opts.push(el('p','Draft twelve cards, one of three at a time. The date, plant pool, subject packs and difficulty set the seed, so everyone with your settings sees the same picks, rival and house rule.'));
  if(played)opts.push(group('line',el('strong',played.open?'Today’s scored attempt was started':'Today’s result · '+played.score+' points'+(played.won?' · ribbon won':' · no ribbon')),el('small',played.open?'An abandoned attempt scores 0. ':''),...(played.beds||[]).map(([g,t,target,won])=>el('small',(won?'✿ ':'')+g+' '+t+' / '+target)),el('small','A new seed arrives tomorrow. Practice replays grant no card, XP or score.')));
  else opts.push(el('p','You get one scored attempt per calendar day. Ending the run early counts as the attempt.','gift'))}
 const start=()=>begin(board,boss,mode===4&&!!played);
 if(mode===5){opts.push(el('p','Each correct answer pays 5 XP and 1 compost for cultivating cards. Any correct answer also earns a seed packet from the matching collection.','gift'));
 const skills=el('div');const repaint=()=>{const e=events.find(x=>x.name===studyEvent);let found=[];try{found=e?eventSkills(e,pool()):[]}catch{}const list=e?['All event skills',...found]:studyEvent==='Plant identification'?['Field marks','Botanical names','Name that plant']:['Incorrect answers'];if(!list.includes(studySkill))studySkill=list[0];skills.replaceChildren(select('Skill',list,studySkill,v=>studySkill=v))};
 opts.push(select('Competition',['Plant identification',...events.filter(e=>e&&typeof e.name==='string'&&Array.isArray(e.skills)).map(e=>e.name),...(s.missed.some(q=>!q.id||pool().some(p=>p.id===q.id))?['Review misses']:[])],studyEvent,v=>{studyEvent=v;studySkill='All event skills';repaint()}),skills);repaint();
 }
 opts.push(btn(mode===4?(played?'Practice replay · no card':'Begin today’s scored attempt'):'Begin '+E.modes[mode][0],start,'primary',!pool().length),btn('Configure packs',settings));dialog(E.modes[mode][0],...opts);
}
function questions(r,event,skill,n){
 const eligible=pool(),e=events.find(x=>x.name===event),rng=()=>E.random(r);
 if(event==='Plant identification')return quiz(eligible,skill,s.missed.map(q=>q.id),rng).filter(usable).slice(0,n).map(q=>({...q,station:skill,typed:q.options.length===1}));
 if(!e)return mix(s.missed.filter(q=>!q.id||eligible.some(p=>p.id===q.id)),rng).slice(0,n);
 // Events added to the shared module later may return nothing, or cards in a shape this table cannot ask.
 let qs=[];try{qs=(eventRound(e,eligible,skill,n,[],rng)||[]).filter(usable)}catch{}
 if(r.difficulty==='Advanced'&&skill==='All event skills'){
  const applied=(e.skills||[]).find(t=>/calculations|estimating|inventory|survey|Packout|sales/i.test(t));
  if(applied)try{const challenge=eventRound(e,eligible,applied,1,[],rng)[0];if(usable(challenge)&&!qs.some(q=>q.key===challenge.key)&&qs.length)qs[qs.length-1]=challenge}catch{}
 }
 if(r.difficulty==='Middle school')qs=qs.map(q=>q.options?.length>2?{...q,options:mix([q.answer,q.options.find(v=>v!==q.answer)],rng)}:q);
 return qs;
}
const usable=q=>q&&typeof q.prompt==='string'&&q.answer!==undefined&&q.answer!==null&&(q.options===undefined||Array.isArray(q.options));
function question(q,answer,r){
 const pane=group('question',el('small',q.station||'Field case'),el('h2',q.prompt));if(q.id&&db.has(q.id))pane.append(picture(q.id));
 if(q.numeric||q.typed||!q.options?.length){const input=el('input');input.inputMode=q.numeric?'decimal':'text';input.placeholder='Your answer';input.setAttribute('aria-label','Your answer');pane.append(input,btn('Check answer',()=>{if(input.value.trim())answer(input.value.trim())},'primary'));input.onkeydown=e=>{if(e.key==='Enter'&&input.value.trim())answer(input.value.trim())}}
 else for(const o of q.options)pane.append(btn(o,()=>answer(o)));
 return pane;
}
function grade(q,v){return q.numeric?Number(v.replaceAll(',',''))===Number(q.answer):v.trim().toLowerCase()===String(q.answer).trim().toLowerCase()}
function remember(q,ok){s.missed=s.missed.filter(x=>x.prompt!==q.prompt);if(!ok)s.missed.push(q);s.missed=s.missed.slice(-70)}
function award(id){s.owned[id]=(s.owned[id]||0)+1}
const hearts=r=>'♥'.repeat(Math.max(0,r.lives))+'♡'.repeat(Math.max(0,r.losses));
const coins=n=>'◉ '+n;
function runView(){
 const r=s.run,scored=r.mode===4&&!r.practice,guided=!s.guide&&r.phase==='match'&&!r.question;
 // During the guided first match the title row gives way to the coach so the hand stays on screen on small phones.
 view.append(group('bar'+(guided?' sr':r.phase==='match'&&!r.question?' slim':''),el('h1',E.modes[r.mode][0]+(r.practice?' · practice':'')),btn('Run menu',()=>dialog('Run menu',el('p','Your progress is saved after every move.'),...(r.relics?.length?[el('p','Keepsakes · '+r.relics.map(k=>E.keepsakes[k][0]+': '+E.keepsakes[k][1]).join(' '))]:[]),btn('How to play',help),btn('End this run',()=>dialog('End this run?',el('p',scored?'This is today’s one scored attempt. Ending it now records a score of 0 and you can only practice until tomorrow.':'Keep banked cards and XP. The current board will close.'),btn('End run',()=>{if(scored&&s.daily[dayKey(r.date)]?.open)s.daily[dayKey(r.date)]={score:0,won:false};if(r.mode===3)bank(r);s.run=null;dlg.close();update()})))))));
 if(r.phase==='match')match(r);else shown=[];
 if(r.phase==='draft'||r.phase==='reward')draft(r);
 if(r.phase==='path')path(r);
 if(r.phase==='study')study(r);
 if(r.phase==='result')result(r);
 if(r.phase==='end'){const day=s.daily[dayKey(r.date)],line=r.mode===4&&!r.practice&&day?'Decked Out Garden · Daily '+r.date+' · '+day.score+' pts · '+(day.beds||[]).map(x=>x[3]?'✿':'·').join('')+(r.rules?.[0]?' · '+E.houseRules[r.rules[0]][0]:''):'';
  const prize=new Image();prize.src=uiArt(r.mode===5?'set':r.won?'win':'lose');prize.alt='';prize.onerror=()=>prize.remove();
  view.append(group('finale',prize,el('h2',r.ending),el('p',r.mode===5?r.hits+' / '+r.qs.length+' correct · +'+r.hits+' compost':r.mode===3?'Best streak · '+(s.best.conservatory||0)+' night'+(s.best.conservatory===1?'':'s'):'Run score · '+r.history.reduce((a,b)=>a+b,0)),...(line?[el('p','That was today’s scored attempt. Replays until tomorrow are practice.'),el('p',line,'share'),btn('Copy result',async()=>{try{await navigator.clipboard.writeText(line);note('Result copied.')}catch{note('Copy is unavailable here. Select the line above instead.')}})]:[]),btn('Return to play',()=>{s.run=null;update()},'primary')))}
}
function help(){dialog('How to play',
 el('p','Tap a hand card, then a glowing bed. You have two actions each round and four rounds. Win two of the three beds: beat the rival’s score, or reach the client’s target.'),
 el('p','Scoring · each plant +1, the printed role +2, the site +1, a different second species +1, shade lovers under a canopy or Shade Cloth +2, care up to +3, plant abilities up to +4, a Rare or Heirloom prize specimen +1, minus stress.'),
 el('p','Guilds · every plant belongs to Bloom, Canopy & shade, Dryland or Border. Two of one guild in a bed score +1, three +2. Chain: a second Bloom planted in the same round scores +1. Build your deck around a guild.'),
 el('p','Cards · the number on a card is its action cost; Quick cards cost nothing. Tools return to your hand next round. Rarity runs Common ●, Uncommon ◆ (arrives with 1 care), Rare ★ (prize specimen) and Heirloom ❖ (both). Cultivated cards (＋) are upgraded with compost: plants score +1 on arrival, other cards also draw a card.'),
 el('p','Reading cards · tap any card, anywhere, and its details open attached to it: cost, rarity, set, guild, what its ability does and the buttons for what you can do with it. In a match the detail lists each bed with the points the card would score there; tap one to play. Tap elsewhere or press Escape to close.'),
 el('p','Petals, packs and sets · every match, milestone, study answer and pressed duplicate pays petals (❀). Spend them in the Shop on seed packets: one per set, a cheap mixed packet, a shed kit and the Show Bench Selection with a guaranteed Rare. Packets can be stored and opened later. Cards belong to '+Object.keys(E.sets).length+' sets, each with its own art style, band, symbol and card back. In the nine sixteen-card art sets, familiar plants return in a new form with the set’s own ability; the Binder tracks each set and pays rewards at a quarter, half and full. Contracts coins (◉) are separate: they are spent in that run’s market, and leftovers are banked at one petal per three coins.'),
 el('p','House rules and keepsakes · some matches are judged under a house rule shown above the beds. Keepsakes are passive items that last for a run; check them in the Run menu.'),
 el('p','Forecast · each round one bed is threatened. At the end of the round it takes the stress shown on its ⚠ tag (1, 2, 2, then 3; Conservatory waves 2, 2, 3, 3 and 1 more on susceptible plants) unless it is guarded. Unused actions do not protect anything. Spend an action on Shelter, or play Shade Cloth (3 rounds), Mulch Ring (2 rounds) or Support Stake (1 round).'),
 el('p','Rivals · after you end the round your rival takes one or two announced turns (planting, pruning, draining or guarding), then the forecast strikes both of you. Each rival has a signature rule, shown before the match and in round one. Festival rivals also water a bed between turns at later stops.'),
 el('p','Runs · Nursery Contracts and the Festival Circuit give you lives (♥). A lost match costs one and earns no card; the run ends at zero. Contracts pay coins to spend at yard stops. The Conservatory is endless: one failed night ends the streak. The Daily draft is one scored attempt per day.'),
 el('p','Chips on each bed show ♥ care, ⚡ stress and ⛨ guard rounds. Use Expert Call once per match (twice as a Master gardener): a correct answer earns an action and guards the threatened bed.'),
 btn('Replay the guided first match',()=>{s.guide=0;dlg.close();update()}))}
const tips=[
 ['Step 1 of 5 · Pick a card','Tap a plant card in your hand. Its details open right beside it: what it does and what it would score on each bed.'],
 ['Step 2 of 5 · Choose a bed','Tap a bed button in the card’s details, or a glowing bed. The number is the points you gain; ⚠ marks the bed the forecast will hit when this round ends.'],
 ['Step 3 of 5 · Read the forecast','One action left. The ⚠ tag shows the stress the threatened bed will take when the round ends. Play another card, or spend the action on Shelter to guard a planted bed.'],
 ['Step 4 of 5 · End the round','Tap End round. Your rival takes a turn, then the forecast strikes the threatened bed unless it is guarded.'],
 ['Step 5 of 5 · Read the board','The round report under the beds lists what your rival and the forecast did. The small row in each bed is your rival’s planting. Chips show ♥ care, ⚡ stress and ⛨ guard; two plants of one guild in a bed score extra. Hold two of three beds when round four ends to win the ribbon. Every match pays petals (❀) for seed packets in the Shop.']
];
function coach(r){
 if(s.guide)return null;
 const step=r.round>1?4:r.selected!==null&&r.selected!==undefined?1:r.actions>=2?0:r.actions===1?2:3,[title,raw]=tips[step],text=E.versus(r)?raw:raw.replace('Your rival takes a turn, then the','The').replace(' The small row in each bed is your rival’s planting.','').replace('your rival and the forecast','the forecast').replace('Hold two of three beds when round four ends','Reach the target on two of three beds by the end of round four');
 const box=group('coach',el('strong',title),el('p',text),btn(step===4?'Got it':'Skip guide',()=>{s.guide=1;update()},step===4?'primary':''));box.dataset.step=step;box.setAttribute('role','note');return box}
const cueOf={rival:'whoosh',stress:'stress',rivalstress:'tick',guard:'pop',calm:'tap'};
function report(r,fresh){
 if(!r.report?.length)return el('span');
 const list=el('ol','','report'+(fresh?' fresh':''));list.setAttribute('aria-label','Last round');
 r.report.forEach((x,i)=>{const li=el('li',x.t,x.k);li.style.animationDelay=i*.38+'s';list.append(li)});return list}
function announce(r){
 $('live').textContent=r.report.map(x=>x.t).join(' ');
 r.report.forEach((x,i)=>setTimeout(()=>fx.cue(cueOf[x.k]||'tap'),i*380));
 if(r.phase==='result')setTimeout(()=>fx.cue(r.won?'win':'lose'),r.report.length*380+250)}
const calm=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let shown=[],dealt='';
// A copy of the played card glides from the hand to its bed. It never takes pointer events, so input is not blocked.
function fly(id,from,i){
 const to=view.querySelector('[data-k=bed'+i+'] .planting')?.getBoundingClientRect();if(calm()||!from||!to||!from.width)return;
 const ghost=picture(id);ghost.classList.add('ghost');Object.assign(ghost.style,{left:from.left+'px',top:from.top+'px',width:from.width+'px',height:from.height+'px'});document.body.append(ghost);
 const done=()=>ghost.remove();setTimeout(done,500);
 try{ghost.animate([{transform:'none',opacity:1},{transform:'translate('+(to.left+to.width/2-from.left-from.width/2)+'px,'+(to.top+to.height/2-from.top-from.height/2)+'px) scale(.35)',opacity:.25}],{duration:300,easing:'cubic-bezier(.4,0,.6,1)'}).onfinish=done}catch{done()}}
const signs={'♥':'care','⚡':'stress','⛨':'guard'};
function chip(sign,n,label,cls){const c=el('span',signs[sign]?String(n):sign+n,'chip '+cls);if(signs[sign])c.prepend(ico(signs[sign],sign));c.title=label;return c}
// What the rival says between rounds: two lines each for trailing, level and leading.
const quips=[[['Beautiful work. I may need a bigger vase.','You have an eye for this, I admit it.'],['So close! One good bloom decides it.','Even beds. My favourite kind of show.'],['Color wins ribbons, dear. Watch closely.','A little more drama in yours, perhaps?']],[['Hm. Those roots have taken well.','You read the weather better than most.'],['Even ground. Let us see who has patience.','The wind has not picked a side yet.'],['Old trees do not hurry, and they do not lose.','Shelter first. Beauty comes after.']],[['Wow, okay! I need more cuttings.','Teach me that one after the show.'],['Neck and neck! This is great.','Anybody\'s match. Pass the labels?'],['My little cuttings are paying off!','Propagate early, that is the trick.']]];
const quip=(ref,gap,round)=>quips[ref][gap>0?0:gap<0?2:1][round%2];
function match(r){
 if(r.question){const q=r.question;
 if(r.feedback!==undefined)view.append(el('h2',r.feedback?'Correct · extra action earned':'Answer · '+q.answer),el('p',q.why),...(r.gift?[el('p',r.gift,'gift')]:[]),btn('Return to beds',()=>{delete r.feedback;delete r.gift;r.question=null;update()},'primary'));
 else view.append(question(q,v=>{const ok=grade(q,v);remember(q,ok);fx.cue(ok?'good':'bad');if(ok){r.actions++;const b=r.beds[r.target];b.guard=Math.max(Number(b.guard)||0,1);r.log='Case solved. The threatened bed is guarded this round.';
  // One reference card per run, and never more than two copies, so calls cannot farm the binder.
  if(q.caseCard){if(!r.caseAward&&(s.owned[q.caseCard]||0)<2){award(q.caseCard);r.caseAward=true;r.gift='Reference card added to your binder: '+name(q.caseCard)+'.'}else r.gift='The threatened bed is guarded. (Expert calls add at most one reference card per run, two copies each.)'}}r.feedback=ok;update()},r));return}
 const board=E.boards[r.board],project=E.tally(r,db),versus=E.versus(r),who=E.rivals[r.ref].split(' ')[0],hit=E.threat(r,db),cause=E.extra.get(r.caseId).n,tip=coach(r),step=tip?+tip.dataset.step:-1;
 if(tip)view.append(tip);
 const lower=[];if(r.mode!==1)lower.push(el('p',(versus?E.rivals[r.ref]:r.mode===3?(r.boss?'Summer Lockdown':'Glasshouse Breakdown'):board.name)+' · '+board.kind,'brief'));
 const pips=el('span','','pips');for(let n=1;n<=E.lastRound(r);n++)pips.append(el('i','',n<r.round?'past':n===r.round?'now':''));const hands=el('span','','hands');for(let n=0;n<Math.min(4,r.actions);n++)hands.append(ico('action','✋'));
 const roundTag=el('b','Round '+r.round+'/'+E.lastRound(r)),actTag=el('b',r.actions+' action'+(r.actions===1?'':'s'));roundTag.append(pips);actTag.prepend(hands);
 view.append(group('status',roundTag,actTag,el('span',(r.mode===0||r.mode===2)?'Stop '+r.step+'/3 · '+hearts(r)+(r.mode===0?' · '+coins(r.coins):''):r.mode===3?'Night '+r.night+' · best '+(s.best.conservatory||0):board.name)));
 if(r.rules?.length)view.append(el('p','House rule'+(r.rules.length>1?'s':'')+' · '+[...new Set(r.rules)].map(k=>E.houseRules[k][0]+(E.ruled(r,k)>1?' ×'+E.ruled(r,k):'')+': '+E.houseRules[k][1]).join(' '),'signature rule'));
 if(r.relics?.length)view.append(group('chips keeps',...r.relics.map(k=>chip('❦ ',E.keepsakes[k][0],E.keepsakes[k][1],'guard'))));
 if(r.mode===1)lower.push(group('series',el('strong','Series against '+E.rivals[r.ref].split(' ')[0]),el('small',leagues[Math.min(2,Math.floor(s.level/3))]+' · series '+r.wins+' – '+(r.history.length-r.wins)+' · bench '+(r.rivalPile?.length||0))));
 if(versus){const ahead=project.filter(x=>x.won).length,behind=project.filter((x,i)=>!x.won&&r.foe[i].plants.length).length;
  view.append(group('duel',face(r.ref),group('says',el('strong',E.rivals[r.ref].split(' · ')[0]),el('small',r.round===1?E.signatures[r.ref][0]+' · '+E.signatures[r.ref][1]:quip(r.ref,ahead-behind,r.round))),group('lead',el('b',ahead+' – '+behind),el('small','beds'))))}
 const told=flash==='round'?r.report||[]:[],struck=told.filter(x=>x.k==='stress').map(x=>x.bed),landed=i=>told.filter(x=>x.planted&&x.bed===i).length,hurt=told.filter(x=>x.k==='rivalstress').map(x=>x.bed);
 const id=r.hand[r.selected];const grid=group('beds'+(step===1?' glow':''));
 project.forEach((v,i)=>{const own=r.beds[i],foe=r.foe[i],can=id&&E.canPlay(r,id,i,db),danger=i===r.target;
 const b=btn('',()=>{if(id&&E.canPlay(r,id,i,db))playOn(r,i);else openDetail(b,{bed:i})},'bed '+(v.won?'leading ':'')+(can?'target ':'')+(danger&&hit&&!own.guard?'threat ':'')+(flash==='play'+i?'played '+(r.did==='care'||r.did==='guard'?'sparkle ':''):'')+(struck.includes(i)?'shake':''));b.dataset.k='bed'+i;
 const garden=group('planting terrain'+r.board+(own.shade||own.plants.some(x=>E.trait(db.get(x)).startsWith('Canopy'))?' shaded':''));garden.style.setProperty('--scene','url("'+uiArt('scene'+r.board)+'")');garden.style.setProperty('--third',i*50+'%');garden.dataset.n=own.plants.length;for(const x of own.plants)garden.append(sprout(x,42));if(!garden.childElementCount)garden.append(el('span','Open bed'));
 const state=group('chips',chip('♥',own.care,'Care '+own.care,'care'+(own.care?'':' off')),chip('⚡',own.stress,'Stress '+own.stress,'stress'+(own.stress?'':' off')),chip('⛨',own.guard||0,own.guard?'Guarded for '+own.guard+' round'+(own.guard>1?'s':''):'No guard','guard'+(own.guard?'':' off')));
 const mark=el('b',v.total+(versus?' : ':' / ')+v.target,'tally');if(flash&&shown[i]!==undefined&&shown[i]!==v.total){fx.countUp(mark,shown[i],v.total,n=>Math.round(n)+(versus?' : ':' / ')+v.target,320);mark.classList.add(v.total>shown[i]?'up':'down')}shown[i]=v.total;
 const tug=group('tug'),pull=el('i');pull.style.width=(v.total+v.target?v.total/(v.total+v.target)*100:50)+'%';tug.append(pull);b.append(el('strong',v.goal),el('small',board.sites[i]),garden,state,mark,tug,el('small',versus?(v.won?'Ahead of '+who:v.total===v.target?(own.plants.length||foe.plants.length?'Tied · '+who+' keeps it':'Unclaimed'):'Behind '+who):v.won?'Target met':'Target open','state'));
 let warn='';
 if(danger){warn=own.guard?'Guarded against '+cause:hit?cause+' will add '+hit+' stress at the end of this round unless guarded':own.plants.length?'Hardy against '+cause:cause+' threatens this bed; anything planted here is exposed';b.append(el('small',own.guard?'⛨ guarded':hit?'⚠ −'+hit+' this round':own.plants.length?'⚠ hardy · −0':'⚠ exposed','warn'+(own.guard||!hit&&own.plants.length?' safe':'')))}
 if(versus){const row=group('rivalrow'+(hurt.includes(i)?' shake':''));foe.plants.forEach((x,n)=>{const c=sprout(x,28);if(n>=foe.plants.length-landed(i)){c.classList.add('arrive');c.style.animationDelay=(n-foe.plants.length+landed(i))*.15+'s'}row.append(c)});row.append(el('small',foe.plants.length?(foe.stress?'⚡'+foe.stress+' ':'')+(foe.guard?'⛨ ':'')+(foe.care?'♥'+foe.care:''):who+' · empty'));row.setAttribute('aria-hidden','true');b.append(row)}
 let gainText='';
 if(can){const trial=structuredClone(r);E.play(trial,trial.selected,i,db);const gain=E.tally(trial,db)[i].total-v.total;gainText=gain?'Play here for +'+gain:'Play here';b.append(el('small',gain?'Play · +'+gain:'Play here','delta'))}
 b.setAttribute('aria-label',[v.goal+' bed, '+board.sites[i],own.plants.length?own.plants.length+' planted: '+own.plants.map(name).join(', '):'empty','care '+own.care+', stress '+own.stress+(own.guard?', guarded for '+own.guard+' round'+(own.guard>1?'s':''):''),'score '+v.total+(versus?', '+who+' has '+v.target+(foe.plants.length?' with '+foe.plants.map(name).join(', '):''):', target '+v.target),warn,gainText||'Open details'].filter(Boolean).join('. '));
 grid.append(b)});
 const fc=el('p','','forecast'+(step===2?' glow':''));fc.append(el('b','Forecast · '+cause+' → '+board.beds[r.target]),el('span',r.beds[r.target].guard?' · guarded, no stress.':hit?' · +'+hit+' stress when the round ends unless you shelter or guard it.':r.beds[r.target].plants.length?' · this bed is hardy enough to shrug it off.':' · the bed is empty; plants placed there this round are exposed.'));
 const play=group('play'),side=group('side');play.append(grid);const after=[fc,report(r,flash==='round')];
 if(r.clue)after.push(el('p','Lens observation · '+E.extra.get(r.caseId).clue));
 if(id&&!r.beds.some((_,i)=>E.canPlay(r,id,i,db)))play.append(el('small',r.actions>=E.cost(id)?'No eligible target this turn. Choose another card or end the round.':'No actions left. End the round.'));
 play.append(...(tip?[]:[el('small','Your hand · tap a card to read it and choose its bed')]),group('hand'+(step===0?' glow':''),...r.hand.map((x,i)=>{const b=card(x,null,true,{k:'hand'+i},()=>{fx.cue('tap');if(opened?.key==='hand'+i){r.selected=null;closeDetail()}else{closeDetail();r.selected=i;opened={key:'hand'+i,id:x,ctx:{play:i},fresh:true}}update()});b.setAttribute('aria-pressed',String(i===r.selected));if(i===r.selected)b.classList.add('chosen');return b})));
 side.append(...after,...lower,el('small',r.log));view.append(play,side);
 const end=btn('End round',()=>{E.endRound(r,db);if(r.phase==='result'&&r.mode===0)r.pay=10+5*r.result.filter(x=>x.won).length+(r.won?10:0);flash=r.phase==='result'?'result':'round';announce(r);update();window.scrollTo(0,0)},'primary'+(step===3?' glow':'')),sh=btn('Shelter',()=>{if(E.shelter(r)){fx.cue('pop');update()}},step===2&&E.canShelter(r)?'glow':'',!E.canShelter(r)||!hit);
 if(r.actions){end.append(el('small',r.actions+' unused'));end.setAttribute('aria-label','End round, '+r.actions+' unused')}sh.setAttribute('aria-label','Shelter '+board.beds[r.target]+', 1 action');sh.title='Guard '+board.beds[r.target]+' this round · 1 action';end.dataset.k='end';sh.dataset.k='shelter';
 view.append(group('actions dock',end,sh,btn('Expert',()=>expert(r),'',r.expert),btn('Judging',()=>dialog('Judge’s sheet',...project.map((x,i)=>sheet(r,x,i))))));
}
const rowsText=rows=>rows.filter(y=>y[1]).map(([k,n])=>k+' '+(n>0?'+':'−')+Math.abs(n)).join(' · ')||'Nothing scored yet';
function sheet(r,x,i){return group('line',el('strong',x.goal+' · '+x.total+' / '+x.target),el('p',rowsText(x.rows)),el('p',x.foe?E.rivals[r.ref].split(' ')[0]+' · '+(r.foe[i].plants.map(name).join(', ')||'empty')+(r.foe[i].plants.length?' · '+rowsText(x.foe):''):'Target '+x.target))}
function showBed(r,i){const v=E.tally(r,db)[i],own=r.beds[i];dialog(v.goal,el('p',own.plants.map(name).join(' · ')||'Empty planting space'),...own.plants.map(x=>el('small',name(x)+' · ✦ '+E.power(db.get(x)))),sheet(r,v,i),el('p','Care '+own.care+' · Stress '+own.stress+' · '+(own.guard?'Guarded for '+own.guard+' round'+(own.guard>1?'s':''):'No guard')))}
function expert(r){
 const cs=E.extra.get(r.caseId),health=s.settings.packs.includes('Plant health');let q;
 if(health){
 const cases={
 mildew:['A pale coating on the leaf surface spreads between inspections. Which observation supports powdery mildew?','Powdery patches across the living leaf surface','A hard scale attached to a single vein','A root ball that stays saturated','The powdery surface growth is a useful field mark. Compare symptoms on multiple leaves.'],
 aphids:['The tips of a shoot curl and feel sticky. Which check is most informative?','Look under young leaves for soft-bodied colonies','Count the leaflets on an older leaf','Measure the depth of the pot','Sap-feeding aphids often gather on soft growth and leave honeydew.'],
 wet:['The plant wilts but the pot stays heavy. What should you check before watering again?','Drainage and root condition','Flower color and petal count','The number of unopened buds','A saturated root zone can limit oxygen and cause wilting.'],
 mites:['Leaves have pale stippling. What would a hand lens help you find?','Tiny moving mites and fine webbing','Large teeth on the leaf margin','Orange pustules inside the roots','Look on the undersides for mites and webbing to support the diagnosis.'],
 rust:['Orange-brown spots appear on several leaves. Which observation most strongly supports rust?','Raised pustules producing colored spore dust','Sticky droplets beneath a shoot tip','Dry marginal browning alone','Spore-producing pustules distinguish rust from many discolorations.'],
 scorch:['Only the exposed leaf margins browned after hot wind. Which comparison helps test for scorch?','Compare sheltered and exposed leaves of the same plant','Compare labels on two unrelated pots','Compare petal number before and after wind','A pattern matching exposure supports environmental injury.']
 };
 const [prompt,answer,b,c,why]=cases[cs.id];q={station:'Plant clinic',prompt,answer,options:mix(r.difficulty==='Middle school'?[answer,b]:[answer,b,c],()=>E.random(r)),why,caseCard:cs.id};
 }
 else{const order=['Nursery/Landscape','Floriculture','Forestry'];for(const n of [order[r.board],...order,'Plant identification']){try{q=questions(r,n,n==='Plant identification'?'Field marks':'All event skills',1)[0]}catch{}if(q)break}}
 // Only spend the call once a question is actually on the table.
 if(!q){note('No question is available for your current packs. The Expert call was not used.');return}
 r.question=q;r.calls=(r.calls||0)+1;r.expert=r.calls>=((r.perks?.rank||0)>=4?2:1);fx.cue('card');update();
}
function result(r){
 const fresh=flash==='result',won=r.result.filter(x=>x.won).length,head=group('verdict '+(r.won?'victory':'defeat')+(fresh?' fresh':'')),prize=new Image();
 prize.src=uiArt(r.won?'win':'lose');prize.alt='';prize.onerror=()=>prize.remove();
 head.append(el('span','','rays'),prize,el('h2',r.won?'Ribbon victory':'No ribbon this time'),el('p',won+' of '+r.result.length+' beds won'));
 if(r.won&&fresh)setTimeout(()=>burst(prize,48),420);
 const run=r.mode===0||r.mode===2,after=run&&!r.won?(r.lives<=1?'That was your last life. The run ends here.':'A missed stop costs a life and earns no card. '+(r.lives-1)+' left.'):r.mode===4?(r.practice?'Practice replay · no card, XP or score is recorded.':'Today’s scored attempt · '+r.history.at(-1)+' points.'):r.mode===3?(r.won?'Night '+r.night+' held. A new hazard arrives with the next night.':'The benches failed on night '+r.night+'.'):'',pay=r.mode===0&&r.pay?'Paid '+coins(r.pay)+' for the commission.':'';
 view.append(head,...r.result.map((x,i)=>{const label=v=>x.foe?'You '+Math.round(v)+' · '+E.rivals[r.ref].split(' ')[0]+' '+x.target:Math.round(v)+' / '+x.target,n=el('span',label(x.total),'tally');if(fresh)fx.countUp(n,0,x.total,label,500+i*250);return group('line'+(x.won?' won':'')+(fresh?' fresh':''),el('strong',(x.won?'✿ ':'')+x.goal),n,el('small',rowsText(x.rows)),...(x.foe?[el('small',E.rivals[r.ref].split(' ')[0]+' · '+rowsText(x.foe))]:[]))}),report(r,fresh),...(after?[el('p',after,'gift')]:[]),...(pay?[el('p',pay,'gift')]:[]),btn('Collect result',()=>collect(r),'primary stick'));
}
const rewardPool=r=>{const all=stock(),node=r.node;if(r.mode!==2||!node)return all;const pick=node.stall==='judge'?all.filter(p=>E.tierOf(p)>0):all.filter(p=>p.ref.some(x=>x[0]==='NFT'[node.board]));return pick.length>=3?pick:all};
const picks=(r,list=stock())=>E.options(r,list,tools(),rankIndex()>=2?4:3);
const pack=(r,list)=>{r.reward=picks(r,list);r.opened=false;r.phase='reward'};
function keepsake(r){const left=Object.keys(E.keepsakes).filter(k=>!r.relics.includes(k));if(!left.length)return '';const k=left[Math.floor(E.random(r)*left.length)];r.relics.push(k);return k}
function bank(r){const held=Math.max(0,(r.night||1)-1);s.best.conservatory=Math.max(s.best.conservatory||0,held);return held}
function advance(r){
 if(r.mode===3){r.phase='path';return}
 if(r.step<3){r.step++;r.phase='path';if(r.mode===0)r.yard=mix(['rest','grow','thin','shop','event'],()=>E.random(r)).slice(0,3)}else complete(r)}
function collect(r){
 gain(r.practice?0:r.won?(r.master?60:30):8);
 // Petals: every scored match pays, wins pay more, and each mode adds its own milestones.
 if(!r.practice){earn(r.won?12:4,r.won?'match won':'match played');if(r.won&&s.firstWin!==today()){s.firstWin=today();earn(25,'first win today')}
  if(r.won&&r.mode===2)earn(r.step===3?30:8,r.step===3?'festival finale':'festival stop');
  if(r.won&&r.mode===0)earn(r.step===3?25:6,r.step===3?'patron satisfied':'client paid');
  if(r.won&&r.mode===3)earn(6+2*Math.min(6,r.night),'night '+r.night+' held');
  if(r.mode===4){const pts=r.history[0];earn(pts>=30?30:pts>=24?20:pts>=18?10:0,'daily score');if(r.won)grantPack('mixed','daily ribbon')}
  if(r.won&&r.mode===2&&r.step===3)grantPack('premium','festival champion');if(r.won&&r.mode===0&&r.step===3)grantPack(feature(),'patron’s thanks');if(r.won&&r.mode===3&&r.night%3===0)grantPack('mixed','three nights held');
  if(r.mode===1&&r.won&&r.wins===2){earn(20,'series won');grantPack('mixed','series won');if((s.level+1)%3===0&&s.level<9)earn(40,'league promotion')}}
 if(r.mode===1&&r.wins<2&&r.history.length-r.wins<2){E.begin(r,(r.board+1)%3,db,stock());update();return}
 if(r.mode===1)r.won=r.wins===2;
 if(r.won&&!r.practice){s.ribbons.push(E.modes[r.mode][0]+' · '+(r.mode===3?'night '+r.night:E.boards[r.board].name));if(r.mode===1){s.level++;if(s.level%3===0&&s.level<=9)setTimeout(()=>{fx.cue('level');note('Promoted · '+leagues[Math.min(2,s.level/3)]+' unlocked.')},500)}if(r.mode===2&&r.step===3){s.ribbons.push('Festival Circuit · Grand marquee champion');gain(20)}if(r.mode===0&&r.step===3){s.ribbons.push('Nursery Contracts · patron satisfied');gain(20)}}
 if(r.mode===0)r.coins+=r.pay||0;
 if(r.mode===4&&!r.practice)s.daily[dayKey(r.date)]={score:r.history[0],won:r.won,beds:r.result.map(x=>[x.goal,x.total,x.target,x.won])};
 if(r.practice)complete(r);
 else if(r.mode===3){if(r.won){r.night++;s.compost++;bank(r);const pool=Object.keys(E.houseRules).filter(k=>!['bumper','short'].includes(k)&&(k==='gale'||!r.rules.includes(k)));r.rules.push(pool[Math.floor(E.random(r)*pool.length)]);if(r.night%2===1)pack(r);else r.phase='path'}else complete(r)}
 else if(r.won){if(r.node?.stall==='elite'&&r.mode===2){const k=keepsake(r);if(k)setTimeout(()=>note('Keepsake won · '+E.keepsakes[k][0]),400)}pack(r,rewardPool(r))}
 else if(r.mode===0||r.mode===2){r.lives--;r.losses++;if(r.lives<=0)complete(r);else advance(r)}
 else complete(r);
 update()}
function complete(r){const run=r.mode===0||r.mode===2;if(r.mode===0&&r.coins>0){earn(Math.floor(r.coins/3),'run coins banked');r.coins=0}r.phase='end';r.ending=r.mode===5?'Study session complete':r.mode===4?(r.practice?'Practice complete · '+r.history.at(-1)+' points':'Daily result · '+s.daily[dayKey(r.date)]?.score+' points'):r.mode===3?'The conservatory held for '+bank(r)+' night'+(bank(r)===1?'':'s'):run&&r.lives<=0?'Run over · out of lives after '+r.wins+' win'+(r.wins===1?'':'s'):r.wins+' match'+(r.wins===1?'':'es')+' won';fx.cue(run&&r.lives<=0?'lose':'level')}
function draft(r){
 const loan=r.phase==='draft',deal=r.phase+':'+r.deck.length+':'+r.reward.join(),turn=deal!==dealt||flash==='pack';dealt=deal;
 if(loan){
  const tally=g=>r.deck.filter(x=>db.has(x)&&E.guild(db.get(x))===g).length,care=r.deck.filter(x=>!db.has(x)).length;
  view.append(el('h2','Draft pick '+(r.deck.length+1)+' of 12'),el('p','Keep one card of three. Two plants of one guild in a bed score extra, so watch the hints.'),...(r.rules?.length?[el('p','Today’s house rule · '+E.houseRules[r.rules[0]].join(': '),'signature')]:[]),
  group('summary',group('chips',...Object.keys(E.guilds).map(g=>chip(E.guilds[g][0]+' ',tally(g),E.guilds[g][1],'care'+(tally(g)?'':' off'))),chip('Care cards ',care,'Tools and techniques','guard'+(care?'':' off')))),
  group('picks',...r.reward.map((id,n)=>{const plant=db.has(id),k=plant?tally(E.guild(db.get(id))):care,pick=group('pick'+(turn?' flip':''),card(id,[['Draft this card',()=>{closeDetail();r.deck.push(id);if(r.deck.length<12)r.reward=E.options(r,stock(),r.deck.length<4?[]:tools());else E.begin(r,Math.floor(E.random(r)*3),db,stock());fx.cue('card');update()},'primary']],'full'),el('small',plant?(k?'Joins '+k+' '+E.guilds[E.guild(db.get(id))][0]+' in your draft':'First '+E.guilds[E.guild(db.get(id))][0]+' pick'):(k>=4?'You already hold '+k+' care cards':'Care card '+(k+1)),'hint'));pick.style.animationDelay=n*.07+'s';return pick})));return}
 const from=r.mode===3?'Salvaged from the conservatory stores.':r.node?r.node.stall==='judge'?'Rare stock from the Grand marquee.':'From the '+r.node.name+' · '+E.stock[r.node.board]+'.':'Add one card to your binder for good.';
 if(!r.opened){const p=btn('',()=>{r.opened=true;flash='pack';r.reward.forEach((id,i)=>{const t=E.tierOf(cards.get(id));setTimeout(()=>fx.cue(t>=3?'level':t===2?'good':'card',1+i*.06),i*170)});update()},'packet painted'),w=wrapper('mixed','big');w.querySelector('b').textContent='Seed packet';w.querySelector('small').textContent=r.reward.length+' cards';p.append(w,el('small','Tap to open'));p.setAttribute('aria-label','Open seed packet, '+r.reward.length+' cards inside');p.dataset.k='packet';view.append(el('h2','You earned a seed packet'),el('p',from),p);return}
 view.append(el('h2','Keep one card'),el('p',from),group('picks',...r.reward.map((id,n)=>{const t=E.tierOf(cards.get(id)),pick=group('pick'+(turn?' flip glow'+t:''),card(id,[['Keep this card',()=>{closeDetail();award(id);r.deck.push(id);delete r.opened;note(name(id)+' added to your binder and run deck.');if([0,2,3].includes(r.mode))advance(r);else complete(r);fx.cue('coin');update()},'primary']],'full'));pick.style.animationDelay=n*.17+'s';return pick})));
}
function enter(r,node,j){
 const go=()=>{r.route.push(j);r.node=node;r.ref=node.ref;r.elite=node.stall==='elite';r.rules=node.rule?[node.rule]:[];E.begin(r,node.board,db,stock());fx.cue('whoosh');dlg.close();update();window.scrollTo(0,0)};
 if(node.stall==='tool'){const t=tools();if(t.length){const id=t[Math.floor(E.random(r)*t.length)];r.deck.push(id);note(name(id)+' added to your run deck.')}go()}
 else if(node.stall==='rest'){if(r.losses>0){r.lives++;r.losses--;note('A life recovered at the tea tent.')}go()}
 else if(node.stall==='treasure'){const k=keepsake(r);go();if(k)note('Keepsake · '+E.keepsakes[k][0]+': '+E.keepsakes[k][1])}
 else if(node.stall==='thin')thin(r,'Potting bench · thin your run deck',go);
 else if(node.stall==='exam'){let qs=[];try{qs=questions(r,['Nursery/Landscape','Floriculture','Forestry'][node.board],'All event skills',1)}catch{}
  if(!qs.length){note('No exam question fits your packs, so the match begins.');go();return}
  r.route.push(j);r.node=node;r.ref=node.ref;r.elite=false;r.rules=[];r.pending=node.board;r.qs=qs;r.index=0;r.hits=0;r.phase='study';update()}
 else go();
}
function thin(r,title,then){dialog(title,el('p','Remove one card for the rest of this run, or keep them all.'),...Array.from(new Set(r.deck)).map(id=>btn(name(id)+' ×'+r.deck.filter(x=>x===id).length,()=>{r.deck.splice(r.deck.indexOf(id),1);then()},'',db.has(id)&&r.deck.filter(x=>db.has(x)).length<=1)),btn('Keep every card',then,'primary'))}
function cultivate(r,title,then,random=false){const ids=Array.from(new Set(r.deck)).filter(id=>!r.grown.includes(id));if(random){const id=ids[Math.floor(E.random(r)*ids.length)];if(id){r.grown.push(id);note(name(id)+' is cultivated for this run.')}then();return}
 dialog(title,el('p','Cultivated plants score +1 when planted; other cards also draw a card. This lasts for the run.'),...ids.map(id=>btn(name(id),()=>{r.grown.push(id);fx.cue('level');then()})),btn('Skip',then))}
const yards={rest:['Tea break','Recover a life, or pocket 15 coins if none is missing.'],grow:['Potting shed','Cultivate one card for the rest of the run.'],thin:['Compost heap','Remove one card from the run deck.'],shop:['Plant market','Spend coins on cards, a keepsake or services.'],event:['Along the lane','Something unexpected. Two choices.']};
const lanes=[
 ['A neighbour leans over the wall with a tray of rooted cuttings.',['Take the cuttings · gain an uncommon plant, pay 10 coins',r=>{const list=stock().filter(p=>E.tierOf(p)===1),p=list[Math.floor(E.random(r)*list.length)];if(p){award(p.id);r.deck.push(p.id);r.coins=Math.max(0,r.coins-10);note(p.n+' joins your run deck and binder.')}}],['Sell her your spare pots · +15 coins',r=>{r.coins+=15}]],
 ['An old greenhouse is being cleared before a storm.',['Carry off a keepsake · the next client is judged under a Gale warning',r=>{const k=keepsake(r);r.curse='gale';if(k)note('Keepsake · '+E.keepsakes[k][0])}],['Walk on · +10 coins',r=>{r.coins+=10}]],
 ['A load of well-rotted compost has been left at the gate.',['Dig it in · cultivate a random card for this run',r=>cultivate(r,'',()=>{},true)],['Barrow it home · +2 compost for your binder',()=>{s.compost+=2}]]
];
const prices=[15,25,40,60];
function nextClient(r){delete r.shop;delete r.event;delete r.yard;r.ref=(r.ref+1)%3;r.rules=[...(r.step===3&&r.patron?[r.patron]:[]),...(r.curse?[r.curse]:[])];delete r.curse;E.begin(r,(r.board+1)%3,db,stock());fx.cue('whoosh');dlg.close();update();window.scrollTo(0,0)}
function market(r){
 const m=r.shop,buy=(cost,fn)=>()=>{if(r.coins<cost)return;closeDetail();r.coins-=cost;fn();fx.cue('coin');dlg.close();update()};
 view.append(el('h2','Plant market'),el('p','Coins '+coins(r.coins)+' · everything bought here is yours to keep.'),
 group('picks',...m.cards.map((id,i)=>{const cost=prices[E.tierOf(cards.get(id))],sold=m.sold.includes(i);return group('pick',card(id,[[sold?'Sold':'Buy · '+coins(cost),buy(cost,()=>{m.sold.push(i);award(id);r.deck.push(id)}),'primary',sold||r.coins<cost]],'full'),el('small',sold?'Sold':coins(cost),'hint'))})),
 ...(m.relic?[group('line',el('strong','Keepsake · '+E.keepsakes[m.relic][0]),el('small',E.keepsakes[m.relic][1]),btn('Buy · '+coins(45),buy(45,()=>{r.relics.push(m.relic);m.relic=''}),'',r.coins<45))]:[]),
 group('actions',btn('Cultivate a card · '+coins(25),()=>{if(r.coins>=25)cultivate(r,'Market potting bench',()=>{r.coins-=25;dlg.close();update()})},'',r.coins<25),btn('Remove a card · '+coins(20),()=>{if(r.coins>=20){const n=r.deck.length;thin(r,'Market compost heap',()=>{if(r.deck.length<n)r.coins-=20;dlg.close();update()})}},'',r.coins<20)),
 btn('Leave the market',()=>nextClient(r),'primary'));
}
const leagues=['Village show','County show','National show'];
function path(r){
 if(r.examPicks){view.append(el('h2','Field exam reward'),el('p','Choose a card for your traveling deck.'),group('picks',...r.examPicks.map(id=>group('pick',card(id,[['Take this card',()=>{closeDetail();r.deck.push(id);delete r.examPicks;r.elite=false;r.rules=[];E.begin(r,r.pending??r.node?.board??2,db,stock());delete r.pending;fx.cue('coin');update()},'primary']],'full')))));return}
 if(r.mode===3){const next=E.brief(r);view.append(group('finale',el('h2','Night '+(r.night-1)+' held'),el('p','Best streak · '+(s.best.conservatory||0)+' · +1 compost for your binder')),el('h2','Night '+r.night+' · each bench must score '+next),el('p','A new hazard settles in and stays for the rest of the run.'),group('hazards',...r.rules.map((k,i)=>{const row=group('line'+(i===r.rules.length-1?' new':''),el('strong',(i===r.rules.length-1?'New · ':'')+E.houseRules[k][0]),el('small',E.houseRules[k][1]));return row})),
  btn('Face night '+r.night,()=>{E.begin(r,(r.board+1)%3,db,stock());fx.cue('whoosh');update();window.scrollTo(0,0)},'primary'),btn('Bank the streak and leave',()=>{complete(r);update()}));return}
 if(r.mode===0){
  if(r.shop){market(r);return}
  if(r.event!==undefined){const [text,...choices]=lanes[r.event]||lanes[0];view.append(el('h2','Along the lane'),el('p',text),...choices.map(([label,fn])=>btn(label,()=>{fn(r);nextClient(r)})));return}
  r.yard??=['rest','shop','grow'];const boss=r.step===3&&r.patron;
  view.append(el('h2','The nursery yard'),el('p','Before stop '+r.step+' of 3 · lives '+hearts(r)+' · coins '+coins(r.coins)),el('p',(boss?'Final client · the patron judges under ':'The patron at stop 3 judges under ')+E.houseRules[r.patron||'gale'].join(': ')+(r.curse?' Next client also: '+E.houseRules[r.curse][0]+'.':''),'signature'),el('p','Choose one stop, then the next client (target '+E.brief(r)+' per bed'+(r.master?', master +2':'')+').'));
  const node=el('div','','yard');
  for(const k of r.yard){const b=btn('',()=>{
   if(k==='rest'){if(r.losses>0){r.lives++;r.losses--}else r.coins+=15;nextClient(r)}
   else if(k==='grow')cultivate(r,'Potting shed',()=>nextClient(r));
   else if(k==='thin')thin(r,'Compost heap · thin your run deck',()=>nextClient(r));
   else if(k==='shop'){const left=Object.keys(E.keepsakes).filter(x=>!r.relics.includes(x));r.shop={cards:E.options(r,stock(),tools(),3),relic:left[Math.floor(E.random(r)*left.length)]||'',sold:[]};delete r.yard;update()}
   else{r.event=Math.floor(E.random(r)*lanes.length);delete r.yard;update()}},'node');b.dataset.k='yard'+k;b.append(el('span',{rest:'☕',grow:'✚',thin:'♻',shop:'◉',event:'?'}[k],'glyph'),group('caption',el('strong',yards[k][0]),el('small',yards[k][1])));node.append(b)}
  view.append(node);
  if(rankIndex()>=1){const m=btn((r.master?'✔ ':'')+'Master commission · targets +2, double XP',()=>{r.master=!r.master;update()});m.setAttribute('aria-pressed',String(!!r.master));view.append(m)}else view.append(el('small','Master commissions open at 60 XP.'));return}
 view.append(el('h2','Festival map'),el('p','Stop '+r.step+' of 3 · lives '+hearts(r)+(r.relics.length?' · keepsakes '+r.relics.map(k=>E.keepsakes[k][0]).join(', '):'')));
 const map=el('ol','','map');map.setAttribute('aria-label','Festival route');
 r.map.forEach((stop,k)=>{const li=el('li','',k<r.step-1?'done':k===r.step-1?'now':'ahead');li.append(el('small',k===2?'Final':'Stop '+(k+1)));
  stop.forEach((node,j)=>{const taken=r.route[k]===j,open=k===r.step-1,b=btn('',()=>enter(r,node,j),'node '+node.stall+(taken?' taken':''),!open);b.dataset.k='node'+k+j;
   b.append(face(node.ref),group('caption',el('strong',node.name),el('small',E.boards[node.board].name+' · vs '+E.rivals[node.ref].split(' · ')[0]),el('small',E.stalls[node.stall][0]+' · '+E.stalls[node.stall][1],'gift'),...(node.rule?[el('small','House rule · '+E.houseRules[node.rule].join(': '),'gift')]:[]),el('small','Reward · '+(node.stall==='judge'?'rare stock':E.stock[node.board])+(node.stall==='elite'?' + keepsake':''))));
   if(k<r.step-1)b.setAttribute('aria-label',node.name+(taken?', visited':', not taken'));li.append(b)});map.append(li)});
 view.append(map);
}
function study(r){
 const q=r.qs[r.index];view.append(el('p',(q.station||'Field notebook')+' · '+(r.index+1)+' / '+r.qs.length));
 if(r.feedback===undefined){view.append(question(q,v=>{r.feedback=grade(q,v);remember(q,r.feedback);fx.cue(r.feedback?'good':'bad');if(r.feedback)r.hits++;update()},r));return}
 view.append(el('h2',r.feedback?'Correct':'Answer · '+q.answer),el('p',q.why),btn(r.index+1===r.qs.length?(r.mode===2?'Continue to the match':'Finish session'):'Next question',()=>{
 delete r.feedback;if(++r.index<r.qs.length){update();return}
 gain(r.hits*5);earn(r.hits*2,'study answers');if(r.mode===5&&r.hits>=4)grantPack('shed','strong study session');if(r.mode===2){if(r.hits){r.examPicks=picks(r,rewardPool(r));r.phase='path';}else{E.begin(r,r.pending??r.node?.board??2,db,stock());delete r.pending}}
 else if(r.hits){const track=events.find(e=>e.name===r.subject)?.track;
 const linked=stock().filter(p=>!track||p.ref.some(ref=>ref.startsWith(track)));s.compost+=r.hits;pack(r,linked.length?linked:stock())}else complete(r);
 update()},'primary'));
}
let deckFilter='All',deckSort='Rarity';
function bars(title,rows){const max=Math.max(1,...rows.map(x=>x[1])),box=group('bars');box.append(el('small',title));for(const [label,n] of rows){const row=group('barrow'),fill=el('i');fill.style.width=n/max*100+'%';row.append(el('span',label),group('track',fill),el('b',String(n)));box.append(row)}box.setAttribute('role','group');box.setAttribute('aria-label',title+': '+rows.map(x=>x[0]+' '+x[1]).join(', '));return box}
function advice(ids){
 const ps=ids.filter(id=>db.has(id)).map(id=>db.get(id)),count=g=>ps.filter(p=>E.guild(p)===g).length,top=Object.keys(E.guilds).sort((a,b)=>count(b)-count(a))[0],spare=Object.keys(s.owned).filter(id=>db.has(id)&&E.guild(db.get(id))===top&&!ids.includes(id)).length,out=[];
 if(ps.length<6)out.push('⚠ Only '+ps.length+' plants: beds may sit empty. Aim for 7 to 9.');
 if(ids.length-ps.length<2)out.push('⚠ Fewer than two care cards: you will have little answer to stress.');
 if(ids.length-ps.length>5)out.push('⚠ More than five care cards: hands may hold nothing to plant.');
 out.push(count(top)>=4?'Leaning '+E.guilds[top][0]+' ('+count(top)+'). '+E.guilds[top][1]+(spare?' '+spare+' more in your binder.':' Open packets to find more.'):'No guild has four plants yet. Two of one guild in a bed score +1, three +2: pick a guild and swap towards it.');
 return out}
const worth=id=>{const p=cards.get(id);return E.tierOf(p)*2+(s.grown[id]?1:0)+(db.has(id)?0:({shears:3,wire:3,drain:2,mulch:3,lens:2,stake:2,cloth:2}[id]||0))};
// The slot a new card would most sensibly take: the weakest card of the same kind, preferring one outside the deck's main guild.
function weakest(id){const plant=db.has(id),ps=s.deck.filter(x=>db.has(x)),count=g=>ps.filter(x=>E.guild(db.get(x))===g).length;let best=-1,bv=1e9;
 s.deck.forEach((x,i)=>{if(db.has(x)!==plant||x===id)return;const v=worth(x)+(plant?count(E.guild(db.get(x)))*.5:0);if(v<bv){bv=v;best=i}});return best}
function buildAround(id){
 const plant=db.has(id),g=plant?E.guild(db.get(id)):'',deck=[id],room=x=>deck.filter(y=>y===x).length<Math.min(2,s.owned[x]||0);
 const owned=Object.keys(s.owned).filter(x=>cards.has(x)),plants=owned.filter(x=>db.has(x)).sort((a,b)=>(E.guild(db.get(b))===g)-(E.guild(db.get(a))===g)||worth(b)-worth(a)),care=owned.filter(x=>!db.has(x)).sort((a,b)=>worth(b)-worth(a));
 const fill=(list,n)=>{for(let pass=0;pass<2;pass++)for(const x of list){if(deck.length>=n)return;if(room(x))deck.push(x)}};
 fill(plants,plant?8:9);fill(care,12);fill(plants,12);fill(care,12);
 if(deck.length<12){note('You do not own enough cards to build a full deck around '+name(id)+' yet.');return}
 dialog('Build around '+name(id),el('p',plant?'A 12-card deck leaning '+E.guilds[g][0]+': '+deck.filter(x=>db.has(x)&&E.guild(db.get(x))===g).length+' of that guild, '+deck.filter(x=>!db.has(x)).length+' care cards.':'A 12-card deck with this card and your strongest plants.'),el('small',deck.map(name).join(' · ')),btn('Use this deck',()=>{s.deck=deck;addSlot=null;dlg.close();fx.cue('good');update();note('Deck rebuilt. Save it under a name to keep it.')},'primary'),btn('Keep my current deck',()=>dlg.close()))}
function deckView(){
 const effective=buildNow(),ids=s.deck,ps=ids.filter(id=>db.has(id)).map(id=>db.get(id)),tier=t=>ids.filter(id=>E.tierOf(cards.get(id))===t).length,saved=Object.keys(s.recipes),current=saved.find(n=>s.recipes[n].join()===ids.join());
 view.append(group('bar',el('h1','Your deck'),btn('Save & codes',recipes)));
 const row=group('decks');row.setAttribute('role','group');row.setAttribute('aria-label','Saved decks');
 for(const n of saved){const b=btn(n,()=>{s.deck=[...s.recipes[n]];addSlot=null;fx.cue('card');update()},n===current?'active':'');b.setAttribute('aria-pressed',String(n===current));b.dataset.k='deck:'+n;row.append(b)}
 row.append(btn(saved.length?(current?'＋ New':'＋ Save changes as…'):'＋ Save this deck',recipes));view.append(row);
 view.append(group('summary',el('p',ids.length+' cards · '+ps.length+' plants · '+(ids.length-ps.length)+' tools & care · '+ids.filter(id=>s.grown[id]).length+' cultivated · compost '+s.compost),
  group('pair',bars('Guilds',Object.keys(E.guilds).map(g=>[E.guilds[g][0],ps.filter(p=>E.guild(p)===g).length])),bars('Layers',['Canopy','Middle','Front'].map(l=>[l,ps.filter(p=>E.trait(p).startsWith(l)).length]))),
  group('chips',...E.tiers.map(([n,g],t)=>chip(g+' '+n+' ',tier(t),n,'tier t'+t+(tier(t)?'':' off'))),chip('Quick ',ids.filter(id=>!E.cost(id)).length,'Cards that cost no action','care')),
  group('chips',...Object.keys(E.sets).map(k=>{const n=ids.filter(id=>E.setOf(cards.get(id))===k).length;return chip(E.sets[k][1]+' '+E.sets[k][2]+' ',n,E.sets[k][0],'care'+(n?'':' off'))})),
  ...(effective.join()!==s.deck.join()?[el('small','⚠ '+effective.filter((x,i)=>x!==s.deck[i]).length+' cards sit outside your current subject packs and are swapped for loaners in play (Settings → packs).','hint')]:[]),...advice(ids).map(t=>el('small',t,'hint'))));
 const tips=s.fresh.filter(id=>cards.has(id)&&s.owned[id]&&!ids.includes(id)).slice(0,3).map(id=>[id,weakest(id)]).filter(x=>x[1]>=0);
 if(tips.length&&addSlot===null&&!pendingAdd)view.append(group('summary fresh',el('small','From your latest packets'),...tips.map(([id,i])=>{const line=group('line');line.append(el('span',name(id)+' ('+E.tiers[E.tierOf(cards.get(id))][0]+(db.has(id)?' · '+E.guilds[E.guild(db.get(id))][0]:'')+') could replace '+name(ids[i])),btn('Swap in',()=>{s.deck[i]=id;fx.cue('card');update();note(name(id)+' added to the deck.')}));return line})));
 const put=(i,id)=>{closeDetail();s.deck[i]=id;addSlot=null;pendingAdd=null;fx.cue('card');update();note(name(id)+' is in the deck.')};
 if(pendingAdd&&!(s.owned[pendingAdd]>ids.filter(x=>x===pendingAdd).length))pendingAdd=null;
 if(pendingAdd)view.append(group('alert',el('strong','Adding '+name(pendingAdd)),el('p','Tap the deck card it should replace.'),btn('Cancel',()=>{pendingAdd=null;render()})));
 if(addSlot!==null){
  const fits=id=>{const p=cards.get(id),plant=db.has(id),f=deckFilter;return (deckSet==='All sets'||E.sets[E.setOf(p)][0]===deckSet)&&(!deckTerm||[p.n,p.s,plant?E.power(p):p.clue].some(v=>v?.toLowerCase().includes(deckTerm.toLowerCase())))&&(f==='All'||f==='Plants'&&plant||f==='Tools & care'&&!plant||f==='New'&&s.fresh.includes(id)||f==='Quick (cost 0)'&&!E.cost(id)||plant&&(E.guilds[E.guild(p)][0]===f||E.trait(p).startsWith(f))||E.tiers[E.tierOf(p)][0]===f)};
  const order={Rarity:(a,b)=>E.tierOf(cards.get(b))-E.tierOf(cards.get(a))||name(a).localeCompare(name(b)),Name:(a,b)=>name(a).localeCompare(name(b)),Guild:(a,b)=>(db.has(a)?E.guild(db.get(a)):'~').localeCompare(db.has(b)?E.guild(db.get(b)):'~')||name(a).localeCompare(name(b)),Cost:(a,b)=>E.cost(a)-E.cost(b)||name(a).localeCompare(name(b)),Newest:(a,b)=>(s.fresh.indexOf(a)+1||99)-(s.fresh.indexOf(b)+1||99)||name(a).localeCompare(name(b))}[deckSort];
  const list=Object.keys(s.owned).filter(id=>cards.has(id)&&s.deck.filter((x,i)=>i!==addSlot&&x===id).length<s.owned[id]),seen=list.filter(fits).sort(order),out=s.deck[addSlot];
  const find=el('input');find.type='search';find.placeholder='Search your cards';find.value=deckTerm;find.setAttribute('aria-label','Search your cards');find.dataset.k='decksearch';find.oninput=()=>{deckTerm=find.value;clearTimeout(find.t);find.t=setTimeout(()=>{render();const f=view.querySelector('[data-k=decksearch]');f?.focus();f?.setSelectionRange(f.value.length,f.value.length)},250)};
  view.append(group('bar',el('h2','Replace '+name(out)),btn('Cancel',()=>{addSlot=null;render()})),find,group('pair',select('Show',['All','Plants','Tools & care','New','Quick (cost 0)',...Object.values(E.guilds).map(g=>g[0]),'Canopy','Middle','Front',...E.tiers.map(t=>t[0])],deckFilter,v=>{deckFilter=v;render()}),select('Set',['All sets',...Object.values(E.sets).map(x=>x[0])],deckSet,v=>{deckSet=v;render()})),select('Sort',['Rarity','Name','Guild','Cost','Newest'],deckSort,v=>{deckSort=v;render()}),el('small',seen.length+' of '+list.length+' available cards · tap one to compare it with '+name(out)),group('library',...seen.map(id=>card(id,[['Put in deck',()=>put(addSlot,id),'primary']],'std',{versus:out,k:'own:'+id}))));return}
 view.append(el('small',pendingAdd?'Your deck':'Tap a card to read it, swap it out or build a deck around it.'),group('library',...s.deck.map((id,i)=>card(id,pendingAdd?[['Replace with '+name(pendingAdd),()=>put(i,pendingAdd),'primary']]:[['Swap this card out',()=>{closeDetail();addSlot=i;render();window.scrollTo(0,0)},'primary'],['Build around this',()=>{closeDetail();buildAround(id)}]],'std',{k:'slot'+i,versus:pendingAdd?id:undefined}))));
}
function buildNow(){return E.build(s,stock())}
const deckCode=ids=>'DOG1-'+btoa(ids.join(','));
function readCode(text){try{const ids=atob(text.trim().replace(/^DOG1-/,'')).split(',');if(ids.length!==12||!ids.every(id=>cards.has(id)))return 'That code does not describe a 12-card deck.';const short=[...new Set(ids)].filter(id=>ids.filter(x=>x===id).length>(s.owned[id]||0));if(short.length)return 'You do not own enough copies of '+short.slice(0,3).map(name).join(', ')+(short.length>3?' and others':'')+'.';s.deck=ids;return ''}catch{return 'That is not a deck code.'}}
function recipes(){const field=el('input');field.placeholder='Name this deck';field.maxLength=50;field.setAttribute('aria-label','Recipe name');const names=Object.keys(s.recipes),code=el('input');code.value=deckCode(s.deck);code.setAttribute('aria-label','Deck code');
 dialog('Deck recipes',field,btn('Save recipe',()=>{const n=field.value.trim();if(!n||['__proto__','constructor','prototype'].includes(n))return;Object.defineProperty(s.recipes,n,{value:[...s.deck],configurable:true,enumerable:true,writable:true});save();recipes()}),...names.map(n=>btn('Equip '+n,()=>{s.deck=[...s.recipes[n]];dlg.close();update()})),el('h3','Deck code'),el('small','Share this code, or paste a friend’s code and load it. You need to own the cards.'),code,group('actions',btn('Copy code',async()=>{try{await navigator.clipboard.writeText(deckCode(s.deck));note('Deck code copied.')}catch{code.select();note('Select and copy the code above.')}}),btn('Load pasted code',()=>{const err=readCode(code.value);if(err)note(err);else{dlg.close();update();note('Deck loaded from code.')}})))}
// Copies beyond two (or beyond what the deck uses) are spares that can be traded at the swap table.
const spares=()=>Object.entries(s.owned).map(([id,n])=>[id,n-Math.max(2,s.deck.filter(x=>x===id).length)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
function swap(){
 const list=spares();if(list.reduce((n,x)=>n+x[1],0)<2)return;
 for(let n=0;n<2;n++){const top=list.sort((a,b)=>b[1]-a[1])[0];top[1]--;s.owned[top[0]]--}
 const fresh=mix(stock().filter(p=>!s.owned[p.id])),pick=fresh.find(p=>nurseryTier(p)>0&&s.swaps%3===2)||fresh[0];s.swaps++;
 if(pick){award(pick.id);fx.cue('coin');update();inspect(pick.id);note('Swapped two spare copies for '+pick.n+'.')}else{gain(15);fx.cue('coin');update();note('Every plant is collected, so the swap paid 15 XP.')}
}
function binder(){
 view.append(group('bar',el('h1','Card binder'),el('b',Object.keys(s.owned).length+' / '+cards.size)));
 const all=[...cards.values()],spare=spares().reduce((n,x)=>n+x[1],0);
 const tierRow=t=>{const list=all.filter(p=>E.tierOf(p)===t),have=list.filter(p=>s.owned[p.id]).length,row=group('barrow'),fill=el('i','','t'+t);fill.style.width=(list.length?have/list.length*100:0)+'%';row.append(gem(t,true),group('track',fill),el('b',have+' / '+list.length));row.setAttribute('role','group');row.setAttribute('aria-label',E.tiers[t][0]+': '+have+' of '+list.length+' collected');return row};
 view.append(group('summary',el('small','Collection by rarity · compost '+s.compost),group('bars',...E.tiers.map((_,t)=>tierRow(t)))));
 const shelf=group('setlist');shelf.setAttribute('role','group');shelf.setAttribute('aria-label','Card sets');
 for(const k of Object.keys(E.sets)){const list=all.filter(p=>E.setOf(p)===k),have=list.filter(p=>s.owned[p.id]).length,done=s.setRewards[k]||0,next=[.25,.5,1][done],b=btn('',()=>{binderSet=binderSet===k?'':k;binderKind=binderSet?'All cards':'Collected';binderPage=0;render()},'setrow set-'+k+(binderSet===k?' active':''));b.dataset.k='set:'+k;b.setAttribute('aria-pressed',String(binderSet===k));const fill=el('i');fill.style.width=have/list.length*100+'%';
  b.append((()=>{const c=el('span','','crest');c.append(ico(k,E.sets[k][1]));return c})(),group('caption',el('strong',E.sets[k][0]),group('track',fill),el('small',have+' / '+list.length+(next?' · next reward at '+Math.ceil(list.length*next)+': '+'❀ '+E.setPay(k)[done]+(done===2?' + Show Bench Selection':''):' · complete'))));shelf.append(b)}
 view.append(el('h2','Sets'),shelf,...(binderSet?[el('small','Showing '+E.sets[binderSet][0]+'. Tap the set again to clear.','hint')]:[]));
 view.append(disclose('Collections · '+Object.keys(s.sets).length+' / '+E.collections.length+' complete',...E.collections.map(c=>{const n=all.filter(p=>s.owned[p.id]&&c.test(p)).length;return group('line'+(n>=c.need?' won':''),el('strong',(n>=c.need?'✿ ':'')+c.name),el('span',Math.min(n,c.need)+' / '+c.need),el('small',c.perk+' Completing it also pays 25 XP.'))})),
 disclose('Swap table · '+spare+' spare cop'+(spare===1?'y':'ies'),el('p','Copies beyond two of a card (or beyond what your deck uses) are spares. Trade two spares for a plant you have not discovered; every third swap looks for uncommon or better stock. Or compost one spare for 2 compost to cultivate cards.'),btn('Trade 2 spares for a new plant',swap,'primary',spare<2),btn('Press 1 spare for petals',()=>{const top=spares()[0];if(!top)return;s.owned[top[0]]--;earn(E.pressed[E.tierOf(cards.get(top[0]))],'pressed '+name(top[0]));update()},'',spare<1),btn('Compost 1 spare · +2 compost',()=>{const top=spares()[0];if(!top)return;s.owned[top[0]]--;s.compost+=2;fx.cue('water');update();note('One spare '+name(top[0])+' composted.')},'',spare<1)));
 const input=el('input');input.type='search';input.placeholder='Search name or field mark';input.setAttribute('aria-label','Search cards');input.value=binderTerm;const results=el('div');const redraw=()=>{
 const term=binderTerm.toLowerCase(),all=[...cards.values()].filter(p=>(binderKind!=='Collected'||s.owned[p.id])&&(binderKind!=='Cases'||p.type==='Case')&&(binderKind!=='Tools & care'||(p.type&&p.type!=='Case'))&&(!E.tiers.some(t=>t[0]===binderKind)||E.tiers[E.tierOf(p)][0]===binderKind)&&(!binderSet||E.setOf(p)===binderSet)&&[p.n,p.s,p.clue,db.has(p.id)?E.power(p)+' '+E.guilds[E.guild(p)][0]:''].some(v=>v?.toLowerCase().includes(term)));
 const pages=Math.max(1,Math.ceil(all.length/18));binderPage=Math.min(binderPage,pages-1);
 results.replaceChildren(group('bar',btn('Previous',()=>{binderPage--;redraw()},'',binderPage===0),el('small',(binderPage+1)+' / '+pages+' · '+all.length+' cards'),btn('Next',()=>{binderPage++;redraw()},'',binderPage+1>=pages)),group('library',...all.slice(binderPage*18,binderPage*18+18).map(p=>{const fee=E.growCost(p),b=card(p.id,()=>[...(s.owned[p.id]&&!s.run&&!s.grown[p.id]?[['Cultivate · '+fee+' compost',()=>{s.compost-=fee;s.grown[p.id]=true;fx.cue('level');update();note(p.n+' is now cultivated.')},'',s.compost<fee]]:[]),...(s.owned[p.id]>s.deck.filter(x=>x===p.id).length&&!s.run?[['Add to deck',()=>{closeDetail();pendingAdd=p.id;tab='Deck';render();window.scrollTo(0,0)},'primary']]:[])],'std',{k:'bind:'+p.id});if(!s.owned[p.id])b.classList.add('unowned');b.append(el('small',s.owned[p.id]?'Owned ×'+s.owned[p.id]:'Undiscovered'));b.setAttribute('aria-label',b.getAttribute('aria-label')+'. '+(s.owned[p.id]?'Owned, '+s.owned[p.id]+(s.owned[p.id]===1?' copy':' copies'):'Undiscovered'));return b})));fitNames(results)};
 input.oninput=()=>{binderTerm=input.value;binderPage=0;redraw()};view.append(input,select('Pages',['Collected','All cards','Tools & care','Cases',...E.tiers.map(t=>t[0])],binderKind,v=>{binderKind=v;binderPage=0;redraw()}),results);redraw();
}
function settings(){
 const cfg=structuredClone(s.settings),locked=!!s.run;delete cfg.sound;
 const checkbox=(n,y,fn)=>{const l=el('label','','check'),c=el('input');c.type='checkbox';c.checked=y;c.disabled=locked;c.onchange=()=>fn(c.checked);l.append(c,n);return l};
 const toggle=(list,v,on)=>on?[...new Set([...list,v])]:list.filter(x=>x!==v);
 // Sound is an arcade-wide preference kept by the shared feedback module, so it applies at once.
 const sound=el('input');sound.type='checkbox';sound.checked=fx.sound;sound.onchange=()=>{fx.setSound(sound.checked);if(sound.checked)fx.cue('good')};
 const snd=el('label','','check');snd.append(sound,'Game sounds (all Pocket Arcade games)');const field=el('textarea');field.value=cfg.custom.join(' ');field.disabled=locked;field.placeholder='Plant codes, e.g. F164 N120 F168';field.setAttribute('aria-label','Personal roster plant codes');
 const lvl=select('Challenge level',['Middle school','Standard','Advanced'],cfg.difficulty,v=>cfg.difficulty=v);lvl.querySelector('select').disabled=locked;
 const list=disclose('Competition lists · '+(cfg.lists.length||'all'),el('p','Select any combination. With no selection, all lists are included.'),
 ...sets.map(a=>checkbox([a.name,a.division,a.years].filter(Boolean).join(' · '),cfg.lists.includes(a.id),on=>cfg.lists=toggle(cfg.lists,a.id,on))),checkbox('Personal class roster',cfg.lists.includes('personal'),on=>cfg.lists=toggle(cfg.lists,'personal',on)),field);
 const transfer=el('textarea');transfer.placeholder='Export or paste a Decked Out Garden backup';transfer.setAttribute('aria-label','Backup text');
 const file=el('input');file.type='file';file.accept='.json,application/json';file.setAttribute('aria-label','Backup file');
 function preview(raw){try{const data=JSON.parse(raw);if(data.game!==key)throw Error('Choose a Decked Out Garden backup.');const next=E.migrate(validate(data.progress));dialog('Restore collection?',el('p',Object.keys(next.owned).length+' collected cards · '+next.xp+' XP. This replaces your current deck and run.'),btn('Restore backup',()=>{try{localStorage.setItem(key,JSON.stringify(next));s=next;hold=false;tab='Play';addSlot=null;dlg.close();render()}catch{note('Unable to restore this file.')}},'primary'))}catch(e){note(e.message)}}
 file.onchange=async()=>{const f=file.files[0];if(f&&f.size<6000000)preview(await f.text());else note('Choose a smaller backup.')};
 let kept=false;try{kept=!!localStorage.getItem(backupKey)}catch{}
 dialog('Settings',...(locked?[el('p','Finish or end the current run to change its rules.')]:[]),lvl,list,disclose('Subject packs',...E.subjects.map(n=>checkbox(n,cfg.packs.includes(n),on=>cfg.packs=toggle(cfg.packs,n,on)))),checkbox('Strict list for decks, rivals and rewards',cfg.strict,on=>cfg.strict=on),snd,
 btn('Save settings',()=>{const custom=field.value.trim().toUpperCase().split(/[\s,]+/).filter(Boolean);if(custom.some(id=>!db.has(id))){note('One or more plant codes are unknown.');return}cfg.custom=custom;if(!E.allowed({...s,settings:cfg},plants,sets).length){note('Choose a list and plant pack with at least one eligible species.');return}s.settings=cfg;dlg.close();update()},'primary'),
 disclose('Backup & transfer',btn('Export collection',()=>{const txt=JSON.stringify({game:key,progress:s});transfer.value=txt;const url=URL.createObjectURL(new Blob([txt],{type:'application/json'})),a=el('a');a.href=url;a.download='decked-out-garden.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)}),file,transfer,btn('Preview pasted backup',()=>preview(transfer.value)),...(kept?[el('p','A save that could not be read is kept on this device.'),btn('Download unreadable save',downloadLost)]:[])),btn('How to play',help));
}
update();
if('serviceWorker' in navigator){
 const root=new URL('../../',location.href),expected=new URL(document.baseURI).pathname.match(/\/releases\/([a-f0-9]{40})\//)?.[1]||'development';
 async function check(){const worker=(await navigator.serviceWorker.ready).active;if(!worker)return;const ch=new MessageChannel();ch.port1.onmessage=e=>{if(e.data===expected)$('offline').textContent='Ready offline';ch.port1.close()};worker.postMessage('garden-installed-version',[ch.port2])}
 navigator.serviceWorker.addEventListener('controllerchange',check);navigator.serviceWorker.register(new URL('plant-offline.js',root),{scope:root.pathname,updateViaCache:'none'}).then(check).catch(()=>$('offline').textContent='Offline cache unavailable');
}
