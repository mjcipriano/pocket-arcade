// Builds one record per sortable thing from the arcade's shared, fact-checked tables.
// Nothing here is typed from memory: plants come from the garden catalogue, their traits from the
// deck game's audited trait tables, care tags from the garden's husbandry profile, and the bonus
// worlds from the FFA identification lists.
import {traits as treeTraits,marks as treeMarks} from '../decked-out-garden/treeart.mjs';
import {traits as plantTraits,features as plantFeatures} from '../decked-out-garden/plantart.mjs';
import {profile} from '../acquire-all-the-plants/husbandry.mjs';
import {storageOrgans} from '../acquire-all-the-plants/rules.mjs';
import {items as identItems,kindsIn} from '../acquire-all-the-plants/ident.mjs';

const opts=str=>{const [kind,...rest]=String(str||'').split(','),o={kind};for(const x of rest){const [k,v]=x.split('=');o[k]=v===undefined?true:v}return o};

async function readJson(rel){
 const url=new URL(rel,import.meta.url);
 if(url.protocol==='file:'){const fs=await import('node:fs/promises');return JSON.parse(await fs.readFile(url,'utf8'))}
 const res=await fetch(url);if(!res.ok)throw Error('Could not load '+rel);return res.json();
}

// Tree grammar: habit | evergreen | foliage | arrangement | fruit | bark | accent | (marks)
// Flower grammar: hero,options | leaves (arrangement:shape:margin) | marks
export function plantRecord(p){
 const id=p.id,rec={kind:'plant',id,name:p.n,latin:p.s,form:p.form,color:p.color,clue:p.clue,ref:p.ref||[],tree:null,flower:null,marks:[]};
 let line=treeTraits[id],extra='';
 if(!line&&plantTraits[id]?.startsWith('T:')){const all=plantTraits[id].slice(2).split('|');line=all.slice(0,7).join('|');extra=all[7]||''}
 if(line){
  const [h,ever,leaf,arr,fr]=line.split('|');
  rec.tree={habit:h,ever:ever==='1',leaf:leaf||'',leafKind:/^(bl|cl)=/.test(leaf)?'bloom':(leaf||'').split(':')[0],arr:arr||'-',fruit:fr||'-',fruitKind:(fr||'-').split(/[:=]/)[0]};
  // A flower drawn as the hero or the inset of a tree-grammar row.
  const bloom=[leaf,fr].find(x=>/^(bl|cl)=/.test(x||''));if(bloom)rec.bloom=opts(bloom.slice(3));
  const inset=(fr||'').startsWith('lf=')?fr.slice(3):null;
  // The plant's own leaf, wherever the row puts it.
  rec.leafSpec=rec.tree.leafKind==='bloom'?inset:leaf;
  rec.marks=treeTraits[id]?treeMarks(id):extra.split(';').filter(Boolean);
 }else if(plantTraits[id]){
  const [hero,lf='',marks='']=plantTraits[id].split('|');
  rec.flower={hero:opts(hero),leaf:lf.split(':')};
  rec.marks=plantFeatures(id);
 }
 if(!rec.marks.length&&p.clue)rec.marks=[p.clue.replace(/\.$/,'')];
 const care=profile(p);
 rec.care={light:care.light,indoor:care.indoor,outdoor:care.tags.includes('Outdoors'),dry:care.dry,moist:care.moist,bloom:care.bloom};
 rec.organ=storageOrgans[id]||null;
 rec.genus=p.s.replace(/^[×x]\s+/,'').split(/\s+/)[0];
 return rec;
}
// Identification-list items (weeds, insects, plant problems). Repeats across lists are merged by name.
export function identRecords(){
 const seen=new Set(),out=[];
 for(const it of identItems){
  if(!['weed','insect','disease','disorder','pest'].includes(it.category))continue;
  const key=it.category==='weed'?'weed/'+(it.latin||it.name):it.category==='insect'?'insect/'+it.name:'problem/'+it.name.toLowerCase();
  if(seen.has(key))continue;seen.add(key);
  out.push({kind:'item',id:it.id,name:displayName(it.name),latin:it.category==='insect'?(it.latin||'').split(' · ')[0]:it.latin||'',category:it.category,art:it.art,clue:it.clue,
   listOrder:it.category==='insect'?((it.latin||'').split(' · ')[1]||'').split(':')[0].trim():'',mouth:it.mouth||'',note:it.note||'',cause:it.cause||'',kinds:it.cause?kindsIn(it.cause):[],marks:[it.clue.replace(/\.$/,''),...(it.cause?[it.cause]:[])],item:it});
 }
// Aphids, leafhoppers and their kin are printed as Homoptera on the contest list; that group is now part of Hemiptera.
 for(const r of out)r.order=r.listOrder==='Homoptera'?'Hemiptera':r.listOrder;
 return out;
}
// The lists print "Thistle, Canada": show "Canada thistle". Names with brackets or life stages are left as printed.
export const displayName=name=>/[()]/.test(name)?name:name.replace(/^([^,]+), ([^,]+)$/,(m,a,b)=>/adult|larva/.test(b)?m:b[0].toUpperCase()+b.slice(1)+' '+a.toLowerCase());
export async function loadAll(){
 const catalog=await readJson('../acquire-all-the-plants/catalog.json');
 const plants=catalog.map(plantRecord),items=identRecords();
 return {plants,items,all:[...plants,...items],byId:new Map([...plants,...items].map(x=>[x.id,x]))};
}
