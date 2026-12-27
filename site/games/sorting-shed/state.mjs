// Saved progress. Everything lives in one localStorage record so a reload picks up where you left off.
import {fx} from '../../shared/feedback.mjs';
const KEY='pocket-arcade.sorting-shed.v1';
export const fresh=()=>({v:1,stars:{},mode:{mystery:{},loops:{},shelf:{},tidy:{}},crit:{},learned:[],daily:{},streak:0,decor:{crate:'pine',rope:'natural',on:[]},shown:[],settings:{ambience:true},coach:{}});
export function load(){
 try{const raw=JSON.parse(localStorage.getItem(KEY));if(raw&&raw.v===1){const base=fresh();return {...base,...raw,mode:{...base.mode,...raw.mode},decor:{...base.decor,...raw.decor},settings:{...base.settings,...raw.settings}}}}catch{}
 return fresh();
}
export function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}badge(s)}
export function wipe(){try{localStorage.removeItem(KEY)}catch{}fx.badge('sorting-shed','')}
export const totalStars=s=>Object.values(s.stars).reduce((a,b)=>a+b,0)+Object.values(s.mode).reduce((a,m)=>a+Object.values(m).reduce((x,y)=>x+y,0),0);
export function badge(s){const n=totalStars(s);fx.badge('sorting-shed',n?'★ '+n+' · '+s.learned.length+' sorts learned':'')}
// Per-criterion record: right and wrong first tries, plants to resurface, and how often each was sorted correctly.
export function critStats(s,id){return s.crit[id]??={right:0,wrong:0,missed:[],got:{}}}
export function record(s,critId,recId,firstTry){
 const c=critStats(s,critId);
 if(firstTry){c.right++;c.got[recId]=(c.got[recId]||0)+1;c.missed=c.missed.filter(x=>x!==recId)}
 else{c.wrong++;if(!c.missed.includes(recId))c.missed=[...c.missed.slice(-11),recId]}
}
export const mastered=(s,critId)=>Object.entries(s.crit[critId]?.got||{}).filter(([,n])=>n>=2).map(([id])=>id);
export const met=s=>{const out=new Set();for(const c of Object.values(s.crit)){for(const id of Object.keys(c.got||{}))out.add(id);for(const id of c.missed||[])out.add(id)}return out};
export const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// Cosmetic rewards: earned with stars, never bought.
export const decor=[
 {id:'pine',type:'crate',name:'Pine crates',at:0},{id:'green',type:'crate',name:'Garden-green crates',at:5},{id:'blue',type:'crate',name:'Seaside-blue crates',at:16},
 {id:'natural',type:'rope',name:'Jute rope',at:0},{id:'red',type:'rope',name:'Red cotton rope',at:8},{id:'teal',type:'rope',name:'Teal cotton rope',at:22},
 {id:'can',type:'ornament',name:'Watering can',at:2},{id:'kettle',type:'ornament',name:'Kettle on the shelf',at:6},{id:'cat',type:'ornament',name:'Shed cat',at:10},
 {id:'bunting',type:'ornament',name:'Seed-packet bunting',at:14},{id:'lantern',type:'ornament',name:'Lantern',at:19},{id:'boots',type:'ornament',name:'Garden boots',at:26},{id:'radio',type:'ornament',name:'Old radio',at:34}
];
export const owned=s=>decor.filter(d=>totalStars(s)>=d.at);
