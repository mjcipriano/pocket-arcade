// Botanical plates for the non-forest sets, drawn as SVG from a table of identification traits.
// Cut Flower Studio: a cut stem in a glass, the flower or foliage as the hero.
// Trait line: hero | leaves | field marks (shown as labels and read out as alt text; ';' separated)
import {shell,blade,veins,leafSvg,place,f,INK,uri,hash,palmLeaf,compound} from './treeart.mjs';
export const traits={
// ---- Cut Flower Studio ----
F102:'cluster,fl=fuzzy|opp:ov:c|fuzzy button clusters with no ray florets;soft toothed leaves in pairs',
F105:'lily,k=3,streak,small|alt:la:e|six tepals, the inner ones streaked;loose umbel of blooms;leaves twist on their stalks',
F106:'radial,n=7,center=dark|divided|ring of petal-like sepals round a dark centre;ruffled divided leaves',
F107:'umbel,flat|feather|flat umbrella clusters of tiny yellow flowers;threadlike leaves',
F108:'spike,fl=open|opp:la:s|open-faced two-lipped blooms in pairs up the spike;narrow toothed leaves',
F110:'spike,fl=lip|alt:la:e|hinged two-lipped "dragon mouth" flowers;upright spike opening from the bottom',
F114:'daisy,n=26,ray=n|alt:la:e|yellow disc ringed by narrow violet rays',
F115:'plume|divided|airy branched plume;divided toothed leaves',
F116:'radial,n=4,center=yellow,k=3,small|alt:ro:c|small flowers with yellow stamens;round glossy waxy leaves',
F117:'double,layers=4|alt:he:s|large rose-like double flowers;pointed lopsided toothed leaves;tuber',
F121:'daisy,n=22,layers=2|alt:ov:C|layered ray florets round a yellow disc;coarsely toothed leaves',
F122:'bell,k=3|alt:ov:s|bell of fused petals with five pointed lobes',
F123:'flag|paddle|broad paddle leaves sheathing the stem;flamboyant irregular flowers at the top;rhizome',
F125:'crest|alt:la:e|velvety folded crest (other cultivars carry flame-shaped plumes)',
F126:'daisy,n=10,ray=f,dr=.22,disc=#4a3a8a|alt:li:e|fringed trumpet-shaped outer florets;scaly bracts under the head;narrow grey-green leaves',
F128:'sprig,fl=star5|needle|small waxy five-petalled flowers;fine needle-like leaves',
F130:'daisy,n=24,layers=4,dr=.1|alt:lobed|head of many layered florets;lobed leaves, alternate',
F131:'radial,n=6,shape=point,center=stamens,big|opp:tri|six to eight broad pointed sepals round a boss of stamens;opposite leaves on twining stalks',
F137:'cyclamen|basal:heart|petals swept sharply upward;heart-shaped leaves marbled with silver',
F140:'daisy,n=18,layers=5,dr=0,ray=b|opp:ov:s|fully double head in geometric layers;opposite toothed leaves;tuberous roots',
F142:'spike,fl=spur,airy|feather|spurred flowers on an airy raceme;finely cut ferny leaves',
F143:'orchid,k=4|alt:la:e|sprays of flat-faced orchid flowers;jointed cane-like stems',
F144:'double,fringe|opp:li:e|fringed petal edges;narrow blue-green leaves paired at swollen nodes',
F150:'poinsettia|alt:ov:e|red bracts are modified leaves;tiny yellow true flowers in the centre',
F151:'double,layers=3,open|opp:ov:e|rose-like cupped flowers;smooth blue-green leaves in pairs',
F157:'spike,fl=funnel,arch|basal:sword|one-sided row of funnels bent away from the stem tip;narrow sword leaves',
F158:'double,layers=3|opp:el:e|waxy white pinwheel flower;glossy leaves in pairs',
F159:'daisy,n=30,layers=2,dr=.22,disc=#5a4a20|basal:lobed|large daisy on a leafless stalk;two rings of rays;basal rosette',
F161:'globe,type=clover|opp:el:e|papery clover-like globes;opposite leaves',
F166:'radial,n=5,center=column,big|alt:ov:s|five broad petals;long column of joined stamens',
F170:'spike,fl=star,dense,thick|basal:strap|dense column of waxy starry bells;thick strap leaves;bulb',
F171:'cluster,fl=four,big|opp:ov:s|rounded mophead of four-parted florets;large toothed leaves in pairs',
F173:'radial,n=5,shape=heart,center=eye,big|alt:la:s|flat five-petalled flower;long pointed leaves on fleshy stems',
F175:'iris|basal:narrow|three upright standards;three spreading falls with a yellow signal',
F176:'bracts,droop|opp:ov:e|overlapping shrimp-coloured bracts in an arching spike;small white tubular flowers peep out',
F178:'daisy,n=22|alt:la:s|white rays round a yellow disc;toothed dark leaves',
F179:'spike,fl=fuzzy,topdown,dense|alt:li:e|fuzzy purple spike opening from the top down;grass-like leaves',
F180:'lily,spots|alt:la:e|six tepals and six prominent stamens;leaves all the way up the stem;scaly bulb',
F181:'cluster,fl=paper,flat|basal:lobed|papery coloured calyces that keep their colour dry;winged stems',
F182:'cluster,fl=four,small,k=3|alt:li:e|tiny four-petalled flowers in domed clusters;low mound',
F185:'spike,fl=four,dense|alt:la:e|dense upright spike of four-petalled flowers;grey-green leaves',
F187:'daff|basal:strap|central trumpet ringed by six segments;strap leaves;bulb',
F191:'double,layers=5,big,ruffle|divided|large many-petalled bowl;divided leaves',
F194:'cluster,fl=five,ball|alt:ro:zone|rounded umbel on a long stalk;round scalloped leaf with a dark zone',
F195:'cluster,fl=star5|opp:la:e|domed clusters of five-pointed stars;opposite veined leaves',
F198:'funnel|alt:ov:e|broad funnel of fused petals;soft, often sticky leaves',
F203:'tiers|basal:ro|small flowers in tiers up the stalk;soft scalloped basal leaves',
F204:'protea|alt:el:e|cup of pointed bracts round a dome of tiny flowers;leathery leaves',
F205:'double,layers=6,tight|divided|many paper-thin petals in tight concentric rings',
F206:'radial,n=5,center=stamens,blotch,k=3|alt:el:e|funnel blooms with long curved stamens;spotted upper lobe;small leathery leaves',
F209:'spike,fl=tube|opp:ov:s|red tubes from red calyces in an upright spike;opposite toothed leaves',
F217:'panicle,arch|alt:la:s|arching plumes of tiny golden heads',
F220:'bird|paddle|orange sepals and blue arrow-shaped petals;stiff boat-shaped bract;paddle leaves',
F222:'daisy,n=16,layers=4,dr=0,ray=b,c=#f09a20|feather|ruffled pompom head;aromatic ferny leaves',
F225:'tulip|basal:broad|upright cup of six tepals;broad smooth leaves;bulb',
F226:'cluster,fl=five,eye|opp:ov:C|flat-topped heads of five-lobed flowers;opposite toothed leaves',
F227:'pansy|alt:ov:c|five overlapping petals;dark face blotches and guide lines',
F228:'calla|basal:arrow|funnel spathe wrapped round a yellow spadix;long-stalked arrow-shaped leaves',
F229:'daisy,n=14,layers=3,dr=.18,ray=b|opp:ov:e|stiff layered rays;opposite stalkless rough leaves',
GD4:'cloud,dense|opp:li:e|cloud of tiny white flowers on wiry branching stems',
GD5:'spike,fl=cup,whorl|opp:ro:c|green shell-like calyces whorled up the stem;tiny white flower inside each',
GD6:'perfol|none|round leaves that the stem seems to pierce;small greenish-yellow umbels',
GD7:'globe,type=ball|none|perfect golden sphere on a bare stem',
GD15:'spike,fl=spur,dense,bee|divided|tall dense spire of spurred flowers;deeply divided leaves',
GD16:'globe,type=moss|opp:li:e|green mossy ball with no visible petals',
GD18:'euc|none|round silver-blue leaves in pairs;woody capsules',
GD22:'broomfern|none|upright stem with branching sprays of fine needle-like cladodes',
GD26:'lacecap|opp:ov:s|showy sepals ring a centre of tiny fertile flowers;opposite leaves',
GD27:'berries|opp:el:e|clusters of glossy berry-like fruits;opposite leaves',
GD28:'leuc|alt:la:e|red-flushed bracts round a central cone;narrow leathery leaves',
GD31:'cloud,haze|basal:broad|fine haze of tiny lavender flowers;broad basal leaves',
GD38:'double,k=3,small|rose|several small roses on one branched stem;toothed compound leaves',
GD39:'ruscus,big|none|flat leaf-like shoots;tiny flower in the middle of each',
GD40:'ruscus,arch|none|long arching stems;small glossy pointed leaf-like shoots',
GD41:'globe,type=thistle,c=#ef8a2a|alt:la:y|orange thistle tuft;overlapping spiny bracts',
GD47:'globe,type=eryngo|spiny|cone-shaped head on a ruff of stiff spiny bracts',
GD49:'spike,fl=dot,taper,thin|opp:la:s|slender tapering spike of tiny packed flowers',
GD99:'double,layers=5,high|rose|single high-centred bloom;prickly stem;toothed compound leaves',
GS1:'umbel,round,fl=funnel|basal:strap|round umbel of funnel flowers on a leafless stalk;strap leaves',
GS4:'cloud,fl=daisy|alt:li:e|masses of tiny white daisies along branching stems;narrow leaves',
GS9:'cork|none|twigs twist and curl like a corkscrew',
GS10:'cluster,fl=fringe,eye,flat|opp:la:e|dense flat head of fringed flowers;opposite leaves',
GS12:'fatsia|none|large glossy leaf with broad finger-like lobes',
GS13:'tufts|none|small tufts of needle-like cladodes spaced along wiry shoots',
GS15:'galax|none|round leathery leaf with scalloped edge;heart-shaped base',
GS17:'bracts,cone|paddle|cone of overlapping waxy bracts;leafy canes;aromatic rhizome',
GS18:'grass,arch|none|tuft of stiff narrow leaves;fine arching blades',
GS19:'grass,stiff|none|very narrow leaves in a dense crown;wiry and straight when cut',
GS20:'tassel|alt:ov:e|long dense tassels hanging downward',
GS21:'helic|paddle|bold waxy boat-shaped bracts in a zigzag;paddle leaves',
GS22:'paw|basal:sword|hairy tubular flowers split into paw-like lobes;sword leaves',
GS25:'sprig,fl=stamen|opp:la:e|white flowers with a puff of fine stamens;small aromatic leaves in pairs',
GS28:'kale|none|ruffled leaf rosette;contrasting centre colour',
GS30:'radial,n=4,shape=crinkle,center=pod,big|divided|crinkled tissue-thin petals;nodding buds;capsule seed head',
GS32:'umbel,flat,lacy|feather|lacy flat compound umbels of tiny white flowers;finely divided leaves',
GS33:'double,layers=4,eye|divided|layered flower with a green eye;finely divided leaves;claw-like storage roots',
GS34:'palm|none|fine arching feather-shaped frond',
GS35:'globe,type=pin|alt:la:e|domed head with stamens standing out like pins;frilled outer florets',
GS36:'spike,fl=star,cone|basal:strap|raceme of white star-shaped flowers;strap leaves;bulb',
GS37:'cluster,fl=tiny,flat,dense|feather|flat clusters of small flower heads;feathery finely divided leaves'
};
export const hasArt=id=>Object.hasOwn(traits,id);
const COL={red:'#c8322e',pink:'#e889ac',peach:'#f2a476',gold:'#f0c030',ivory:'#fbf6e2',purple:'#8f62c4',blue:'#5f86d6',lime:'#a8c850',green:'#5f9a4a',silver:'#a9c0b4'};
const G='#5c9448',GD='#3f7340',S='stroke="'+INK+'" stroke-width=".7" stroke-linejoin="round"';
const opts=str=>{const [kind,...rest]=str.split(','),o={kind};for(const x of rest){const [k,v]=x.split('=');o[k]=v===undefined?true:isNaN(+v)?v:+v}return o};
const shade=(c,k)=>{const n=parseInt(c.slice(1),16),m=v=>Math.max(0,Math.min(255,Math.round(v*k)));return '#'+[n>>16,n>>8&255,n&255].map(v=>m(v).toString(16).padStart(2,'0')).join('')};
const rot=(inner,a,x=0,y=0)=>'<g transform="translate('+f(x)+' '+f(y)+') rotate('+f(a)+')">'+inner+'</g>';
const petal=(len,w,c,tip=.8,extra='')=>'<path d="M0 0C'+f(w)+' '+f(-len*.25)+' '+f(w*tip)+' '+f(-len*.9)+' 0 '+f(-len)+'C'+f(-w*tip)+' '+f(-len*.9)+' '+f(-w)+' '+f(-len*.25)+' 0 0Z" fill="'+c+'" '+S+extra+'/>';
const ring=(n,len,w,c,a0=0,tip=.8)=>{let s='';for(let i=0;i<n;i++)s+=rot(petal(len,w,c,tip),a0+i*360/n);return s};
const dot=(x,y,r,c,st=true)=>'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="'+c+'"'+(st?' '+S:'')+'/>';
// ---- single blooms, drawn round (0,0); R is the outer radius ----
function bloom(o,c,R){
 const k=o.kind,dk=shade(c,.72),lt=shade(c,1.18);
 if(k==='daisy'){const L=o.layers||1,dr=o.dr??.26;let s='';for(let l=0;l<L;l++){const len=R*(1-l*(.62/L)),w=o.ray==='b'?len*.26:o.ray==='f'?len*.3:len*.13;
   if(o.ray==='f')for(let i=0;i<o.n;i++)s+=rot('<path d="M0 0L'+f(-w)+' '+f(-len*.8)+'L'+f(-w*.5)+' '+f(-len)+'L0 '+f(-len*.82)+'L'+f(w*.5)+' '+f(-len)+'L'+f(w)+' '+f(-len*.8)+'Z" fill="'+c+'" '+S+'/>',i*360/o.n);
   else s+=ring(o.n,len,w,l%2?lt:c,l*(180/o.n),o.ray==='b'?.95:.8)}
  return s+(dr?dot(0,0,R*dr,o.disc||'#e3b62a')+'<circle r="'+f(R*dr*.6)+'" fill="none" stroke="'+INK+'" stroke-width=".5" stroke-dasharray=".6 1" opacity=".6"/>':dot(0,0,R*.1,lt))}
 if(k==='double'){const L=o.layers||4;let s='';for(let l=0;l<L;l++){const r=R*(1-l/(L+.6)),n=Math.max(3,(o.tight?9:7)-l),w=r*(o.high?.62:.7);for(let i=0;i<n;i++){const a=i*360/n+l*37;
    s+=rot(o.fringe?'<path d="M0 0C'+f(w)+' '+f(-r*.3)+' '+f(w)+' '+f(-r*.8)+' '+f(w*.7)+' '+f(-r)+'l'+f(-w*.23)+' '+f(r*.09)+'l'+f(-w*.23)+' '+f(-r*.09)+'l'+f(-w*.24)+' '+f(r*.09)+'l'+f(-w*.24)+' '+f(-r*.09)+'l'+f(-w*.23)+' '+f(r*.09)+'l'+f(-w*.23)+' '+f(-r*.09)+'C'+f(-w)+' '+f(-r*.8)+' '+f(-w)+' '+f(-r*.3)+' 0 0Z" fill="'+(l%2?lt:c)+'" '+S+'/>':petal(r,w,l%2?lt:c,o.ruffle?1.15:1),a)}}
  return s+(o.open?dot(0,0,R*.14,'#e3c040'):o.eye?dot(0,0,R*.16,'#7a9a3a'):o.high?'<path d="M'+f(-R*.2)+' 0A'+f(R*.2)+' '+f(R*.2)+' 0 1 1 '+f(R*.2)+' 0A'+f(R*.12)+' '+f(R*.12)+' 0 1 0 '+f(-R*.04)+' 0" fill="'+dk+'" '+S+'/>':'<path d="M'+f(-R*.14)+' 0a'+f(R*.14)+' '+f(R*.14)+' 0 1 0 '+f(R*.28)+' 0" fill="'+dk+'" '+S+'/>')}
 if(k==='radial'){const n=o.n||5,w=o.shape==='point'?R*.3:R*(n<=4?.62:n===5?.52:.4);let s='';
  for(let i=0;i<n;i++)s+=rot(o.shape==='heart'?'<path d="M0 0C'+f(w)+' '+f(-R*.3)+' '+f(w*1.1)+' '+f(-R)+' '+f(w*.3)+' '+f(-R)+'L0 '+f(-R*.86)+'L'+f(-w*.3)+' '+f(-R)+'C'+f(-w*1.1)+' '+f(-R)+' '+f(-w)+' '+f(-R*.3)+' 0 0Z" fill="'+c+'" '+S+'/>':o.shape==='crinkle'?'<path d="M0 0C'+f(w*1.2)+' '+f(-R*.2)+' '+f(w*1.3)+' '+f(-R*.8)+' '+f(w*.8)+' '+f(-R*.96)+'q'+f(-w*.2)+' '+f(R*.08)+' '+f(-w*.4)+' 0q'+f(-w*.2)+' '+f(-R*.08)+' '+f(-w*.4)+' 0q'+f(-w*.2)+' '+f(R*.08)+' '+f(-w*.4)+' 0q'+f(-w*.2)+' '+f(-R*.08)+' '+f(-w*.4)+' 0C'+f(-w*1.3)+' '+f(-R*.8)+' '+f(-w*1.2)+' '+f(-R*.2)+' 0 0Z" fill="'+c+'" '+S+'/><path d="M0 0L'+f(w*.4)+' '+f(-R*.8)+'M0 0L'+f(-w*.4)+' '+f(-R*.8)+'" stroke="'+dk+'" stroke-width=".4" fill="none"/>':petal(R,w,c,o.shape==='point'?.5:1.05)+(o.blotch&&i===0?[[-2,-R*.5],[2,-R*.6],[0,-R*.4],[-3,-R*.7],[3,-R*.45]].map(([x,y])=>dot(x,y,.9,dk,false)).join(''):''),i*360/n+(n%2?0:180/n));
  const ce=o.center;if(ce==='dark')s+=dot(0,0,R*.26,'#2a2238')+'<circle r="'+f(R*.34)+'" fill="none" stroke="#2a2238" stroke-width="1.2" stroke-dasharray=".8 1.4"/>';
  else if(ce==='column')s+='<path d="M0 0L'+f(R*.2)+' '+f(-R*.9)+'" stroke="#f3d24a" stroke-width="2.4" stroke-linecap="round"/>'+[.5,.62,.74,.86].map(u=>dot(R*.2*u+1.4,-R*.9*u,1.1,'#f6e27a')).join('')+dot(R*.2,-R*.92,1.7,'#b8322e')+dot(0,0,R*.16,dk);
  else if(ce==='stamens'){for(let i=0;i<(o.blotch?5:14);i++){const a=(o.blotch?-40+i*20:i*360/14)*Math.PI/180,l=R*(o.blotch?.7:.3);s+='<path d="M0 0Q'+f(l*.6*Math.sin(a))+' '+f(-l*.5*Math.cos(a)-2)+' '+f(l*Math.sin(a))+' '+f(-l*Math.cos(a))+'" stroke="'+(o.blotch?dk:'#f6e9b0')+'" stroke-width=".7" fill="none"/>'+dot(l*Math.sin(a),-l*Math.cos(a),.9,o.blotch?'#5a3020':'#e3c040',false)}}
  else if(ce==='eye')s+=dot(0,0,R*.14,dk)+dot(0,0,R*.06,'#f6e27a',false);else if(ce==='pod')s+=dot(0,0,R*.2,'#8aa05a')+ring(8,R*.2,R*.02,'#3a4a2a')+ring(20,R*.36,R*.012,'#2a2238');else s+=dot(0,0,R*.16,'#f1d24a');
  return s}
 if(k==='lily'){let s=ring(3,R,R*.3,dk,60,.45)+ring(3,R,R*.34,c,0,.45);if(o.streak)s+=ring(3,R*.8,R*.03,'#6a2a1a',0);if(o.spots)for(let i=0;i<14;i++){const a=i*2.4,r=R*(.25+(i%4)*.1);s+=dot(r*Math.sin(a),-r*Math.cos(a),.8,'#7a2a1a',false)}
  for(let i=0;i<6;i++){const a=i*60+30,q=a*Math.PI/180;s+='<path d="M0 0L'+f(R*.52*Math.sin(q))+' '+f(-R*.52*Math.cos(q))+'" stroke="#dfe6b0" stroke-width=".8"/>'+rot('<rect x="-.9" y="-2.4" width="1.8" height="4.8" rx=".9" fill="#a5521e"/>',a+90,R*.52*Math.sin(q),-R*.52*Math.cos(q))}return s+dot(0,0,R*.08,'#9ab05a')}
 if(k==='funnel'){let s='<path d="'+Array.from({length:41},(_,i)=>{const a=i/40*6.283,r=R*(.92+.08*Math.cos(a*5));return (i?'L':'M')+f(r*Math.sin(a))+' '+f(-r*Math.cos(a))}).join('')+'Z" fill="'+c+'" '+S+'/>';for(let i=0;i<5;i++)s+=rot('<path d="M0 0V'+f(-R*.86)+'M0 0L'+f(R*.12)+' '+f(-R*.6)+'M0 0L'+f(-R*.12)+' '+f(-R*.6)+'" stroke="'+dk+'" stroke-width=".6" fill="none"/>',i*72);return s+dot(0,0,R*.2,shade(c,.5))+dot(0,0,R*.08,'#f1e08a',false)}
 if(k==='pansy'){const p=(a,x,y,r,col)=>rot('<ellipse cx="0" cy="'+f(-r*.8)+'" rx="'+f(r*.8)+'" ry="'+f(r)+'" fill="'+col+'" '+S+'/>',a,x,y);let s=p(-28,0,0,R*.55,dk)+p(28,0,0,R*.55,dk)+p(-100,0,0,R*.5,c)+p(100,0,0,R*.5,c)+p(180,0,-R*.05,R*.56,c);
  s+=[-100,100,180].map(a=>rot('<path d="M0 0V'+f(-R*.5)+'M0 0L'+f(R*.14)+' '+f(-R*.42)+'M0 0L'+f(-R*.14)+' '+f(-R*.42)+'" stroke="#241a3a" stroke-width="1.2" stroke-linecap="round"/><ellipse cy="'+f(-R*.22)+'" rx="'+f(R*.16)+'" ry="'+f(R*.2)+'" fill="#2a1e44"/>',a)).join('');return s+dot(0,0,R*.1,'#f3d24a')}
 if(k==='tulip')return '<path d="M'+f(-R*.6)+' '+f(R*.5)+'C'+f(-R*.8)+' '+f(-R*.2)+' '+f(-R*.5)+' '+f(-R*.9)+' '+f(-R*.34)+' '+f(-R)+'C'+f(-R*.2)+' '+f(-R*.7)+' '+f(-R*.1)+' '+f(-R*.5)+' 0 '+f(-R*1.02)+'C'+f(R*.1)+' '+f(-R*.5)+' '+f(R*.2)+' '+f(-R*.7)+' '+f(R*.34)+' '+f(-R)+'C'+f(R*.5)+' '+f(-R*.9)+' '+f(R*.8)+' '+f(-R*.2)+' '+f(R*.6)+' '+f(R*.5)+'Q0 '+f(R*.8)+' '+f(-R*.6)+' '+f(R*.5)+'Z" fill="'+c+'" '+S+'/><path d="M0 '+f(-R*1.02)+'C'+f(-R*.36)+' '+f(-R*.4)+' '+f(-R*.3)+' '+f(R*.3)+' 0 '+f(R*.62)+'C'+f(R*.3)+' '+f(R*.3)+' '+f(R*.36)+' '+f(-R*.4)+' 0 '+f(-R*1.02)+'Z" fill="'+lt+'" '+S+'/>';
 if(k==='bell')return '<path d="M'+f(-R*.3)+' '+f(-R*.7)+'C'+f(-R*.6)+' '+f(-R*.3)+' '+f(-R*.6)+' '+f(R*.3)+' '+f(-R*.8)+' '+f(R*.7)+'L'+f(-R*.4)+' '+f(R*.5)+'L'+f(-R*.2)+' '+f(R*.8)+'L0 '+f(R*.52)+'L'+f(R*.2)+' '+f(R*.8)+'L'+f(R*.4)+' '+f(R*.5)+'L'+f(R*.8)+' '+f(R*.7)+'C'+f(R*.6)+' '+f(R*.3)+' '+f(R*.6)+' '+f(-R*.3)+' '+f(R*.3)+' '+f(-R*.7)+'Z" fill="'+c+'" '+S+'/><path d="M'+f(-R*.3)+' '+f(-R*.7)+'l'+f(R*.1)+' '+f(-R*.22)+'h'+f(R*.4)+'l'+f(R*.1)+' '+f(R*.22)+'Z" fill="'+G+'" '+S+'/><path d="M0 '+f(R*.2)+'V'+f(R*.74)+'" stroke="#f1e08a" stroke-width="1.2"/>';
 if(k==='cyclamen')return ring(5,R,R*.3,c,0,.9).replace(/rotate\(([\d.-]+)\)/g,(m,a)=>'rotate('+f((+a>180?+a-360:+a)*.26)+')')+'<path d="M'+f(-R*.24)+' '+f(R*.04)+'q'+f(R*.24)+' '+f(R*.3)+' '+f(R*.48)+' 0Z" fill="'+shade(c,.6)+'" '+S+'/><path d="M0 '+f(R*.16)+'C'+f(R*.2)+' '+f(R*.5)+' '+f(-R*.4)+' '+f(R*.7)+' '+f(-R*.2)+' '+f(R*1.1)+'" stroke="#8a4a5a" stroke-width="1.6" fill="none"/>';
 if(k==='iris'){const fall=a=>rot('<path d="M0 0C'+f(R*.5)+' '+f(R*.1)+' '+f(R*.5)+' '+f(R*.8)+' 0 '+f(R*.95)+'C'+f(-R*.5)+' '+f(R*.8)+' '+f(-R*.5)+' '+f(R*.1)+' 0 0Z" fill="'+c+'" '+S+'/><path d="M0 '+f(R*.1)+'V'+f(R*.56)+'" stroke="#f3d24a" stroke-width="'+f(R*.14)+'" stroke-linecap="round"/>',a);
  return fall(62)+fall(-62)+rot(petal(R,R*.26,lt,.9),-26)+rot(petal(R,R*.26,lt,.9),26)+petal(R*1.05,R*.28,lt,.9)+fall(0).replace('rotate(0)','scale(.9)')}
 if(k==='daff')return ring(6,R,R*.36,o.c2||'#f6e27a',0,.6)+'<path d="'+Array.from({length:25},(_,i)=>{const a=i/24*6.283,r=R*.42*(1+.1*Math.cos(a*8));return (i?'L':'M')+f(r*Math.sin(a))+' '+f(-r*Math.cos(a))}).join('')+'Z" fill="'+shade(c,.94)+'" '+S+'/>'+dot(0,0,R*.26,shade(c,.78))+ring(6,R*.16,R*.03,'#7a5a1a');
 if(k==='calla')return '<path d="M0 '+f(R)+'C'+f(-R*.9)+' '+f(R*.2)+' '+f(-R*.7)+' '+f(-R*.9)+' '+f(R*.1)+' '+f(-R*1.1)+'C'+f(R*.5)+' '+f(-R*.6)+' '+f(R*.8)+' '+f(-R*.2)+' '+f(R*.5)+' '+f(R*.2)+'C'+f(R*.3)+' '+f(R*.6)+' '+f(R*.1)+' '+f(R*.8)+' 0 '+f(R)+'Z" fill="'+c+'" '+S+'/><path d="M'+f(R*.1)+' '+f(-R*1.1)+'C'+f(-R*.2)+' '+f(-R*.4)+' '+f(-R*.1)+' '+f(R*.3)+' 0 '+f(R)+'" fill="none" stroke="'+dk+'" stroke-width=".7"/><path d="M'+f(R*.04)+' '+f(R*.5)+'L'+f(R*.12)+' '+f(-R*.5)+'" stroke="#eac23a" stroke-width="'+f(R*.16)+'" stroke-linecap="round"/>';
 if(k==='orchid'){const pc=c,s=rot(petal(R,R*.2,lt,.8),0)+rot(petal(R,R*.2,lt,.8),125)+rot(petal(R,R*.2,lt,.8),-125)+rot(petal(R*.95,R*.42,pc,1),68)+rot(petal(R*.95,R*.42,pc,1),-68);return s+'<path d="M0 0C'+f(R*.34)+' '+f(R*.1)+' '+f(R*.3)+' '+f(R*.7)+' 0 '+f(R*.8)+'C'+f(-R*.3)+' '+f(R*.7)+' '+f(-R*.34)+' '+f(R*.1)+' 0 0Z" fill="'+shade(c,.62)+'" '+S+'/>'+dot(0,0,R*.1,'#f6f0d0')}
 return dot(0,0,R,c)}
// ---- stems, leaves and whole-stem heroes in the 100x100 plate ----
const stem=(x1,y1,x2,y2,w=1.8,col=GD)=>'<path d="M'+f(x1)+' '+f(y1)+'Q'+f((x1+x2)/2+2)+' '+f((y1+y2)/2)+' '+f(x2)+' '+f(y2)+'" stroke="'+col+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
const strap=(x,y,dx,len,w,col=G)=>'<path d="M'+f(x-w/2)+' '+f(y)+'Q'+f(x+dx*.3)+' '+f(y-len*.6)+' '+f(x+dx)+' '+f(y-len)+'Q'+f(x+dx*.5+w)+' '+f(y-len*.5)+' '+f(x+w/2)+' '+f(y)+'Z" fill="'+col+'" '+S+'/><path d="M'+f(x)+' '+f(y)+'Q'+f(x+dx*.4+w*.3)+' '+f(y-len*.55)+' '+f(x+dx)+' '+f(y-len)+'" stroke="'+INK+'" stroke-width=".4" fill="none" opacity=".5"/>';
function leaves(spec,x,top,bot,col=G){
 const p=spec.split(':'),k=p[0];let s='';if(k==='none')return '';
 if(k==='opp'||k==='alt'){if(p[1]==='tri'||p[1]==='lobed'){const L=p[1]==='lobed'?palmLeaf('syc'):null;for(const [y,sg] of [[bot-8,1],[bot-22,-1]])s+=p[1]==='lobed'?place(leafSvg(L.d,L.vein,col),x,y,sg*62,.26):[0,48,-48].map(a=>place(leafSvg(blade('ov','e',{n:14}).d,'M50 99V8',col),x+sg*9,y-5,sg*62+a,.15)).join('')+stem(x,y,x+sg*9,y-5,1);return s}
  const b=blade(p[1]==='zone'?'ro':p[1],p[2]==='zone'?'c':p[2]||'e',{n:22}),v=veins(b,''),leaf=leafSvg(b.d,v,p[1]==='li'?'#8fb0a0':col)+(p[1]==='zone'?'<path d="M50 34a22 22 0 1 0 .1 0" fill="none" stroke="#5a3a2a" stroke-width="7" opacity=".45"/>':''),sc=p[1]==='li'?.3:p[1]==='ro'||p[1]==='zone'?.2:.24,ys=[bot-6,bot-19,bot-31].filter(y=>y>top+4);
  ys.forEach((y,i)=>{s+=k==='opp'?place(leaf,x,y,64,sc)+place(leaf,x,y,-64,sc):place(leaf,x,y,i%2?-58:58,sc)});return s}
 if(k==='basal'){const t=p[1];if(t==='strap'||t==='sword'||t==='narrow'||t==='broad'){const w=t==='broad'?9:t==='strap'?5:t==='sword'?3.6:2.6,L=bot-top;return strap(x-3,bot+6,-14,L*(t==='broad'?.7:.9),w,col)+strap(x+3,bot+6,13,L*(t==='broad'?.62:.8),w,col)+(t==='broad'?'':strap(x,bot+6,5,L*.95,w*.9,GD))}
  if(t==='heart'){const b=blade('he','e',{n:22}),leaf=leafSvg(b.d,veins(b,''),GD)+'<path d="M50 30C34 44 30 60 40 74M50 30C66 44 70 60 60 74" stroke="#cfe0d0" stroke-width="5" fill="none" opacity=".75"/>';return place(leaf,x-13,bot+4,-30,.3)+place(leaf,x+14,bot+5,32,.3)+place(leaf,x,bot+7,4,.26)}
  if(t==='arrow')return [[-16,-24],[15,20]].map(([dx,a])=>stem(x,bot+6,x+dx,bot-12,1.4)+rot('<path d="M0 0L7 8L3 6L0 -22L-3 6L-7 8Z" fill="'+col+'" '+S+'/>',a,x+dx,bot-14)).join('');
  if(t==='ro'||t==='lobed'||t==='broad2'){const b=blade(t==='ro'?'ob':'la',t==='ro'?'c':'C',{n:20}),leaf=leafSvg(b.d,veins(b,''),col);return [-70,-38,38,70].map(a=>place(leaf,x,bot+7,a,.26)).join('')}}
 if(k==='feather'){for(const [y,sg] of [[bot-4,1],[bot-18,-1],[bot-30,1]]){if(y<top+4)continue;const x2=x+sg*16,y2=y-9;s+='<path d="M'+x+' '+y+'L'+x2+' '+y2+'" stroke="'+col+'" stroke-width=".9" fill="none"/>';for(let j=1;j<6;j++){const u=j/6,bx=x+(x2-x)*u,by=y+(y2-y)*u;s+='<path d="M'+f(bx)+' '+f(by)+'l'+f(sg*3)+' -6M'+f(bx)+' '+f(by)+'l'+f(sg*5)+' 3" stroke="'+col+'" stroke-width=".8" fill="none" stroke-linecap="round"/>'}}return s}
 if(k==='divided'){const L=palmLeaf('silver');return place(leafSvg(L.d,L.vein,col),x,bot-5,58,.25)+place(leafSvg(L.d,L.vein,col),x,bot-20,-60,.24)}
 if(k==='paddle'){const b=blade('el','e',{n:24}),leaf=leafSvg(b.d,veins(b,'par'),col);return place(leaf,x,bot+2,-34,.5)+place(leaf,x,bot-6,36,.44)}
 if(k==='needle'){for(let y=bot;y>top+4;y-=3.4)s+='<path d="M'+x+' '+f(y)+'l5 -4M'+x+' '+f(y-1.6)+'l-5 -4" stroke="'+col+'" stroke-width="1" stroke-linecap="round"/>';return s}
 if(k==='rose'){for(const [y,sg] of [[bot-5,1],[bot-22,-1]])s+='<g transform="translate('+f(x)+' '+f(y)+') rotate('+(sg*62)+') scale(.26) translate(-50 -100)">'+compound(5,'ov','s',col)+'</g>';return s+[bot-12,bot-28].map((y,i)=>'<path d="M'+x+' '+y+'l'+(i?-3:3)+' 1.6l'+(i?3:-3)+' 1Z" fill="#8a4a3a"/>').join('')}
 if(k==='spiny'){const b=blade('ov','y',{n:40});return place(leafSvg(b.d,'M50 99V8','#8fa8b0'),x,bot-4,60,.24)+place(leafSvg(b.d,'M50 99V8','#8fa8b0'),x,bot-18,-60,.22)}
 return s}
const floret=(type,x,y,r,c,a=0)=>{const dk=shade(c,.7);
 if(type==='star5'||type==='five'||type==='four'||type==='star'||type==='fringe'){const n=type==='four'?4:type==='star'?6:5;return rot(ring(n,r,r*(type==='star5'||type==='star'?.3:.52),c,0,type==='star5'||type==='star'?.4:1)+dot(0,0,r*.24,type==='star'?'#9ab05a':'#f6e9b0',false),a,x,y)}
 if(type==='funnel')return rot('<path d="M0 0L'+f(-r*.7)+' '+f(-r*1.5)+'Q0 '+f(-r*1.9)+' '+f(r*.7)+' '+f(-r*1.5)+'Z" fill="'+c+'" '+S+'/><path d="M0 '+f(-r*.4)+'V'+f(-r*1.5)+'" stroke="'+dk+'" stroke-width=".4"/>',a,x,y);
 if(type==='lip')return rot('<path d="M0 0C'+f(-r)+' '+f(-r*.4)+' '+f(-r)+' '+f(-r*1.4)+' 0 '+f(-r*1.5)+'C'+f(r*1.2)+' '+f(-r*1.5)+' '+f(r*1.2)+' '+f(-r*.9)+' '+f(r*.3)+' '+f(-r*.8)+'C'+f(r*1.3)+' '+f(-r*.7)+' '+f(r*1.1)+' 0 0 0Z" fill="'+c+'" '+S+'/><ellipse cx="'+f(r*.5)+'" cy="'+f(-r*.78)+'" rx="'+f(r*.3)+'" ry="'+f(r*.18)+'" fill="#f6e27a"/>',a,x,y);
 if(type==='spur')return rot(ring(5,r,r*.46,c)+'<path d="M0 0Q'+f(-r*1.2)+' '+f(r*.2)+' '+f(-r*1.7)+' '+f(-r*.5)+'" stroke="'+dk+'" stroke-width="1" fill="none" stroke-linecap="round"/>'+dot(0,0,r*.3,'#fbf6e2',false),a,x,y);
 if(type==='open')return rot('<path d="M0 0C'+f(-r)+' '+f(-r*.2)+' '+f(-r)+' '+f(-r)+' 0 '+f(-r*.9)+'C'+f(r)+' '+f(-r)+' '+f(r)+' '+f(-r*.2)+' 0 0Z" fill="'+c+'" '+S+'/><ellipse cy="'+f(-r*.4)+'" rx="'+f(r*.3)+'" ry="'+f(r*.22)+'" fill="#fbf6e2"/>',a,x,y);
 if(type==='tube')return rot('<path d="M'+f(-r*.4)+' 0h'+f(r*.8)+'l'+f(r*.2)+' '+f(-r*.9)+'h'+f(-r*1.2)+'Z" fill="'+dk+'" '+S+'/><path d="M'+f(-r*.3)+' '+f(-r*.9)+'L'+f(-r*.2)+' '+f(-r*2.3)+'Q'+f(r*.3)+' '+f(-r*2.6)+' '+f(r*.3)+' '+f(-r*.9)+'Z" fill="'+c+'" '+S+'/>',a,x,y);
 if(type==='cup')return rot('<path d="M0 0C'+f(-r*1.2)+' '+f(-r*.2)+' '+f(-r*1.3)+' '+f(-r*1.2)+' '+f(-r*.9)+' '+f(-r*1.4)+'Q0 '+f(-r*1.1)+' '+f(r*.9)+' '+f(-r*1.4)+'C'+f(r*1.3)+' '+f(-r*1.2)+' '+f(r*1.2)+' '+f(-r*.2)+' 0 0Z" fill="'+c+'" '+S+'/>'+dot(0,-r*.7,r*.24,'#fbf8ea',false),a,x,y);
 if(type==='fuzzy')return dot(x,y,r,c)+Array.from({length:10},(_,i)=>{const q=i*.63;return '<path d="M'+f(x)+' '+f(y)+'l'+f(r*1.5*Math.cos(q))+' '+f(-r*1.5*Math.abs(Math.sin(q)))+'" stroke="'+shade(c,1.15)+'" stroke-width=".5"/>'}).join('');
 if(type==='paper')return rot('<path d="M0 0L'+f(-r)+' '+f(-r*1.3)+'h'+f(r*2)+'Z" fill="'+c+'" '+S+'/>'+dot(0,-r*1.3,r*.34,'#fbf8ea',false),a,x,y);
 if(type==='daisy')return rot(ring(9,r,r*.22,'#fbf8ea')+dot(0,0,r*.34,'#e3b62a',false),a,x,y);
 return dot(x,y,r,c)};
function hero(o,c,leafSpec){
 const k=o.kind,dk=shade(c,.72),lt=shade(c,1.2);let s='',top=40;
 const heads=(R,cy=34)=>{const n=o.k||1,pos=n===1?[[50,cy,R]]:n===3?[[50,cy-6,R*.66],[33,cy+10,R*.56],[68,cy+8,R*.56]]:[[40,20,R*.44],[60,30,R*.44],[42,42,R*.44],[60,54,R*.4]];let t='';for(const [x,y,r] of pos)t+=stem(50,97,x,y,1.8)+(o.kind==='bell'||o.kind==='tulip'?'':'');for(const [x,y,r] of pos)t+='<g transform="translate('+x+' '+y+')">'+bloom(o,c,r)+'</g>';top=n===1?cy+R:cy+18;return t};
 if(['daisy','double','radial','lily','funnel','pansy','iris','daff','orchid'].includes(k))s=heads(o.big?29:o.small?20:26,o.big?33:34);
 else if(k==='tulip'||k==='calla'){s=stem(50,97,50,48,2.4)+'<g transform="translate(50 30)">'+bloom(o,c,22)+'</g>';top=52}
 else if(k==='bell'){s=stem(50,97,50,12,1.6);[[36,26,-24],[62,36,22],[40,50,-20]].forEach(([x,y,a])=>{s+=stem(50,y-12,x,y-9,1)+rot(bloom(o,c,11),a,x,y)});top=60}
 else if(k==='cyclamen'){s=stem(50,97,52,40,1.6,'#8a4a5a')+'<g transform="translate(50 26)">'+bloom(o,c,24)+'</g>'+stem(66,97,72,58,1.2,'#8a4a5a')+'<g transform="translate(71 50) scale(.5)">'+bloom(o,c,24)+'</g>';top=64}
 else if(k==='spike'||k==='tiers'){const dense=o.dense,len=o.thick?46:o.cone?44:60,y0=10,n=o.thick?18:dense?20:o.airy?11:o.whorl?18:16;s=stem(50,97,50,y0,o.thick?3:1.8);
  if(o.arch){s=stem(50,97,46,40,1.8)+'<path d="M46 40Q48 22 80 20" stroke="'+GD+'" stroke-width="1.6" fill="none"/>';for(let i=0;i<7;i++){const x=52+i*4.4,y=27-i*1.2;s+=floret('funnel',x,y,7-i*.6,i>4?shade(c,.85):c,-8)}top=44}
  else{for(let i=0;i<n;i++){const u=i/(n-1),y=y0+4+u*len,side=k==='tiers'||o.whorl?[-1,0,1][i%3]:i%2?1:-1,wide=(o.taper?2+u*5:o.cone?3+u*9:o.thick?8:dense?6.5:8)*(o.thin?.6:1),x=50+side*wide*(dense?(.4+((i*7)%5)/6):1),open=o.topdown?u<.6:u>.25,r=(o.thick?4.8:dense?4.4:o.fl==='dot'?2:4.6)*(o.taper?.5+u*.6:1);
    if(!open&&!o.whorl)s+=dot(x,y,r*.45,o.topdown?'#7a6a8a':'#9ab05a');else s+=floret(o.fl||'dot',x,y,r,i%3?c:lt,side*(o.fl==='lip'||o.fl==='funnel'||o.fl==='tube'||o.fl==='open'?78:o.fl==='spur'?side>0?180:0:0))+(o.bee?dot(x,y,r*.3,'#fbf8ea',false):'')}
   if(k==='tiers'){s=stem(50,97,50,14,1.6);for(const [y,m] of [[18,3],[34,5],[52,6]])for(let j=0;j<m;j++){const x=50+(j-(m-1)/2)*8.5;s+=stem(50,y+7,x,y,.8)+floret('five',x,y,4.6,c)+dot(x,y,1.3,'#f3d24a',false)}}top=y0+len+8}}
 else if(k==='cluster'||k==='umbel'||k==='lacecap'){const flat=o.flat||k==='lacecap',cy=o.round||o.ball?30:28,R=o.big?27:o.small?15:22,pos=o.k===3?[[50,24,R],[31,38,R*.8],[69,36,R*.8]]:[[50,cy,R]];
  for(const [cx,y0,r] of pos){s+=stem(50,97,cx,y0+(flat?8:r*.5),1.8);const pts=[];if(k==='umbel'){const m=o.round?16:9;for(let j=0;j<m;j++){const a=(o.round?j/m*360:-70+j*140/(m-1))*Math.PI/180,rr=o.round?r:r*1.15,x=cx+rr*Math.sin(a),y=y0+(o.round?-rr*Math.cos(a)*.9:-6-Math.cos(a)*5+10);s+='<path d="M'+cx+' '+f(y0+(o.round?0:16))+'L'+f(x)+' '+f(y)+'" stroke="'+GD+'" stroke-width=".7"/>';if(o.round)pts.push([x,y,4.6]);else for(let q=-2;q<=2;q++)pts.push([x+q*2.2,y-Math.abs(q)*.3-(o.lacy?((q+j)%2)*1.6:0),o.lacy?1.3:1.5])}}
   else{const m=o.dense?46:o.big?30:22;for(let j=0;j<m;j++){const a=j*2.39996,rr=r*Math.sqrt((j+.5)/m);pts.push([cx+rr*Math.cos(a),y0+rr*Math.sin(a)*(flat?.42:.82),r/(o.fl==='tiny'?7:o.big?4.6:4.2)])}}
   pts.forEach(([x,y,rr],j)=>{s+=k==='umbel'&&!o.round?dot(x,y,rr,j%3?c:lt):floret(o.fl||'five',x,y,rr,j%4?c:lt,j*40)+(o.eye?dot(x,y,rr*.28,'#fbf8ea',false):'')});
   if(k==='lacecap'){for(let j=0;j<40;j++){const a=j*2.4,rr=r*.6*Math.sqrt(j/40);s+=dot(cx+rr*Math.cos(a),y0+rr*Math.sin(a)*.5,1.2,shade(c,.75),false)}for(let j=0;j<9;j++){const a=j/9*6.283;s+=floret('four',cx+r*Math.cos(a),y0+r*Math.sin(a)*.5,5.4,c,j*30)}}}
  top=o.k===3?56:cy+(flat?16:R)+4}
 else if(k==='cloud'||k==='panicle'||k==='plume'||k==='sprig'){s=stem(50,97,50,o.arch?30:14,1.6);const br=[];
  if(k==='plume'){for(let i=0;i<9;i++){const y=14+i*5.4,l=6+i*2.2;br.push([50,y+6,50-l,y],[50,y+6,50+l,y])}for(const [x1,y1,x2,y2] of br){s+='<path d="M'+x1+' '+f(y1)+'L'+f(x2)+' '+f(y2)+'" stroke="'+dk+'" stroke-width=".7"/>';for(let j=1;j<=5;j++){const u=j/5;s+=dot(x1+(x2-x1)*u,y1+(y2-y1)*u-1,1.9,j%2?c:lt,false)}}s+=dot(50,12,2.4,c,false);top=66}
  else if(k==='panicle'){for(const [dx,dy] of [[-34,-6],[-22,-16],[22,-18],[36,-6],[4,-22]]){const x2=50+dx,y2=34+dy;s+='<path d="M50 34Q'+f(50+dx*.5)+' '+f(34+dy*1.6)+' '+f(x2)+' '+f(y2)+'" stroke="'+GD+'" stroke-width=".9" fill="none"/>';for(let j=1;j<=8;j++){const u=j/8,x=50+dx*u,y=34+dy*(1.6*u*(1-u)*2+u*u)-2;s+=dot(x,y-1.4,2,c,false)+dot(x+1.5,y-3.2,1.3,lt,false)}}top=44}
  else if(k==='sprig'){for(let i=0;i<7;i++){const y=18+i*8,sg=i%2?1:-1,x=50+sg*(9+(i%3)*3);s+=stem(50,y+5,x,y,.8)+(o.fl==='stamen'?floret('five',x,y,5,c)+Array.from({length:10},(_,j)=>'<path d="M'+x+' '+y+'l'+f(5*Math.cos(j*.63))+' '+f(-5*Math.sin(j*.63)-1)+'" stroke="#f6f0d0" stroke-width=".5"/>').join(''):floret('star5',x,y,5.4,c)+dot(x,y,1.5,shade(c,.6),false))}top=18}
  else{const m=o.dense?70:o.haze?60:o.fl==='daisy'?26:44;for(let i=0;i<7;i++){const a=(-80+i*27)*Math.PI/180,l=24+((i*5)%9);s+='<path d="M50 '+(o.haze?60:56)+'Q'+f(50+l*.4*Math.sin(a))+' '+f(46-l*.5)+' '+f(50+l*1.3*Math.sin(a))+' '+f(52-l*1.4*Math.cos(a)*.9)+'" stroke="'+GD+'" stroke-width=".6" fill="none"/>'}
   for(let j=0;j<m;j++){const a=j*2.39996,rr=30*Math.sqrt((j+.5)/m),x=50+rr*Math.cos(a)*1.15,y=32+rr*Math.sin(a)*.8;s+=o.fl==='daisy'?floret('daisy',x,y,3.6,c,j*50):dot(x,y,o.haze?1.2:o.dense?1.7:1.5,j%3?c:lt,!o.haze)}top=62}}
 else if(k==='globe'){const t=o.type,cy=30,R=t==='ball'?17:t==='moss'?19:16;s=stem(50,97,50,cy+10,1.8);
  if(t==='eryngo'){s+=ring(12,30,4,'#8fa8c8',15,.3).replace(/<g/,'<g transform="translate(50 '+(cy+6)+')"><g')+'</g>';s+='<ellipse cx="50" cy="'+cy+'" rx="10" ry="13" fill="'+c+'" '+S+'/>';for(let j=0;j<30;j++)s+=dot(44+(j%6)*2.4+(j%2),cy-9+Math.floor(j/6)*4.4,.9,shade(c,.7),false)}
  else if(t==='thistle'){s+='<path d="M38 '+(cy+12)+'Q50 '+(cy+26)+' 62 '+(cy+12)+'L60 '+(cy-2)+'H40Z" fill="#7fa04a" '+S+'/>'+[0,1,2,3,4,5].map(i=>'<path d="M'+(39+i*4.4)+' '+(cy+8-(i%2)*5)+'l'+(i<3?-5:5)+' -2" stroke="'+INK+'" stroke-width=".8"/>').join('');for(let j=0;j<26;j++){const a=(-60+j*4.8)*Math.PI/180;s+='<path d="M50 '+(cy-1)+'L'+f(50+17*Math.sin(a))+' '+f(cy-1-17*Math.cos(a))+'" stroke="'+(j%2?c:lt)+'" stroke-width="1.1"/>'}}
  else if(t==='pin'){s+='<g transform="translate(50 '+cy+')">'+ring(12,20,5.4,c,0,1.1)+'</g>'+dot(50,cy,11,shade(c,.8));for(let j=0;j<18;j++){const a=j*2.4,rr=9*Math.sqrt(j/18),x=50+rr*Math.cos(a),y=cy+rr*Math.sin(a);s+='<path d="M'+f(x)+' '+f(y)+'l0 -4" stroke="#fbf8ea" stroke-width=".6"/>'+dot(x,y-4,.9,'#fbf8ea',false)}}
  else{s+=dot(50,cy,R,c);for(let j=0;j<(t==='moss'?80:46);j++){const a=j*2.39996,rr=R*.92*Math.sqrt(j/(t==='moss'?80:46)),x=50+rr*Math.cos(a),y=cy+rr*Math.sin(a);s+=t==='moss'?'<path d="M'+f(x)+' '+f(y)+'l'+f(Math.cos(a)*3)+' '+f(Math.sin(a)*3-1.5)+'" stroke="'+(j%2?dk:lt)+'" stroke-width=".8" stroke-linecap="round"/>':t==='clover'?'<path d="M'+f(x-1.6)+' '+f(y+1)+'l1.6 -3l1.6 3Z" fill="'+(j%2?lt:dk)+'"/>':dot(x,y,1.1,j%2?dk:lt,false)}}
  top=cy+R+6}
 else if(k==='crest'){s=stem(50,97,50,50,2.4)+'<path d="M24 44C14 30 22 12 34 18C36 6 50 4 54 14C62 4 78 10 74 24C86 28 82 46 70 46Q50 56 24 44Z" fill="'+c+'" '+S+'/>'+[[30,30,40,40],[42,16,46,40],[56,16,56,42],[68,22,64,42],[36,22,38,38]].map(([a,b,d,e])=>'<path d="M'+a+' '+b+'Q'+((a+d)/2+3)+' '+((b+e)/2)+' '+d+' '+e+'" stroke="'+dk+'" stroke-width="1" fill="none"/>').join('');top=58}
 else if(k==='flag'){s=stem(50,97,50,30,2.6);for(const [x,y,a] of [[40,22,-30],[60,20,28],[50,10,0],[38,36,-60],[63,34,58]])s+=rot('<path d="M0 0C8 -4 9 -14 2 -18C-1 -15 -7 -16 -6 -10C-9 -6 -5 -1 0 0Z" fill="'+c+'" '+S+'/><path d="M0 0L1 -12" stroke="#f3d24a" stroke-width=".8"/>',a,x,y+6);top=46}
 else if(k==='bracts'){if(o.cone){s=stem(50,97,50,52,2.6)+'<path d="M36 50C30 30 42 8 50 6C58 8 70 30 64 50Q50 58 36 50Z" fill="'+c+'" '+S+'/>';for(let r=0;r<6;r++)for(let j=0;j<4-(r>3?1:0);j++){const y=46-r*7,x=40+j*7+(r%2)*3.4-(r>3?-3:0);s+='<path d="M'+x+' '+y+'q3.5 -7 7 0" fill="'+(r%2?lt:dk)+'" '+S+'/>'}top=58}
  else{s=stem(50,97,48,44,1.8)+'<path d="M48 44Q52 22 78 36" stroke="'+GD+'" stroke-width="1.4" fill="none"/>';for(let i=0;i<8;i++){const u=i/7,x=52+u*26,y=30+u*u*22-u*14+((i%2)*2);s+=rot('<path d="M0 0C5 -2 6 -9 0 -11C-6 -9 -5 -2 0 0Z" fill="'+(i%2?lt:c)+'" '+S+'/>',90+u*60,x,y)}s+='<path d="M79 44l5 5" stroke="#fbf8ea" stroke-width="2.4" stroke-linecap="round"/>';top=50}}
 else if(k==='tassel'){s=stem(50,97,50,12,2);for(const [x,l] of [[36,50],[50,60],[62,44],[44,36]])s+='<path d="M50 '+(14+(x%5))+'Q'+x+' 8 '+x+' '+(20+l)+'" stroke="'+c+'" stroke-width="5.4" fill="none" stroke-linecap="round"/><path d="M50 '+(14+(x%5))+'Q'+x+' 8 '+x+' '+(20+l)+'" stroke="'+dk+'" stroke-width="5.4" fill="none" stroke-dasharray="1 2.4" opacity=".6"/>';top=84}
 else if(k==='poinsettia'){s=stem(50,97,50,40,2)+'<g transform="translate(50 34)">'+ring(5,30,9,'#3f7340',36,.5)+ring(6,27,8.5,c,0,.5)+ring(5,18,6,lt,30,.5)+[0,1,2,3,4].map(i=>dot(3.4*Math.cos(i*1.26),3.4*Math.sin(i*1.26),1.7,'#e8c83a')).join('')+'</g>';top=66}
 else if(k==='protea'){s=stem(50,97,50,52,3,'#7a5a3a')+'<g transform="translate(50 50)">'+[-56,-38,-20,0,20,38,56].map((a,i)=>rot(petal(34,6.4,i%2?lt:c,.5),a)).join('')+[-46,-28,-10,10,28,46].map(a=>rot(petal(26,5.4,lt,.5),a)).join('')+'<path d="M-13 -4Q0 -34 13 -4Q0 2 -13 -4Z" fill="#f6ecd6" '+S+'/></g>';for(let j=0;j<9;j++)s+='<path d="M'+(40+j*2.5)+' 44l'+((j-4)*.7)+' -12" stroke="#c9b9a0" stroke-width=".6"/>';top=60}
 else if(k==='bird'){s=stem(50,97,44,46,2.6)+'<path d="M40 46L86 38Q70 50 44 52Z" fill="#6f9a5a" '+S+'/><path d="M40 46L86 38" stroke="#b8402c" stroke-width="1"/>'+[[52,44,-8,30],[60,43,6,26],[68,41,18,22]].map(([x,y,a,l])=>rot(petal(l,4.4,c,.4),a,x,y)).join('')+rot('<path d="M0 0L3 -16L0 -22L-3 -16Z" fill="#4a5fc0" '+S+'/>',22,58,43);top=58}
 else if(k==='helic'){s=stem(50,97,50,8,2);for(let i=0;i<6;i++){const y=18+i*11,sg=i%2?1:-1;s+='<path d="M50 '+(y+6)+'L'+(50+sg*30)+' '+(y-6)+'Q'+(50+sg*20)+' '+(y+8)+' 50 '+(y+10)+'Z" fill="'+c+'" '+S+'/><path d="M50 '+(y+6)+'L'+(50+sg*30)+' '+(y-6)+'" stroke="#f3d24a" stroke-width="1.4"/>'}top=84}
 else if(k==='paw'){s=stem(50,97,50,34,1.6,'#a03a2a');for(const [dx,dy] of [[-18,-18],[-4,-26],[14,-20],[26,-8]]){const x=50+dx,y=34+dy;s+=stem(50,36,x,y,1,'#a03a2a')+rot('<path d="M-2.4 0C-3 -8 -3.4 -12 -2 -15l-2 -3l3 1l1 -3l1 3l3 -1l-2 3C3.4 -12 3 -8 2.4 0Z" fill="'+c+'" '+S+'/><path d="M0 -15l0 -3" stroke="#9ab05a" stroke-width="1.2"/>',dx*1.6,x,y)}top=40}
 else if(k==='leuc'){s=stem(50,97,50,50,2.4,'#8a4a3a')+'<g transform="translate(50 48)">'+[-64,-44,-24,24,44,64].map(a=>rot(petal(30,6,GD,.4),a)).join('')+[-34,-17,0,17,34].map((a,i)=>rot(petal(34,7,i%2?lt:c,.45),a)).join('')+'<ellipse cy="-12" rx="6" ry="8" fill="#e8d49a" '+S+'/></g>';top=56}
 else if(k==='berries'){s=stem(50,97,50,20,1.6,'#7a4a3a');for(const [dx,dy] of [[-16,-2],[0,-10],[15,-4],[-8,8],[9,9]]){const x=50+dx,y=28+dy;s+=stem(50,34,x,y+4,.8,'#7a4a3a')+ring(5,5,2,'#6f9a5a').replace('<g','<g transform="translate('+x+' '+(y+5)+') rotate(180)"><g')+'</g>'+'<ellipse cx="'+x+'" cy="'+y+'" rx="4.6" ry="5.6" fill="'+c+'" '+S+'/>'+dot(x-1.4,y-2,1.2,'#fff',false)}top=44}
 else if(k==='perfol'){s=stem(50,97,50,10,1.4);for(const [y,r] of [[70,13],[52,11],[36,9]])s+='<ellipse cx="'+(50+(y%3-1)*3)+'" cy="'+y+'" rx="'+r+'" ry="'+f(r*.82)+'" fill="'+G+'" '+S+'/><path d="M50 '+y+'l'+r*.8+' -4M50 '+y+'l-'+r*.8+' -4M50 '+y+'l4 '+r*.6+'" stroke="'+INK+'" stroke-width=".4" opacity=".5"/>';for(const dx of [-12,0,12])s+=stem(50,24,50+dx,14,.7)+[0,1,2,3].map(j=>dot(50+dx-3+j*2,12-(j%2),1.3,c,false)).join('')+ring(5,5,2.4,'#b8d060').replace('<g','<g transform="translate('+(50+dx)+' 14)"><g')+'</g>';return s}
 else if(k==='euc'){s=stem(50,97,48,6,1.6,'#8a6a5a');for(let i=0;i<7;i++){const y=86-i*12,r=10-i*.8;s+='<ellipse cx="'+(49-r*.8)+'" cy="'+y+'" rx="'+r+'" ry="'+f(r*.86)+'" fill="#a9c4bc" '+S+'/><ellipse cx="'+(49+r*.8)+'" cy="'+(y-1)+'" rx="'+r+'" ry="'+f(r*.86)+'" fill="#9ab8b4" '+S+'/><path d="M'+(49-r*1.6)+' '+y+'H'+(49+r*1.6)+'" stroke="#6a8a84" stroke-width=".5"/>'}return s}
 else if(k==='ruscus'){const big=o.big;s=big?stem(50,97,50,8,1.4):'<path d="M30 97Q34 30 80 22" stroke="'+GD+'" stroke-width="1.4" fill="none"/>';const b=blade('ov','e',{n:18}),leaf=leafSvg(b.d,'M50 99V8',big?G:'#3f7a3f');for(let i=0;i<(big?7:12);i++){if(big){const y=88-i*11,sg=i%2?1:-1;s+=place(leaf,50,y,sg*52,.34)+dot(50+sg*10,y-9,1,'#f6f0d0',false)}else{const u=i/11,x=31+u*u*46+u*4,y=92-u*66-u*(1-u)*8,sg=i%2?1:-1;s+=place(leaf,x,y,sg*48+u*50,.15)}}return s}
 else if(k==='fatsia'){const L=palmLeaf('bigleaf');return stem(50,97,50,52,2.2)+'<g transform="translate(15 -4) scale(.7)">'+leafSvg(L.d,L.vein,'#3f7a3f')+'</g>'}
 else if(k==='galax'){const b=blade('ro','c',{n:40});return stem(50,97,50,62,1.6,'#8a4a3a')+place(leafSvg(b.d,veins(b,'3v'),'#3f7a3f'),50,70,0,.66)}
 else if(k==='grass'){for(let i=0;i<13;i++){const dx=(i-6)*(o.stiff?3.4:7),len=70+((i*7)%14);s+=o.stiff?'<path d="M50 97L'+f(50+dx)+' '+f(97-len)+'" stroke="#3f6a4a" stroke-width="1.1" stroke-linecap="round"/>':'<path d="M50 97Q'+f(50+dx*.5)+' '+f(97-len)+' '+f(50+dx*1.5)+' '+f(97-len*.5)+'" stroke="'+(i%2?G:GD)+'" stroke-width="1.5" fill="none" stroke-linecap="round"/>'}return s}
 else if(k==='kale'){for(let l=0;l<4;l++){const r=30-l*7,n=9-l;for(let i=0;i<n;i++){const a=i/n*6.283+l*.4,x=50+r*.62*Math.cos(a),y=46+r*.5*Math.sin(a);s+='<path d="'+Array.from({length:13},(_,j)=>{const q=j/12*6.283,rr=r*.42*(1+.18*Math.sin(q*6));return (j?'L':'M')+f(x+rr*Math.cos(q))+' '+f(y+rr*Math.sin(q)*.8)}).join('')+'Z" fill="'+(l<2?'#6f8f78':l===2?shade(c,1.1):lt)+'" '+S+'/>'}}return stem(50,97,50,62,4,'#9ab08a')+s}
 else if(k==='palm'){s='<path d="M50 97Q46 50 70 10" stroke="'+GD+'" stroke-width="2" fill="none"/>';for(let i=0;i<16;i++){const u=i/15,x=49.5-u*4+u*u*24,y=92-u*82,l=24-Math.abs(u-.45)*22;s+='<path d="M'+f(x)+' '+f(y)+'q'+f(-l*.6)+' '+f(-l*.1)+' '+f(-l)+' '+f(l*.3)+'M'+f(x)+' '+f(y)+'q'+f(l*.6)+' '+f(-l*.3)+' '+f(l)+' '+f(-l*.05)+'" stroke="'+(i%2?G:GD)+'" stroke-width="1.6" fill="none" stroke-linecap="round"/>'}return s}
 else if(k==='cork'){for(const [x0,amp] of [[42,9],[56,-8]]){let d='M'+x0+' 97';for(let i=1;i<=9;i++)d+='Q'+f(x0+(i%2?amp:-amp)*1.4)+' '+f(97-i*9.6+4.8)+' '+f(x0+(i%2?2:-2))+' '+f(97-i*9.6);s+='<path d="'+d+'" stroke="#8a7a3a" stroke-width="2" fill="none" stroke-linecap="round"/>'}const b=blade('li','s',{n:12});return s+[[40,60,-60],[58,44,62],[44,26,-50]].map(([x,y,a])=>place(leafSvg(b.d,'M50 99V8',G),x,y,a,.2)).join('')}
 else if(k==='broomfern'||k==='tufts'){s=k==='tufts'?'<path d="M50 97L44 70L56 48L46 26L52 8" stroke="#6a5a3a" stroke-width="1.2" fill="none"/>':stem(50,97,50,8,1.4);for(let i=0;i<(k==='tufts'?8:9);i++){const y=88-i*9.4,sg=i%2?1:-1,x0=k==='tufts'?[47,44,50,56,51,46,49,52][i]:50,l=k==='tufts'?12:26-i*1.6,x2=x0+sg*l,y2=y-l*.5;s+='<path d="M'+x0+' '+f(y)+'L'+f(x2)+' '+f(y2)+'" stroke="#6a5a3a" stroke-width=".7"/>';
   if(k==='tufts')for(let j=0;j<9;j++){const q=j*.7;s+='<path d="M'+f(x2)+' '+f(y2)+'l'+f(5*Math.cos(q))+' '+f(-5*Math.sin(q))+'" stroke="'+G+'" stroke-width=".9" stroke-linecap="round"/>'}else for(let j=1;j<=7;j++){const u=j/7,bx=x0+(x2-x0)*u,by=y+(y2-y)*u;s+='<path d="M'+f(bx)+' '+f(by)+'l'+f(sg*2)+' -5M'+f(bx)+' '+f(by)+'l'+f(sg*3)+' 3" stroke="'+G+'" stroke-width=".7" stroke-linecap="round"/>'}}return s}
 return s+leaves(leafSpec,50,top,90,G)}
const cache=new Map();
export function plateSvg(id,color='pink'){
 const [h,lf,marks]=traits[id].split('|'),o=opts(h),c=o.c||COL[color]||COL.pink,seed=hash(id)%97;
 const back='<ellipse cx="50" cy="36" rx="34" ry="30" fill="'+(c==='#fbf6e2'?'#d9c9e6':c)+'" opacity=".2" filter="url(#b)"/><ellipse cx="'+(30+seed%40)+'" cy="70" rx="26" ry="16" fill="#f3c6d2" opacity=".35" filter="url(#b)"/><path d="M0 92H100V100H0Z" fill="#e9cfd6" opacity=".7"/>';
 const glass='<path d="M40 76Q38 90 41 97H59Q62 90 60 76Z" fill="#cfe6ee" opacity=".55" stroke="#6f97a8" stroke-width=".7"/><path d="M40.6 82H59.4" stroke="#6f97a8" stroke-width=".5" opacity=".7"/><path d="M43 79V94" stroke="#fff" stroke-width="1.2" opacity=".7"/>';
 const body=hero(o,c,lf);
 return shell(seed,'#fdf6f3','#f8e6ea',back,'<use href="#H" transform="translate(1.4 1.6)" filter="url(#w)" opacity=".35"/><g id="H">'+body+'</g>'+glass)}
export function plateURL(id,color){if(!cache.has(id))cache.set(id,uri(plateSvg(id,color)));return cache.get(id)}
export const features=id=>hasArt(id)?traits[id].split('|')[2].split(';'):[];
export const describe=id=>features(id).join('; ');
