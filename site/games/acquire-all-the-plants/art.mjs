import {seedOf} from './rules.mjs';
const pigments={green:'#80ac67',lime:'#a5c764',gold:'#f3c357',peach:'#ef9760',pink:'#e890a9',red:'#de6256',blue:'#8baacd',purple:'#aa86bf',ivory:'#f5eed1',silver:'#b3cec1'};
function random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
const cache=new Map();
export function sprite(p,top=false){
 const key=p.id+top;if(cache.has(key))return cache.get(key);
 const canvas=document.createElement('canvas');canvas.width=canvas.height=48;const g=canvas.getContext('2d'),rand=random(seedOf(p.id)),ink='#284e42',leaf=['#548150','#628e58','#518a68'][Math.floor(rand()*3)],light='#96b970',petal=pigments[p.color]||light;
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 const oval=(x,y,rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const dx=Math.round(rx*Math.sqrt(Math.max(0,1-j*j/(ry*ry||1))));rect(x-dx,y+j,dx*2+1,1,c)}};
 const line=(x,y,a,b,c,w=1)=>{const n=Math.max(Math.abs(a-x),Math.abs(b-y),1);for(let t=0;t<=n;t++)rect(x+(a-x)*t/n,y+(b-y)*t/n,w,w,c)};
 const blade=(x,y,a,b,width,c)=>{line(x,y,a,b,c);for(let j=1;j<=8;j++){const t=j/10;oval(x+(a-x)*t,y+(b-y)*t,Math.max(1,Math.round(Math.sin(t*Math.PI)*width)),1,c)}};
 const flower=(x,y,r=3)=>{for(let a=0;a<6;a++){const rad=a*Math.PI/3;oval(x+Math.cos(rad)*r,y+Math.sin(rad)*r,Math.max(1,r-1),Math.max(1,r-1),petal)}rect(x-1,y-1,3,3,p.color==='gold'?'#804d32':'#ffdc79')};
 const crown=(x,y,rx,ry)=>{oval(x,y,rx,ry,ink);for(let i=0;i<28;i++){const ang=rand()*6.28,rr=Math.sqrt(rand());oval(x+Math.cos(ang)*rx*.82*rr,y+Math.sin(ang)*ry*.82*rr,2+Math.floor(rand()*3),2+Math.floor(rand()*3),i%4?leaf:light)}};
 const f=p.form,woody=['tree','shrub','conifer'].includes(f),foliage=['palm','fern','leaf','grass','rosette','succulent','herb','cactus','vine','runner','trail'].includes(f);
 if(top){
  oval(24,26,18,15,'#507155');
  if(woody){
   if(f==='conifer'){for(let k=0;k<4;k++)for(let i=0;i<10;i++){let a=i*.628+k*.38,r=19-k*4;blade(24,24,24+Math.cos(a)*r,24+Math.sin(a)*r,3,k%2?leaf:ink)}}
   else crown(23,23,f==='tree'?19:15,f==='tree'?17:13);
  }else{
   const rays=f==='grass'||f==='fern'?18:9;
   for(let i=0;i<rays;i++){const a=i*6.28/rays+rand()*.2,r=12+rand()*9;blade(24,25,24+Math.cos(a)*r,25+Math.sin(a)*r,f==='grass'?1:f==='succulent'?4:3,i%3?leaf:light)}
   if(!foliage){if(['daisy','cup','bulb','orchid','spathe'].includes(f))flower(24,22,5);else for(let i=0;i<7;i++)flower(14+rand()*20,15+rand()*17,2)}
  }
 }else if(woody){
  const shrub=f==='shrub';rect(22,shrub?27:18,4,shrub?15:24,'#74563d');line(24,33,13,22,'#74563d',2);line(24,29,34,18,'#74563d',2);
  if(f==='conifer'){for(let k=0;k<4;k++){const y=3+k*6,r=5+k*3;for(let j=0;j<11;j++)rect(24-Math.floor(r*j/10),y+j,1+2*Math.floor(r*j/10),1,j>8?ink:leaf)}}
  else{crown(24,shrub?28:18,shrub?18:16,shrub?11:14);if(['pink','ivory','purple','red','gold'].includes(p.color))for(let i=0;i<10;i++)rect(13+rand()*21,(shrub?22:12)+rand()*11,2,2,petal)}
 }else if(f==='cactus'){oval(24,29,10,14,ink);oval(23,27,8,12,leaf);for(let x=18;x<=29;x+=4)line(x,20,x,36,light);for(let i=0;i<12;i++)rect(18+rand()*12,20+rand()*14,1,1,'#eed19e')}
 else if(['vine','runner','trail'].includes(f)){let x=6,y=35;for(let i=0;i<8;i++){const nx=x+5,ny=f==='vine'?y-3:32+Math.sin(i)*5;line(x,y,nx,ny,ink);blade(nx,ny,nx+(i%2?4:-3),ny-7,3,i%2?leaf:light);x=nx;y=ny}}
 else if(f==='fern'||f==='palm'){const base=f==='fern'?40:22;if(f==='palm')rect(22,20,4,22,'#866c47');for(let i=0;i<7;i++){const x=4+i*6,y=8+Math.abs(i-3)*3;line(24,base,x,y,ink);for(let k=1;k<7;k++){let t=k/8,a=24+(x-24)*t,b=base+(y-base)*t;line(a,b,a-4,b+(f==='fern'?-3:3),leaf,2);line(a,b,a+4,b-2,light)}}}
 else if(foliage){for(let i=0;i<9;i++){let x=5+i*4.6,y=8+rand()*11+Math.abs(i-4)*2;blade(24,40,x,y,f==='grass'?1:f==='succulent'?4:3,i%2?leaf:light);if(f==='leaf'&&p.color!=='green')line(24,39,x,y,petal)}}
 else{
  for(let i=0;i<5;i++)blade(24,40,8+i*8,24+rand()*9,2,i%2?leaf:light);
  if(['spike','plume'].includes(f)){for(let i=0;i<3;i++){const x=15+i*9,y=5+Math.abs(i-1)*6;line(24,39,x,y,ink);for(let k=0;k<6;k++)oval(x+(k%2?2:-2),y+k*2,2+(f==='plume'?1:0),2,petal)}}
  else if(['cloud','spray','globe','mound','fruit'].includes(f)){for(let i=0;i<9;i++){const x=8+rand()*31,y=13+rand()*12;line(24,38,x,y,leaf);oval(x,y,f==='cloud'?2:3,2,petal);rect(x-1,y-1,1,1,'#ffe8b6')}}
  else{line(24,40,24,16,ink,2);if(f==='daisy')flower(24,15,6);else if(f==='bulb'||f==='cup'){oval(24,17,7,5,petal);for(let i=0;i<3;i++)oval(19+i*5,14-i%2*2,2,5,petal)}else if(f==='spathe'){blade(24,23,26,7,6,petal);line(23,21,24,13,'#f6c34b',2)}else{flower(21,14,4);flower(29,20,3)}}
 }
 cache.set(key,canvas);return canvas;
}
export function icon(p,top=false,size=64){const c=document.createElement('canvas');c.width=c.height=48;c.style.width=size+'px';c.setAttribute('aria-label',p.n+(top?' overhead illustration':' side illustration'));c.setAttribute('role','img');c.getContext('2d').drawImage(sprite(p,top),0,0);return c}
export function landscape(canvas,plants,zone,season,top=false){
 const w=canvas.width=320,h=canvas.height=112,g=canvas.getContext('2d');g.imageSmoothingEnabled=false;
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const turf=['#a1b77c','#8dab68','#b1a16b','#acbbb0'][season];rect(0,0,w,h,'#bddcd4');rect(0,33,w,79,turf);
 for(let i=0;i<24;i++){let x=i*15,y=23+(i*17)%11;rect(x,y,18,14,'#77987a');rect(x+4,y-4,9,5,'#819e7c')}
 rect(0,40,w,3,'#d4bd86');for(let i=0;i<w;i+=16)rect(i,37,3,12,'#cfb785');
 // The property grows from a timber cottage to a glazed propagation house or wooded grounds.
 const glass=zone===3||zone===7;rect(7,28,48,29,glass?'#a3d6ce':'#efd8ab');
 for(let i=0;i<12;i++)rect(4+i*2,28-i,54-i*4,2,glass?'#4d796a':'#a2644a');
 rect(13,35,9,10,'#47665d');rect(33,36,10,21,'#785d46');if(glass)for(let x=7;x<55;x+=8)rect(x,28,2,29,'#548777');
 rect(0,74,w,6,'#d9c494');
 if(zone===0||zone===1){rect(10,55,9,3,'#835c41');rect(11,53,7,2,'#c47567');rect(43,51,9,3,'#748f4d');rect(45,54,6,4,'#ac7853')}
 if(zone===2||zone===4){for(let y=54;y<110;y+=15){rect(55,y,255,6,'#967750');rect(56,y+1,252,2,'#ab8c64')}}
 if(glass){for(let i=0;i<9;i++){rect(61+i*28,12,2,51,'#71958b');rect(60+i*28,13,3,1,'#d1ede1')}rect(55,13,256,2,'#739b8f');rect(55,61,256,3,'#789883')}
 if(zone===5||zone===6){for(let i=0;i<12;i++){let x=61+i*21,y=19+(i*7)%9;rect(x+4,y+6,3,13,'#79664e');rect(x,y,12,9,'#638363');rect(x+2,y-3,8,3,'#70916d')}}
 const offset=Math.max(0,plants.length-24);plants.slice(offset).forEach((p,i)=>{let x=57+(i%12)*21,y=30+Math.floor(i/12)*35;
 rect(x,y+26,20,4,'#806747');g.drawImage(sprite(p,top),x-3,y,28,28)});
 for(let i=0;i<55;i++){let x=(i*67)%318,y=82+(i*17)%29;rect(x,y,2,1,'#829465')}
}

// Render the three chosen specimens as one exhibit, in the order a judge sees them.
export function exhibit(canvas,picks,type){
 const g=canvas.getContext('2d'),w=canvas.width=240,h=canvas.height=94;g.imageSmoothingEnabled=false;
 const rect=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)};
 rect(0,0,w,h,type===0?'#ecdac1':'#c8dfbc');
 if(type===0){
  rect(0,67,w,27,'#a57856');for(let x=0;x<w;x+=31)rect(x,70,20,1,'#bc936a');
  [[101,0,44],[78,20,43],[119,25,40]].forEach(([x,y,s],i)=>g.drawImage(sprite(picks[i]),x,y,s,s));
  rect(105,57,29,4,'#577e76');rect(108,61,23,14,'#86aaa1');rect(111,75,17,4,'#638980');
 }else{
  rect(8,7,224,80,'#80945d');rect(12,11,216,72,'#a79367');
  for(let y=18;y<83;y+=9)for(let x=16;x<225;x+=11)rect(x+y%3,y,2,1,'#b5a57c');
  [[97,6,58],[60,32,46],[150,49,32]].forEach(([x,y,s],i)=>g.drawImage(sprite(picks[i],true),x,y,s,s));
  rect(0,83,w,9,'#c8b899');for(let x=0;x<w;x+=13)rect(x,84,1,7,'#aa997c');
 }
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Exhibit with '+picks.map(p=>p.n).join(', '));
}
