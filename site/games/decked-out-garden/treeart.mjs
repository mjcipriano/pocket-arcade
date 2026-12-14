// Botanical plates for the two forest sets, drawn as SVG from a table of identification traits.
// Each plate shows the features foresters use: habit silhouette (left), a large leaf or needle
// spray (centre), the fruit or cone (inset) and a bark strip (right edge).
// Trait line: habit | evergreen(1/0) | foliage | arrangement (o opposite, a alternate, - n/a) | fruit | bark | accent
// A '-' means the feature is drawn in a neutral way because the trait was not certain enough to assert.
export const traits={
// ---- Eastern Woodland ----
T1:'multi|0|s:la:bt|a|bur:1|-|',T2:'oval|0|s:el:S:par|a|bur:2|sm|gold',T3:'vase|0|s:ov:d|a|disc|fu|gold',T4:'pyr|1|s:el:y|a|drupe:red:c|sm|',
T5:'round|0|s:ov:d|a|bract3|mu|orange',T6:'open|0|pal:syc|a|ball:s|mo|',T7:'oval|0|pin:7:la:e|o|keys|di|gold',T9:'oval|0|s:he:S|a|bract|fu|',
T78:'round|0|s:he:S|a|bractfl|fu|',T10:'oval|0|s:ov:d|a|catkin|le|gold',T11:'oval|0|s:la:s|a|drupe:black:r|sc|',T12:'open|0|pin:11:el:e|a|pod:s|fu|',
T13:'round|0|oak:black|a|acorn:3:f|bk|',T14:'round|0|pin:17:la:s|a|nut:w|di|',T15:'open|0|s:li:s|a|catkin|fu|',T17:'round|0|oak:jack|a|acorn:3:s|bk|',
T18:'round|0|s:la:b:blue|a|acorn:1:s|bk|',T19:'open|0|pin:5:ov:C|o|sam2:n|fu|',T20:'round|0|palc:5|o|nut:b|-|',T21:'round|0|s:he:e|o|pod:b|-|',
T22:'oval|0|oak:pagoda|a|acorn:2:s|sc|',T23:'round|0|s:ob:c|a|acorn:3:s:l|fu|',T24:'wide|0|bip:t|a|drupe:yellow:c|-|',T25:'oval|0|s:el:e|a|cuke|sc|',
T26:'open|0|s:de:C|a|cotton|fu|gold',T28:'oval|0|s:ov:d|a|hops|st|',T30:'col|1|sca:c|-|jber|fi|',T33:'multi|0|s:ob:s|a|conelet|sm|',
T34:'open|0|bip:h|a|pod:t|th|gold',T35:'round|0|s:el:e:narrow|a|acorn:1:s|-|',T36:'col|1|sca:f|-|cone:1:r|-|',T37:'wide|1|s:el:r|a|acorn:2:s:l|bk|',
T38:'pineT|1|pine:3:3|-|cone:3:ps|pl|',T39:'pineT|1|pine:3:4|-|cone:4:ps|pl|',T40:'wide|0|bip|a|fl:puff|sm|',T41:'oval|0|pin:9:ov:s|a|nut:h4|di|gold',
T42:'round|0|mitten:s|a|agg:purple|-|',T44:'round|0|oak:overcup|a|acorn:4:s|lg|',T45:'round|0|s:he:e|o|caps|sm|',T46:'oval|0|pin:13:la:s|a|nut:ht|-|',
T47:'oval|0|s:ov:e|a|pers|bk|',T48:'oval|0|pin:5:la:s|a|nut:hp|di|gold',T49:'pineS|1|pine:3:2|-|cone:2:p|pl|',T50:'pineS|1|pine:3:3|-|cone:2:rc|pl|',
T51:'cyp|0|awl:up|-|cone:1:r|fi|orange',T52:'round|0|oak:post|a|acorn:2:s|fu|',T55:'oval|0|mitten|a|drupe:blue:st|fu|orange',T56:'round|0|s:la:bt|a|acorn:3:g|fu|',
T57:'round|0|oak:scarlet|a|acorn:3:s|-|red',T58:'pineT|1|pine:23:2|-|cone:1:p|plp|',T59:'vase|0|pal:silver|o|sam2:m|lg|',T60:'pineT|1|pine:23:3|-|cone:3:p|pl|',
T61:'oval|0|s:la:s|a|fl:urn|fu|red',T63:'round|0|oak:falcata|a|acorn:1:s|fu|',T64:'pineT|1|pine:2:2:soft|-|cone:1|fu|',T66:'round|0|s:la:e:3v|a|drupe:orange:s|wa|',
T67:'multi|0|pin:15:la:s|a|drupe:red:u|sm|red',T68:'multi|0|s:el:e:pale|a|fl:mag|sm|',T70:'pineI|1|pine:2:1|-|cone:2:Ps|pl|',T71:'open|0|oak:turkey|a|acorn:2:s|bk|red',
T72:'pineI|1|pine:2:1:t|-|cone:1:ps|sc:#a0623c|',T73:'round|0|s:sp:e|a|acorn:2:s|-|',T75:'oval|0|s:li:b|a|acorn:1:s|-|',T76:'oval|0|s:la:d|aw|disc:o|fu|',
T77:'multi|1|s:el:c:small|a|drupe:red:c|sm|',W01:'oval|0|s:ov:d|a|conelet|sm|',W02:'oval|0|s:ov:C|a|cotton|as|gold',W03:'oval|0|s:ro:s|a|cotton|as:#e9ead6|gold',
W04:'multi|0|s:ov:d|a|catkin|wh|gold',W05:'vase|0|s:ov:d|a|disc|fu|',W06:'spire|1|flat:1:2p|-|cone:2:u|bl|',W07:'pyr|1|flat:2:a|-|cone:2:bh|fu:#7a5238|',
W08:'droop|1|flat:1:2u|-|cone:1:th|sc:#7b5a45|',W09:'oval|0|pin:7:la:s|a|nut:h4|-|gold',W10:'pole|1|pine:2:1:t|-|cone:1:pcs|sc|',W11:'pineT|1|pine:3:3|-|cone:3:ps|or|',
W12:'pineT|1|pine:2:2|-|cone:1|pl:#a4563f|',W13:'pyr|1|sca:f|-|cone:1:eu|fi|',W14:'pyr|1|spr:g|-|cone:1:h|sc:#7a4b3a|',W15:'pyr|1|spr:b:flat|-|cone:2:th|sc:#6b5a66|',
W16:'pyr|1|spr:b|-|cone:1:nh|sc:#857a6c|',W17:'open|0|pal:syc|a|ball:s:3|mo|',GX10:'oval|0|s:ov:d|a|catkin:up|ye|gold',GX16:'round|0|s:ov:s:3v|a|drupe:purple:s|wr|',
GX20:'pyr|0|lar|-|cone:1:u|sc|gold',
// ---- Western Forest ----
OR1:'round|0|pal:bigleaf|o|sam2:n|fu|gold',OR2:'oval|0|s:ov:c:pale|a|cotton|fu|gold',OR4:'fern|0|frond:tri|-|-|-|',OR5:'round|0|oak:kellogg|a|acorn:3:s:l|bk|gold',
OR6:'multi|0|s:ro:d|a|beak|sm|',OR7:'wide|1|s:el:y:goldy|a|acorn:1:y|lg|',OR8:'oval|0|s:el:s:par|a|drupe:black:c|sm|',OR9:'multi|1|s:ov:s:3v|-|fl:mix|-|',
OR11:'low|1|pin:13:ov:y|a|drupe:blue:r|-|',OR12:'multi|0|pin:7:la:s|o|drupe:mix:c|-|',OR13:'spire|1|spr:b|-|cone:1:th|sc:#7c5a62|',OR15:'cane|1|palc:5:cut|a|agg:black|-|',
OR16:'multi|1|s:ov:s:small|a|drupe:black:c|-|',OR17:'giant|1|awl|-|cone:2:e|fi|',OR18:'oval|1|s:la:e:gold|a|bur:1|fu|',OR19:'round|0|s:ob:s|at|pome:mix|sc|',
OR20:'cane|1|palc:5:s|a|agg:black|-|',OR21:'col|1|sca:f|-|cone:1:d|fi|',OR22:'pineT|1|pine:3:3|-|cone:4:ih|or|',OR23:'pineI|1|pine:3:2|-|cone:3:kcs|sc|',
OR25:'multi|1|s:ov:e:small|a|fl:urn|rd|',OR26:'spire|1|flat:1:a:blue|-|cone:2:nh|fu:#6e4a3c|',OR27:'multi|0|s:el:e:small|a|feather|-|',OR28:'multi|0|pal:nine|a|fl:white|st|',
OR29:'pyr|1|flat:1:c:blue|-|cone:4:ub|bl|',OR30:'multi|0|s:ov:C|a|fl:plume|-|',OR31:'oval|0|pin:7:ov:e|o|keys|di|',OR32:'multi|0|s:ov:s|a|pome:yellow|sc|',
OR33:'round|1|s:la:e|a|drupe:olive:s|-|',OR34:'round|0|oak:garry|a|acorn:2:s:l|lg|',OR35:'oval|0|s:el:e:arc|o|fl:dog|sm|',OR36:'open|1|s:el:e|a|drupe:orange:c|rd|',
OR37:'spire|1|flat:1:2pf:silver|-|cone:3:u|bl|',OR38:'open|1|flat:1:2|-|aril|sc:#8a4a52|',OR40:'droop|1|sca:f:fine|-|cone:1:r|fi:#8a7a68|',OR43:'multi|0|s:el:e:small|a|drupe:red:s|gn|',
OR44:'tall|1|flat:1:2|-|cone:1:e|fi|',OR45:'multi|1|s:el:e|a|fl:truss|-|',OR46:'low|1|s:ov:s|a|fl:urn|-|',OR47:'multi|0|tri:d|a|agg:orange|st:#b08a4a|',
OR48:'broom|0|tri:tiny|a|fl:pea|gn|',OR49:'pineT|1|pine:5:2|-|cone:5:h|fu:#7a5238|',OR50:'fern|1|frond:sword|-|-|-|',OR52:'oval|1|s:el:e:par|a|acorn:1:b|fu|',
OR53:'multi|0|pal:thimble|a|agg:red|-|',OR54:'multi|0|pal:vine|o|sam2:w|sm|red',OR56:'pole|0|lar|-|cone:1:ub|or|gold',OR57:'open|1|sca:c|-|jber|fi|',
OR59:'pineT|1|pine:5:2:slender|-|cone:3:nh|bk:#5b5650|',OR61:'pyr|1|flat:2:2u|-|cone:2:u|bl|',OR62:'multi|0|s:la:e|a|catkin|-|',WA1:'open|1|pine:5:1|-|cone:1:ruc:purple|sm:#cfcabb|',
WA2:'open|0|lar|-|cone:1:ub|sc|gold',WA3:'spire|1|flat:1:c:blue|-|cone:2:u|bl|',WA4:'weep|1|sca:d|-|cone:1:r|st:#9a9488|',WA5:'pyr|1|sca:c:fine|-|jber|fi|',
WA6:'oval|0|s:ov:d|a|catkin|wh|gold',WA7:'round|0|s:ov:e:net|a|drupe:orange:s|wa|'
};
export const hasTree=id=>Object.hasOwn(traits,id);
const west=id=>/^(OR|WA)/.test(id);
const hash=str=>Array.from(String(str)).reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619)>>>0,2166136261);
const f=n=>Math.round(n*10)/10;
const INK='#3a3826',LEAF='#6c9a4f',DARK='#3f6f4e',FALL={gold:'#d9a531',red:'#b8402c',orange:'#d0762a',purple:'#7c4a86'};
// ---------- foliage ----------
const shapes={ov:[.30,.38,.8],el:[.235,.5,.8],ob:[.27,.64,.7],la:[.15,.4,.85],li:[.075,.45,.8],he:[.42,.3,.75],ro:[.43,.47,.5],de:[.42,.14,.9],sp:[.21,.8,.55],jk:[.43,.8,.4]};
const saw=x=>x-Math.floor(x);
function edge(m,t){return m==='s'?.018*saw(t*24):m==='d'?.032*saw(t*8)+.013*saw(t*24):m==='c'?.026*Math.abs(Math.sin(t*Math.PI*10)):m==='C'?.05*Math.pow(Math.abs(Math.sin(t*Math.PI*6)),.6):m==='y'?.085*Math.pow(Math.abs(Math.sin(t*Math.PI*4.5)),7)-.02:m==='bt'?.03*saw(t*11):m==='S'?.034*saw(t*13):0}
// A simple leaf as a path in a 100x100 box, tip up, petiole at the bottom.
function blade(shape,m,o={}){
 let [W,p,e]=shapes[shape]||shapes.el;if(o.narrow)W*=.72;const k=Math.log(.5)/Math.log(p),heart=shape==='he',R=[],L=[],N=o.n||64;
 for(let i=0;i<=N;i++){const t=i/N,u=heart?t*.87+.13:shape==='de'?t*.93+.07:t,w=W*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(u,k))),e)*(1+(t>.04&&t<.97?edge(m,t)/W:0))+(t>.05&&t<.96?edge(m,t)*.5:0),y=92-88*t+(heart?9*Math.exp(-t*13):0);
  R.push([50+w*100,y]);L.push([50-w*100,y])}
 const d='M50 '+(heart?86:92)+' '+R.map(q=>'L'+f(q[0])+' '+f(q[1])).join(' ')+' '+L.reverse().map(q=>'L'+f(q[0])+' '+f(q[1])).join(' ')+'Z';
 return {d,W,p,k,e,heart}}
function veins(b,kind){
 const out=['M50 99V5'],n=kind==='par'?11:kind==='net'?7:6,w=t=>b.W*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(b.heart?t*.87+.13:t,b.k))),b.e)*100;
 if(kind==='3v'){out.push('M50 90Q62 70 '+f(50+w(.5)*.8)+' 46','M50 90Q38 70 '+f(50-w(.5)*.8)+' 46')}
 for(let i=1;i<=n;i++){const t=i/(n+1.4)+.04,y=92-88*t,x=w(t)*.86,rise=kind==='arc'?20+t*10:kind==='par'?9:11;
  out.push('M50 '+f(y)+'Q'+f(50+x*.6)+' '+f(y-rise*.3)+' '+f(50+x)+' '+f(y-rise),'M50 '+f(y)+'Q'+f(50-x*.6)+' '+f(y-rise*.3)+' '+f(50-x)+' '+f(y-rise))}
 return out.join('')}
function leafSvg(d,vein,fill,o={}){return '<path d="'+d+'" fill="'+fill+'" stroke="'+INK+'" stroke-width="1.7" stroke-linejoin="round"/><path d="'+d+'" fill="url(#sh)"/><path d="'+d+'" fill="none" stroke="#fffbe6" stroke-width=".7" opacity=".5" transform="translate(1.4 1.2)" clip-path="inset(0 50% 0 0)"/>'+(o.pale?'<path d="'+d+'" fill="#eef2e2" opacity=".55" clip-path="inset(0 0 0 50%)"/>':'')+(o.gold?'<path d="'+d+'" fill="#d9b24a" opacity=".5" clip-path="inset(0 0 0 50%)"/>':'')+'<path d="'+vein+'" fill="none" stroke="'+INK+'" stroke-width=".9" opacity=".55" stroke-linecap="round"/>'}
// Pinnately lobed leaves (oaks) as a half-width profile sampled along the midrib.
const oaks={
 black:{n:3,depth:.55,sharp:1.3,W:.37,p:.52,teeth:1,bristle:1},scarlet:{n:3,depth:.84,sharp:2.3,W:.4,p:.5,teeth:1,bristle:1},kellogg:{n:3,depth:.72,sharp:1.6,W:.4,p:.5,teeth:1,bristle:1},
 turkey:{n:2,depth:.86,sharp:2.6,W:.44,p:.58,bristle:1,sweep:.5,term:.42},falcata:{n:1,depth:.8,sharp:2,W:.36,p:.3,bristle:1,zone:[.16,.5],term:.5,bell:1,sweep:.45},
 pagoda:{n:4,depth:.42,sharp:1.2,W:.33,p:.36,bristle:1,sweep:.1},jack:{n:1,depth:.3,sharp:1,W:.43,p:.8,bristle:1,zone:[.62,.86],term:.14,blunt:1,sweep:.05},
 garry:{n:3,depth:.72,round:1,W:.35,p:.6},overcup:{n:3,depth:.8,round:1,W:.36,p:.7,square:1},post:{n:2,depth:.62,round:1,W:.44,p:.66,square:1,zone:[.12,.8],term:.2}
};
function oakLeaf(kind){
 const o=oaks[kind],z=o.zone||[.08,1-(o.term||.2)],k=Math.log(.5)/Math.log(o.p),R=[],L=[],tips=[];
 for(let i=0;i<=120;i++){const t=i/120,env=o.W*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(t,k))),.6);let w,lift=0;
  if(t<z[0])w=env*(o.bell?Math.sin(t/z[0]*Math.PI/2)*.55:.38*t/z[0])+ .012;
  else if(t<=z[1]){const ph=saw((t-z[0])/(z[1]-z[0])*o.n*.9999),tri=1-Math.abs(2*ph-1),s=o.round?Math.pow(Math.sin(Math.PI*ph),o.square?.28:.5):Math.pow(tri,o.sharp)+(o.teeth?.1*Math.max(0,Math.sin(ph*Math.PI*5))*tri:0),floor=env*(1-o.depth);
   w=floor+(env-floor)*s;lift=(o.sweep??.28)*(w-floor);if(!o.round&&Math.abs(ph-.5)<.5/120*o.n/(z[1]-z[0])+.004)tips.push([w,t,lift])}
  else{const u=(t-z[1])/(1-z[1]),base=o.W*(o.blunt?.95:o.round?.5:.34)*(o.bell?.55:1);w=base*(o.round||o.blunt?Math.pow(Math.cos(u*Math.PI/2),.55):Math.pow(1-u,.8))*(o.teeth&&u<.7?1+.25*Math.max(0,Math.sin(u*Math.PI*3)):1)}
  const y=92-88*t-lift*100;R.push([50+w*100,y]);L.push([50-w*100,y])}
 const d='M50 92 '+R.map(q=>'L'+f(q[0])+' '+f(q[1])).join(' ')+' '+L.reverse().map(q=>'L'+f(q[0])+' '+f(q[1])).join(' ')+'Z';
 let bristles='';if(o.bristle){for(const [w,t,lift] of tips){const y=92-88*t-lift*100;bristles+='M'+f(50+w*100)+' '+f(y)+'l5 -3M'+f(50-w*100)+' '+f(y)+'l-5 -3'}bristles+='M50 4v-4'+(o.blunt?'M'+f(50+o.W*62)+' 8l4 -4M'+f(50-o.W*62)+' 8l-4 -4':'')}
 const marks=o.round?Array.from({length:o.n},(_,i)=>{const t=z[0]+(i+.5)/o.n*(z[1]-z[0]);return [o.W*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(t,k))),.6),t,(o.sweep??.28)*o.W*.6]}):tips;
 const vein='M50 99V6'+marks.map(([w,t,lift])=>{const y=92-88*t-lift*100;return 'M50 '+f(y+12)+'L'+f(50+w*82)+' '+f(y+1)+'M50 '+f(y+12)+'L'+f(50-w*82)+' '+f(y+1)}).join('');
 return {d,vein,bristles}}
// Palmately lobed leaves as a polar outline around the petiole junction.
const palms={
 bigleaf:{a:[-100,-50,0,50,100],l:[.72,.95,1,.95,.72],w:25,floor:.2,sharp:.8,teeth:.05},silver:{a:[-95,-48,0,48,95],l:[.6,.9,1,.9,.6],w:20,floor:.2,sharp:1.5,teeth:.12},
 vine:{a:[-126,-94,-62,-31,0,31,62,94,126],l:[.8,.88,.94,.98,1,.98,.94,.88,.8],w:20,floor:.66,sharp:1.2,teeth:.06,size:.8},syc:{a:[-88,-44,0,44,88],l:[.72,.9,1,.9,.72],w:36,floor:.66,sharp:1.1,teeth:.09},
 thimble:{a:[-92,-46,0,46,92],l:[.74,.92,1,.92,.74],w:34,floor:.7,sharp:1,teeth:.05,fine:1},nine:{a:[-58,0,58],l:[.8,1,.8],w:40,floor:.7,sharp:.9,teeth:.07,size:.8},
 fatsia:{a:[-128,-96,-64,-32,0,32,64,96,128],l:[.74,.86,.94,.98,1,.98,.94,.86,.74],w:17,floor:.3,sharp:.9,teeth:.05},
 tri:{a:[-42,0,42],l:[.82,1,.82],w:30,floor:.42,sharp:.55,teeth:0},mit:{a:[0,50],l:[1,.72],w:32,floor:.44,sharp:.55,teeth:0}
};
function palmLeaf(kind,toothed=false){
 const o=palms[kind],S=62*(o.size||1),pts=[];
 for(let i=0;i<=180;i++){const th=-178+i*356/180;let r=0;o.a.forEach((a,j)=>{const x=Math.abs(th-a)/o.w;if(x<1)r=Math.max(r,o.floor+(o.l[j]-o.floor)*Math.pow(1-x,o.sharp))});
  const span=o.a.at(-1);if(Math.abs(th)>span)r=Math.max(r*.9,o.floor*Math.max(.12,1-(Math.abs(th)-span)/(178-span)));else r=Math.max(r,o.floor);
  r*=1+((o.teeth||toothed)?(o.teeth||.05)*saw(i/(o.fine?2:4.5)):0);const q=th*Math.PI/180;pts.push([50+S*r*Math.sin(q),68-S*r*Math.cos(q)])}
 const d='M50 68 '+pts.map(q=>'L'+f(q[0])+' '+f(q[1])).join(' ')+'Z',vein='M50 100V68'+o.a.map((a,j)=>{const q=a*Math.PI/180;return 'M50 68L'+f(50+S*o.l[j]*.9*Math.sin(q))+' '+f(68-S*o.l[j]*.9*Math.cos(q))}).join('');
 return {d,vein}}
const place=(inner,x,y,rot,s)=>'<g transform="translate('+f(x)+' '+f(y)+') rotate('+f(rot)+') scale('+f(s*100)/100+') translate(-50 -100)">'+inner+'</g>';
function compound(n,shape,m,fill,o={}){
 const b=blade(shape,m,{n:n>9?16:26}),leaf=leafSvg(b.d,'M50 99V8',fill),pairs=Math.floor((n-1)/2),s=(pairs>8?.17:pairs>5?.2:pairs>3?.25:pairs>2?.33:.42)*(shape==='ro'?.8:1);let out='<path d="M50 100V'+f(100*s*1.08+3)+'" stroke="'+INK+'" stroke-width="1.6" fill="none"/>';
 for(let i=0;i<pairs;i++){const top=100*s*1.08+8,y=88-i*((88-top)/Math.max(1,pairs));out+=place(leaf,50,y,shape==='ro'?70:62,s)+place(leaf,50,y,shape==='ro'?-70:-62,s)}
 if(n%2)out+=place(leaf,50,100*s*1.08+3,0,s*1.08);return out}
function bipinnate(fill,toothed){if(toothed===true){}let out='<path d="M50 100V8" stroke="'+INK+'" stroke-width="1.5" fill="none"/>';
 if(toothed===true){const b=blade('la','s',{n:14}),leaf=leafSvg(b.d,'M50 99V8',fill);for(let i=0;i<4;i++){const y=90-i*22;for(const sgn of [1,-1]){const a=sgn*58,q=a*Math.PI/180;out+='<path d="M50 '+y+'L'+f(50+38*Math.sin(q))+' '+f(y-38*Math.cos(q))+'" stroke="'+INK+'" stroke-width="1" fill="none"/>';
   for(let j=1;j<=3;j++){const u=j/3.2,x=50+38*u*Math.sin(q),yy=y-38*u*Math.cos(q);out+=place(leaf,x,yy,a+(j<3?56:0),.2)+(j<3?place(leaf,x,yy,a-56,.2):'')}}}
  return out+place(leaf,50,10,0,.22)}
 if(toothed==='h'){for(let i=0;i<4;i++){const y=88-i*21;for(const sgn of [1,-1]){const x2=50+sgn*42,y2=y-16;out+='<path d="M50 '+y+'L'+x2+' '+y2+'" stroke="'+INK+'" stroke-width="1" fill="none"/>';for(let j=1;j<=6;j++){const u=j/6.4,x=50+sgn*42*u,yy=y-16*u;for(const up of [1,-1])out+='<ellipse cx="'+f(x+sgn*up*1.6)+'" cy="'+f(yy-up*4.4)+'" rx="2.3" ry="3.9" fill="'+fill+'" stroke="'+INK+'" stroke-width=".5" transform="rotate('+(sgn*24)+' '+f(x)+' '+f(yy)+')"/>'}}}return out}
 for(let i=0;i<5;i++){const y=86-i*16;for(const sgn of [1,-1]){const x2=50+sgn*40,y2=y-14;out+='<path d="M50 '+y+'L'+x2+' '+y2+'" stroke="'+INK+'" stroke-width="1" fill="none"/>';
  for(let j=1;j<=9;j++){const u=j/9.6,x=50+sgn*40*u,yy=y-14*u;out+='<ellipse cx="'+f(x+sgn*1)+'" cy="'+f(yy-2.6)+'" rx="1.5" ry="2.6" fill="'+fill+'" stroke="'+INK+'" stroke-width=".5" transform="rotate('+(sgn*18)+' '+f(x)+' '+f(yy)+')"/><ellipse cx="'+f(x)+'" cy="'+f(yy+2.6)+'" rx="1.5" ry="2.6" fill="'+fill+'" stroke="'+INK+'" stroke-width=".5" transform="rotate('+(sgn*18)+' '+f(x)+' '+f(yy)+')"/>'}}}
 return out}
function needles(spec,col){
 const [type,a,b,c]=spec;let out='';const line=(d,w,color=col)=>'<path d="'+d+'" stroke="'+color+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
 if(type==='pine'){const len=[46,62,80,95][(+b||2)-1],groups=a==='23'?[[2,32],[3,68]]:[[+a,50]];
  for(let i=0;i<9;i++){const q=(i-4)*17*Math.PI/180,l=len*.8;out+='<path d="M50 96L'+f(50+l*Math.sin(q))+' '+f(96-l*Math.cos(q)*.95)+'" stroke="'+col+'" stroke-width="1.4" opacity=".22" stroke-linecap="round"/>'}
  for(const [n,x] of groups){for(let i=0;i<n;i++){const ang=(i-(n-1)/2)*(c==='t'?16:c==='slender'?8:11),q=ang*Math.PI/180,x2=x+len*Math.sin(q),y2=92-len*Math.cos(q),bend=c==='t'?10*(i%2?1:-1):c==='soft'?6:2;
   out+=line('M'+x+' 92Q'+f((x+x2)/2+bend)+' '+f((92+y2)/2)+' '+f(x2)+' '+f(y2),c==='slender'||c==='soft'?2.6:3.8)}
   out+='<rect x="'+(x-4)+'" y="88" width="8" height="11" rx="2.4" fill="#7a5a3a" stroke="'+INK+'" stroke-width=".8"/>'}
  return out}
 const twig='<path d="M50 100V7" stroke="#7a5a3a" stroke-width="3" stroke-linecap="round" fill="none"/>';
 if(type==='flat'){const L=[15,22,30][(+a||1)-1],fl=b||'',pale='#dfe9dc';out=twig;
  for(let i=0;i<17;i++){const y=95-i*5.2,len=fl.includes('u')&&i%2?L*.55:L;for(const sgn of [1,-1]){
   if(fl.includes('a')){const ang=(sgn*(35+(i%3)*28))*Math.PI/180;out+=line('M50 '+f(y)+'L'+f(50+len*.8*Math.sin(ang))+' '+f(y-len*.8*Math.cos(ang)),2.4)}
   else if(fl.includes('c')){out+=line('M50 '+f(y)+'Q'+f(50+sgn*len*.75)+' '+f(y-1)+' '+f(50+sgn*len*.72)+' '+f(y-len*.8),2.4)}
   else{if(fl.includes('f')&&i%2)out+=line('M50 '+f(y)+'L'+f(50+sgn*4)+' '+f(y-len*.8),2.2);out+=line('M50 '+f(y)+'L'+f(50+sgn*len)+' '+f(y-len*.28),3.2);if(fl.includes('p')&&sgn>0)out+=line('M'+f(50+len*.15)+' '+f(y-len*.04)+'L'+f(50+len*.92)+' '+f(y-len*.26),1.1,pale)}}}
  return out+'<circle cx="50" cy="6" r="2.6" fill="#8a6a44" stroke="'+INK+'" stroke-width=".7"/>'}
 if(type==='spr'){out=twig;for(let i=0;i<16;i++){const y=95-i*5.6;for(const ang of [48,-48,112,-112,80,-80].slice(0,b==='flat'?4:6)){const q=ang*Math.PI/180,len=ang>90||ang<-90?9:15;out+=line('M50 '+f(y)+'L'+f(50+len*Math.sin(q))+' '+f(y-len*Math.cos(q)),1.5)}out+='<circle cx="50" cy="'+f(y)+'" r="1" fill="#5a4630"/>'}return out}
 if(type==='lar'){out='<path d="M50 100V10" stroke="#8a6a44" stroke-width="2.6" stroke-linecap="round" fill="none"/>';[[50,84,1],[50,62,-1],[50,40,1],[50,20,-1]].forEach(([x,y,s])=>{const cx=x+s*9,cy=y-5;out+='<path d="M'+x+' '+y+'L'+cx+' '+cy+'" stroke="#7a5a3a" stroke-width="3.4" stroke-linecap="round"/>';
   for(let k=0;k<14;k++){const q=(k/14*300-150+s*30)*Math.PI/180;out+=line('M'+cx+' '+cy+'L'+f(cx+17*Math.sin(q))+' '+f(cy-17*Math.cos(q)),1.3)}});return out}
 if(type==='sca'){const droop=a==='d',cord=a==='c',fine=b==='fine',w=cord?(fine?2.4:3.2):fine?2.6:3.6,seg=[];
  const L=(x,y,x2,y2)=>seg.push('M'+f(x)+' '+f(y)+'L'+f(x2)+' '+f(y2));
  if(droop){seg.push('M14 34Q50 2 88 30');for(let i=0;i<7;i++){const x=20+i*10.5,y=30-Math.sin(i/6*Math.PI)*14,len=44-(i%2)*10;L(x,y,x-2,y+len);for(let j=1;j<4;j++){const yy=y+len*j/4;L(x-1,yy,x-1+(j%2?6:-6),yy+7)}}}
  else{const n=cord?5:7,top=cord?20:14;L(50,98,50,top);for(let i=0;i<n;i++){const y=88-i*(88-top-8)/n,side=i%2?1:-1,len=(cord?26:34)*(1-i/(n+2.5)),ang=(cord?32:52)*Math.PI/180,x2=50+side*len*Math.sin(ang),y2=y-len*Math.cos(ang);L(50,y,x2,y2);
    for(let j=1;j<=(cord?3:2);j++){const u=j/(cord?3.4:2.6),bx=50+(x2-50)*u,by=y+(y2-y)*u,l2=len*(cord?.42:.38),a2=(cord?(j%2?10:60):(j%2?12:92))*Math.PI/180;L(bx,by,bx+side*l2*Math.sin(a2),by-l2*Math.cos(a2))}
    if(cord){const y3=y-6,len3=len*.8;L(50,y3,50-side*len3*Math.sin(ang),y3-len3*Math.cos(ang))}}}
  const d=seg.join('');return line(d,w)+'<path d="'+d+'" stroke="'+INK+'" stroke-width="'+(w*.42)+'" stroke-dasharray=".6 '+(fine?2:2.6)+'" fill="none" opacity=".55"/>'}
 if(type==='awl'){if(a==='up'){for(let k=0;k<5;k++){const x=30+k*10,h=70+((k*37)%20);out+=line('M'+x+' 98Q'+(x+3)+' '+(98-h/2)+' '+x+' '+(98-h),1.6,'#8a6a44');for(let j=0;j<12;j++){const y=96-j*h/12.5;out+=line('M'+x+' '+f(y)+'l'+(j%2?3:-3)+' -6',1.5)}}return out}
  const seg=[];const br=(x,y,ang,len,depth)=>{const q=ang*Math.PI/180,x2=x+len*Math.sin(q),y2=y-len*Math.cos(q);seg.push([x,y,x2,y2]);if(depth>0)for(const t of [-34,30])br(x+(x2-x)*.45,y+(y2-y)*.45,ang+t,len*.62,depth-1)};br(50,98,0,82,2);
  for(const [x,y,x2,y2] of seg){out+=line('M'+f(x)+' '+f(y)+'L'+f(x2)+' '+f(y2),3.4);const n=Math.round(Math.hypot(x2-x,y2-y)/5);for(let j=1;j<n;j++){const u=j/n,px=x+(x2-x)*u,py=y+(y2-y)*u,nx=(y2-y),ny=-(x2-x),m=Math.hypot(nx,ny)||1,s=j%2?1:-1;out+=line('M'+f(px)+' '+f(py)+'l'+f(s*nx/m*4-(x-x2)/m*3)+' '+f(s*ny/m*4-(y-y2)/m*3),1.4)}}return out}
 return out}
function frond(kind,col){let out='';
 if(kind==='tri'){out='<path d="M50 100V6" stroke="'+INK+'" stroke-width="1.6" fill="none"/>';for(let i=0;i<8;i++){const y=84-i*10,len=44-i*5;for(const s of [1,-1]){out+='<path d="M50 '+y+'L'+(50+s*len)+' '+(y-10)+'" stroke="'+INK+'" stroke-width="1" fill="none"/>';for(let j=1;j<=Math.max(2,6-(i>>1));j++){const u=j/7,x=50+s*len*u,yy=y-10*u,h=(1-u)*9+3;out+='<path d="M'+f(x)+' '+f(yy)+'l'+f(s*2.5)+' '+f(-h)+'l'+f(s*2.5)+' '+f(h*.9)+'M'+f(x)+' '+f(yy)+'l'+f(s*1)+' '+f(h*.8)+'l'+f(s*3)+' '+f(-h*.7)+'" fill="'+col+'" stroke="'+col+'" stroke-width="1.6" stroke-linejoin="round"/>'}}}return out}
 out='<path d="M50 100V4" stroke="'+INK+'" stroke-width="1.8" fill="none"/>';for(let i=0;i<19;i++){const y=92-i*4.7,len=(i<3?12+i*4:26-Math.max(0,i-9)*2.2);for(const s of [1,-1])out+='<path d="M50 '+f(y)+'l'+f(s*3)+' -4.2l'+f(s*2.4)+' 3l'+f(s*(len-6))+' -3.4l'+f(s*-(len-8))+' 5.4Z" fill="'+col+'" stroke="'+INK+'" stroke-width=".6" stroke-linejoin="round"/>'}return out}
function foliage(spec,col,ever){
 const p=spec.split(':'),t=p[0],fill=p.includes('blue')?'#7fa3a0':col;
 if(t==='s'){const o={narrow:p.includes('narrow')},b=blade(p[1],p[2],o),small=p.includes('small'),v=veins(b,p.includes('par')?'par':p.includes('3v')?'3v':p.includes('arc')?'arc':p.includes('net')?'net':''),leaf=leafSvg(b.d,v,fill,{pale:p.includes('pale'),gold:p.includes('gold')||p.includes('goldy')})+(p[2]==='b'||p[2]==='bt'?'<path d="M50 4v-4" stroke="'+INK+'" stroke-width="1"/>':'')+(p[2]==='r'?'<path d="'+b.d+'" fill="none" stroke="'+INK+'" stroke-width="3" opacity=".35"/>':'');
  return small?place(leaf,50,100,0,.5)+place(leaf,50,74,48,.46)+place(leaf,50,60,-48,.46)+place(leaf,50,48,40,.42)+'<path d="M50 100V46" stroke="#7a5a3a" stroke-width="1.6"/>':leaf}
 if(t==='oak'&&p[1]==='jack'){const d='M50 94C47 74 33 58 22 38C14 24 20 9 31 9C37 9 40 14 44 10C47 5 53 5 56 10C60 14 63 9 69 9C80 9 86 24 78 38C67 58 53 74 50 94Z';return leafSvg(d,'M50 99V8M50 70L30 22M50 70L70 22M50 52L24 34M50 52L76 34',fill)+'<path d="M27 9l-3 -5M50 6v-6M73 9l3 -5" stroke="'+INK+'" stroke-width="1.2" fill="none" stroke-linecap="round"/>'}
 if(t==='oak'){const o=oakLeaf(p[1]);return leafSvg(o.d,o.vein,fill)+'<path d="'+o.bristles+'" stroke="'+INK+'" stroke-width="1" fill="none" stroke-linecap="round"/>'}
 if(t==='pal'){const o=palmLeaf(p[1]);return leafSvg(o.d,o.vein,fill)}
 if(t==='mitten'){const a=palmLeaf('mit',p[1]==='s'),b3=palmLeaf('tri',p[1]==='s'),c=blade(p[1]==='s'?'he':'el',p[1]==='s'?'s':'e');return place(leafSvg(a.d,a.vein,fill),40,100,-14,.66)+place(leafSvg(b3.d,b3.vein,fill),76,96,16,.52)+place(leafSvg(c.d,'M50 99V6',fill),18,60,-24,.4)}
 if(t==='pin')return compound(+p[1],p[2],p[3],fill);
 if(t==='bip')return bipinnate(fill,p[1]==='t'?true:p[1]==='h'?'h':false);
 if(t==='palc'){const n=+p[1],b=blade(p[2]==='cut'?'ov':'ob',p[2]==='cut'?'y':'s',{narrow:p[2]!=='cut'&&p[2]!=='s'}),leaf=leafSvg(b.d,'M50 99V8',fill);let out='<path d="M50 100V72" stroke="'+INK+'" stroke-width="1.6"/>';for(let i=0;i<n;i++){const ang=(i-(n-1)/2)*(210/n);out+=place(leaf,50,72,ang,.66-Math.abs(ang)/420)}return out}
 if(t==='tri'){if(p[1]==='tiny'){let out='';for(let k=0;k<4;k++){const x=26+k*16;out+='<path d="M'+x+' 100V'+(14+k*5%9)+'" stroke="#4f8a4a" stroke-width="2.4" fill="none"/>';for(let j=0;j<6;j++){const y=90-j*13;out+='<path d="M'+x+' '+y+'l'+(j%2?6:-6)+' -5m'+(j%2?-6:6)+' 5l'+(j%2?7:-7)+' 1m'+(j%2?-7:7)+' -1l'+(j%2?3:-3)+' -8" stroke="'+col+'" stroke-width="2" fill="none" stroke-linecap="round"/>'}}return out}
  const b=blade('ov','d'),leaf=leafSvg(b.d,'M50 99V8',fill);return '<path d="M50 100V62" stroke="'+INK+'" stroke-width="1.6"/>'+place(leaf,50,62,0,.64)+place(leaf,50,70,70,.5)+place(leaf,50,70,-70,.5)}
 if(t==='frond')return frond(p[1],col);
 return needles(p,p.includes('blue')||p[1]==='b'?'#5f8f8c':p.includes('silver')?'#3f6f5a':ever?'#3f7a4f':'#7fae4f');
}
// ---------- fruit and cones, drawn around (0,0) in a 28-unit box ----------
const FR={red:'#c23b2e',black:'#2c2530',blue:'#3f5f9a',purple:'#5a3566',orange:'#e08a2c',yellow:'#e3c545',olive:'#7d8a3a',white:'#fbf8ea',green:'#7fae4f'};
function fruit(spec){
 const p=spec.split(':'),t=p[0],S='stroke="'+INK+'" stroke-width=".8" stroke-linejoin="round"';
 if(t==='acorn'){const cap=[.24,.36,.52,.86][(+p[1]||2)-1],long=p[3]==='l',h=long?21:15,w=long?10:11,top=-h/2,capH=h*cap,st=p[2];
  let s='<ellipse cx="0" cy="'+(top+h/2+1)+'" rx="'+w/2+'" ry="'+h/2+'" fill="#b98a4e" '+S+'/><path d="M0 '+(top+h+1)+'v2.4" '+S+'/>';
  s+='<path d="M'+(-w/2-1.4)+' '+(top+capH)+'Q'+(-w/2-1.6)+' '+(top-2)+' 0 '+(top-2.4)+'Q'+(w/2+1.6)+' '+(top-2)+' '+(w/2+1.4)+' '+(top+capH)+'Q0 '+(top+capH+2)+' '+(-w/2-1.4)+' '+(top+capH)+'Z" fill="'+(st==='y'?'#c9a23e':'#8a6a44')+'" '+S+'/><path d="M0 '+(top-2.4)+'v-3" '+S+'/>';
  if(st==='f'){for(let k=-3;k<=3;k++)s+='<path d="M'+k*1.9+' '+(top+capH*.75)+'l'+k*.5+' 2.6" stroke="#6a4e30" stroke-width=".8" fill="none"/>'}
  else if(st==='g'||st==='b'){for(let k=-3;k<=3;k++)s+='<path d="M'+k*1.9+' '+(top+capH*.3)+'l'+k*.9+' '+(st==='b'?-4:capH*.85)+'" stroke="#6a4e30" stroke-width=".8" fill="none"/>'}
  else s+='<path d="M'+(-w/2)+' '+(top+capH*.45)+'h'+w+'M'+(-w/2+1)+' '+(top+capH*.8)+'h'+(w-2)+'" stroke="#5a4630" stroke-width=".5" stroke-dasharray="1.4 1"/>';return s}
 if(t==='sam2'){const a=p[1]==='w'?82:p[1]==='m'?46:26;return [1,-1].map(s=>'<g transform="rotate('+s*a+')"><path d="M0 -2C3 -8 5 -15 3 -21C-1 -18 -2.6 -9 -1.4 -2Z" fill="'+(p[1]==='w'?'#c9a05a':'#b9c27a')+'" '+S+'/><ellipse cx="0" cy="0" rx="2.6" ry="3.2" fill="#8a7a44" '+S+'/></g>').join('')+'<path d="M0 3v6" '+S+'/>'}
 if(t==='keys'){return [-24,-8,10,26].map((a,i)=>'<g transform="translate('+(i*2-3)+' -8) rotate('+a+')"><path d="M0 0v6" '+S+'/><path d="M-1.6 6C-2.4 12 -1.6 18 0 21C1.6 18 2.4 12 1.6 6Z" fill="#c2b06a" '+S+'/></g>').join('')}
 if(t==='disc'&&p[1]==='o')return '<ellipse rx="5" ry="9" fill="#d5cf9a" '+S+'/><ellipse rx="2" ry="3.4" fill="#8a7a44" '+S+'/><path d="M-1.6 -9l1.6 2.6l1.6 -2.6" '+S+' fill="none"/>'+[-6,-2,2,6].map(y=>'<path d="M-5 '+y+'l-2 -1M5 '+y+'l2 -1" stroke="'+INK+'" stroke-width=".4"/>').join('');
 if(t==='disc')return '<circle r="9" fill="#d5cf9a" '+S+'/><ellipse rx="3" ry="4" fill="#8a7a44" '+S+'/><path d="M0 -9v4M0 9v3" '+S+'/>';
 if(t==='nut'){const k=p[1];if(k==='w')return '<circle r="10" fill="#8aa04a" '+S+'/><circle r="10" fill="none" stroke="#5f7a34" stroke-width=".6" stroke-dasharray=".8 2.2"/><path d="M0 -10v-3" '+S+'/>';
  if(k==='b')return '<path d="M-10 0A10 10 0 0 1 10 0L7 4L-7 4Z" fill="#b59a62" '+S+'/><circle cy="3" r="7" fill="#6a3a22" '+S+'/><ellipse cx="0" cy="1" rx="3.4" ry="2.4" fill="#d9c7a0"/>';
  const lon=k==='ht',pear=k==='hp',rx=lon?5.5:pear?7:9.5,ry=lon?11:pear?9.5:9.5;return '<path d="M0 '+(-ry)+'C'+rx*1.5+' '+(-ry*.6)+' '+rx*(pear?.9:1.3)+' '+ry*.9+' 0 '+ry+'C'+(-rx*(pear?.9:1.3))+' '+ry*.9+' '+(-rx*1.5)+' '+(-ry*.6)+' 0 '+(-ry)+'Z" fill="'+(k==='h4'?'#8a9a4a':'#9aa65a')+'" '+S+'/><path d="M0 '+(-ry)+'V'+(pear?0:ry)+'M'+(-rx*.75)+' '+(-ry*.4)+'Q'+(-rx*.9)+' 0 '+(-rx*.5)+' '+ry*(pear?.1:.8)+'M'+rx*.75+' '+(-ry*.4)+'Q'+rx*.9+' 0 '+rx*.5+' '+ry*(pear?.1:.8)+'" fill="none" stroke="'+INK+'" stroke-width="'+(k==='h4'?1.2:.6)+'"/>'}
 if(t==='bur'){let s='';for(let k=0;k<26;k++){const q=k/26*6.283;s+='M'+f(7*Math.cos(q))+' '+f(7*Math.sin(q))+'L'+f(12*Math.cos(q))+' '+f(12*Math.sin(q))}return '<path d="'+s+'" stroke="#7a8a3a" stroke-width=".9"/><circle r="8" fill="#a8a04a" '+S+'/>'+(p[1]==='1'?'<ellipse cy="1" rx="4" ry="5" fill="#6a3a22" '+S+'/>':'<path d="M-5 4L-2 -4L1 4ZM1 4L4 -4L7 4Z" fill="#6a3a22" '+S+'/>')}
 if(t==='pod'){const k=p[1];if(k==='b')return '<path d="M-5 -13Q-3 0 -6 13M0 -13Q2 0 0 13M5 -13Q7 0 4 13" stroke="#6a5a3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  if(k==='t')return '<path d="M-9 -11C2 -12 10 -4 4 2C-2 8 4 12 10 11" stroke="#5a2f24" stroke-width="5.4" fill="none" stroke-linecap="round"/><path d="M-9 -11C2 -12 10 -4 4 2C-2 8 4 12 10 11" stroke="#8a4a34" stroke-width="1" stroke-dasharray="1 3" fill="none"/>';
  return '<path d="M-3 -12C3 -12 4 10 0 13C-4 10 -5 -6 -3 -12Z" fill="#7a5a3a" '+S+' transform="rotate(-18)"/><path d="M3 -11C8 -10 8 9 5 12C1 9 1 -5 3 -11Z" fill="#8a6a44" '+S+' transform="rotate(14)"/>'}
 if(t==='ball'&&p[2]==='3')return '<path d="M-2 -14Q3 0 -1 12" '+S+' fill="none"/>'+[[-4,-8],[4,0],[-3,8]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4.6" fill="#b59a62" '+S+'/><circle cx="'+x+'" cy="'+y+'" r="4.6" fill="none" stroke="#7a6a44" stroke-width=".6" stroke-dasharray=".7 1.4"/>').join('');
 if(t==='ball')return '<path d="M0 -14V-6" '+S+'/><circle cy="2" r="8.5" fill="#b59a62" '+S+'/><circle cy="2" r="8.5" fill="none" stroke="#7a6a44" stroke-width=".7" stroke-dasharray=".7 1.6"/><circle cy="2" r="5" fill="none" stroke="#7a6a44" stroke-width=".6" stroke-dasharray=".7 1.6"/>';
 if(t==='drupe'||t==='pome'||t==='pers'){const mix=p[1]==='mix',c=FR[p[1]]||(t==='pers'?FR.orange:'#888'),k=t==='pome'?'c':p[2];
  if(t==='pers')return '<circle cy="2" r="9" fill="'+c+'" '+S+'/><path d="M-6 -5L0 -8L6 -5L3 -2L-3 -2Z" fill="#6a7a3a" '+S+'/>';
  const dots=k==='r'?[[0,-10],[-2,-5],[2,-1],[-2,4],[2,8],[0,12]]:k==='u'?[[0,-11],[-3,-6],[3,-6],[-5,-1],[0,-1],[5,-1],[-6,4],[-2,5],[2,5],[6,4],[-4,9],[0,10],[4,9]]:k==='s'?[[0,4]]:k==='st'?[[-6,4],[1,7],[7,2]]:[[-5,0],[1,-3],[6,2],[-1,5],[3,8],[-6,7]];
  let s=k==='s'?'<path d="M0 -12Q2 -4 0 0" '+S+' fill="none"/>':k==='st'?'<path d="M0 -12L-6 1M0 -12L1 4M0 -12L7 -1" stroke="#c23b2e" stroke-width="1.2" fill="none"/>':k==='r'?'<path d="M0 -13V12" '+S+'/>':'<path d="M0 -12L-5 0M0 -12L1 -3M0 -12L6 2" '+S+' fill="none"/>';
  for(const [x,y] of dots)s+='<circle cx="'+x+'" cy="'+y+'" r="'+(k==='s'?5:k==='u'?2.3:t==='pome'?3.6:3)+'" fill="'+(mix?(x<0?(t==='pome'?FR.black:FR.blue):FR.red):c)+'" '+S+'/>';return s}
 if(t==='agg'){const c=FR[p[1]]||FR.black;let s='';for(const [x,y] of [[0,-6],[-4,-3],[4,-3],[-5,2],[0,1],[5,2],[-3,6],[3,6],[0,9]])s+='<circle cx="'+x+'" cy="'+y+'" r="3.2" fill="'+c+'" '+S+'/>';return '<path d="M-4 -9L0 -12L4 -9" fill="#6a8a3a" '+S+'/>'+s}
 if(t==='catkin')return p[1]==='up'?'<ellipse cy="2" rx="5" ry="10" fill="#8a7a4a" '+S+'/><path d="M-5 -2h10M-5 2h10M-5 6h10" stroke="#5a4630" stroke-width=".6"/>':'<path d="M-4 -13Q-6 0 -4 12M3 -13Q5 0 3 9" stroke="#b5a04a" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-dasharray="1.6 .8"/>';
 if(t==='cotton')return '<path d="M0 -13V10" '+S+'/><g fill="#8aa04a" '+S+'><circle cx="-2.5" cy="-8" r="2.4"/><circle cx="2.5" cy="-3" r="2.4"/><circle cx="-2.5" cy="2" r="2.4"/></g><g fill="#fbf8ea" stroke="#b9b4a0" stroke-width=".5"><circle cx="4" cy="6" r="4.4"/><circle cx="-4" cy="9" r="3.8"/><circle cx="6" cy="-9" r="3"/></g>';
 if(t==='conelet')return '<path d="M-7 -13Q-9 0 -7 8" stroke="#b5a04a" stroke-width="2.8" fill="none" stroke-dasharray="1.6 .8"/>'+[[3,-5],[7,5]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="3.6" ry="5.4" fill="#5a4630" '+S+'/><path d="M'+(x-3.4)+' '+(y-2)+'h6.8M'+(x-3.6)+' '+y+'h7.2M'+(x-3.4)+' '+(y+2)+'h6.8" stroke="#2f2418" stroke-width=".6"/>').join('');
 if(t==='hops'){let s='<path d="M0 -13V-8" '+S+'/>';for(const [x,y] of [[0,-6],[-3,-2],[3,-2],[-3,3],[3,3],[0,7],[0,11]])s+='<ellipse cx="'+x+'" cy="'+y+'" rx="3.4" ry="2.8" fill="#d9cf9a" '+S+'/>';return s}
 if(t==='bract3')return '<path d="M0 -13V10" '+S+'/>'+[-6,1,8].map((y,i)=>[1,-1].map(s=>'<path d="M0 '+y+'l'+s*9+' -2l'+s*-2+' 3l'+s*3+' 3l'+s*-6+' 1Z" fill="#b9c27a" '+S+'/>').join('')).join('');
 if(t==='bract'||t==='bractfl')return '<path d="M-7 -12C-1 -13 6 -6 8 10C2 8 -5 0 -7 -12Z" fill="#c9cf8a" '+S+'/><path d="M-1 -2L-5 9M-5 9l-3 4M-5 9l1 5M-5 9l4 3" '+S+' fill="none"/>'+[[-8,13],[-4,14],[-1,12]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="'+(t==='bract'?2.2:2.6)+'" fill="'+(t==='bract'?'#9a8a5a':'#f1e08a')+'" '+S+'/>').join('');
 if(t==='caps')return [-7,0,7].map((x,i)=>'<path d="M'+x+' 10C'+(x-5)+' 4 '+(x-3)+' -6 '+x+' -11C'+(x+3)+' -6 '+(x+5)+' 4 '+x+' 10Z" fill="#7a5a3a" '+S+'/><path d="M'+x+' -11V10" stroke="#2f2418" stroke-width=".6"/>').join('');
 if(t==='cuke')return '<path d="M-3 -12C4 -12 6 6 2 12C-4 12 -6 -4 -3 -12Z" fill="#8aa04a" '+S+' transform="rotate(12)"/><g fill="#c23b2e"><circle cx="-1" cy="-4" r="1.3"/><circle cx="2" cy="2" r="1.3"/><circle cx="0" cy="7" r="1.3"/></g>';
 if(t==='beak')return '<path d="M-6 9C-10 2 -4 -4 0 -5C2 -9 3 -13 6 -14C6 -9 5 -6 4 -4C8 0 8 6 4 9C1 12 -3 12 -6 9Z" fill="#9aa65a" '+S+'/><path d="M-5 4l-3 -2M-2 -1l-2 -3M3 2l3 -2M0 7l-1 3" stroke="#6a7a3a" stroke-width=".6"/>';
 if(t==='feather')return '<ellipse cx="-6" cy="9" rx="2.2" ry="4" fill="#8a6a44" '+S+' transform="rotate(-30 -6 9)"/><path d="M-5 6C0 -2 6 -4 9 -12" stroke="#b9b4a0" stroke-width="1" fill="none"/>'+[0,1,2,3,4,5,6].map(i=>'<path d="M'+(-4+i*1.9)+' '+(4-i*2.3)+'l-3 -3m3 3l3 1" stroke="#d9d4c0" stroke-width=".7"/>').join('');
 if(t==='jber')return '<path d="M-10 6L10 -8" stroke="#3f7a4f" stroke-width="2.6" stroke-linecap="round"/>'+[[-4,-2],[2,-8],[5,2],[-7,8]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3.4" fill="#5f7fae" '+S+'/><circle cx="'+(x-1)+'" cy="'+(y-1)+'" r="1.2" fill="#dfe6f2" opacity=".8"/>').join('');
 if(t==='aril')return '<path d="M-11 4L11 -6" stroke="#7a5a3a" stroke-width="2"/><path d="M-6 -4l2 8M2 -8l2 8" stroke="#3f7a4f" stroke-width="2" stroke-linecap="round"/><circle cx="-1" cy="7" r="5.2" fill="#d23b2e" '+S+'/><circle cx="-1" cy="8.6" r="2.2" fill="#4a5a2a"/>';
 if(t==='cone'){const size=+p[1]||2,fl=p[2]||'',len=[11,16,20,25,27][size-1],wid=fl.includes('n')?len*.3:fl.includes('r')?len*.92:fl.includes('e')?len*.66:size>=5?len*.3:len*.5,up=fl.includes('u'),col=p[3]==='purple'?'#6a4a6a':fl.includes('u')?'#7a6a8a':fl.includes('c')?'#9a8a5a':'#9a6a40';
  if(fl.includes('d'))return '<path d="M0 -12V-8" '+S+'/><path d="M0 -8C-7 -2 -5 8 -2 12L0 4L2 12C5 8 7 -2 0 -8Z" fill="#b08a52" '+S+'/><path d="M0 -6V10" stroke="#5a4630" stroke-width="1"/>';
  let s='<path d="M0 '+(-len/2)+'C'+wid+' '+(-len/2+len*.2)+' '+wid*.9+' '+(len/2-len*.1)+' 0 '+len/2+'C'+(-wid*.9)+' '+(len/2-len*.1)+' '+(-wid)+' '+(-len/2+len*.2)+' 0 '+(-len/2)+'Z" fill="'+col+'" '+S+'/>';
  const rows=Math.max(3,Math.round(len/3.4));for(let i=1;i<rows;i++){const y=-len/2+i*len/rows,hw=wid*.5*Math.sin(Math.PI*i/rows)*1.5;if(!fl.includes('c'))s+='<path d="M'+f(-hw)+' '+f(y)+'Q'+f(-hw/2)+' '+f(y+2.6)+' 0 '+f(y)+'Q'+f(hw/2)+' '+f(y+2.6)+' '+f(hw)+' '+f(y)+'" fill="none" stroke="#4a3320" stroke-width=".6"/>';else s+='<path d="M'+f(-hw)+' '+f(y)+'L'+f(hw)+' '+f(y-1.5)+'" stroke="#5a4a30" stroke-width=".5"/>';
   if(fl.includes('b'))s+='<path d="M'+f(-hw*.5)+' '+f(y)+'l-1.2 3l1.2 -1.4l1.2 1.4ZM'+f(hw*.5)+' '+f(y)+'l-1.2 3l1.2 -1.4l1.2 1.4Z" fill="#d9c98a" stroke="'+INK+'" stroke-width=".4"/>';
   if(/[pPi]/.test(fl)){const L=fl.includes('P')?2.6:1.2,dy=fl.includes('i')?L:-L;for(const x of [-hw,-hw/2,0,hw/2,hw])s+='<path d="M'+f(x)+' '+f(y+(Math.abs(x)<hw?1.4:0))+'l'+f(Math.sign(x)*L*(fl.includes('i')?-.5:.7))+' '+f(dy)+'" stroke="'+INK+'" stroke-width="'+(fl.includes('P')?1.4:.8)+'" stroke-linecap="round"/>'}
   if(fl.includes('k'))s+='<circle cx="'+f(hw+.6)+'" cy="'+f(y)+'" r="1.9" fill="#b59a62" stroke="'+INK+'" stroke-width=".5"/>'}
  s+=up?'<path d="M-9 '+(len/2+1.4)+'H9" stroke="#7a5a3a" stroke-width="2.4" stroke-linecap="round"/>':fl.includes('s')?'<path d="M-11 '+(-len/2-1)+'H11" stroke="#7a5a3a" stroke-width="2.8" stroke-linecap="round"/>':'<path d="M0 '+(-len/2)+'v-3" '+S+'/>';return fl.includes('k')?'<g transform="rotate(-24)">'+s+'</g>':s}
 if(t==='fl'){const k=p[1];
  if(k==='dog')return [0,90,180,270].map(a=>'<path d="M0 -1C-6 -5 -5 -12 0 -13C5 -12 6 -5 0 -1Z" fill="#fbf8ea" '+S+' transform="rotate('+a+')"/>').join('')+'<circle r="2.6" fill="#b5b04a" '+S+'/>';
  if(k==='mag')return [0,60,120,180,240,300].map(a=>'<path d="M0 0C-5 -4 -4 -11 0 -13C4 -11 5 -4 0 0Z" fill="#fbf6df" '+S+' transform="rotate('+a+')"/>').join('')+'<ellipse rx="2" ry="3" fill="#c9a23e" '+S+'/>';
  if(k==='puff'){let s='';for(let i=0;i<28;i++){const q=i/28*6.283;s+='M0 4L'+f(12*Math.cos(q))+' '+f(4+12*Math.sin(q)*-Math.abs(Math.sin(q))-2)}return '<path d="'+s+'" stroke="#e07aa0" stroke-width=".8"/><circle cy="4" r="2" fill="#f6d6e2"/>'}
  if(k==='urn')return '<path d="M-11 -9Q0 -12 11 -5" '+S+' fill="none"/>'+[-8,-3,2,7].map((x,i)=>'<path d="M'+x+' '+(-9+i*1.2)+'v3" '+S+'/><path d="M'+(x-2.4)+' '+(-5+i*1.2)+'q2.4 -2 4.8 0q.6 5 -1.2 7h-2.4q-1.8 -2 -1.2 -7Z" fill="#fbf8ea" '+S+'/>').join('');
  if(k==='truss')return [[-6,2],[6,2],[0,-5],[0,6]].map(([x,y])=>'<path d="M'+x+' '+y+'m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0" fill="#e58ab0" '+S+'/><circle cx="'+x+'" cy="'+y+'" r="1.2" fill="#a03a6a"/>').join('');
  if(k==='pea')return '<path d="M-2 -10C6 -10 8 -2 2 1C-3 -1 -5 -6 -2 -10Z" fill="#f1cf3a" '+S+'/><path d="M2 1C6 3 4 8 0 8C-3 6 -2 2 2 1Z" fill="#e0a82a" '+S+'/><path d="M-9 12C-4 7 6 7 10 11C5 13 -4 14 -9 12Z" fill="#4a4a3a" '+S+'/>';
  const c=k==='blue'||k==='mix'?'#6f8fd0':'#fbf8ea';let s='<path d="M0 13V2" '+S+'/>';for(const [x,y] of k==='plume'?[[0,-11],[-3,-7],[3,-7],[-5,-2],[0,-3],[5,-2],[-7,3],[-2,2],[3,3],[7,4],[-4,7],[1,8],[5,9]]:[[0,-7],[-4,-4],[4,-4],[-7,0],[0,-1],[7,0],[-4,3],[4,3]])s+='<circle cx="'+x+'" cy="'+y+'" r="'+(k==='plume'?2:2.8)+'" fill="'+(k==='plume'?'#f6efcf':c)+'" '+S+'/>';return s}
 return '';
}
// ---------- bark strip ----------
function bark(spec,x,y,w,h){
 const [k,tone]=spec.split(':'),base={sm:'#a9a79c',wh:'#f3f1e6',ye:'#c9a25a',sh:'#8f877a',st:'#9a8468',fu:'#7c6a58',bk:'#4a4038',mo:'#cfc7ad',or:'#c9773a',fi:'#a4583a',sc:'#5f4a3e',wa:'#a39f93',wr:'#8f8a7c',mu:'#8f928c',rd:'#b9512f',le:'#4a3b34',pl:'#96644a',plp:'#96644a',lg:'#b5b1a4',as:'#cfd4bd',bl:'#9fa39a',di:'#6f675c',th:'#77695a',gn:'#6fa04a','-':'#a59a86'}[k]||'#a59a86',c=tone||base,ln=(d,col='#2c2620',sw=.7,op=.7)=>'<path d="'+d+'" stroke="'+col+'" stroke-width="'+sw+'" fill="none" opacity="'+op+'" stroke-linecap="round"/>';
 let s='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="1.6" fill="'+c+'" stroke="'+INK+'" stroke-width=".8"/>',d='';const X=u=>f(x+w*u),Y=u=>f(y+h*u);
 if(k==='wh'||k==='ye'){for(let i=1;i<9;i++)d+='M'+X(.1+(i%3)*.1)+' '+Y(i/9)+'H'+X(.6+(i%2)*.3);s+=ln(d,k==='wh'?'#3a3530':'#6a4a20',.8,.8)+'<path d="M'+X(1)+' '+Y(.3)+'q3 2 1 6M'+X(1)+' '+Y(.62)+'q3 2 1 6" stroke="'+(k==='wh'?'#d9c9a0':'#e3c06a')+'" stroke-width="1.6" fill="none"/>'}
 else if(k==='le'||k==='as'||k==='sm'||k==='bl'||k==='gn'||k==='rd'||k==='mu'){if(k==='le'||k==='as')for(let i=1;i<8;i++)d+='M'+X(.15+(i%2)*.3)+' '+Y(i/8)+'h'+f(w*.4);if(k==='mu')d='M'+X(.3)+' '+Y(.02)+'Q'+X(.5)+' '+Y(.5)+' '+X(.25)+' '+Y(.98)+'M'+X(.7)+' '+Y(.02)+'Q'+X(.9)+' '+Y(.5)+' '+X(.65)+' '+Y(.98);
  s+=ln(d,k==='as'?'#2c2620':k==='le'?'#c9b9a0':'#5a5a52',k==='mu'?1.4:.8,.7);if(k==='bl')s+=[.2,.45,.7,.88].map((u,i)=>'<ellipse cx="'+X(.3+(i%2)*.4)+'" cy="'+Y(u)+'" rx="1.5" ry="1" fill="#d9d4b0" stroke="#5a5a52" stroke-width=".4"/>').join('');
  if(k==='as')s+='<path d="M'+X(.2)+' '+Y(.5)+'l'+f(w*.5)+' 2l-'+f(w*.5)+' 2Z" fill="#2c2620"/>';if(k==='rd')s+='<path d="M'+X(0)+' '+Y(.35)+'h'+w+'v'+f(h*.2)+'h-'+w+'Z" fill="#d9c27a" opacity=".8"/><path d="M'+X(1)+' '+Y(.34)+'q2.5 2 0 5" stroke="#b9512f" stroke-width="1.4" fill="none"/>'}
 else if(k==='mo'){s+=[[.3,.12,.5,.1],[.7,.3,.4,.09],[.35,.5,.55,.12],[.7,.72,.45,.1],[.3,.88,.4,.07]].map(([a,b,rw,rh],i)=>'<ellipse cx="'+X(a)+'" cy="'+Y(b)+'" rx="'+f(w*rw)+'" ry="'+f(h*rh)+'" fill="'+['#f1ecd9','#9a9a7a','#e3d9b9','#8a8468','#f1ecd9'][i]+'" opacity=".9"/>').join('')+'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="1.6" fill="none" stroke="'+INK+'" stroke-width=".8"/>'}
 else if(k==='sh'||k==='st'){for(let i=0;i<(k==='st'?6:4);i++){const u=(i+.5)/(k==='st'?6:4);d+='M'+X(u)+' '+Y(.02+(i%2)*.1)+'Q'+X(u+.12)+' '+Y(.4)+' '+X(u-.05)+' '+Y(.62+(i%3)*.1)+'l'+(k==='sh'?2.2:.8)+' 3'}s+=ln(d,'#2c2620',k==='sh'?1.3:.7,.75)}
 else if(k==='bk'||k==='or'||k==='pl'||k==='plp'||k==='lg'){const rows=k==='bk'?7:k==='lg'?6:4;for(let i=1;i<rows;i++)d+='M'+X(0)+' '+Y(i/rows+(i%2?.02:-.02))+'Q'+X(.5)+' '+Y(i/rows+.03)+' '+X(1)+' '+Y(i/rows-(i%2?.02:-.01));for(let i=0;i<rows;i++)d+='M'+X(i%2?.38:.62)+' '+Y(i/rows)+'V'+Y((i+1)/rows);
  s+=ln(d,k==='or'?'#3a2418':'#2c2620',k==='bk'?1.2:1,.8);if(k==='plp')s+=[.2,.45,.7].map(u=>'<circle cx="'+X(.3+u*.4)+'" cy="'+Y(u)+'" r=".7" fill="#2c2620"/>').join('')}
 else if(k==='wa'||k==='wr'){if(k==='wr')s+=ln('M'+X(.5)+' '+Y(0)+'V'+Y(1)+'M'+X(.2)+' '+Y(0)+'V'+Y(1),'#4a463e',1,.6);s+=[[.3,.1],[.7,.22],[.4,.36],[.75,.5],[.25,.6],[.6,.74],[.35,.88]].map(([a,b])=>'<path d="M'+X(a-.16)+' '+Y(b)+'h'+f(w*.36)+'" stroke="#4a463e" stroke-width="2" stroke-linecap="round"/>').join('')}
 else if(k==='th'){s+=ln('M'+X(.3)+' '+Y(0)+'V'+Y(1)+'M'+X(.7)+' '+Y(0)+'V'+Y(1),'#2c2620',.7)+[.25,.6].map(u=>'<path d="M'+X(.5)+' '+Y(u)+'l'+f(w*.9)+' -3M'+X(.5)+' '+Y(u)+'l'+f(w*.7)+' 3M'+X(.5)+' '+Y(u)+'l-'+f(w*.8)+' -1" stroke="#5a2f24" stroke-width="1.1" stroke-linecap="round"/>').join('')}
 else if(k==='di'){for(let i=-2;i<8;i++)d+='M'+X(0)+' '+Y(i/7)+'L'+X(1)+' '+Y(i/7+.28)+'M'+X(1)+' '+Y(i/7)+'L'+X(0)+' '+Y(i/7+.28);s+='<g clip-path="inset(0)">'+ln(d,'#2c2620',.8,.7)+'</g>'}
 else if(k==='fu'||k==='fi'||k==='sc'){const n=k==='sc'?0:k==='fi'?5:3;for(let i=1;i<=n;i++){const u=i/(n+1);d+='M'+X(u)+' '+Y(.01)+'Q'+X(u+(i%2?.1:-.1))+' '+Y(.5)+' '+X(u)+' '+Y(.99)}if(k==='sc')for(let i=0;i<9;i++)d+='M'+X(.1+(i%3)*.3)+' '+Y(.06+i*.1)+'q'+f(w*.2)+' 2 '+f(w*.3)+' -1';s+=ln(d,'#2c2620',k==='fu'?1.5:.8,.75)}
 return s}
// ---------- habit silhouettes: local box 0..32 wide, baseline y=80 ----------
function habit(code,fill,tw='#6a5038'){
 const T=(x,y1,w=2.4)=>'<path d="M'+(x-w/2)+' 80L'+(x-w/3)+' '+y1+'h'+f(w*.66)+'L'+(x+w/2)+' 80Z" fill="'+tw+'"/>',C=d=>'<path d="'+d+'" fill="'+fill+'" stroke="'+INK+'" stroke-width=".8" stroke-linejoin="round"/><path d="'+d+'" fill="url(#tx)"/><path d="'+d+'" fill="url(#sh)"/>';
 switch(code){
  case 'pyr':return T(16,66)+C('M16 10L9 28h4L6 46h5L3 68H29L21 46h5L19 28h4Z');
  case 'spire':return T(16,70,2)+C('M16 4L12 24h2L10 44h3L9 72H23L19 44h3L18 24h2Z');
  case 'droop':return T(16,66)+C('M17 14Q20 9 22 12Q19 12 18 16L24 30h-4L28 48h-5L30 68H2L9 48H4L12 30H8Z');
  case 'weep':return T(16,64)+C('M16 10C8 20 6 38 3 60C6 54 8 52 9 66C11 56 13 54 14 68C16 58 18 56 19 68C20 56 23 54 24 66C25 54 27 54 29 60C26 38 24 20 16 10Z');
  case 'round':return T(16,50,3)+C('M16 52C4 54 0 42 4 34C0 24 8 14 16 16C24 12 33 22 28 33C33 42 28 54 16 52Z');
  case 'oval':return T(16,56,2.6)+C('M16 58C6 58 4 44 5 34C5 20 10 8 16 8C22 8 27 20 27 34C28 44 26 58 16 58Z');
  case 'vase':return '<path d="M15 80L14.6 52L5 30M16 80V52L16 24M17 80L17.4 52L27 30" stroke="'+tw+'" stroke-width="2" fill="none"/>'+C('M3 34C-1 22 6 10 16 10C26 10 33 22 29 34C24 40 22 36 16 40C10 36 8 40 3 34Z');
  case 'col':return T(16,70,2.4)+C('M16 6C22 8 23 20 23 40C23 58 22 72 16 72C10 72 9 58 9 40C9 20 10 8 16 6Z');
  case 'wide':return '<path d="M15 80L14 60L4 50M17 80L18 60L28 50" stroke="'+tw+'" stroke-width="2.4" fill="none"/>'+C('M16 58C6 60 -1 52 1 44C2 36 8 34 16 34C24 34 30 36 31 44C33 52 26 60 16 58Z');
  case 'open':return '<path d="M16 80V36L8 26M16 50L25 38M16 58L7 50" stroke="'+tw+'" stroke-width="2.2" fill="none"/>'+C('M0 32C-2 18 10 10 16 18C20 8 33 12 31 24C34 34 26 38 19 34C14 40 2 40 0 32Z')+C('M19 46C18 38 31 36 31 46C30 53 20 53 19 46Z')+C('M1 54C0 46 12 44 12 52C12 58 2 59 1 54Z');
  case 'multi':return '<path d="M16 80L8 54M16 80V50M16 80L25 55" stroke="'+tw+'" stroke-width="1.6" fill="none"/>'+C('M3 58C-1 50 4 42 10 44C12 36 22 36 23 44C30 42 34 52 28 58C22 62 9 62 3 58Z');
  case 'low':return C('M2 80C0 72 6 66 12 68C16 62 24 64 25 70C31 70 32 78 30 80Z');
  case 'pineT':return T(16,30,2.6)+C('M16 10C24 8 30 16 27 23C31 28 26 34 20 32C16 36 8 34 8 28C2 26 3 16 9 15C10 11 13 10 16 10Z');
  case 'pineI':return T(15,20,2.4)+'<path d="M15 44L26 38M15 30L5 25" stroke="'+tw+'" stroke-width="1.4"/>'+C('M5 12C10 3 24 5 26 13C22 19 9 19 5 12Z')+C('M-1 24C3 16 15 18 15 26C10 31 1 30 -1 24Z')+C('M16 38C20 30 33 32 33 39C28 45 18 44 16 38Z')+C('M4 48C7 43 16 44 16 50C12 53 6 53 4 48Z');
  case 'pineS':return T(16,26,2.6)+C('M16 8C23 7 28 14 26 20C30 25 24 31 19 29C15 33 8 30 9 25C4 22 5 14 10 13C11 9 13 8 16 8Z')+[44,54,64].map((y,i)=>'<path d="M16 '+y+'l'+(i%2?5:-5)+' -3m'+(i%2?-5:5)+' 3l'+(i%2?5:-5)+' 1m'+(i%2?-5:5)+' -1l'+(i%2?4:-4)+' 4" stroke="'+fill+'" stroke-width="1.4" stroke-linecap="round"/>').join('');
  case 'pole':return T(16,22,2)+C('M16 4L13 16h2L11 30h3L11 40H21L18 30h3L17 16h2Z');
  case 'tall':return T(16,30,3.4)+C('M16 2L12 16h2L9 32h4L8 50H24L19 32h4L18 16h2Z');
  case 'giant':return '<path d="M9 80C11 70 12 50 13 30h6C20 50 21 70 23 80Z" fill="#a4583a" stroke="'+INK+'" stroke-width=".6"/>'+C('M16 4L11 16h3L8 30h4L6 44H26L20 30h4L18 16h3Z');
  case 'cyp':return '<path d="M10 80C13 76 15 70 15 56h2C17 70 19 76 22 80Z" fill="'+tw+'"/>'+C('M16 8L12 26h2L10 44h3L10 62H22L19 44h3L18 26h2Z');
  case 'cane':return '<path d="M6 80C6 50 14 34 28 40M14 80C12 56 16 44 30 54M20 80C18 62 10 50 2 56" stroke="'+fill+'" stroke-width="1.8" fill="none" stroke-linecap="round"/><g fill="'+fill+'"><circle cx="28" cy="40" r="3"/><circle cx="30" cy="54" r="3"/><circle cx="2" cy="56" r="3"/><circle cx="14" cy="42" r="2.6"/></g>';
  case 'fern':return [[-34,30],[-14,36],[8,38],[30,32]].map(([a,l])=>'<path d="M16 80q'+f(l*Math.sin(a*Math.PI/180)*.3)+' '+f(-l*.7)+' '+f(l*Math.sin(a*Math.PI/180))+' '+f(-l)+'" stroke="'+fill+'" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-dasharray="1.4 1.2"/>').join('');
  case 'broom':return [6,10,14,18,22,26].map((x,i)=>'<path d="M16 80Q'+x+' 60 '+(x+(i-2.5)*1.2)+' '+(34+((i*7)%9))+'" stroke="'+fill+'" stroke-width="1.5" fill="none" stroke-linecap="round"/>').join('')+'<g fill="#f1cf3a"><circle cx="7" cy="42" r="1.6"/><circle cx="15" cy="38" r="1.6"/><circle cx="24" cy="44" r="1.6"/><circle cx="19" cy="50" r="1.6"/></g>';
 }
 return T(16,56)+C('M16 58C6 58 4 44 5 34C5 20 10 8 16 8C22 8 27 20 27 34C28 44 26 58 16 58Z')}
function parts(id){const [h,ever,leaf,arr,fr,bk,acc]=traits[id].split('|');return {h,ever:ever==='1',leaf,arr,fr,bk,acc}}
const crownOf=t=>t.acc&&!t.ever?FALL[t.acc]:t.ever?DARK:LEAF;
const cache=new Map(),uri=svg=>'data:image/svg+xml,'+encodeURIComponent(svg);
// The full plate, as an SVG string (100x100 view box).
export function plateSvg(id){
 const t=parts(id),w=west(id),seed=hash(id)%97,leafCol=t.ever?'#4f8358':'#74a653',conifer=/^(pine|flat|spr|lar|sca|awl)/.test(t.leaf),hero=foliage(t.leaf,t.leaf.startsWith('lar')&&t.acc?'#c9a53a':leafCol,t.ever);
 const arr=t.arr[0]==='o'?'<path d="M4 96H26" stroke="#7a5a3a" stroke-width="2"/><path d="M11 96l-6 -8m6 8l6 -8M21 96l-6 -8m6 8l6 -8" stroke="'+leafCol+'" stroke-width="2.6" stroke-linecap="round"/>':t.arr[0]==='a'?'<path d="M4 96H26" stroke="#7a5a3a" stroke-width="'+(t.arr==='aw'?4.4:2)+'"/>'+(t.arr==='aw'?'<path d="M4 96H26" stroke="#c9b48a" stroke-width="1.2" stroke-dasharray="3 2"/>':'')+'<path d="M9 96l-5 -8M16 96l5 -8M23 96l-5 -8" stroke="'+leafCol+'" stroke-width="2.6" stroke-linecap="round"/>'+(t.arr==='at'?'<path d="M12 96l2 7M20 96l-2 7" stroke="'+INK+'" stroke-width="1"/>':''):'';
 const ground=w?'<path d="M0 62L14 44L24 54L36 38L50 56L62 46L78 60L100 50V100H0Z" fill="#c9d6dc" opacity=".55"/><path d="M36 38l4 6l-8 0Z" fill="#fff" opacity=".7"/>':'<path d="M0 70Q30 60 60 68T100 62V100H0Z" fill="#e6d9b4" opacity=".6"/>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><filter id="h" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="'+seed+'" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6"/></filter><pattern id="tx" width="5" height="4" patternUnits="userSpaceOnUse"><path d="M0 3q1.2 -2.6 2.5 0M2.5 1q1.2 -2.6 2.5 0" fill="none" stroke="#1d2a14" stroke-width=".4" opacity=".5"/></pattern><filter id="b"><feGaussianBlur stdDeviation="5"/></filter>'
 +'<linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1d2a14" stop-opacity=".3"/></linearGradient><radialGradient id="fr" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1d10" stop-opacity=".28"/></radialGradient><filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="'+seed+'"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .3 0 0 0 0 .2 0 0 0 .9 -.42"/></filter><filter id="w" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.5"/></filter>'
 +'<linearGradient id="p" x2="0" y2="1"><stop offset="0" stop-color="'+(w?'#eef3f1':'#fbf5e2')+'"/><stop offset="1" stop-color="'+(w?'#dfe7e2':'#f1e4c2')+'"/></linearGradient></defs>'
 +'<rect width="100" height="100" fill="url(#p)"/>'+ground+'<ellipse cx="60" cy="38" rx="30" ry="30" fill="'+(conifer?'#9fc0b4':t.acc&&!t.ever?FALL[t.acc]:'#b9d49a')+'" opacity=".32" filter="url(#b)"/><ellipse cx="'+(40+seed%30)+'" cy="'+(20+seed%25)+'" rx="22" ry="14" fill="'+(w?'#b9cfd6':'#ecd9a0')+'" opacity=".4" filter="url(#b)"/><ellipse cx="18" cy="44" rx="16" ry="30" fill="'+crownOf(t)+'" opacity=".16" filter="url(#b)"/>'
 +'<g filter="url(#h)"><path d="M1 84.6H34" stroke="'+(w?'#7a8a8a':'#9a8a5a')+'" stroke-width="1" stroke-linecap="round"/><g transform="translate(1.5 4.6)">'+habit(t.h,crownOf(t))+'</g>'
 +'<use href="#H" transform="translate(32.4 4.6) scale(.585)" filter="url(#w)" opacity=".4"/><g transform="translate(31 3) scale(.585)"><g id="H">'+hero+'</g>'+arr+'</g>'
 +(t.fr&&t.fr!=='-'?'<circle cx="77" cy="71" r="15" fill="'+(w?'#f4f8f6':'#fffaea')+'" stroke="'+(w?'#5f7f8a':'#b08a52')+'" stroke-width=".9"/><g transform="translate(77 71)">'+fruit(t.fr)+'</g><circle cx="77" cy="71" r="14.4" fill="url(#fr)" opacity=".55"/>':'')
 +bark(t.bk,91,4,7,54)+'</g><rect width="100" height="100" filter="url(#g)" opacity=".5"/><rect x=".8" y=".8" width="98.4" height="98.4" fill="none" stroke="#6a5a3a" stroke-width=".5" opacity=".5"/></svg>'}
export function plateURL(id){if(!cache.has(id))cache.set(id,uri(plateSvg(id)));return cache.get(id)}
// Habit only, for the small icons on beds.
const small=new Map();
export function habitURL(id){if(!small.has(id)){const t=parts(id);small.set(id,uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 84">'+habit(t.h,crownOf(t))+'</svg>'))}return small.get(id)}
// ---------- words: feature labels and alt text ----------
const W={habit:{pyr:'conical crown',spire:'narrow spire',droop:'conical with a drooping top',weep:'weeping branchlets',round:'broad rounded crown',oval:'oval crown',vase:'vase-shaped crown',col:'columnar',wide:'low spreading crown',open:'open irregular crown',multi:'multi-stemmed',low:'low shrub',pineT:'tall clear trunk, rounded crown',pineI:'irregular flat-tiered crown',pineS:'sprouts on the trunk',pole:'slender with a short narrow crown',tall:'very tall narrow cone',giant:'massive trunk, conical crown',cyp:'narrow crown, swollen base',cane:'arching canes',fern:'fern',broom:'upright green stems'},
 shape:{ov:'ovate',el:'elliptic',ob:'widest above the middle',la:'lance-shaped',li:'narrow willow-like',he:'heart-shaped',ro:'nearly round',de:'triangular',sp:'spatula-shaped'},margin:{e:'smooth margin',s:'finely toothed',d:'doubly toothed',c:'rounded teeth',C:'coarse teeth',y:'spiny margin',bt:'bristle-tipped teeth',S:'coarsely toothed',b:'bristle at the tip',r:'edges rolled under'},
 oak:{black:'bristle-tipped lobes',scarlet:'bristle-tipped lobes, deep C-shaped sinuses',kellogg:'deep bristle-tipped lobes',turkey:'few long narrow bristle-tipped lobes',falcata:'bell-shaped base, long end lobe',pagoda:'many short bristle-tipped lobes',jack:'club-shaped, three shallow lobes at the tip',garry:'rounded lobes',overcup:'rounded lobes, deep irregular sinuses',post:'rounded lobes in a cross'},
 pal:{bigleaf:'five deep palmate lobes',silver:'five lobes, deep narrow sinuses',vine:'seven to nine shallow lobes',syc:'broad shallow lobes, coarse teeth',thimble:'soft maple-like leaf',nine:'three shallow lobes'},
 bark:{sm:'smooth gray bark',wh:'white peeling bark',ye:'bronze bark in thin curls',sh:'shaggy bark',st:'shreddy bark in thin strips',fu:'furrowed bark',bk:'dark blocky bark',mo:'mottled flaking bark',or:'orange-brown bark plates',fi:'fibrous reddish bark',sc:'scaly bark',wa:'smooth bark with corky warts',wr:'corky warts and ridges',mu:'smooth fluted "muscle" bark',rd:'smooth red peeling bark',le:'dark bark with horizontal lenticels',pl:'bark in broad plates',plp:'bark plates with resin pits',lg:'pale gray scaly bark',as:'pale smooth bark with dark scars',bl:'smooth bark with resin blisters',di:'interlacing ridged bark',th:'thorns on the trunk',gn:'green twigs'}};
export function features(id){
 if(!hasTree(id))return [];const t=parts(id),p=t.leaf.split(':'),out=[W.habit[t.h]],k=p[0];
 if(k==='s')out.push(W.shape[p[1]]+' leaf, '+W.margin[p[2]]+(p.includes('par')?', straight parallel veins':p.includes('3v')?', three veins from the base':p.includes('arc')?', veins curving to the tip':p.includes('net')?', netted veins':'')+(p.includes('pale')?', pale beneath':p.includes('goldy')?', golden fuzz beneath young leaves':p.includes('gold')?', golden beneath':''));
 else if(k==='oak')out.push(W.oak[p[1]]);else if(k==='pal')out.push(W.pal[p[1]]);else if(k==='mitten')out.push(p[1]==='s'?'toothed leaves, lobed and unlobed on one shoot':'entire, mitten and three-lobed leaves');
 else if(k==='pin')out.push('pinnate leaf, about '+p[1]+' leaflets');else if(k==='bip')out.push(p[1]==='h'?'small oval leaflets on once- or twice-divided leaves':'twice-compound feathery leaf');else if(k==='palc')out.push(p[2]==='cut'?'five deeply cut leaflets':'leaflets radiating from one point');else if(k==='tri')out.push(p[1]==='tiny'?'tiny three-part leaves':'three leaflets');
 else if(k==='pine')out.push('needles in '+(p[1]==='23'?'2s and 3s':p[1]+'s')+', '+['short','medium','long','very long'][(+p[2]||2)-1]+(p[3]==='t'?', twisted':p[3]==='soft'?', soft':p[3]==='slender'?', slender':''));
 else if(k==='flat')out.push('flat single needles'+((p[2]||'').includes('f')?', the upper ones pointing forward along the twig':(p[2]||'').includes('2')?' in two ranks':(p[2]||'').includes('a')?' all round the twig':(p[2]||'').includes('c')?' curving upward':'')+((p[2]||'').includes('u')?', unequal lengths':'')+((p[2]||'').includes('p')?', pale bands beneath':''));
 else if(k==='spr')out.push(p[2]==='flat'?'sharp flattened needles on pegs':'sharp four-sided needles on pegs');else if(k==='lar')out.push('soft needles in tufts on spurs, deciduous');else if(k==='sca')out.push(p[1]==='c'?'scale leaves on cord-like twigs':p[1]==='d'?'drooping sprays of scale leaves':'flat sprays of scale leaves');else if(k==='awl')out.push(p[1]==='up'?'short needles pressed upward':'awl-shaped leaves clasping the twig');else if(k==='frond')out.push(p[1]==='tri'?'triangular divided frond':'once-divided frond, lobe at each pinna base');
 if(t.arr[0]==='o')out.push('opposite');else if(t.arr==='aw')out.push('alternate, corky winged twigs');else if(t.arr==='at')out.push('alternate, thorny twigs');else if(t.arr[0]==='a')out.push('alternate');
 const f=t.fr.split(':'),F={acorn:()=>'acorn, cup covers '+['a quarter','a third','half','most'][(+f[1]||2)-1]+(f[2]==='f'?', cup scales loose at the rim':f[2]==='g'?', shaggy cup scales':f[2]==='b'?', bristly cup':f[2]==='y'?', golden cup':''),sam2:()=>'paired winged keys'+(f[1]==='w'?', spread in a nearly straight line':f[1]==='m'?', spread at about a right angle':', at a narrow angle'),keys:()=>'single-winged keys in clusters',disc:()=>f[1]==='o'?'small oval hairy winged seed':'round papery winged seed',nut:()=>({w:'round nut in a thick green husk',b:'glossy brown seed with a pale scar',h4:'nut in a thick four-part husk',hp:'nut in a thin pear-shaped husk',ht:'long nut in a thin husk'})[f[1]],bur:()=>'spiny bur',pod:()=>({b:'long bean-like capsules',t:'long twisted flat pods',s:'flat pods'})[f[1]],ball:()=>f[2]==='3'?'ball-shaped fruit heads, one to several on a stalk by species':'ball-shaped fruit head on a long stalk',drupe:()=>f[1]==='mix'?'berry clusters, blue-black or red by species':(f[1]==='olive'?'olive-like':f[1])+' berry-like fruit'+(f[2]==='u'?' in upright clusters':f[2]==='r'?' in hanging rows':''),pome:()=>f[1]==='mix'?'small apple-like fruits, red or black by species':'small '+f[1]+' apple-like fruits',pers:()=>'orange fruit with a four-lobed cap',agg:()=>f[1]+' blackberry-like fruit',catkin:()=>'catkins',cotton:()=>'capsules releasing cottony seed',conelet:()=>'small woody cone-like fruits',hops:()=>'papery hop-like fruit clusters',bract3:()=>'nutlets on three-lobed leafy bracts',bract:()=>'nutlets hanging from a strap-shaped bract',bractfl:()=>'flowers hanging from a strap-shaped bract',caps:()=>'upright woody capsules',cuke:()=>'small cucumber-like fruit',beak:()=>'nut in a beaked bristly husk',feather:()=>'seed with a long feathery tail',jber:()=>'blue berry-like cones',aril:()=>'seed in a red fleshy cup',
  cone:()=>['small','medium','large','very large','very long'][(+f[1]||2)-1]+' '+((f[2]||'').includes('u')?'upright ':(f[2]||'').includes('h')?'hanging ':(f[2]||'').includes('s')?'stalkless ':'')+'cone'+((f[2]||'').includes('b')?', bracts showing':'')+((f[2]||'').includes('P')?', stout spines':(f[2]||'').includes('i')?', prickles curve inward':(f[2]||'').includes('p')?', prickly':'')+((f[2]||'').includes('k')?', knobbed':'')+((f[2]||'').includes('c')?', stays closed':'')+((f[2]||'').includes('t')?', thin papery scales':'')+((f[2]||'').includes('d')?', split like a duck bill':''),
  fl:()=>({dog:'large white bracts round the flower head',mag:'creamy cup-shaped flowers',puff:'pink powder-puff flowers',urn:'small urn-shaped flowers',truss:'trusses of large flowers',pea:'yellow pea flowers, flat pods',blue:'clusters of small blue flowers',mix:'clusters of small flowers, white to blue by species',white:'clusters of small white flowers',plume:'drooping cream flower plumes'})[f[1]]};
 if(F[f[0]])out.push(F[f[0]]());const b=t.bk.split(':')[0];if(W.bark[b])out.push(W.bark[b]);if(t.acc&&!t.ever)out.push(t.acc+' in autumn');
 return out.filter(Boolean)}
// Extra field marks: the feature that separates look-alike cards, and honest wording for genus-level cards.
const notes={W13:'pale butterfly-shaped marks beneath the sprays',OR40:'white X marks beneath the sprays;round cone with shield-shaped scales',T41:'seven to nine leaflets on a stout hairy stalk;very large buds',W09:'genus card: husk thick or thin by species',
 T7:'genus card: leaflets stalked in most species',OR31:'broad leaflets, hairy when young, almost stalkless',W14:'yellow-green needles;hairy twigs;egg-shaped cone',W16:'blue-green needles;hairless twigs;cigar-shaped cone',W15:'thin notched cone scales',OR13:'thin flexible cone scales',
 W11:'cone prickles point outward',T38:'dull stalkless cone',T60:'glossy stalked cone',T30:'scale leaves in opposite pairs;prickly awl leaves on young growth',OR57:'scale leaves mostly in threes, each with a resin gland',WA5:'fine drooping foliage;scale leaves in opposite pairs',
 WA6:'western form of paper birch: same field marks',W05:'genus card: field marks shared by the elms',T9:'genus card: field marks shared by the basswoods',T34:'pinnate and twice-compound leaves on the same tree',T2:'one sharp tooth at the end of each vein',
 OR9:'genus card: leaves alternate or opposite, evergreen or deciduous by species',OR27:'genus card: leaves toothed or smooth, evergreen or deciduous by species',OR62:'genus card: leaves lance-shaped to widest above the middle by species',OR52:'margin smooth or coarsely toothed',OR19:'genus card: many species',OR12:'genus card: flat-topped or domed clusters by species',W17:'genus card: field marks shared by the sycamores',WA1:'cone breaks apart rather than opening'};
const featuresBase=features;
export const marks=id=>hasTree(id)?[...featuresBase(id),...(notes[id]||'').split(';').filter(Boolean)]:[];
export const describe=id=>marks(id).join('; ');
// Tiling motifs for the two forest sets' card backs and packet wrappers.
export const motif=set=>uri('<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44">'+(set==='west'?'<rect width="44" height="44" fill="#dfe8f3"/><path d="M0 40L12 22L20 32L30 14L44 40Z" fill="#b4c7de"/><path d="M30 14l4 7h-7Z" fill="#fff"/><path d="M8 44V34M8 34l-5 6h10ZM8 28l-4 6h8Z" fill="#2f4f7a"/>':'<rect width="44" height="44" fill="#e9dfc9"/><g transform="translate(6 2) scale(.32)">'+leafSvg(oakLeaf('garry').d,'M50 99V6','#b98a4e')+'</g><g transform="translate(26 24) scale(.18) rotate(30 50 50)">'+leafSvg(oakLeaf('black').d,'M50 99V6','#8a9a5a')+'</g>')+'</svg>');
export const shell=(seed,p1,p2,back,body)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><filter id="h" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="'+seed+'" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6"/></filter><pattern id="tx" width="5" height="4" patternUnits="userSpaceOnUse"><path d="M0 3q1.2 -2.6 2.5 0M2.5 1q1.2 -2.6 2.5 0" fill="none" stroke="#1d2a14" stroke-width=".4" opacity=".5"/></pattern><filter id="b"><feGaussianBlur stdDeviation="5"/></filter>'
 +'<linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1d2a14" stop-opacity=".3"/></linearGradient><radialGradient id="fr" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1d10" stop-opacity=".28"/></radialGradient><filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="'+seed+'"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .3 0 0 0 0 .2 0 0 0 .9 -.42"/></filter><filter id="w" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.5"/></filter>'
 +'<linearGradient id="p" x2="0" y2="1"><stop offset="0" stop-color="'+p1+'"/><stop offset="1" stop-color="'+p2+'"/></linearGradient></defs>'
 +'<rect width="100" height="100" fill="url(#p)"/>'+back+'<g filter="url(#h)">'+body+'</g><rect width="100" height="100" filter="url(#g)" opacity=".5"/><rect x=".8" y=".8" width="98.4" height="98.4" fill="none" stroke="#6a5a3a" stroke-width=".5" opacity=".5"/></svg>';
export {blade,veins,leafSvg,place,f,INK,uri,hash,fruit,palmLeaf,compound,needles};
