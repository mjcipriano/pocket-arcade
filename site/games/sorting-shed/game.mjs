// The Sorting Shed: boot, the shed itself, menus, and the three tray modes (bench, mystery, daily).
import {fx} from '../../shared/feedback.mjs';
import {h,$,say,notice,openDialog,closeDialog,starRow,drift,setAmbience,needItemArt,sprite,plateURL} from './ui.mjs';
import {app,get,show,topbar,scene,driftKind,modes,unlocked,updateHeader,finish,mini,lookCloser,lessonCard,examples,byId,catOf} from './app.mjs';
import {loadAll} from './data.mjs';
import {criteria,pools} from './criteria.mjs';
import {chapters,benchLevels,levelById,buildBench,buildMystery,buildDaily} from './levels.mjs';
import {playSort,accuracy,starsFor} from './sort.mjs';
import {playLoops,playShelf,playTidy,loopCount} from './modes.mjs';
import {load,save,wipe,fresh,totalStars,today,decor,owned,mastered,met,critStats} from './state.mjs';
import {modeIcons,ornaments} from './art.mjs';

const S=()=>app.S;
const benchOpen=level=>{const i=benchLevels.indexOf(level),ch=chapters.find(c=>c.id===level.chapter);
 if(ch.needStars)return totalStars(S())>=ch.needStars&&(level.first||S().stars[benchLevels[i-1].id]>0);
 return i===0||S().stars[benchLevels[i-1].id]>0};
const nextBench=()=>benchLevels.find(l=>!S().stars[l.id]&&benchOpen(l))||null;
const modeProgress=id=>{
 if(id==='bench'){const n=benchLevels.filter(l=>S().stars[l.id]).length;return n+' of '+benchLevels.length+' trays'}
 if(id==='daily'){return S().daily.date===today()?'Done today · '+S().daily.score:'Today’s tray is ready'}
 const n=Object.keys(S().mode[id]).length;return n?n+' solved':'New'};

// ------------------------------------------------------------------ the shed (home)
function home(){
 const stars=totalStars(S()),next=nextBench(),firstRun=!stars;
 // The bench at home shows a few plants you have met (or the first tray, before you have met any).
 const known=[...met(S())].map(get).filter(r=>r&&r.kind==='plant'),shelfPlants=(known.length>=4?known.slice(-3):buildBench(benchLevels[0],app.data,{},1,[]).rounds[0].items.slice(0,3).map(get));
 const stage=scene('hero',shelfPlants);drift(stage,driftKind(),6);
 const cards=modes.map(m=>{
  const open=unlocked(m.id);
  return h('button',{class:'mode'+(open?'':' locked'),type:'button','aria-disabled':open?null:'true',onclick:()=>open?(m.id==='daily'?startDaily():app.go('menu',m.id)):notice(m.name+' opens at '+m.need+' stars. You have '+stars+'.')},
   h('span',{class:'micon',html:modeIcons[m.id]}),h('b',{text:m.name}),h('small',{text:open?modeProgress(m.id):'Opens at ★ '+m.need}),h('span',{class:'mblurb',text:m.blurb}));
 });
 show('home',
  stage,
  h('div',{class:'welcome'},h('h1',{text:'The Sorting Shed'}),h('p',{text:firstRun?'A quiet bench, a tray of seedlings and a row of empty crates. Sort them by what you can see, and learn the plants as you go.':'Welcome back. The kettle is warm and the bench is waiting.'})),
  next&&h('button',{class:'primary big',type:'button',onclick:()=>startBench(next)},h('span',{text:firstRun?'Start the first tray':'Next tray'}),h('small',{text:next.title})),
  h('div',{class:'modes'},cards),
  h('div',{class:'modes two'},
   h('button',{class:'mode',type:'button',onclick:()=>app.go('journal')},h('span',{class:'micon',html:modeIcons.journal}),h('b',{text:'Field Journal'}),h('small',{text:S().learned.length+' of '+criteria.length+' sorts · '+met(S()).size+' plants met'})),
   h('button',{class:'mode',type:'button',onclick:()=>app.go('decor')},h('span',{class:'micon',html:modeIcons.shed}),h('b',{text:'Dress the Shed'}),h('small',{text:owned(S()).length+' of '+decor.length+' things earned'}))));
}

// ------------------------------------------------------------------ menus
function menu(id){
 if(id==='bench')return benchMenu();
 const m=modes.find(x=>x.id===id),book=S().mode[id],doneN=Object.keys(book).map(Number),upto=Math.max(0,...doneN)+1;
 const play={mystery:startMystery,loops:playLoops,shelf:playShelf,tidy:playTidy}[id];
 const how={
  mystery:'The crates have no labels. Each starts with two plants that belong together. Sort the tray by matching, then name the rule that was used.',
  loops:'Two rope rings lie on the floor, each for one feature. A plant with both features goes in the overlap; a plant with neither goes on the mat.',
  shelf:'Only the end pot of a shelf can move. Set it on an empty shelf or beside a pot of the same kind, until every shelf holds one kind. Fewer moves earn more stars.',
  tidy:'Take pots from the tops of the piles onto the holding rack. Three of the same kind clear away. Undo whenever the rack fills up.'}[id];
 show('menu',topbar(m.name,()=>app.go('home')),
  h('div',{class:'card intro'},h('span',{class:'micon big',html:modeIcons[id]}),h('p',{text:how})),
  h('button',{class:'primary big',type:'button',onclick:()=>play(upto)},h('span',{text:doneN.length?'Next puzzle':'Start'}),h('small',{text:'Puzzle '+upto})),
  doneN.length?h('h3',{class:'sub',text:'Play again'}):null,
  h('div',{class:'levels'},Array.from({length:upto-1},(_,i)=>i+1).map(n=>h('button',{class:'level',type:'button',onclick:()=>play(n),'aria-label':'Puzzle '+n+', '+(book[n]||0)+' stars'},h('b',{text:n}),starRow(book[n]||0)))));
}
function benchMenu(){
 const stars=totalStars(S());
 show('menu',topbar('Bench Sort',()=>app.go('home')),
  chapters.map(ch=>{
   const locked=ch.needStars&&stars<ch.needStars;
   return h('section',{class:'chapter'+(locked?' locked':'')},h('h3',{text:ch.name}),h('p',{class:'muted',text:locked?'Opens at ★ '+ch.needStars+'. '+ch.blurb:ch.blurb}),
    h('div',{class:'levels'},benchLevels.filter(l=>l.chapter===ch.id).map(l=>{
     const open=benchOpen(l),got=S().stars[l.id]||0;
     return h('button',{class:'level wide'+(open?'':' locked'),type:'button',disabled:!open,onclick:()=>startBench(l),'aria-label':l.title+(open?', '+got+' stars':', locked')},
      h('span',{class:'lico','aria-hidden':'true',text:l.mix?'🧺':byId[l.crit].icon}),h('b',{text:l.title}),open?starRow(got):h('span',{class:'lock','aria-hidden':'true',text:'🔒'}));
    })));
  }));
}

// ------------------------------------------------------------------ Bench Sort
function startBench(level){
 const plays=(S().plays??={}),seed=plays[level.id]=(plays[level.id]||0)+1;
 const built=buildBench(level,app.data,S().crit,seed,S().learned);
 if(!built.rounds.length){notice('Learn a few sorts first, then come back for a mixed tray.');return benchMenu()}
 if(level.cats&&S().learned.includes(level.crit))built.rounds[0].newCats=true;
 playSort({kind:'bench',title:level.title,rounds:built.rounds,guided:!!level.guided&&!S().stars[level.id],back:()=>app.go('menu','bench'),done(result){
  const acc=accuracy(result),stars=starsFor(acc),right=result.items.filter(x=>x.first).length,i=benchLevels.indexOf(level),next=benchLevels[i+1];
  finish({mode:'bench',key:level.id,stars,title:level.title,
   lines:[right+' of '+result.items.length+' sorted first time'+(result.bestStreak>=3?', with '+result.bestStreak+' in a row.':'.'),stars<3?'Three stars need nine in ten right first time, without a hint.':right===result.items.length?'A spotless bench.':'Nicely sorted.'],
   again:()=>startBench(level),next:next&&benchOpenAfter(level,next)?()=>startBench(next):null,nextLabel:'Next tray'});
 }});
}
// After finishing `level`, is the following one open? (Checked before the stars are saved.)
const benchOpenAfter=(level,next)=>{const ch=chapters.find(c=>c.id===next.chapter);return !ch.needStars||totalStars(S())+3>=ch.needStars&&next.chapter===level.chapter};

// ------------------------------------------------------------------ Mystery Crates
function startMystery(n){
 const m=buildMystery(n,app.data);
 playSort({kind:'mystery',title:'Mystery Crates · '+n,rounds:[m],back:()=>app.go('menu','mystery'),done(result){
  const acc=accuracy(result),crit=byId[m.crit],stars=Math.max(1,Math.min(starsFor(acc),result.ruleRight?3:2));
  finish({mode:'mystery',key:n,stars,title:'The rule was: '+crit.name,
   lines:[result.ruleRight?'You named the rule first time.':'The rule took more than one guess.',result.items.filter(x=>x.first).length+' of '+result.items.length+' matched first time.',crit.lesson],
   again:()=>startMystery(n),next:()=>startMystery(n+1),nextLabel:'Next crates'});
 }});
}

// ------------------------------------------------------------------ Daily Sort
const squares=marks=>marks.map(m=>m===2?'🟩':m===1?'🟨':'🟧').join('');
function dailyText(d){return 'The Sorting Shed · Daily Sort '+d.date+'\n'+d.rows.map(r=>squares(r.marks)+' '+r.name).join('\n')+'\n'+d.score+' sorted first time'}
function startDaily(){
 const date=today(),d=S().daily;
 if(d.date===date)return dailyDone(d,false);
 const built=buildDaily(date,app.data);
 playSort({kind:'daily',title:'Daily Sort',rounds:built.rounds,lessons:false,back:()=>app.go('home'),done(result){
  const right=result.items.filter(x=>x.first).length,total=result.items.length;
  const yesterday=(()=>{const t=new Date();t.setDate(t.getDate()-1);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')})();
  S().streak=d.date===yesterday?(S().streak||0)+1:1;
  S().daily={date,score:right+'/'+total,rows:result.rounds.map(r=>({name:byId[r.crit].name,marks:r.marks})),stars:starsFor(right/total)};
  save(S());dailyDone(S().daily,true);
 }});
}
function dailyDone(d,fresh){
 const text=dailyText(d),out=h('p',{class:'why',role:'status'});
 const share=async()=>{try{if(navigator.share&&matchMedia('(pointer: coarse)').matches){await navigator.share({text});return}await navigator.clipboard.writeText(text);out.textContent='Result copied. Paste it anywhere.'}catch{out.textContent='Select the result above to copy it.'}say(out.textContent)};
 const body=[h('pre',{class:'share',tabindex:0,text}),h('p',{class:'muted',text:'🟩 first time · 🟨 with a hint · 🟧 after a wrong crate. Day streak: '+(S().streak||1)+'. A new tray arrives tomorrow.'}),h('div',{class:'row'},h('button',{class:'primary',type:'button',onclick:share,text:'Share result'})),out];
 if(fresh)finish({mode:'daily',key:d.date,stars:d.stars,title:'Daily Sort done',lines:[d.score+' sorted first time.'],extra:h('div',{},body)});
 else show('menu',topbar('Daily Sort',()=>app.go('home')),h('div',{class:'card'},h('h3',{text:'Today’s tray is done'}),starRow(d.stars),body));
}

// ------------------------------------------------------------------ Field Journal
async function journal(tab='sorts'){
 await needItemArt();
 const tabs=h('div',{class:'tabs',role:'tablist'},[['sorts','Sorts'],['plants','Plants']].map(([id,name])=>h('button',{role:'tab',type:'button','aria-selected':tab===id,class:tab===id?'on':'',onclick:()=>journal(id),text:name})));
 if(tab==='sorts'){
  show('journal',topbar('Field Journal',()=>app.go('home')),tabs,
   h('p',{class:'muted',text:'Every way of sorting you have learned, with its lesson and the plants you know by it.'}),
   h('div',{class:'critlist'},criteria.map(c=>{
    const known=S().learned.includes(c.id),st=critStats(S(),c.id),n=mastered(S(),c.id).length,seen=st.right+st.wrong;
    return h('button',{class:'critcard'+(known?'':' locked'),type:'button',disabled:!known,onclick:()=>journalCrit(c.id),'aria-label':known?c.name+', '+n+' plants mastered':'Not learned yet'},
     h('span',{class:'lico','aria-hidden':'true',text:known?c.icon:'❔'}),h('b',{text:known?c.name:'Not learned yet'}),
     known&&h('small',{text:n+' mastered'+(seen?' · '+Math.round(st.right/seen*100)+'% first time':'')}),known&&n>=6&&h('span',{class:'sticker',title:'Sticker earned',text:'🏅'}));
   })));
 }else{
  const seen=[...met(S())].map(get).filter(Boolean).sort((a,b)=>a.name.localeCompare(b.name));
  show('journal',topbar('Field Journal',()=>app.go('home')),tabs,
   h('p',{class:'muted',text:seen.length?seen.length+' of '+app.data.all.length+' met so far. Tap one for its page.':'Plants appear here once you have sorted them.'}),
   h('div',{class:'plantgrid'},seen.map(r=>h('button',{class:'pot',type:'button',onclick:()=>journalPlant(r.id,()=>journal('plants')),'aria-label':r.name},sprite(r),h('span',{class:'name',text:r.name})))));
 }
}
function journalCrit(id){
 const c=byId[id],st=critStats(S(),id),got=st.got||{};
 show('journal',topbar(c.name,()=>journal('sorts')),
  h('div',{class:'card'},h('p',{class:'lesson-text',text:c.lesson}),h('p',{class:'where'},h('b',{text:'Where to look: '}),c.look+'.'),
   h('button',{type:'button',onclick:()=>lessonCard(c,c.cats.map(x=>x.id),{first:false}),text:'Open the lesson card'})),
  c.cats.map(cat=>{
   const ids=Object.keys(got).filter(x=>get(x)&&c.of(get(x))===cat.id).sort((a,b)=>got[b]-got[a]);
   return h('section',{class:'card catpage'},h('h3',{text:cat.label}),h('p',{text:cat.tip}),
    ids.length?h('div',{class:'plantgrid small'},ids.map(x=>h('button',{class:'pot'+(got[x]>=2?' star':''),type:'button',onclick:()=>journalPlant(x,()=>journalCrit(id)),'aria-label':get(x).name+(got[x]>=2?', mastered':', sorted once')},sprite(get(x)),h('span',{class:'name',text:get(x).name}))))
     :h('p',{class:'muted',text:'No plants sorted here yet.'}));
  }),
  h('p',{class:'muted',text:'A gold ring marks a plant you have sorted correctly twice or more.'}));
}
function journalPlant(id,back){
 const r=get(id),pic=h('div',{class:'plate'},sprite(r,'big'));
 if(r.kind==='plant')plateURL(id).then(url=>{if(!url)return;const img=new Image();img.alt='Painted plate of '+r.name;img.onload=()=>{pic.replaceChildren(img);pic.classList.add('loaded')};img.src=url});
 const rows=criteria.map(c=>[c,c.of(r)]).filter(([c,v])=>v!=null&&S().learned.includes(c.id));
 show('journal',topbar(r.name,back),
  h('div',{class:'card page'},pic,h('div',{class:'closer-text'},r.latin&&h('p',{class:'latin',text:r.latin}),h('h4',{text:'Field marks'}),h('ul',{class:'marks'},r.marks.map(m=>h('li',{text:m}))),
   rows.length?h('h4',{text:'How it sorts'}):null,h('dl',{class:'facts'},rows.flatMap(([c,v])=>[h('dt',{text:c.name}),h('dd',{text:catOf(c,v).label})])))));
}

// ------------------------------------------------------------------ Dress the Shed
function decorPage(){
 const stars=totalStars(S()),have=new Set(owned(S()).map(d=>d.id));
 const group=(type,title,pickOne)=>h('section',{class:'card'},h('h3',{text:title}),h('div',{class:'decorlist'},decor.filter(d=>d.type===type).map(d=>{
  const got=have.has(d.id),on=pickOne?S().decor[type]===d.id:S().decor.on.includes(d.id);
  return h('button',{class:'decoritem'+(got?'':' locked')+(on?' on':''),type:'button',disabled:!got,'aria-pressed':got?String(on):null,onclick:()=>{
   if(pickOne)S().decor[type]=d.id;else S().decor.on=on?S().decor.on.filter(x=>x!==d.id):[...S().decor.on,d.id];
   save(S());fx.cue('pop');decorPage()}},
   type==='ornament'?h('span',{class:'swatch ornpic',html:ornaments[d.id].svg}):h('span',{class:'swatch '+type+'-'+d.id}),h('b',{text:d.name}),h('small',{text:got?(on?'In use':'Tap to use'):'★ '+d.at}));
 })));
 show('decor crate-'+S().decor.crate,topbar('Dress the Shed',()=>app.go('home')),scene('hero',[...met(S())].map(get).filter(r=>r&&r.kind==='plant').slice(-3)),
  h('p',{class:'muted',text:'Everything here is earned with stars, never bought. You have ★ '+stars+'.'}),
  group('ornament','Ornaments',false),group('crate','Crates',true),group('rope','Rope for the loops',true));
}

// ------------------------------------------------------------------ settings
function settings(){
 const amb=h('input',{type:'checkbox',onchange:e=>{S().settings.ambience=e.target.checked;save(S());startAmbience()}});amb.checked=S().settings.ambience;
 const snd=h('input',{type:'checkbox',onchange:e=>{fx.setSound(e.target.checked);updateHeader();startAmbience()}});snd.checked=fx.sound;
 const hap=h('input',{type:'checkbox',onchange:e=>fx.setHaptics(e.target.checked)});hap.checked=fx.haptics;
 openDialog('settings',h('h3',{text:'Settings'}),
  h('label',{class:'check'},snd,' Sound'),h('label',{class:'check'},amb,' Birdsong and kettle (very quiet)'),h('label',{class:'check'},hap,' Vibration'),
  h('p',{class:'muted',text:'Controls: tap a plant then a crate, or drag it. Press and hold a plant to look closer. Keyboard: Tab and Enter, number keys for crates, L to look closer, H for a hint.'}),
  h('div',{class:'row'},h('button',{class:'primary',type:'button',onclick:()=>closeDialog(),text:'Done'}),
   h('button',{type:'button',class:'danger',onclick:e=>{if(e.currentTarget.dataset.sure){wipe();app.S=load();closeDialog();app.go('home')}else{e.currentTarget.dataset.sure=1;e.currentTarget.textContent='Tap again to erase all progress'}},text:'Start over'})));
}
function startAmbience(){setAmbience(fx.sound&&S().settings.ambience,()=>S().decor.on.includes('kettle'))}

// ------------------------------------------------------------------ boot
Object.assign(app.routes,{home,menu,journal,decor:decorPage});
$('#home').addEventListener('click',()=>app.go('home'));
$('#sound').addEventListener('click',()=>{fx.setSound(!fx.sound);updateHeader();startAmbience();if(fx.sound)fx.cue('pop')});
$('#prefs').addEventListener('click',settings);
$('#dialog').addEventListener('click',e=>{if(e.target===e.currentTarget)closeDialog()});
try{
 app.S=load();
 app.S.learned=app.S.learned.filter(id=>byId[id]); // sorts retired since the save was written
 app.data=await loadAll();
 save(app.S);home();startAmbience();
}catch(err){
 console.error(err);
 $('#view').replaceChildren(h('div',{class:'card'},h('h2',{text:'The shed door is stuck'}),h('p',{text:'The plant lists could not be loaded. Check your connection and try again.'}),h('button',{class:'primary',type:'button',onclick:()=>location.reload(),text:'Try again'})));
}
