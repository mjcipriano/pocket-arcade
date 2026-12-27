// What every screen shares: the loaded data, the save, navigation, the look-closer view,
// lesson cards and the end-of-level card.
import {fx} from '../../shared/feedback.mjs';
import {h,$,sprite,plateURL,openDialog,closeDialog,starRow,say,asset,sparkle,needItemArt} from './ui.mjs';
import {byId,catOf,pools} from './criteria.mjs';
import {save,totalStars,owned,decor,mastered} from './state.mjs';
import {rng,shuffle} from './rng.mjs';
import {ornaments} from './art.mjs';

export const app={data:null,S:null,routes:{},cleanup:null,
 go(name,...args){app.cleanup?.();app.cleanup=null;closeDialog();return app.routes[name](...args)}};
export const get=id=>app.data.byId.get(id);
export const modes=[
 {id:'bench',name:'Bench Sort',need:0,blurb:'Learn one way to sort, then fill the crates.'},
 {id:'shelf',name:'Shelf Shuffle',need:2,blurb:'Move end pots until each shelf holds one kind.'},
 {id:'mystery',name:'Mystery Crates',need:3,blurb:'No labels. Work out the rule from the examples.'},
 {id:'tidy',name:'Tidy Three',need:4,blurb:'Gather three of a kind to clear the pile.'},
 {id:'loops',name:'Rope Loops',need:5,blurb:'Two rope rings: one, both or neither?'},
 {id:'daily',name:'Daily Sort',need:1,blurb:'One mixed tray a day, the same for everyone.'}
];
export const unlocked=id=>totalStars(app.S)>=modes.find(m=>m.id===id).need;

const view=$('#view');
export function show(cls,...kids){view.className=cls;document.body.classList.toggle('in-play',cls==='playing');view.replaceChildren(...kids.flat().filter(Boolean));window.scrollTo(0,0);updateHeader()}
export function updateHeader(){$('#stars').textContent='★ '+totalStars(app.S);$('#sound').setAttribute('aria-pressed',fx.sound);$('#sound').textContent=fx.sound?'🔔':'🔕';$('#sound').setAttribute('aria-label',fx.sound?'Sound on':'Sound off')}
export const topbar=(title,back,...extra)=>h('div',{class:'topbar'},h('button',{class:'back',onclick:back,'aria-label':'Back'},'‹'),h('h2',{text:title}),...extra);
// A small labelled tool button: icon above a one-word caption.
export const tool=(icon,label,fn,name=label)=>h('button',{class:'tool',type:'button',onclick:fn,'aria-label':name},h('span',{class:'ti','aria-hidden':'true',text:icon}),h('span',{class:'tl','aria-hidden':'true',text:label}));

// The shed backdrop, dressed with whichever ornaments are switched on.
const season=()=>['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter'][new Date().getMonth()];
const dayPart=()=>{const hr=new Date().getHours();return hr<7||hr>=20?'night':hr>=17?'evening':'day'};
export const mood=()=>season()+' '+dayPart();
export function scene(cls='',display=[]){
 const el=h('div',{class:'scene '+mood()+' '+cls,style:'--backdrop:url("'+asset('../acquire-all-the-plants/zones/zone1.webp')+'")'},h('div',{class:'tint','aria-hidden':'true'}),h('div',{class:'plank','aria-hidden':'true'}));
 const have=new Set(owned(app.S).map(d=>d.id));
 if(display.length)el.append(h('div',{class:'display','aria-hidden':'true'},display.map(r=>sprite(r))));
 for(const id of app.S.decor.on)if(ornaments[id]&&have.has(id))el.append(h('div',{class:'orn orn-'+id,style:ornaments[id].style,html:ornaments[id].svg}));
 return el;
}
export const driftKind=()=>({spring:'petal',summer:'leaf',autumn:'leaf gold',winter:'snow'})[season()];

// A plant (or clinic item) as a pot you can pick up.
export function pot(rec,{name=true,cls=''}={}){
 return h('button',{class:'pot '+cls,type:'button',data:{id:rec.id},'aria-label':rec.name+(rec.latin?', '+rec.latin:'')},sprite(rec),name&&h('span',{class:'name',text:rec.name}));
}
export const mini=(rec,cls='')=>{const s=sprite(rec,'mini '+cls);s.title=rec.name;return s};

// ---- look closer: the painted plate with the field marks that matter for this sort ----
export async function lookCloser(rec,crit,{reveal=true}={}){
 fx.cue('card');
 const pic=h('div',{class:'plate'},sprite(rec,'big'));
 if(rec.kind==='plant')plateURL(rec.id).then(url=>{if(!url)return;const img=new Image();img.alt='Painted plate of '+rec.name;img.onload=()=>{pic.replaceChildren(img);pic.classList.add('loaded')};img.src=url});
 let marks=rec.marks.map(m=>({text:m,hit:!!crit&&reveal&&crit.re.test(m)}));
 const value=crit?crit.of(rec):null;
 if(crit&&reveal&&value!=null&&!marks.some(m=>m.hit))marks=[{text:crit.mark(rec,value),hit:true},...marks];
 const list=h('ul',{class:'marks'},marks.map(m=>h('li',{class:m.hit?'hit':''},m.hit&&h('span',{class:'point','aria-hidden':'true',text:'☞ '}),m.text)));
 say('Looking closer at '+rec.name+'. '+marks.filter(m=>m.hit).map(m=>m.text).join('; '));
 await openDialog('closer',
  h('button',{class:'x',onclick:()=>closeDialog(),'aria-label':'Close'},'×'),h('div',{class:'closer-grid'},pic,
  h('div',{class:'closer-text'},h('h3',{text:rec.name}),rec.latin&&h('p',{class:'latin',text:rec.latin}),
   crit&&h('p',{class:'where'},h('b',{text:crit.name+': '}),'look at '+crit.look+'.'),
   h('h4',{text:'Field marks'}),list,
   h('button',{class:'primary',onclick:()=>closeDialog(),text:'Back to the bench'}))));
}
// Two clear examples of a category: ones whose own field marks mention the feature, when there are any.
export function examples(crit,cat,n=2){
 const records=crit.world==='plant'?app.data.plants:app.data.items,list=shuffle(pools(crit,records,[cat])[cat],rng('examples:'+crit.id+cat));
 const clear=list.filter(r=>r.marks.some(m=>crit.re.test(m))),names=new Set(),out=[];
 for(const r of [...clear,...list]){if(out.length<n&&!names.has(r.name)){names.add(r.name);out.push(r)}}
 return out;
}
function exampleCard(rec){
 const pic=h('span',{class:'thumb'},sprite(rec));
 if(rec.kind==='plant')plateURL(rec.id).then(url=>{if(!url)return;const img=new Image();img.alt='';img.onload=()=>pic.replaceChildren(img);img.src=url});
 return h('figure',{class:'example'},pic,h('figcaption',{text:rec.name}));
}
export async function lessonCard(crit,cats,{first=true}={}){
 if(crit.world==='item')await needItemArt();
 fx.cue('card');
 say(crit.name+'. '+crit.lesson);
 await openDialog('lesson',
  h('p',{class:'eyebrow',text:first?'New sort':'Reminder'}),
  h('h3',{},h('span',{class:'ico','aria-hidden':'true',text:crit.icon+' '}),crit.name),
  h('p',{class:'lesson-text',text:crit.lesson}),
  h('p',{class:'where'},h('b',{text:'Where to look: '}),crit.look+'.'),
  h('div',{class:'cats'},cats.map(id=>{const c=catOf(crit,id);return h('section',{class:'catcard'},h('h4',{text:c.label}),h('p',{text:c.tip}),h('div',{class:'pair'},examples(crit,id).map(exampleCard)))})),
  h('button',{class:'primary',onclick:()=>closeDialog(),text:first?'Start sorting':'Back to the bench'}));
}
// ---- end of a level ----
export async function finish({mode,key,stars,title,lines=[],extra=null,again,next,nextLabel='Next'}){
 const S=app.S,before=totalStars(S),had=new Set(owned(S).map(d=>d.id));
 const book=mode==='bench'?S.stars:mode==='daily'?null:S.mode[mode];
 if(book)book[key]=Math.max(book[key]||0,stars);
 const now=totalStars(S),gifts=owned(S).filter(d=>!had.has(d.id));
 for(const g of gifts)if(g.type==='ornament'&&!S.decor.on.includes(g.id))S.decor.on.push(g.id);
 const opened=modes.filter(m=>m.need>before&&m.need<=now);
 save(S);updateHeader();
 fx.cue(stars>=3?'win':'level');
 say(title+'. '+stars+' of 3 stars. '+lines.join(' '));
 const card=[h('p',{class:'eyebrow',text:'Bench tidied'}),h('h3',{text:title}),starRow(stars,3,'pop'),...lines.map(t=>h('p',{text:t})),extra,
  gifts.length&&h('div',{class:'gift'},h('b',{text:'New for the shed'}),gifts.map(g=>h('span',{class:'chip',text:g.name}))),
  opened.length&&h('div',{class:'gift'},h('b',{text:'Now open'}),opened.map(m=>h('span',{class:'chip',text:m.name}))),
  h('div',{class:'row'},next&&h('button',{class:'primary',onclick:()=>act(next),text:nextLabel}),again&&h('button',{onclick:()=>act(again),text:'Play again'}),h('button',{onclick:()=>act(()=>app.go('home')),text:'Shed'}))];
 let acted=false;function act(fn){acted=true;closeDialog();fn()}
 setTimeout(()=>sparkle($('#dialog .stars')),450);
 await openDialog('done',card);
 if(!acted)app.go('home'); // closed with Escape
}
export const criterionLearned=id=>app.S.learned.includes(id);
export function learn(id){if(!app.S.learned.includes(id)){app.S.learned.push(id);save(app.S)}}
export {byId,catOf,mastered,decor};
