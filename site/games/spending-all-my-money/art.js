// Painted pictures. Every product has one part painted in neutral shades and a mask, so it can wear any shop color.
const plainInk='#917959';
const artFile=path=>new URL('art/'+path+'.webp',document.baseURI).href;
function pic(id,color,inherit){
 const box=document.createElement('span'),img=new Image(),tint=document.createElement('i'),mask='url("'+artFile('items/p'+id+'-m')+'")';
 box.className='pic';box.setAttribute('aria-hidden','true');
 img.loading='lazy';img.decoding='async';img.alt='';img.draggable=false;
 // Without the picture, fall back to the plain symbol.
 img.onerror=()=>{box.replaceChildren(rows[id][0]);box.classList.add('plain')};
 img.src=artFile('items/p'+id);
 tint.style.maskImage=tint.style.webkitMaskImage=mask;
 if(!inherit)box.style.setProperty('--ink',inks[color]??plainInk);
 box.append(img,tint);return box;
}
const picOf=x=>pic(x.id,x.color);
// A request with no set color is shown in the color that is on the shelf now.
const picWanted=r=>pic(r.id,r.color??(r.id<craftStart?variant(r.id).color:null));
function picRow(needs){const row=document.createElement('span');row.className='picrow';row.append(...needs.map(picWanted));return row}
function glyph(name){const img=new Image();img.src=artFile('items/'+name);img.alt='';img.className='glyph';img.onerror=()=>img.remove();return img}
function scene(el,name){if(el.dataset.scene===name)return;el.dataset.scene=name;el.style.backgroundImage='url("'+artFile('scenes/'+name)+'")'}

// The first four faces belong to the named regulars; everyone else gets one nobody else in town is wearing.
const faces={
 she:[6,9,11,14,16,19,22,24,26,28,31],he:[4,8,12,15,17,20,23,27,30],they:[5,7,10,13,18,21,25,29]
};
const sheNames=new Set('Ada Alma Bri Cora Dara Esme Gia Iris Jade Lena Mae Mara Mina Nina Rosa Rue Tali Tess Uma Vera Wren Yara'.split(' '));
const heNames=new Set('Ben Eli Felix Finn Hugo Leo Luca Nico Oren Zeke'.split(' '));
function faceOf(r){
 if(r.id<4)return r.id;
 if(r.face!=null)return r.face;
 const first=identity(r.id).name.split(' ')[0],taken=new Set(state.village.people.map(x=>x.face));
 const pool=sheNames.has(first)?faces.she:heNames.has(first)?faces.he:faces.they,everyone=[...faces.she,...faces.he,...faces.they];
 const free=[pool,everyone,pool].map((list,i)=>i<2?list.filter(n=>!taken.has(n)):list).find(list=>list.length);
 return r.face=free[neighborRoll(r.id,53,free.length)];
}
function portrait(r){
 const img=new Image();img.className='residentFace';img.alt='';img.style.backgroundColor=['#e9d6ae','#ceddc6','#c6dce0','#e4cacb','#d8d2e7'][neighborRoll(r.id,47,5)];
 img.onerror=()=>img.replaceWith(sketch(r.id));img.src=artFile('people/n'+faceOf(r));return img;
}
