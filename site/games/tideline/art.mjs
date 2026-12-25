// Painted pieces for the chart. Made from art/tideline.json and art/tideline-seas.json.
const url=name=>new URL('art/'+name+'.webp',import.meta.url).href;
const names=['boat','harbor','pearl2','pearl3','pearl4','pearl5','empty','reef','reef2','shallows','buoy','whirl','current','fog','chest','wreck'];
// Hold every piece in memory so the chart never blinks between moves.
const held=names.map(name=>{const img=new Image();img.src=url(name);return img});
export const loaded=held.length;
export function piece(name,mark){
 const img=new Image();img.src=url(name);img.alt='';img.draggable=false;img.className='piece '+name;
 // The old text mark takes over if a picture cannot load.
 img.onerror=()=>img.replaceWith(mark??'');
 return img;
}
// Three painted waters take turns.
export const sea=i=>'url("'+url('sea'+i%3)+'")';
// Lifts the two darker waters so the pieces and grid stay clear.
export const lift=i=>['#17585c','#000','#1b3f6d'][i%3];
export const cove=i=>'url("'+url('cove'+i%3)+'")';
