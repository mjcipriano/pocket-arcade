// Botanical plates for the non-forest sets, drawn as SVG from a table of identification traits.
// Cut Flower Studio: a cut stem in a glass, the flower or foliage as the hero.
// Trait line: hero | leaves | field marks (shown as labels and read out as alt text; ';' separated)
import {shell,blade,veins,leafSvg,place,f,INK,uri,hash,palmLeaf,compound} from './treeart.mjs';
export const traits={
// ---- Cut Flower Studio ----
F102:'cluster,fl=fuzzy|opp:ov:c|fuzzy button clusters with no ray florets;soft toothed leaves in pairs',
F105:'lily,k=3,streak,small,bilat|alt:la:e|six tepals, the inner ones narrower and streaked;two-sided symmetry;loose umbel;leaves twist on their stalks',
F106:'radial,n=7,center=dark|divided|ring of petal-like sepals round a dark centre;ruffled divided leaves',
F107:'umbel,flat|feather|flat umbrella clusters of tiny yellow flowers;threadlike leaves',
F108:'spike,fl=open|opp:la:s|open-faced two-lipped blooms in pairs up the spike;narrow toothed leaves',
F110:'spike,fl=lip|alt:la:e|hinged two-lipped "dragon mouth" flowers;upright spike opening from the bottom',
F114:'daisy,n=22,ray=n,k=3|alt:la:e|yellow disc ringed by narrow violet rays;several heads on a branched stem',
F115:'plume|tern|airy branched plume;leaves divided into toothed leaflets in threes',
F116:'radial,n=4,center=yellow,k=3,small|alt:ro:c|small flowers with yellow stamens;round glossy waxy leaves, slightly lopsided',
F117:'double,layers=4|alt:he:s|large rose-like double flowers;pointed lopsided toothed leaves;tuber',
F121:'daisy,n=22,layers=2|alt:ov:C|layered ray florets round a yellow disc;coarsely toothed leaves',
F122:'bell,k=3|alt:ov:s|bell of fused petals with five pointed lobes',
F123:'flag|paddle|broad paddle leaves sheathing the stem;flamboyant irregular flowers at the top;rhizome',
F125:'crest|alt:la:e|velvety folded crest (other cultivars carry flame-shaped plumes)',
F126:'daisy,n=10,ray=f,dr=.22,disc=#4a3a8a|alt:li:e|fringed trumpet-shaped outer florets;scaly bracts under the head;narrow grey-green leaves',
F128:'sprig,fl=five|needle|small waxy round-petalled flowers with a dark cup;fine needle-like leaves',
F130:'daisy,n=24,layers=4,dr=.1|alt:ov:C|head of many layered florets;pinnately lobed leaves, alternate',
F131:'radial,n=6,shape=point,center=stamens,big|opp:tri|four to eight broad pointed sepals round a boss of stamens;opposite leaves on twining stalks',
F137:'cyclamen|basal:heart|petals swept sharply upward;heart-shaped leaves marbled with silver',
F140:'daisy,n=18,layers=5,dr=0,ray=b|cmp|fully double head in geometric layers;opposite compound toothed leaves;tuberous roots',
F142:'spike,fl=spur,airy|feather|spurred flowers on an airy raceme;finely cut ferny leaves',
F143:'orchid,k=4|alt:la:e|sprays of flat-faced orchid flowers;jointed cane-like stems',
F144:'double,fringe|opp:li:e|fringed petal edges;narrow blue-green leaves paired at swollen nodes',
F150:'poinsettia|alt:ov:e|red bracts are modified leaves;tiny yellow true flowers in the centre',
F151:'double,layers=3,open,bud|opp:ov:e:g|rose-like cupped flowers;pointed spiral buds;smooth blue-green leaves in pairs',
F157:'spike,fl=funnel,arch|basal:sword|one-sided row of funnels bent away from the stem tip;narrow sword leaves',
F158:'double,layers=3|opp:el:e:d|waxy white pinwheel flower;glossy dark leathery leaves in pairs',
F159:'daisy,n=30,layers=2,dr=.22,disc=#5a4a20|basal:lobed|large daisy on a leafless stalk;two rings of rays;basal rosette',
F161:'globe,type=clover|opp:el:e|papery clover-like globes;opposite leaves',
F166:'radial,n=5,center=column,big|alt:ov:s|five broad petals;long column of joined stamens',
F170:'spike,fl=curl,dense,thick|basal:strap|dense column of waxy tubular bells with curled-back lobes;thick fleshy stalk;strap leaves;bulb',
F171:'cluster,fl=four,big|opp:ov:s|rounded mophead of four-parted florets;large toothed leaves in pairs',
F173:'radial,n=5,shape=heart,center=eye,big|opp:la:s|flat five-petalled flower;long pointed leaves in pairs or whorls on fleshy stems',
F175:'iris|basal:narrow|three upright standards;three spreading falls with a yellow signal',
F176:'bracts,droop|opp:ov:e|overlapping shrimp-coloured bracts in an arching spike;small white tubular flowers peep out',
F178:'daisy,n=22,big|alt:la:s|one large head per stem;white rays round a yellow disc;toothed dark leaves',
F179:'spike,fl=fuzzy,topdown,dense|alt:li:e|fuzzy purple spike opening from the top down;grass-like leaves',
F180:'lily,spots|alt:la:e|six tepals and six prominent stamens;leaves all the way up the stem;scaly bulb',
F181:'cluster,fl=paper,flat|basal:lobed|papery coloured calyces that keep their colour dry;winged stems',
F182:'cluster,fl=four,small,k=3|alt:li:e|tiny four-petalled flowers in domed clusters;low mound',
F185:'spike,fl=four,dense|alt:la:e|dense upright spike of four-petalled flowers (doubles are common);grey-green leaves',
F187:'daff|basal:strap|central trumpet ringed by six segments;strap leaves;bulb',
F191:'double,layers=5,big,ruffle,bud|tern|large many-petalled bowl;round buds;leaves divided into broad leaflets',
F194:'cluster,fl=five,ball|alt:ro:zone|rounded umbel on a long stalk;round scalloped leaf with a dark zone',
F195:'cluster,fl=star5|opp:la:e|domed clusters of five-pointed stars;opposite veined leaves',
F198:'funnel|alt:ov:e|broad funnel of fused petals;soft, often sticky leaves',
F203:'tiers|basal:ro|small flowers in tiers up the stalk;soft scalloped basal leaves',
F204:'protea|alt:el:e|cup of pointed bracts round a dome of tiny flowers;leathery leaves',
F205:'double,layers=6,tight|feather|many paper-thin petals in tight concentric rings;the same garden plant as Persian buttercup',
F206:'radial,n=5,center=stamens,blotch,st=9,k=3|alt:el:e|funnel blooms with eight to ten long curved stamens;spotted upper lobe;small leathery leaves',
F209:'spike,fl=tube|opp:ov:s|red tubes from red calyces in an upright spike;opposite toothed leaves',
F217:'panicle,arch|alt:la:s|arching plumes of tiny golden heads',
F220:'bird|paddle|orange sepals and blue arrow-shaped petals;stiff boat-shaped bract;paddle leaves',
F222:'daisy,n=16,layers=4,dr=0,ray=b,c=#f09a20|feather:opp|ruffled pompom head;aromatic ferny leaves',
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
GD18:'euc,caps|none|genus card: juvenile leaves round, silver-blue, in pairs;adult leaves long and alternate;woody capsules',
GD22:'broomfern|none|upright stem with branching sprays of fine needle-like cladodes',
GD26:'lacecap|opp:ov:s|showy sepals ring a centre of tiny fertile flowers;opposite leaves',
GD27:'berries|opp:el:e|clusters of glossy berry-like fruits;opposite leaves',
GD28:'leuc|alt:la:e|red-flushed bracts round a central cone;narrow leathery leaves',
GD31:'cloud,haze|basal:broad|fine haze of tiny lavender flowers;broad basal leaves',
GD38:'double,k=3,small|rose|several small roses on one branched stem;toothed compound leaves',
GD39:'ruscus,big|none|flat leaf-like shoots;tiny flower in the middle of each',
GD40:'ruscus,arch|none|long arching stems;small glossy pointed leaf-like shoots, no flowers on them;the florist product is usually Danae racemosa, listed as Ruscus aculeatus',
GD41:'globe,type=thistle,c=#ef8a2a|alt:la:y|orange thistle tuft;overlapping spiny bracts',
GD47:'globe,type=eryngo|alt:ov:s|cone-shaped head on a ruff of stiff spiny bracts',
GD49:'spike,fl=dot,taper,thin|opp:la:s|slender tapering spike of tiny packed flowers',
GD99:'double,layers=5,high|rose|single high-centred bloom;prickly stem;toothed compound leaves',
GS1:'umbel,round,fl=funnel|basal:strap|round umbel of funnel flowers on a leafless stalk;strap leaves',
GS4:'cloud,fl=daisy|alt:li:e|masses of tiny white daisies along branching stems;narrow leaves',
GS9:'cork|none|twigs twist and curl like a corkscrew',
GS10:'cluster,fl=fringe,eye,flat|opp:la:e|dense flat head of fringed flowers;opposite leaves',
GS12:'fatsia|none|large glossy leaf with seven to eleven toothed finger-like lobes',
GS13:'tufts|none|small tufts of needle-like cladodes spaced along wiry shoots',
GS15:'galax|none|round leathery leaf with scalloped edge;heart-shaped base',
GS17:'bracts,cone,cane|none|cone of overlapping waxy bracts on its own leafless stalk;narrow leaves on separate leafy canes;aromatic rhizome',
GS18:'grass,arch|none|tuft of narrow flat blades;tapering to hair-fine arching tips',
GS19:'grass,stiff|none|very narrow leaves, arching on the plant but stiff and wiry once cut;four-angled when rolled;blunt cut ends',
GS20:'tassel|alt:ov:e|long dense tassels hanging downward',
GS21:'helic|paddle|bold waxy boat-shaped bracts in a zigzag;paddle leaves',
GS22:'paw|basal:sword|hairy tubular flowers split into paw-like lobes;sword leaves',
GS25:'sprig,fl=stamen|opp:la:e|white flowers with a puff of fine stamens;small aromatic leaves in pairs',
GS28:'kale|none|ruffled leaf rosette;contrasting centre colour',
GS30:'radial,n=4,shape=crinkle,center=pod,big|alt:la:C|crinkled tissue-thin petals;nodding buds;capsule seed head;lobed toothed leaves',
GS32:'umbel,flat,lacy,bracts|alt:la:s|lacy flat compound umbels of tiny white flowers;divided bracts under the umbel;toothed leaflets',
GS33:'double,layers=4,eye|feather|layered flower with a green eye;finely divided leaves;claw-like storage roots;the same garden plant as Buttercups',
GS34:'palm|none|fine arching feather-shaped frond',
GS35:'globe,type=pin|opp:la:C|domed head with stamens standing out like pins;frilled outer florets;opposite leaves, the stem leaves lobed',
GS36:'spike,fl=star,cone|basal:strap|raceme of star-shaped flowers, usually white, each with free tepals;strap leaves;bulb',
GS37:'cluster,fl=tiny,flat,dense|feather|flat clusters of small flower heads;feathery finely divided leaves',
// ---- Glasshouse Collection: potted specimens; foliage pattern or flower form as the hero ----
F101:'rosette,type=brom||silver-banded strap leaves forming a cup;long-lasting pink bracted flower head',
F103:'clump,leaf=ar,pat=veins,lf=#2c5a44,n=3,big||arrow-shaped dark leaf with a deeply cut base;bold pale veins',
F104:'rosette,type=aloe||thick tapering leaves;small teeth along the margins',
F109:'clump,leaf=he,n=3,head=spathe||glossy heart-shaped spathe;projecting finger-like spadix;heart-shaped leaves',
F111:'clump,leaf=el,pat=veins,lf=#234a38,n=4,head=bractspike||dark leaves in pairs striped with white veins;yellow bract spike',
F112:'tree,type=tiers||horizontal branches in regular tiers;soft awl-shaped needles',
F113:'fern,type=plume||dense cylindrical plumes of fine branchlets;an asparagus relative, not a true fern',
F118:'clump,leaf=he,pat=zone,n=4||papery heart-shaped leaves;coloured centre and veins',
F119:'clump,leaf=la,pat=ovals,m=c,n=4||long rippled leaves;alternating dark oval marks;purple beneath',
F120:'trail,fl=funnel||small petunia-like trumpets;trailing mound',
F124:'bush,fruit=pepper||pointed or rounded fruits held above compact leaves',
F127:'palm,type=parlor||arching feather leaves;many narrow leaflets',
F129:'clump,leaf=strap,pat=stripe,runners||arching strap leaves;plantlets on long runners',
F132:'cane,leaf=el,pat=croton,lf=#2f5f3a||leathery leaves;yellow, red and orange variegation',
F133:'clump,leaf=he,pat=peltate,n=3,big||large heart-shaped leaf;stalk joins inside the blade, not at the edge',
F134:'cane,leaf=la,lf=tint,tuft||long colourful leaves tufted at the tips of upright stems',
F135:'tree,type=jade||thick oval leaves in pairs;branching fleshy stems',
F136:'palm,type=sago||stiff feather-like fronds from a stout crown;a cycad, not a palm',
F138:'clump,leaf=strap,n=3,head=orchid,k=5,spray||arching spray of flowers;narrow strap leaves;pseudobulbs',
F139:'clump,leaf=strap,n=7,upright,bases||long blades in a dense clump;pale swollen stem bases;lemon scent',
F141:'mat,fl=daisy||low mat of fleshy leaves;flowers with many narrow shimmering petals',
F145:'cane,leaf=li,pat=edge,tuft||long narrow leaves edged in red;tufts on slender canes',
F146:'cactus,type=barrel||ribbed barrel;rows of spines from evenly spaced areoles',
F147:'trail,leaf=he,pat=streak||heart-shaped leaves streaked with yellow;trailing or climbing stems',
F148:'bush,type=heath||tiny urn-shaped flowers along low shoots;narrow needle-like evergreen leaves',
F149:'euc||rounded silvery blue-green leaves on juvenile shoots',
F152:'clump,leaf=ov,low,small,n=7,fl=five,eye||small violet flowers with a yellow centre;glossy leaves',
F153:'tree,type=weep||pointed glossy leaves;slender drooping branchlets',
F154:'tree,type=stem,leaf=el,lf=#2f5a3a,sheath||large thick glossy leaves;new leaf in a narrow sheath',
F155:'tree,type=stem,leaf=fid||large leaf broad near the tip and narrowed at the waist like a violin',
F156:'clump,leaf=tri,low,n=5,fruit=straw||three toothed leaflets;red fruit with seeds on the surface;runners',
F163:'trail,leaf=ivy||lobed leaves on juvenile stems;clinging aerial rootlets',
F165:'clump,leaf=strap,n=5,head=lily,k=2||funnel-shaped flowers that last a day;arching fans of leaves',
F167:'clump,leaf=strap,n=2,wide,head=lily,k=2,big,bulb||large trumpet flowers on a stout stalk;bulb',
F169:'trail,leaf=el,fl=star5,balls||paired fleshy leaves;rounded clusters of waxy star flowers',
F172:'clump,leaf=ov,pat=spots,n=7,small||leaves freckled with small contrasting spots',
F174:'trail,leaf=he,lf=#a8c850||heart-shaped or lobed ornamental leaves;trailing stems',
F177:'clump,leaf=ob,m=c,low,n=6,fl=four||clusters of small four-petalled flowers;fleshy scalloped leaves',
F183:'climb,leaf=el,head=funnel||large trumpet flowers;twining vine;glossy opposite leaves',
F184:'clump,leaf=el,pat=prayer,n=4||red veins;dark marks beside the midrib;leaves fold upward at night',
F186:'clump,leaf=split,n=2,big,lf=#2f6a3f||mature leaves split and pierced with holes',
F189:'bush,leaf=ov,lf=#5fa84a||opposite aromatic leaves;square young stems',
F190:'cactus,type=pads||flat jointed pads;clusters of tiny barbed glochids',
F192:'clump,leaf=strap,n=3,low,wide,head=slipper||lower petal forms a slipper-like pouch;broad dorsal sepal',
F193:'trail,leaf=ivy,fl=five||glossy ivy-shaped leaves;trailing stems;clusters of flowers',
F196:'clump,leaf=ov,n=5,low,spikes||fleshy leaves;thin tail-like flower spikes',
F197:'bush,leaf=divided,lf=#4f9a3f||divided leaves in a leafy rosette',
F199:'clump,leaf=el,n=2,low,wide2,head=moth,k=4,spray||flat moth-shaped flowers on an arching spray;broad leathery basal leaves',
F200:'trail,leaf=he||smooth heart-shaped leaves with pointed tips;slender climbing or trailing stems',
F201:'clump,leaf=ov,pat=blotch,n=6||raised silver patches between the veins;leaves in pairs',
F202:'mat,fl=five,c=#f0c030||low fleshy stems;paddle-shaped succulent leaves;bright open flowers',
F207:'fern,type=tri||tough triangular divided fronds',
F208:'clump,leaf=ro,low,n=8,small2,fl=five,eye||compact rosette of soft hairy leaves;five-lobed flowers',
F210:'rosette,type=sword||rigid sword-like leaves;horizontal bands',
F211:'tree,type=stem,leaf=palmc||leaflets radiate like spokes from the tip of each stalk',
F212:'cactus,type=chain||flattened jointed stems with scalloped edges;showy flowers near the tips',
F213:'rosette,type=hens||parent rosette ringed by smaller offset rosettes',
F214:'clump,leaf=divided,lf=#b9c8c4,n=6||deeply divided leaves silvered by dense pale hairs',
F215:'trail,beads||bead-shaped leaves on threadlike hanging stems',
F216:'clump,leaf=ov,pat=zone,m=c,n=6,lf=#6f9a3a||scalloped leaves in pairs;striking multicolour pattern',
F218:'clump,leaf=la,n=4,head=hood||white hood-like spathe behind a pale spadix;glossy basal leaves',
F219:'climb,leaf=el,fl=tube||waxy white tubular flowers;thick opposite leaves;twining stem',
F221:'clump,leaf=ar,n=5||arrow-shaped young leaves on long stalks',
F223:'rosette,type=air||slender silvery scaly leaves;grows without soil',
F224:'trail,leaf=ov,pat=stripes2,lf=#6a4a7a||pointed leaves with silvery lengthwise stripes;purple stems;trailing',
A01:'tree,type=weep,wavy||named selection of weeping fig: slender hanging branches, pointed glossy leaves',
A02:'clump,leaf=ob,n=5,lf=#3f7f4a||thick blunt-tipped leaves;compact plant',
A03:'trail,leaf=ro,m=c||rounded scalloped leaves in pairs;trailing square stems',
A04:'cactus,type=chain,teeth||flattened stem segments with pointed teeth on the sides',
A05:'clump,leaf=el,pat=mid,n=6,fl=five,eye||flat five-petalled flowers;glossy opposite leaves with a pale midrib',
A06:'rosette,type=ech||fleshy overlapping leaves in a compact rosette;flowers on a separate stalk',
A07:'double,layers=5,high|rose|prominent high-centred bloom on a long stem;toothed compound leaves',
A08:'daff,long|basal:strap|long yellow trumpet projecting beyond six spreading tepals',
A09:'clump,leaf=ov,low,n=6,head=funnel,k=3||large velvety bell flowers;hairy leaves;tuber',
A10:'trail,leaf=tri||glossy leaves of three leaflets;climbing tendrils',
A11:'clump,leaf=el,n=2,head=cattleya||large bloom with a showy ruffled lip;thick leaf on a pseudobulb',
A12:'fern,type=big||long arching fronds;conspicuously large pinnae',
A13:'fern,type=lace||flat triangular sprays of threadlike branchlets',
A14:'clump,leaf=ob,m=c,low,n=7,head=cluster||cluster of primrose flowers on one stalk;rosette of wrinkled leaves',
A15:'tree,type=thorn||thorny stems;oval leaves;pairs of colourful bracts',
A16:'clump,leaf=he,pat=ripple,low,n=7,small2,spikes||deeply corrugated heart-shaped leaves;low mound',
A17:'fern,type=needle||arching sprays of needle-like cladodes;cascading habit',
A18:'double,layers=4|opp:el:e|fragrant double white flowers;leathery opposite leaves',
A19:'lily,k=3,streak,small|alt:la:e|orange or yellow flowers;fine dark streaks on the inner tepals',
A20:'radial,n=4,shape=point,center=stamens,big|opp:tri|large violet flowers, usually four broad sepals;leaf stalks clasp supports',
A21:'clump,leaf=ro,pat=bands,n=5,red||silver bands curving across rounded leaves;reddish leaf stalks',
A22:'lily,k=3,plain|alt:la:e|long white trumpet flowers facing outward;leafy stem',
A23:'cloud,fl=daisy|alt:li:e|numerous small white daisy heads on slender branched stems',
A24:'globe,type=styles|alt:el:e|long projecting styles make the head look like a pincushion',
A25:'clump,leaf=ob,pat=edge,n=5,c=#f1e9c0||rounded fleshy leaves;irregular cream margins',
A26:'trail,leaf=tri,large||selection of grape ivy with large glossy three-part leaves',
A27:'cluster,fl=daisy2,big|alt:ov:C|clusters of bright daisy-like heads;broad soft leaves',
A28:'iris,beard|basal:sword|fuzzy beard along each spreading fall;fans of sword-like leaves',
A29:'radial,n=5,center=stamens,blotch,k=3|alt:el:e|genus card: funnel-shaped blooms with long stamens',
A30:'cane,leaf=el,pat=cream,big||broad leaves blotched with cream;thick cane-like stems',
A31:'clump,leaf=la,pat=blotch,n=5||broad sheathing leaves with silver patches;short stems',
A32:'clump,leaf=he,n=2,head=spathe,k=2||genus card: tiny flowers on a spadix beside a spathe',
A33:'clump,leaf=el,pat=ovals,n=4||paired dark oval marks along the midrib;no red veins',
A34:'daisy,n=14,layers=3,dr=.18,ray=b|opp:ov:e|solitary long-stemmed heads;opposite stalkless leaves'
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
 if(k==='double'){const L=o.layers||4;let s=o.bud?(o.ruffle?'<path d="M'+f(R*.9)+' '+f(R*.9)+'L'+f(R*1.1)+' '+f(-R*.2)+'" stroke="'+GD+'" stroke-width="1.4"/>'+dot(R*1.1,-R*.36,R*.26,shade(c,.9))+'<path d="M'+f(R*.9)+' '+f(-R*.3)+'q'+f(R*.2)+' '+f(-R*.2)+' '+f(R*.4)+' 0" fill="none" stroke="'+GD+'" stroke-width="1.6"/>':'<path d="M'+f(R*.8)+' '+f(R)+'L'+f(R*1.15)+' '+f(-R*.1)+'" stroke="'+GD+'" stroke-width="1.2"/>'+rot('<path d="M0 0C'+f(R*.2)+' '+f(-R*.2)+' '+f(R*.16)+' '+f(-R*.6)+' 0 '+f(-R*.8)+'C'+f(-R*.16)+' '+f(-R*.6)+' '+f(-R*.2)+' '+f(-R*.2)+' 0 0Z" fill="'+c+'" '+S+'/><path d="M'+f(-R*.1)+' '+f(-R*.2)+'Q'+f(R*.14)+' '+f(-R*.4)+' '+f(-R*.04)+' '+f(-R*.66)+'" stroke="'+dk+'" stroke-width=".5" fill="none"/>',8,R*1.15,-R*.1)):'';for(let l=0;l<L;l++){const r=R*(1-l/(L+.6)),n=Math.max(3,(o.tight?9:7)-l),w=r*(o.high?.62:.7);for(let i=0;i<n;i++){const a=i*360/n+l*37;
    s+=rot(o.fringe?'<path d="M0 0C'+f(w)+' '+f(-r*.3)+' '+f(w)+' '+f(-r*.8)+' '+f(w*.7)+' '+f(-r)+'l'+f(-w*.23)+' '+f(r*.09)+'l'+f(-w*.23)+' '+f(-r*.09)+'l'+f(-w*.24)+' '+f(r*.09)+'l'+f(-w*.24)+' '+f(-r*.09)+'l'+f(-w*.23)+' '+f(r*.09)+'l'+f(-w*.23)+' '+f(-r*.09)+'C'+f(-w)+' '+f(-r*.8)+' '+f(-w)+' '+f(-r*.3)+' 0 0Z" fill="'+(l%2?lt:c)+'" '+S+'/>':petal(r,w,l%2?lt:c,o.ruffle?1.15:1),a)}}
  return s+(o.open?dot(0,0,R*.14,'#e3c040'):o.eye?dot(0,0,R*.16,'#7a9a3a'):o.high?'<path d="M'+f(-R*.2)+' 0A'+f(R*.2)+' '+f(R*.2)+' 0 1 1 '+f(R*.2)+' 0A'+f(R*.12)+' '+f(R*.12)+' 0 1 0 '+f(-R*.04)+' 0" fill="'+dk+'" '+S+'/>':'<path d="M'+f(-R*.14)+' 0a'+f(R*.14)+' '+f(R*.14)+' 0 1 0 '+f(R*.28)+' 0" fill="'+dk+'" '+S+'/>')}
 if(k==='radial'){const n=o.n||5,w=o.shape==='point'?R*.3:R*(n<=4?.62:n===5?.52:.4);let s='';
  for(let i=0;i<n;i++)s+=rot(o.shape==='heart'?'<path d="M0 0C'+f(w)+' '+f(-R*.3)+' '+f(w*1.1)+' '+f(-R)+' '+f(w*.3)+' '+f(-R)+'L0 '+f(-R*.86)+'L'+f(-w*.3)+' '+f(-R)+'C'+f(-w*1.1)+' '+f(-R)+' '+f(-w)+' '+f(-R*.3)+' 0 0Z" fill="'+c+'" '+S+'/>':o.shape==='crinkle'?'<path d="M0 0C'+f(w*1.2)+' '+f(-R*.2)+' '+f(w*1.3)+' '+f(-R*.8)+' '+f(w*.8)+' '+f(-R*.96)+'q'+f(-w*.2)+' '+f(R*.08)+' '+f(-w*.4)+' 0q'+f(-w*.2)+' '+f(-R*.08)+' '+f(-w*.4)+' 0q'+f(-w*.2)+' '+f(R*.08)+' '+f(-w*.4)+' 0q'+f(-w*.2)+' '+f(-R*.08)+' '+f(-w*.4)+' 0C'+f(-w*1.3)+' '+f(-R*.8)+' '+f(-w*1.2)+' '+f(-R*.2)+' 0 0Z" fill="'+c+'" '+S+'/><path d="M0 0L'+f(w*.4)+' '+f(-R*.8)+'M0 0L'+f(-w*.4)+' '+f(-R*.8)+'" stroke="'+dk+'" stroke-width=".4" fill="none"/>':petal(R,w,c,o.shape==='point'?.5:1.05)+(o.blotch&&i===0?[[-2,-R*.5],[2,-R*.6],[0,-R*.4],[-3,-R*.7],[3,-R*.45]].map(([x,y])=>dot(x,y,.9,dk,false)).join(''):''),i*360/n+(n%2?0:180/n));
  const ce=o.center;if(ce==='dark')s+=dot(0,0,R*.26,'#2a2238')+'<circle r="'+f(R*.34)+'" fill="none" stroke="#2a2238" stroke-width="1.2" stroke-dasharray=".8 1.4"/>';
  else if(ce==='column')s+='<path d="M0 0L'+f(R*.2)+' '+f(-R*.9)+'" stroke="#f3d24a" stroke-width="2.4" stroke-linecap="round"/>'+[.5,.62,.74,.86].map(u=>dot(R*.2*u+1.4,-R*.9*u,1.1,'#f6e27a')).join('')+dot(R*.2,-R*.92,1.7,'#b8322e')+dot(0,0,R*.16,dk);
  else if(ce==='stamens'){for(let i=0;i<(o.blotch?o.st||5:14);i++){const a=(o.blotch?-40+i*80/((o.st||5)-1):i*360/14)*Math.PI/180,l=R*(o.blotch?.7:.3);s+='<path d="M0 0Q'+f(l*.6*Math.sin(a))+' '+f(-l*.5*Math.cos(a)-2)+' '+f(l*Math.sin(a))+' '+f(-l*Math.cos(a))+'" stroke="'+(o.blotch?dk:'#f6e9b0')+'" stroke-width=".7" fill="none"/>'+dot(l*Math.sin(a),-l*Math.cos(a),.9,o.blotch?'#5a3020':'#e3c040',false)}}
  else if(ce==='eye')s+=dot(0,0,R*.14,dk)+dot(0,0,R*.06,'#f6e27a',false);else if(ce==='pod')s+=dot(0,0,R*.2,'#8aa05a')+ring(8,R*.2,R*.02,'#3a4a2a')+ring(20,R*.36,R*.012,'#2a2238');else s+=dot(0,0,R*.16,'#f1d24a');
  return s}
 if(k==='lily'){let s=o.bilat?rot(petal(R,R*.4,c,.7),180)+rot(petal(R,R*.4,c,.7),62)+rot(petal(R,R*.4,c,.7),-62)+rot(petal(R*.95,R*.2,lt,.6),0)+rot(petal(R*.9,R*.2,lt,.6),24).replace('rotate(24)','rotate(26)')+rot(petal(R*.9,R*.2,lt,.6),-26)+[0,26,-26].map(a=>rot('<path d="M0 '+f(-R*.3)+'V'+f(-R*.8)+'M'+f(R*.05)+' '+f(-R*.36)+'V'+f(-R*.7)+'M'+f(-R*.05)+' '+f(-R*.36)+'V'+f(-R*.7)+'" stroke="#6a2a1a" stroke-width=".5"/>',a)).join(''):ring(3,R,R*.3,dk,60,.45)+ring(3,R,R*.34,c,0,.45);if(o.streak&&!o.bilat)s+=ring(3,R*.8,R*.03,'#6a2a1a',0);if(o.plain)s=ring(3,R,R*.3,shade(c,.94),60,.7)+ring(3,R,R*.34,c,0,.7);if(o.spots)for(let i=0;i<14;i++){const a=i*2.4,r=R*(.25+(i%4)*.1);s+=dot(r*Math.sin(a),-r*Math.cos(a),.8,'#7a2a1a',false)}
  for(let i=0;i<6;i++){const a=i*60+30,q=a*Math.PI/180;s+='<path d="M0 0L'+f(R*.52*Math.sin(q))+' '+f(-R*.52*Math.cos(q))+'" stroke="#dfe6b0" stroke-width=".8"/>'+rot('<rect x="-.9" y="-2.4" width="1.8" height="4.8" rx=".9" fill="#a5521e"/>',a+90,R*.52*Math.sin(q),-R*.52*Math.cos(q))}return s+dot(0,0,R*.08,'#9ab05a')}
 if(k==='funnel'){let s='<path d="'+Array.from({length:41},(_,i)=>{const a=i/40*6.283,r=R*(.92+.08*Math.cos(a*5));return (i?'L':'M')+f(r*Math.sin(a))+' '+f(-r*Math.cos(a))}).join('')+'Z" fill="'+c+'" '+S+'/>';for(let i=0;i<5;i++)s+=rot('<path d="M0 0V'+f(-R*.86)+'M0 0L'+f(R*.12)+' '+f(-R*.6)+'M0 0L'+f(-R*.12)+' '+f(-R*.6)+'" stroke="'+dk+'" stroke-width=".6" fill="none"/>',i*72);return s+dot(0,0,R*.2,shade(c,.5))+dot(0,0,R*.08,'#f1e08a',false)}
 if(k==='pansy'){const p=(a,x,y,r,col)=>rot('<ellipse cx="0" cy="'+f(-r*.8)+'" rx="'+f(r*.8)+'" ry="'+f(r)+'" fill="'+col+'" '+S+'/>',a,x,y);let s=p(-28,0,0,R*.55,dk)+p(28,0,0,R*.55,dk)+p(-100,0,0,R*.5,c)+p(100,0,0,R*.5,c)+p(180,0,-R*.05,R*.56,c);
  s+=[-100,100,180].map(a=>rot('<path d="M0 0V'+f(-R*.5)+'M0 0L'+f(R*.14)+' '+f(-R*.42)+'M0 0L'+f(-R*.14)+' '+f(-R*.42)+'" stroke="#241a3a" stroke-width="1.2" stroke-linecap="round"/><ellipse cy="'+f(-R*.22)+'" rx="'+f(R*.16)+'" ry="'+f(R*.2)+'" fill="#2a1e44"/>',a)).join('');return s+dot(0,0,R*.1,'#f3d24a')}
 if(k==='tulip')return '<path d="M'+f(-R*.6)+' '+f(R*.5)+'C'+f(-R*.8)+' '+f(-R*.2)+' '+f(-R*.5)+' '+f(-R*.9)+' '+f(-R*.34)+' '+f(-R)+'C'+f(-R*.2)+' '+f(-R*.7)+' '+f(-R*.1)+' '+f(-R*.5)+' 0 '+f(-R*1.02)+'C'+f(R*.1)+' '+f(-R*.5)+' '+f(R*.2)+' '+f(-R*.7)+' '+f(R*.34)+' '+f(-R)+'C'+f(R*.5)+' '+f(-R*.9)+' '+f(R*.8)+' '+f(-R*.2)+' '+f(R*.6)+' '+f(R*.5)+'Q0 '+f(R*.8)+' '+f(-R*.6)+' '+f(R*.5)+'Z" fill="'+c+'" '+S+'/><path d="M0 '+f(-R*1.02)+'C'+f(-R*.36)+' '+f(-R*.4)+' '+f(-R*.3)+' '+f(R*.3)+' 0 '+f(R*.62)+'C'+f(R*.3)+' '+f(R*.3)+' '+f(R*.36)+' '+f(-R*.4)+' 0 '+f(-R*1.02)+'Z" fill="'+lt+'" '+S+'/>';
 if(k==='bell')return '<path d="M'+f(-R*.3)+' '+f(-R*.7)+'C'+f(-R*.6)+' '+f(-R*.3)+' '+f(-R*.6)+' '+f(R*.3)+' '+f(-R*.84)+' '+f(R*.7)+'L'+f(-R*.6)+' '+f(R*.52)+'L'+f(-R*.42)+' '+f(R*.82)+'L'+f(-R*.2)+' '+f(R*.54)+'L0 '+f(R*.86)+'L'+f(R*.2)+' '+f(R*.54)+'L'+f(R*.42)+' '+f(R*.82)+'L'+f(R*.6)+' '+f(R*.52)+'L'+f(R*.84)+' '+f(R*.7)+'C'+f(R*.6)+' '+f(R*.3)+' '+f(R*.6)+' '+f(-R*.3)+' '+f(R*.3)+' '+f(-R*.7)+'Z" fill="'+c+'" '+S+'/><path d="M'+f(-R*.3)+' '+f(-R*.7)+'l'+f(R*.1)+' '+f(-R*.22)+'h'+f(R*.4)+'l'+f(R*.1)+' '+f(R*.22)+'Z" fill="'+G+'" '+S+'/><path d="M0 '+f(R*.2)+'V'+f(R*.78)+'" stroke="#f1e08a" stroke-width="1.2"/>';
 if(k==='cyclamen')return [-52,-26,0,26,52].map((a,i)=>rot('<path d="M0 0C'+f(R*.34)+' '+f(-R*.3)+' '+f(R*.42)+' '+f(-R*.86)+' '+f(R*.1)+' '+f(-R*1.1)+'C'+f(-R*.2)+' '+f(-R*.8)+' '+f(-R*.24)+' '+f(-R*.3)+' 0 0Z" fill="'+(i%2?lt:c)+'" '+S+'/>',a,0,R*.1)).join('')+'<ellipse cx="0" cy="'+f(R*.22)+'" rx="'+f(R*.3)+'" ry="'+f(R*.2)+'" fill="'+shade(c,.55)+'" '+S+'/><ellipse cx="0" cy="'+f(R*.3)+'" rx="'+f(R*.14)+'" ry="'+f(R*.07)+'" fill="#3a1a2a"/>';
 if(k==='iris'){const fall=a=>rot('<path d="M0 0C'+f(R*.5)+' '+f(R*.1)+' '+f(R*.5)+' '+f(R*.8)+' 0 '+f(R*.95)+'C'+f(-R*.5)+' '+f(R*.8)+' '+f(-R*.5)+' '+f(R*.1)+' 0 0Z" fill="'+c+'" '+S+'/><path d="M0 '+f(R*.1)+'V'+f(R*.56)+'" stroke="#f3d24a" stroke-width="'+f(R*.14)+'" stroke-linecap="round"'+(o.beard?' stroke-dasharray=".8 1"':'')+'/>',a);
  return (o.beard?'':'')+fall(62)+fall(-62)+rot(petal(R,R*.26,lt,.9),-26)+rot(petal(R,R*.26,lt,.9),26)+petal(R*1.05,R*.28,lt,.9)+fall(0).replace('rotate(0)','scale(.9)')}
 if(k==='daff'&&o.long)return ring(6,R,R*.3,c,0,.6)+'<path d="M'+f(-R*.3)+' 0L'+f(-R*.42)+' '+f(-R*.1)+'L'+f(-R*.2)+' '+f(-R*.2)+'L0 '+f(-R*.08)+'L'+f(R*.2)+' '+f(-R*.2)+'L'+f(R*.42)+' '+f(-R*.1)+'L'+f(R*.3)+' 0Q0 '+f(R*.5)+' '+f(-R*.3)+' 0Z" fill="'+shade(c,.9)+'" '+S+' transform="scale(1.3)"/>'+dot(0,R*.16,R*.14,shade(c,.7));
 if(k==='daff')return ring(6,R,R*.36,o.c2||'#f6e27a',0,.6)+'<path d="'+Array.from({length:25},(_,i)=>{const a=i/24*6.283,r=R*.42*(1+.1*Math.cos(a*8));return (i?'L':'M')+f(r*Math.sin(a))+' '+f(-r*Math.cos(a))}).join('')+'Z" fill="'+shade(c,.94)+'" '+S+'/>'+dot(0,0,R*.26,shade(c,.78))+ring(6,R*.16,R*.03,'#7a5a1a');
 if(k==='calla')return '<path d="M0 '+f(R)+'C'+f(-R*.9)+' '+f(R*.2)+' '+f(-R*.7)+' '+f(-R*.9)+' '+f(R*.1)+' '+f(-R*1.1)+'C'+f(R*.5)+' '+f(-R*.6)+' '+f(R*.8)+' '+f(-R*.2)+' '+f(R*.5)+' '+f(R*.2)+'C'+f(R*.3)+' '+f(R*.6)+' '+f(R*.1)+' '+f(R*.8)+' 0 '+f(R)+'Z" fill="'+c+'" '+S+'/><path d="M'+f(R*.1)+' '+f(-R*1.1)+'C'+f(-R*.2)+' '+f(-R*.4)+' '+f(-R*.1)+' '+f(R*.3)+' 0 '+f(R)+'" fill="none" stroke="'+dk+'" stroke-width=".7"/><path d="M'+f(R*.04)+' '+f(R*.5)+'L'+f(R*.12)+' '+f(-R*.5)+'" stroke="#eac23a" stroke-width="'+f(R*.16)+'" stroke-linecap="round"/>';
 if(k==='orchid'){const pc=c,s=rot(petal(R,R*.2,lt,.8),0)+rot(petal(R,R*.2,lt,.8),125)+rot(petal(R,R*.2,lt,.8),-125)+rot(petal(R*.95,R*.42,pc,1),68)+rot(petal(R*.95,R*.42,pc,1),-68);return s+'<path d="M0 0C'+f(R*.34)+' '+f(R*.1)+' '+f(R*.3)+' '+f(R*.7)+' 0 '+f(R*.8)+'C'+f(-R*.3)+' '+f(R*.7)+' '+f(-R*.34)+' '+f(R*.1)+' 0 0Z" fill="'+shade(c,.62)+'" '+S+'/>'+dot(0,0,R*.1,'#f6f0d0')}
 if(k==='spathe'||k==='hood'){const hood=k==='hood',d=hood?'M0 '+f(R*.5)+'C'+f(-R*.7)+' '+f(R*.1)+' '+f(-R*.6)+' '+f(-R*.9)+' 0 '+f(-R*1.15)+'C'+f(R*.6)+' '+f(-R*.9)+' '+f(R*.7)+' '+f(R*.1)+' 0 '+f(R*.5)+'Z':'M0 '+f(R*.7)+'C'+f(-R*.2)+' '+f(R*.3)+' '+f(-R)+' '+f(R*.3)+' '+f(-R)+' '+f(-R*.3)+'C'+f(-R)+' '+f(-R)+' '+f(-R*.1)+' '+f(-R*.9)+' 0 '+f(-R*.5)+'C'+f(R*.1)+' '+f(-R*.9)+' '+f(R)+' '+f(-R)+' '+f(R)+' '+f(-R*.3)+'C'+f(R)+' '+f(R*.3)+' '+f(R*.2)+' '+f(R*.3)+' 0 '+f(R*.7)+'Z';
  return '<path d="'+d+'" fill="'+c+'" '+S+'/><path d="'+d+'" fill="url(#sh)"/><path d="M0 '+f(R*.6)+'V'+f(-R*.4)+'" stroke="'+dk+'" stroke-width=".5" opacity=".6"/><path d="M0 '+f(hood?R*.3:-R*.3)+'L'+f(hood?0:R*.3)+' '+f(hood?-R*.7:-R*1.2)+'" stroke="'+(hood?'#f1e9b0':'#f3d24a')+'" stroke-width="'+f(R*.2)+'" stroke-linecap="round"/>'}
 if(k==='slipper')return rot(petal(R*1.1,R*.2,'#8a9a4a',.7),-96)+rot(petal(R*1.1,R*.2,'#8a9a4a',.7),96)+'<path d="M0 '+f(-R*.1)+'C'+f(R*.8)+' '+f(-R*.4)+' '+f(R*.6)+' '+f(-R*1.2)+' 0 '+f(-R*1.25)+'C'+f(-R*.6)+' '+f(-R*1.2)+' '+f(-R*.8)+' '+f(-R*.4)+' 0 '+f(-R*.1)+'Z" fill="#f4f0d0" '+S+'/>'+[-.3,-.1,.1,.3].map(u=>'<path d="M'+f(R*u)+' '+f(-R*.3)+'L'+f(R*u*1.2)+' '+f(-R*1.05)+'" stroke="#6a8a3a" stroke-width=".6"/>').join('')+'<path d="M'+f(-R*.42)+' 0C'+f(-R*.6)+' '+f(R*.9)+' '+f(R*.6)+' '+f(R*.9)+' '+f(R*.42)+' 0Q0 '+f(R*.3)+' '+f(-R*.42)+' 0Z" fill="'+c+'" '+S+'/><ellipse cy="'+f(R*.08)+'" rx="'+f(R*.3)+'" ry="'+f(R*.12)+'" fill="'+shade(c,.6)+'"/>';
 if(k==='moth')return rot(petal(R,R*.34,lt,.9),0)+rot(petal(R*.9,R*.3,lt,.9),128)+rot(petal(R*.9,R*.3,lt,.9),-128)+rot(petal(R*1.05,R*.72,c,1.2),72)+rot(petal(R*1.05,R*.72,c,1.2),-72)+'<path d="M0 0C'+f(R*.3)+' '+f(R*.1)+' '+f(R*.36)+' '+f(R*.5)+' '+f(R*.1)+' '+f(R*.56)+'L0 '+f(R*.4)+'L'+f(-R*.1)+' '+f(R*.56)+'C'+f(-R*.36)+' '+f(R*.5)+' '+f(-R*.3)+' '+f(R*.1)+' 0 0Z" fill="'+shade(c,.6)+'" '+S+'/>'+dot(0,0,R*.1,'#f6e27a');
 if(k==='cattleya'){let lip='M0 0';for(let i=0;i<=20;i++){const a=(-80+i*8)*Math.PI/180,r=R*(.86+.08*Math.sin(i*2.4));lip+='L'+f(r*Math.sin(a))+' '+f(r*Math.cos(a)*.95)}return rot(petal(R*1.1,R*.18,lt,.7),0)+rot(petal(R*1.1,R*.18,lt,.7),118)+rot(petal(R*1.1,R*.18,lt,.7),-118)+rot(petal(R*1.05,R*.5,c,1.2),62)+rot(petal(R*1.05,R*.5,c,1.2),-62)+'<path d="'+lip+'Z" fill="'+shade(c,.7)+'" '+S+'/><path d="M0 '+f(R*.1)+'V'+f(R*.6)+'" stroke="#f3d24a" stroke-width="'+f(R*.16)+'" stroke-linecap="round"/>'}
 if(k==='bractspike'){let t='';for(let i=0;i<7;i++){const y=R*.9-i*R*.3,w=R*(.5-i*.045);t+='<path d="M'+f(-w)+' '+f(y)+'Q0 '+f(y-R*.5)+' '+f(w)+' '+f(y)+'Q0 '+f(y+R*.2)+' '+f(-w)+' '+f(y)+'Z" fill="'+(i%2?'#f3d24a':'#e8b82a')+'" '+S+'/>'}return t}
 return dot(0,0,R,c)}
// ---- stems, leaves and whole-stem heroes in the 100x100 plate ----
const stem=(x1,y1,x2,y2,w=1.8,col=GD)=>'<path d="M'+f(x1)+' '+f(y1)+'Q'+f((x1+x2)/2+2)+' '+f((y1+y2)/2)+' '+f(x2)+' '+f(y2)+'" stroke="'+col+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
const strap=(x,y,dx,len,w,col=G)=>'<path d="M'+f(x-w/2)+' '+f(y)+'Q'+f(x+dx*.3)+' '+f(y-len*.6)+' '+f(x+dx)+' '+f(y-len)+'Q'+f(x+dx*.5+w)+' '+f(y-len*.5)+' '+f(x+w/2)+' '+f(y)+'Z" fill="'+col+'" '+S+'/><path d="M'+f(x)+' '+f(y)+'Q'+f(x+dx*.4+w*.3)+' '+f(y-len*.55)+' '+f(x+dx)+' '+f(y-len)+'" stroke="'+INK+'" stroke-width=".4" fill="none" opacity=".5"/>';
function leaves(spec,x,top,bot,col=G){
 const p=spec.split(':'),k=p[0];let s='';if(k==='none')return '';
 if(k==='opp'||k==='alt'){if(p[1]==='tri'||p[1]==='lobed'){const L=p[1]==='lobed'?palmLeaf('syc'):null;for(const [y,sg] of [[bot-8,1],[bot-22,-1]])s+=p[1]==='lobed'?place(leafSvg(L.d,L.vein,col),x,y,sg*62,.26):[0,48,-48].map(a=>place(leafSvg(blade('ov','e',{n:14}).d,'M50 99V8',col),x+sg*9,y-5,sg*62+a,.15)).join('')+stem(x,y,x+sg*9,y-5,1);return s}
  const b=blade(p[1]==='zone'?'ro':p[1],p[2]==='zone'?'c':p[2]||'e',{n:22}),v=veins(b,''),leaf=leafSvg(b.d,v,p[3]==='g'||p[1]==='li'?'#8fb0a0':p[3]==='d'?'#2f6a3f':col)+(p[1]==='zone'?'<path d="M50 34a22 22 0 1 0 .1 0" fill="none" stroke="#5a3a2a" stroke-width="7" opacity=".45"/>':''),sc=p[1]==='li'?.3:p[1]==='ro'||p[1]==='zone'?.2:.24,ys=[bot-6,bot-19,bot-31].filter(y=>y>top+4);
  ys.forEach((y,i)=>{s+=k==='opp'?place(leaf,x,y,64,sc)+place(leaf,x,y,-64,sc):place(leaf,x,y,i%2?-58:58,sc)});return s}
 if(k==='basal'){const t=p[1];if(t==='strap'||t==='sword'||t==='narrow'||t==='broad'){const w=t==='broad'?9:t==='strap'?5:t==='sword'?3.6:2.6,L=bot-top;return strap(x-3,bot+6,-14,L*(t==='broad'?.7:.9),w,col)+strap(x+3,bot+6,13,L*(t==='broad'?.62:.8),w,col)+(t==='broad'?'':strap(x,bot+6,5,L*.95,w*.9,GD))}
  if(t==='heart'){const b=blade('he','c',{n:30}),leaf=leafSvg(b.d,veins(b,''),'#2f5f44')+'<g transform="translate(50 50) scale(.66) translate(-50 -52)"><path d="'+b.d+'" fill="none" stroke="#cfe2d6" stroke-width="8" opacity=".8" stroke-linejoin="round"/></g>';return place(leaf,x-12,bot-8,-58,.34)+place(leaf,x+12,bot-10,56,.34)+place(leaf,x+2,bot-2,10,.3)}
  if(t==='arrow')return [[-16,-24],[15,20]].map(([dx,a])=>stem(x,bot+6,x+dx,bot-12,1.4)+rot('<path d="M0 0L7 8L3 6L0 -22L-3 6L-7 8Z" fill="'+col+'" '+S+'/>',a,x+dx,bot-14)).join('');
  if(t==='ro'||t==='lobed'||t==='broad2'){const b=blade(t==='ro'?'ob':'la',t==='ro'?'c':'C',{n:20}),leaf=leafSvg(b.d,veins(b,''),col);return [-70,-38,38,70].map(a=>place(leaf,x,bot+7,a,.26)).join('')}}
 if(k==='cmp'){for(const y of [bot-6,bot-26]){if(y<top+2)continue;for(const sg of [1,-1])s+='<g transform="translate('+f(x)+' '+f(y)+') rotate('+(sg*64)+') scale(.25) translate(-50 -100)">'+compound(5,'ov','s',col)+'</g>'}return s}
 if(k==='tern'){const b=blade('la','s',{n:14}),one=leafSvg(b.d,'M50 99V8',col),tri=(X,Y,A,sc)=>stem(X,Y,X+Math.sin(A*Math.PI/180)*10*sc*4,Y-Math.cos(A*Math.PI/180)*10*sc*4,.8)+[0,50,-50].map(q=>place(one,X+Math.sin(A*Math.PI/180)*10*sc*4,Y-Math.cos(A*Math.PI/180)*10*sc*4,A+q,sc)).join('');return tri(x,bot-4,62,.17)+tri(x,bot-10,24,.15)+tri(x,bot-18,-60,.17)+tri(x,bot-24,-22,.15)}
 if(k==='feather'){for(const [y,sg] of p[1]==='opp'?[[bot-6,1],[bot-6,-1],[bot-24,1],[bot-24,-1]]:[[bot-4,1],[bot-18,-1],[bot-30,1]]){if(y<top+4)continue;const x2=x+sg*16,y2=y-9;s+='<path d="M'+x+' '+y+'L'+x2+' '+y2+'" stroke="'+col+'" stroke-width=".9" fill="none"/>';for(let j=1;j<6;j++){const u=j/6,bx=x+(x2-x)*u,by=y+(y2-y)*u;s+='<path d="M'+f(bx)+' '+f(by)+'l'+f(sg*3)+' -6M'+f(bx)+' '+f(by)+'l'+f(sg*5)+' 3" stroke="'+col+'" stroke-width=".8" fill="none" stroke-linecap="round"/>'}}return s}
 if(k==='divided'){const L=palmLeaf('silver');return place(leafSvg(L.d,L.vein,col),x,bot-5,58,.25)+place(leafSvg(L.d,L.vein,col),x,bot-20,-60,.24)}
 if(k==='paddle'){const b=blade('el','e',{n:24}),leaf=leafSvg(b.d,veins(b,'par'),col);return place(leaf,x,bot+2,-34,.5)+place(leaf,x,bot-6,36,.44)}
 if(k==='needle'){for(let y=bot;y>top+4;y-=3.4)s+='<path d="M'+x+' '+f(y)+'l5 -4M'+x+' '+f(y-1.6)+'l-5 -4" stroke="'+col+'" stroke-width="1" stroke-linecap="round"/>';return s}
 if(k==='rose'){for(const [y,sg] of [[bot-5,1],[bot-22,-1]])s+='<g transform="translate('+f(x)+' '+f(y)+') rotate('+(sg*62)+') scale(.26) translate(-50 -100)">'+compound(5,'ov','s',col)+'</g>';return s+[bot-12,bot-28].map((y,i)=>'<path d="M'+x+' '+y+'l'+(i?-3:3)+' 1.6l'+(i?3:-3)+' 1Z" fill="#8a4a3a"/>').join('')}
 if(k==='spiny'){const b=blade('ov','y',{n:40});return place(leafSvg(b.d,'M50 99V8','#8fa8b0'),x,bot-4,60,.24)+place(leafSvg(b.d,'M50 99V8','#8fa8b0'),x,bot-18,-60,.22)}
 return s}
const floret=(type,x,y,r,c,a=0)=>{const dk=shade(c,.7);
 if(type==='star5'||type==='five'||type==='four'||type==='star'||type==='fringe'){const n=type==='four'?4:type==='star'?6:5;return rot(ring(n,r,r*(type==='star5'||type==='star'?.3:.52),c,0,type==='star5'||type==='star'?.4:1)+dot(0,0,r*.24,type==='star'?'#9ab05a':'#f6e9b0',false),a,x,y)}
 if(type==='curl')return rot(ring(6,r*.86,r*.34,c,0,1.1)+dot(0,0,r*.4,dk)+dot(0,0,r*.16,'#f6f0d0',false),a,x,y);
 if(type==='funnel')return rot('<path d="M0 0L'+f(-r*.7)+' '+f(-r*1.5)+'Q0 '+f(-r*1.9)+' '+f(r*.7)+' '+f(-r*1.5)+'Z" fill="'+c+'" '+S+'/><path d="M0 '+f(-r*.4)+'V'+f(-r*1.5)+'" stroke="'+dk+'" stroke-width=".4"/>',a,x,y);
 if(type==='lip')return '<g transform="translate('+f(x)+' '+f(y)+')"><path d="M0 0C'+f(-r*.4)+' '+f(-r*1.3)+' '+f(-r*1.3)+' '+f(-r*1.1)+' '+f(-r*.9)+' '+f(-r*.3)+'Q'+f(-r*.4)+' 0 0 0C'+f(r*.4)+' '+f(-r*1.3)+' '+f(r*1.3)+' '+f(-r*1.1)+' '+f(r*.9)+' '+f(-r*.3)+'Q'+f(r*.4)+' 0 0 0Z" fill="'+c+'" '+S+'/><path d="M'+f(-r)+' 0Q'+f(-r*1.2)+' '+f(r*.9)+' '+f(-r*.4)+' '+f(r)+'Q0 '+f(r*.7)+' '+f(r*.4)+' '+f(r)+'Q'+f(r*1.2)+' '+f(r*.9)+' '+f(r)+' 0Q0 '+f(-r*.3)+' '+f(-r)+' 0Z" fill="'+shade(c,1.12)+'" '+S+'/><ellipse cy="'+f(r*.2)+'" rx="'+f(r*.46)+'" ry="'+f(r*.3)+'" fill="#f6e27a" '+S+'/></g>';
 if(type==='open')return '<g transform="translate('+f(x)+' '+f(y)+')">'+[-36,36].map(q=>rot(petal(r*1.05,r*.5,c,1),q)).join('')+[-110,180,110].map(q=>rot(petal(r*1.1,r*.56,shade(c,1.1),1),q)).join('')+dot(0,0,r*.34,'#fbf8ea')+dot(0,r*.1,r*.12,shade(c,.5),false)+'</g>';
 if(type==='spur')return rot(ring(5,r,r*.46,c)+'<path d="M0 0Q'+f(-r*1.2)+' '+f(r*.2)+' '+f(-r*1.7)+' '+f(-r*.5)+'" stroke="'+dk+'" stroke-width="1" fill="none" stroke-linecap="round"/>'+dot(0,0,r*.3,'#fbf6e2',false),a,x,y);
 if(type==='tube')return rot('<path d="M'+f(-r*.4)+' 0h'+f(r*.8)+'l'+f(r*.2)+' '+f(-r*.9)+'h'+f(-r*1.2)+'Z" fill="'+dk+'" '+S+'/><path d="M'+f(-r*.3)+' '+f(-r*.9)+'L'+f(-r*.2)+' '+f(-r*2.3)+'Q'+f(r*.3)+' '+f(-r*2.6)+' '+f(r*.3)+' '+f(-r*.9)+'Z" fill="'+c+'" '+S+'/>',a,x,y);
 if(type==='cup')return rot('<path d="M0 0C'+f(-r*1.2)+' '+f(-r*.2)+' '+f(-r*1.3)+' '+f(-r*1.2)+' '+f(-r*.9)+' '+f(-r*1.4)+'Q0 '+f(-r*1.1)+' '+f(r*.9)+' '+f(-r*1.4)+'C'+f(r*1.3)+' '+f(-r*1.2)+' '+f(r*1.2)+' '+f(-r*.2)+' 0 0Z" fill="'+c+'" '+S+'/>'+dot(0,-r*.7,r*.24,'#fbf8ea',false),a,x,y);
 if(type==='fuzzy')return dot(x,y,r,c)+Array.from({length:10},(_,i)=>{const q=i*.63;return '<path d="M'+f(x)+' '+f(y)+'l'+f(r*1.5*Math.cos(q))+' '+f(-r*1.5*Math.abs(Math.sin(q)))+'" stroke="'+shade(c,1.15)+'" stroke-width=".5"/>'}).join('');
 if(type==='paper')return rot('<path d="M0 0L'+f(-r)+' '+f(-r*1.3)+'h'+f(r*2)+'Z" fill="'+c+'" '+S+'/>'+dot(0,-r*1.3,r*.34,'#fbf8ea',false),a,x,y);
 if(type==='daisy')return rot(ring(9,r,r*.22,'#fbf8ea')+dot(0,0,r*.34,'#e3b62a',false),a,x,y);
 if(type==='daisy2')return rot(ring(10,r,r*.26,c)+dot(0,0,r*.5,'#fbf8ea',false)+dot(0,0,r*.3,shade(c,.5),false),a,x,y);
 return dot(x,y,r,c)};
function hero(o,c,leafSpec){
 const k=o.kind,dk=shade(c,.72),lt=shade(c,1.2);let s='',top=40;
 const heads=(R,cy=34)=>{const n=o.k||1,pos=n===1?[[50,cy,R]]:n===3?[[50,cy-6,R*.66],[33,cy+10,R*.56],[68,cy+8,R*.56]]:[[40,20,R*.44],[60,30,R*.44],[42,42,R*.44],[60,54,R*.4]];let t='';for(const [x,y,r] of pos)t+=stem(50,97,x,y,1.8)+(o.kind==='bell'||o.kind==='tulip'?'':'');for(const [x,y,r] of pos)t+='<g transform="translate('+x+' '+y+')">'+bloom(o,c,r)+'</g>';top=n===1?cy+R:cy+18;return t};
 if(['daisy','double','radial','lily','funnel','pansy','iris','daff','orchid'].includes(k))s=heads(o.big?29:o.small?20:26,o.big?33:34);
 else if(k==='tulip'||k==='calla'){s=stem(50,97,50,48,2.4)+'<g transform="translate(50 30)">'+bloom(o,c,22)+'</g>';top=52}
 else if(k==='bell'){s=stem(50,97,50,12,1.6);[[36,26,-24],[62,36,22],[40,50,-20]].forEach(([x,y,a])=>{s+=stem(50,y-12,x,y-9,1)+rot(bloom(o,c,11),a,x,y)});top=60}
 else if(k==='cyclamen'){for(const [x,y,r] of [[50,26,22],[74,44,12]])s+='<path d="M'+(x<60?50:62)+' 97C'+(x-14)+' 70 '+(x-16)+' '+(y-4)+' '+(x-6)+' '+(y-r*.3)+'Q'+x+' '+(y-r*.5)+' '+x+' '+(y+r*.1)+'" stroke="#8a4a5a" stroke-width="1.5" fill="none"/><g transform="translate('+x+' '+y+')">'+bloom(o,c,r)+'</g>';top=50}
 else if(k==='spike'||k==='tiers'){const dense=o.dense,len=o.thick?46:o.cone?44:60,y0=10,n=o.thick?18:dense?20:o.airy?11:o.whorl?18:16;s=stem(50,97,50,y0,o.thick?3:1.8);
  if(o.arch){s=stem(50,97,46,40,1.8)+'<path d="M46 40Q48 22 80 20" stroke="'+GD+'" stroke-width="1.6" fill="none"/>';for(let i=0;i<7;i++){const x=52+i*4.4,y=27-i*1.2;s+=floret('funnel',x,y,7-i*.6,i>4?shade(c,.85):c,-8)}top=44}
  else{for(let i=0;i<n;i++){const u=i/(n-1),y=y0+4+u*len,side=k==='tiers'||o.whorl?[-1,0,1][i%3]:i%2?1:-1,wide=(o.taper?2+u*5:o.cone?3+u*9:o.thick?8:dense?6.5:8)*(o.thin?.6:1),x=50+side*wide*(dense?(.4+((i*7)%5)/6):1),open=o.topdown?u<.6:u>.25,r=(o.thick?4.8:dense?4.4:o.fl==='dot'?2:4.6)*(o.taper?.5+u*.6:1);
    if(!open&&!o.whorl)s+=dot(x,y,r*.45,o.topdown?'#7a6a8a':'#9ab05a');else s+=floret(o.fl||'dot',x,y,r,i%3?c:lt,side*(o.fl==='funnel'||o.fl==='tube'?78:o.fl==='spur'?side>0?180:0:0))+(o.bee?dot(x,y,r*.3,'#fbf8ea',false):'')}
   if(k==='tiers'){s=stem(50,97,50,14,1.6);for(const [y,m] of [[18,3],[34,5],[52,6]])for(let j=0;j<m;j++){const x=50+(j-(m-1)/2)*8.5;s+=stem(50,y+7,x,y,.8)+floret('five',x,y,4.6,c)+dot(x,y,1.3,'#f3d24a',false)}}top=y0+len+8}}
 else if(k==='cluster'||k==='umbel'||k==='lacecap'){const flat=o.flat||k==='lacecap',cy=o.round||o.ball?30:28,R=o.big?27:o.small?15:22,pos=o.k===3?[[50,24,R],[31,38,R*.8],[69,36,R*.8]]:[[50,cy,R]];
  for(const [cx,y0,r] of pos){s+=stem(50,97,cx,y0+(flat?8:r*.5),1.8);const pts=[];if(k==='umbel'){const m=o.round?16:9;for(let j=0;j<m;j++){const a=(o.round?j/m*360:-70+j*140/(m-1))*Math.PI/180,rr=o.round?r:r*1.15,x=cx+rr*Math.sin(a),y=y0+(o.round?-rr*Math.cos(a)*.9:-6-Math.cos(a)*5+10);s+='<path d="M'+cx+' '+f(y0+(o.round?0:16))+'L'+f(x)+' '+f(y)+'" stroke="'+GD+'" stroke-width=".7"/>';if(o.round)pts.push([x,y,4.6]);else for(let q=-2;q<=2;q++)pts.push([x+q*2.2,y-Math.abs(q)*.3-(o.lacy?((q+j)%2)*1.6:0),o.lacy?1.3:1.5])}}
   else{const m=o.dense?46:o.big?30:22;for(let j=0;j<m;j++){const a=j*2.39996,rr=r*Math.sqrt((j+.5)/m);pts.push([cx+rr*Math.cos(a),y0+rr*Math.sin(a)*(flat?.42:.82),r/(o.fl==='tiny'?7:o.big?4.6:4.2)])}}
   if(o.bracts)for(const a of [-60,-36,-12,12,36,60])s+='<path d="M'+cx+' '+f(y0+16)+'l'+f(8*Math.sin(a*Math.PI/180))+' '+f(6*Math.cos(a*Math.PI/180))+'m0 0l-1.6 2.4m1.6 -2.4l1.6 2.4" stroke="'+GD+'" stroke-width=".7" fill="none"/>';
   pts.forEach(([x,y,rr],j)=>{s+=k==='umbel'&&!o.round?dot(x,y,rr,j%3?c:lt):floret(o.fl||'five',x,y,rr,j%4?c:lt,j*40)+(o.eye?dot(x,y,rr*.28,'#fbf8ea',false):'')});
   if(k==='lacecap'){for(let j=0;j<40;j++){const a=j*2.4,rr=r*.6*Math.sqrt(j/40);s+=dot(cx+rr*Math.cos(a),y0+rr*Math.sin(a)*.5,1.2,shade(c,.75),false)}for(let j=0;j<9;j++){const a=j/9*6.283;s+=floret('four',cx+r*Math.cos(a),y0+r*Math.sin(a)*.5,5.4,c,j*30)}}}
  top=o.k===3?56:cy+(flat?16:R)+4}
 else if(k==='cloud'||k==='panicle'||k==='plume'||k==='sprig'){s=stem(50,97,50,o.arch?30:14,1.6);const br=[];
  if(k==='plume'){for(let i=0;i<9;i++){const y=14+i*5.4,l=6+i*2.2;br.push([50,y+6,50-l,y],[50,y+6,50+l,y])}for(const [x1,y1,x2,y2] of br){s+='<path d="M'+x1+' '+f(y1)+'L'+f(x2)+' '+f(y2)+'" stroke="'+dk+'" stroke-width=".7"/>';for(let j=1;j<=5;j++){const u=j/5;s+=dot(x1+(x2-x1)*u,y1+(y2-y1)*u-1,1.9,j%2?c:lt,false)}}s+=dot(50,12,2.4,c,false);top=66}
  else if(k==='panicle'){for(const [dx,dy] of [[-34,-6],[-22,-16],[22,-18],[36,-6],[4,-22]]){const x2=50+dx,y2=34+dy;s+='<path d="M50 34Q'+f(50+dx*.5)+' '+f(34+dy*1.6)+' '+f(x2)+' '+f(y2)+'" stroke="'+GD+'" stroke-width=".9" fill="none"/>';for(let j=1;j<=8;j++){const u=j/8,x=50+dx*u,y=34+dy*(1.6*u*(1-u)*2+u*u)-2;s+=dot(x,y-1.4,2,c,false)+dot(x+1.5,y-3.2,1.3,lt,false)}}top=44}
  else if(k==='sprig'){for(let i=0;i<7;i++){const y=18+i*8,sg=i%2?1:-1,x=50+sg*(9+(i%3)*3);s+=stem(50,y+5,x,y,.8)+(o.fl==='stamen'?floret('five',x,y,5,c)+Array.from({length:10},(_,j)=>'<path d="M'+x+' '+y+'l'+f(5*Math.cos(j*.63))+' '+f(-5*Math.sin(j*.63)-1)+'" stroke="#f6f0d0" stroke-width=".5"/>').join(''):floret(o.fl==='five'?'five':'star5',x,y,5.4,c)+dot(x,y,1.7,shade(c,.5),false))}top=18}
  else{const m=o.dense?70:o.haze?60:o.fl==='daisy'?26:44;for(let i=0;i<7;i++){const a=(-80+i*27)*Math.PI/180,l=24+((i*5)%9);s+='<path d="M50 '+(o.haze?60:56)+'Q'+f(50+l*.4*Math.sin(a))+' '+f(46-l*.5)+' '+f(50+l*1.3*Math.sin(a))+' '+f(52-l*1.4*Math.cos(a)*.9)+'" stroke="'+GD+'" stroke-width=".6" fill="none"/>'}
   for(let j=0;j<m;j++){const a=j*2.39996,rr=30*Math.sqrt((j+.5)/m),x=50+rr*Math.cos(a)*1.15,y=32+rr*Math.sin(a)*.8;s+=o.fl==='daisy'?floret('daisy',x,y,3.6,c,j*50):dot(x,y,o.haze?1.2:o.dense?1.7:1.5,j%3?c:lt,!o.haze)}top=62}}
 else if(k==='globe'){const t=o.type,cy=30,R=t==='ball'?17:t==='moss'?19:16;s=stem(50,97,50,cy+10,1.8);
  if(t==='eryngo'){s+=ring(12,30,4,'#8fa8c8',15,.3).replace(/<g/,'<g transform="translate(50 '+(cy+6)+')"><g')+'</g>';s+='<ellipse cx="50" cy="'+cy+'" rx="10" ry="13" fill="'+c+'" '+S+'/>';for(let j=0;j<30;j++)s+=dot(44+(j%6)*2.4+(j%2),cy-9+Math.floor(j/6)*4.4,.9,shade(c,.7),false)}
  else if(t==='thistle'){s+='<path d="M38 '+(cy+12)+'Q50 '+(cy+26)+' 62 '+(cy+12)+'L60 '+(cy-2)+'H40Z" fill="#7fa04a" '+S+'/>'+[0,1,2,3,4,5].map(i=>'<path d="M'+(39+i*4.4)+' '+(cy+8-(i%2)*5)+'l'+(i<3?-5:5)+' -2" stroke="'+INK+'" stroke-width=".8"/>').join('');for(let j=0;j<26;j++){const a=(-60+j*4.8)*Math.PI/180;s+='<path d="M50 '+(cy-1)+'L'+f(50+17*Math.sin(a))+' '+f(cy-1-17*Math.cos(a))+'" stroke="'+(j%2?c:lt)+'" stroke-width="1.1"/>'}}
  else if(t==='styles'){s+=dot(50,cy,8,shade(c,.8));for(let j=0;j<34;j++){const a=(j/34*300-150)*Math.PI/180,x=50+19*Math.sin(a),y=cy-19*Math.cos(a)*.95;s+='<path d="M50 '+cy+'Q'+f(50+12*Math.sin(a)-2)+' '+f(cy-14*Math.cos(a))+' '+f(x)+' '+f(y)+'" stroke="'+(j%2?c:lt)+'" stroke-width="1" fill="none"/>'+dot(x,y,1,'#f6e27a',false)}}
  else if(t==='pin'){s+='<g transform="translate(50 '+cy+')">'+ring(12,20,5.4,c,0,1.1)+'</g>'+dot(50,cy,11,shade(c,.8));for(let j=0;j<18;j++){const a=j*2.4,rr=9*Math.sqrt(j/18),x=50+rr*Math.cos(a),y=cy+rr*Math.sin(a);s+='<path d="M'+f(x)+' '+f(y)+'l0 -4" stroke="#fbf8ea" stroke-width=".6"/>'+dot(x,y-4,.9,'#fbf8ea',false)}}
  else{s+=dot(50,cy,R,c);for(let j=0;j<(t==='moss'?80:46);j++){const a=j*2.39996,rr=R*.92*Math.sqrt(j/(t==='moss'?80:46)),x=50+rr*Math.cos(a),y=cy+rr*Math.sin(a);s+=t==='moss'?'<path d="M'+f(x)+' '+f(y)+'l'+f(Math.cos(a)*3)+' '+f(Math.sin(a)*3-1.5)+'" stroke="'+(j%2?dk:lt)+'" stroke-width=".8" stroke-linecap="round"/>':t==='clover'?'<path d="M'+f(x-1.6)+' '+f(y+1)+'l1.6 -3l1.6 3Z" fill="'+(j%2?lt:dk)+'"/>':dot(x,y,1.1,j%2?dk:lt,false)}}
  top=cy+R+6}
 else if(k==='crest'){const edge=[];for(let i=0;i<=60;i++){const u=i/60,x=14+u*72,y=30-20*Math.sin(u*Math.PI)+3.2*Math.sin(u*Math.PI*13);edge.push(f(x)+' '+f(y))}
  s=stem(50,97,50,56,2.6)+'<path d="M50 60C36 56 20 46 '+edge[0]+'L'+edge.join('L')+'C80 46 64 56 50 60Z" fill="'+c+'" '+S+'/>';
  for(let r=0;r<4;r++){let d='';for(let i=0;i<=40;i++){const u=i/40,x=22+r*3+u*(56-r*6),y=38+r*5-(14-r*2)*Math.sin(u*Math.PI)+2.4*Math.sin(u*Math.PI*(11-r*2)+r);d+=(i?'L':'M')+f(x)+' '+f(y)}s+='<path d="'+d+'" stroke="'+(r%2?lt:dk)+'" stroke-width="1.1" fill="none" stroke-linecap="round"/>'}
  for(let i=0;i<40;i++)s+=dot(20+(i*37)%60,20+(i*23)%28+Math.abs(50-(20+(i*37)%60))*.3,.6,lt,false);top=64}
 else if(k==='flag'){s=stem(50,97,50,16,2.8);for(const [x,y,a,r] of [[36,30,-28,15],[64,28,26,15],[50,16,0,14]])s+='<g transform="translate('+x+' '+y+') rotate('+a+')">'+ring(3,r,r*.5,c,0,1.2)+ring(2,r*.6,r*.24,lt,60,1)+'<path d="M0 0v'+f(-r*.5)+'" stroke="#f3d24a" stroke-width="1.2"/></g>';s+=rot(petal(9,2.6,dk,.6),-12,46,10)+rot(petal(8,2.4,dk,.6),14,56,9);top=46}
 else if(k==='bracts'){if(o.cone){s=stem(50,97,50,52,2.6)+'<path d="M36 50C30 30 42 8 50 6C58 8 70 30 64 50Q50 58 36 50Z" fill="'+c+'" '+S+'/>';for(let r=0;r<6;r++)for(let j=0;j<4-(r>3?1:0);j++){const y=46-r*7,x=40+j*7+(r%2)*3.4-(r>3?-3:0);s+='<path d="M'+x+' '+y+'q3.5 -7 7 0" fill="'+(r%2?lt:dk)+'" '+S+'/>'}if(o.cane){s+=stem(78,97,80,14,1.8);for(let j=0;j<7;j++)s+=strap(79+(j%2?1:-1),86-j*10,(j%2?1:-1)*15,9,3.4,G)}top=58}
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
 else if(k==='euc'){s=stem(50,97,48,6,1.6,'#8a6a5a');for(let i=0;i<7;i++){const y=86-i*12,r=10-i*.8;s+='<ellipse cx="'+(49-r*.8)+'" cy="'+y+'" rx="'+r+'" ry="'+f(r*.86)+'" fill="#a9c4bc" '+S+'/><ellipse cx="'+(49+r*.8)+'" cy="'+(y-1)+'" rx="'+r+'" ry="'+f(r*.86)+'" fill="#9ab8b4" '+S+'/><path d="M'+(49-r*1.6)+' '+y+'H'+(49+r*1.6)+'" stroke="#6a8a84" stroke-width=".5"/>'}if(o.caps){s+=strap(47,10,-13,12,3,'#8fb0a8')+strap(49,6,12,11,3,'#8fb0a8');for(const [cx,cy] of [[62,52],[66,56],[61,58]])s+='<path d="M'+(cx-2.4)+' '+(cy-2)+'h4.8l-1 4.6h-2.8Z" fill="#8a7a5a" '+S+'/>';s+=stem(52,56,62,52,.8,'#8a6a5a')}return s}
 else if(k==='ruscus'){const big=o.big;s=big?stem(50,97,50,8,1.4):'<path d="M30 97Q34 30 80 22" stroke="'+GD+'" stroke-width="1.4" fill="none"/>';const b=blade('ov','e',{n:18}),leaf=leafSvg(b.d,'M50 99V8',big?G:'#3f7a3f');for(let i=0;i<(big?7:12);i++){if(big){const y=88-i*11,sg=i%2?1:-1;s+=place(leaf,50,y,sg*52,.34)+dot(50+sg*10,y-9,1,'#f6f0d0',false)}else{const u=i/11,x=31+u*u*46+u*4,y=92-u*66-u*(1-u)*8,sg=i%2?1:-1;s+=place(leaf,x,y,sg*48+u*50,.15)}}return s}
 else if(k==='fatsia'){const L=palmLeaf('fatsia');return stem(50,97,50,52,2.2)+'<g transform="translate(15 -4) scale(.7)">'+leafSvg(L.d,L.vein,'#3f7a3f')+'</g>'}
 else if(k==='galax'){const b=blade('ro','c',{n:40});return stem(50,97,50,62,1.6,'#8a4a3a')+place(leafSvg(b.d,veins(b,'3v'),'#3f7a3f'),50,70,0,.66)}
 else if(k==='grass'){for(let i=0;i<13;i++){const dx=(i-6)*(o.stiff?3.4:7),len=70+((i*7)%14);s+=o.stiff?'<path d="M50 97L'+f(50+dx)+' '+f(97-len)+'" stroke="#3f6a4a" stroke-width="1.5" stroke-linecap="butt"/>':'<path d="M50 97Q'+f(50+dx*.5)+' '+f(97-len)+' '+f(50+dx*1.5)+' '+f(97-len*.5)+'" stroke="'+(i%2?G:GD)+'" stroke-width="1.5" fill="none" stroke-linecap="round"/>'}return s}
 else if(k==='kale'){for(let l=0;l<4;l++){const r=30-l*7,n=9-l;for(let i=0;i<n;i++){const a=i/n*6.283+l*.4,x=50+r*.62*Math.cos(a),y=46+r*.5*Math.sin(a);s+='<path d="'+Array.from({length:13},(_,j)=>{const q=j/12*6.283,rr=r*.42*(1+.18*Math.sin(q*6));return (j?'L':'M')+f(x+rr*Math.cos(q))+' '+f(y+rr*Math.sin(q)*.8)}).join('')+'Z" fill="'+(l<2?'#6f8f78':l===2?shade(c,1.1):lt)+'" '+S+'/>'}}return stem(50,97,50,62,4,'#9ab08a')+s}
 else if(k==='palm'){s='<path d="M50 97Q46 50 70 10" stroke="'+GD+'" stroke-width="2" fill="none"/>';for(let i=0;i<16;i++){const u=i/15,x=49.5-u*4+u*u*24,y=92-u*82,l=24-Math.abs(u-.45)*22;s+='<path d="M'+f(x)+' '+f(y)+'q'+f(-l*.6)+' '+f(-l*.1)+' '+f(-l)+' '+f(l*.3)+'M'+f(x)+' '+f(y)+'q'+f(l*.6)+' '+f(-l*.3)+' '+f(l)+' '+f(-l*.05)+'" stroke="'+(i%2?G:GD)+'" stroke-width="1.6" fill="none" stroke-linecap="round"/>'}return s}
 else if(k==='cork'){for(const [x0,amp] of [[42,9],[56,-8]]){let d='M'+x0+' 97';for(let i=1;i<=9;i++)d+='Q'+f(x0+(i%2?amp:-amp)*1.4)+' '+f(97-i*9.6+4.8)+' '+f(x0+(i%2?2:-2))+' '+f(97-i*9.6);s+='<path d="'+d+'" stroke="#8a7a3a" stroke-width="2" fill="none" stroke-linecap="round"/>'}const b=blade('li','s',{n:12});return s+[[40,60,-60],[58,44,62],[44,26,-50]].map(([x,y,a])=>place(leafSvg(b.d,'M50 99V8',G),x,y,a,.2)).join('')}
 else if(k==='broomfern'||k==='tufts'){s=k==='tufts'?'<path d="M50 97L44 70L56 48L46 26L52 8" stroke="#6a5a3a" stroke-width="1.2" fill="none"/>':stem(50,97,50,8,1.4);for(let i=0;i<(k==='tufts'?8:9);i++){const y=88-i*9.4,sg=i%2?1:-1,x0=k==='tufts'?[47,44,50,56,51,46,49,52][i]:50,l=k==='tufts'?12:26-i*1.6,x2=x0+sg*l,y2=y-l*.5;s+='<path d="M'+x0+' '+f(y)+'L'+f(x2)+' '+f(y2)+'" stroke="#6a5a3a" stroke-width=".7"/>';
   if(k==='tufts')for(let j=0;j<9;j++){const q=j*.7;s+='<path d="M'+f(x2)+' '+f(y2)+'l'+f(5*Math.cos(q))+' '+f(-5*Math.sin(q))+'" stroke="'+G+'" stroke-width=".9" stroke-linecap="round"/>'}else for(let j=1;j<=7;j++){const u=j/7,bx=x0+(x2-x0)*u,by=y+(y2-y)*u;s+='<path d="M'+f(bx)+' '+f(by)+'l'+f(sg*2)+' -5M'+f(bx)+' '+f(by)+'l'+f(sg*3)+' 3" stroke="'+G+'" stroke-width=".7" stroke-linecap="round"/>'}}return s}
 return s+leaves(leafSpec,50,top,90,G)}
// ---- Glasshouse: potted specimens ----
const PAPER='#eaf3ea',ARROW='M50 4C70 30 84 60 80 96L58 74L50 82L42 74L20 96C16 60 30 30 50 4Z',FID='M50 96C36 90 34 76 42 64C30 52 22 30 34 14C40 6 60 6 66 14C78 30 70 52 58 64C66 76 64 90 50 96Z';
function leafArt(shape,pat,lf,c,m='e'){
 let d,v;if(shape==='ar'){d=ARROW;v='M50 82V8M50 60L74 86M50 60L26 86M50 44L70 50M50 44L30 50M50 28L62 32M50 28L38 32'}
 else if(shape==='fid'){d=FID;v='M50 99V12M50 40L68 26M50 40L32 26M50 58L62 50M50 58L38 50M50 80L60 76M50 80L40 76'}
 else if(shape==='ivy'||shape==='divided'){const L=palmLeaf(shape==='ivy'?'syc':'silver');d=L.d;v=L.vein}
 else if(shape==='tri'){const b=blade('ov','s',{n:16}),one=leafSvg(b.d,'M50 99V8',lf);return '<path d="M50 100V60" stroke="'+INK+'" stroke-width="1.6"/>'+place(one,50,62,0,.62)+place(one,50,68,72,.5)+place(one,50,68,-72,.5)}
 else if(shape==='palmc'){const b=blade('la','e',{n:14}),one=leafSvg(b.d,'M50 99V8',lf);let t='<path d="M50 100V56" stroke="'+INK+'" stroke-width="1.6"/>';for(let i=0;i<7;i++)t+=place(one,50,56,(i-3)*42,.5);return t}
 else{const b=blade(shape==='split'?'he':shape,m,{n:30});d=b.d;v=veins(b,pat==='ripple'?'par':'')}
 const ov=(sc,fill)=>'<g transform="translate(50 54) scale('+sc+') translate(-50 -54)"><path d="'+d+'" fill="'+fill+'"/></g>',st=(col,w,op=1)=>'<path d="'+v+'" stroke="'+col+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" opacity="'+op+'"/>';
 let s=leafSvg(d,v,pat==='edge'?c:lf);
 if(pat==='veins')s+=st('#f1f4e6',2.6);else if(pat==='edge')s+=ov(.8,lf)+st(INK,.6,.4);else if(pat==='zone')s+=ov(.62,c)+st(shade(c,.55),1.2,.8);
 else if(pat==='peltate')s+=dot(50,62,3,'#dfe9d0')+[0,60,120,180,240,300].map(a=>rot('<path d="M0 0V-26" stroke="#dfe9d0" stroke-width="1.2"/>',a,50,62)).join('');
 else if(pat==='spots')for(let i=0;i<16;i++)s+=dot(50+((i*37)%26-13)*(1-Math.abs(i%8-4)/9),24+(i*53)%56,1.6+(i%3)*.5,c,false);
 else if(pat==='blotch'||pat==='cream')s+=[[40,32],[60,38],[38,52],[62,56],[42,70],[58,74]].map(([x,y],i)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+(pat==='cream'?7:5)+'" ry="'+(pat==='cream'?5:3.2)+'" fill="'+(pat==='cream'?'#f1e9b8':'#dfe9e2')+'" opacity=".9" transform="rotate('+(i%2?-30:30)+' '+x+' '+y+')"/>').join('');
 else if(pat==='ovals'||pat==='prayer'){if(pat==='prayer')s+=st('#c8322e',1.5);for(let i=0;i<6;i++){const y=24+i*11,big=i%2;s+='<ellipse cx="'+(50-9)+'" cy="'+y+'" rx="'+(big?5:3.4)+'" ry="'+(big?3.4:2.4)+'" fill="#1f3f2c" opacity=".85"/><ellipse cx="'+(50+9)+'" cy="'+(y+3)+'" rx="'+(big?3.4:5)+'" ry="'+(big?2.4:3.4)+'" fill="#1f3f2c" opacity=".85"/>'}}
 else if(pat==='bands')s+=[-2,-1,1,2].map(k=>'<path d="M50 90Q'+(50+k*17)+' 50 50 12" stroke="#dfe9e2" stroke-width="3.6" fill="none" opacity=".9"/>').join('');
 else if(pat==='stripes2')s+='<path d="M44 84Q38 50 48 16M56 84Q62 50 52 16" stroke="#dfe6ea" stroke-width="4" fill="none" opacity=".9"/>';
 else if(pat==='streak')s+=[[42,30,6,10],[58,44,-5,12],[44,58,7,9],[58,70,-6,8],[50,22,2,8]].map(([x,y,dx,dy])=>'<path d="M'+x+' '+y+'l'+dx+' '+dy+'" stroke="#f0d868" stroke-width="4" stroke-linecap="round" opacity=".9"/>').join('');
 else if(pat==='croton')s+=st('#f0c030',2.4)+[[40,36],[60,50],[42,66],[58,28]].map(([x,y])=>dot(x,y,3,'#c8322e',false)).join('');
 else if(pat==='ripple')s+=st('#1f3f2c',1.6,.7);else if(pat==='mid')s+='<path d="M50 96V10" stroke="#e6f0d8" stroke-width="2"/>';
 if(shape==='split')s+=[30,46,62].map(y=>'<path d="M'+(50+34)+' '+y+'L60 '+(y+5)+'L'+(50+36)+' '+(y+9)+'ZM'+(50-34)+' '+y+'L40 '+(y+5)+'L'+(50-36)+' '+(y+9)+'Z" fill="'+PAPER+'" stroke="'+INK+'" stroke-width=".5"/>').join('')+[[42,36],[58,52],[43,66]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="2.6" ry="4" fill="'+PAPER+'" stroke="'+INK+'" stroke-width=".5"/>').join('');
 return s}
const POT=(y=80,w=30)=>'<path d="M'+(50-w/2-1.5)+' '+y+'h'+(w+3)+'v4h-'+(w+3)+'Z" fill="#c8693f" '+S+'/><path d="M'+(50-w/2)+' '+(y+4)+'L'+(50-w/2+3)+' 97H'+(50+w/2-3)+'L'+(50+w/2)+' '+(y+4)+'Z" fill="#b85c38" '+S+'/><path d="M'+(50-w/2+3)+' '+(y+6)+'L'+(50-w/2+5)+' 95" stroke="#e8a07a" stroke-width="1.6" opacity=".7"/>';
function potted(o,c){
 const k=o.kind,lf=o.lf==='tint'?shade(c,.9):o.lf||'#3f8a50',dk=shade(c,.72),lt=shade(c,1.2);let s='',pot=POT();
 const headOn=(x,y,R)=>'<g transform="translate('+f(x)+' '+f(y)+')">'+bloom({...o,kind:o.head==='cluster'?'radial':o.head,k:1,n:o.head==='lily'?6:5,spots:false},c,R)+'</g>';
 if(k==='clump'){const n=o.n||5,sc=o.big?.4:o.small?.2:o.small2?.24:o.low?.28:.34,L=o.low?13:o.big?20:24;
  if(o.leaf==='strap'){const m=n+4;for(let i=0;i<m;i++){const a=(i-(m-1)/2)*(o.upright?4.4:o.low?13:9),len=(o.low?26:o.upright?62:50)-Math.abs(a)*.3,w=o.wide?8:4.4;s+=strap(50,82,a*1.9,len,w,i%2?lf:shade(lf,.86));if(o.pat==='stripe')s+='<path d="M50 82Q'+f(50+a*.76+w*.3)+' '+f(82-len*.55)+' '+f(50+a*1.9)+' '+f(82-len)+'" stroke="#f6f3d8" stroke-width="1.8" fill="none"/>'}
   if(o.bases)s+=[44,48,52,56].map(x=>'<path d="M'+x+' 82v-10" stroke="#e9e6c8" stroke-width="3.4" stroke-linecap="round"/>').join('');
   if(o.runners)for(const [x,y] of [[16,70],[86,62]]){s+='<path d="M50 78Q'+(x<50?20:80)+' 30 '+x+' '+y+'" stroke="#c9c08a" stroke-width=".8" fill="none"/>';for(const a of [-50,-20,10,40])s+=strap(x,y+2,a*.16,10,2.2,lf)}}
  else{const art=leafArt(o.leaf||'el',o.pat,lf,c,o.m),order=[...Array(n).keys()].sort((a,b)=>Math.abs(b-(n-1)/2)-Math.abs(a-(n-1)/2));
   for(const i of order){const a=n===1?0:(i-(n-1)/2)*((o.low?150:118)/(n-1)),q=a*Math.PI/180,len=L*(1-Math.abs(a)/360),x=50+len*Math.sin(q),y=80-len*Math.cos(q)*(o.low?.55:1);s+='<path d="M50 80Q'+f(50+len*.25*Math.sin(q))+' '+f(80-len*.7)+' '+f(x)+' '+f(y)+'" stroke="'+(o.red?'#b8504a':'#5a8a4a')+'" stroke-width="1.3" fill="none"/>'+place(art,x,y,a*.92,sc*(1-Math.abs(a)/500))}}
  if(o.fl){const cy=o.low?52:36;for(let j=0;j<(o.leaf==='ob'&&o.fl==='four'?16:7);j++){const a=j*2.4,rr=(o.fl==='four'?11:9)*Math.sqrt((j+.5)/7),x=50+rr*Math.cos(a),y=cy+rr*Math.sin(a)*.6;s+=stem(50,78,x,y,.7,'#6a9a5a')+floret(o.fl,x,y,o.fl==='four'?3:4.4,j%3?c:lt,j*40)+(o.eye?dot(x,y,1.2,'#f6e27a',false):'')}}
  if(o.head){const K=o.k||1;if(o.spray){s+='<path d="M50 80Q46 30 '+(o.head==='moth'?84:80)+' 22" stroke="#6a8a4a" stroke-width="1.4" fill="none"/>';for(let j=0;j<K;j++){const u=(j+1)/(K+.3),x=48+u*u*34+u*2,y=62-u*40+u*u*2;s+=headOn(x,y-3,o.head==='moth'?9.5:8)}}
   else if(o.head==='cluster'){s+=stem(50,80,50,44,1.4);for(let j=0;j<7;j++){const a=j/7*6.283;s+=floret('five',50+9*Math.cos(a),38+6*Math.sin(a),5,j%2?c:lt)+dot(50+9*Math.cos(a),38+6*Math.sin(a),1.4,'#f6e27a',false)}s+=floret('five',50,37,5,c)+dot(50,37,1.4,'#f6e27a',false)}
   else for(let j=0;j<K;j++){const x=K===1?52:K===2?[40,62][j]:[34,52,68][j],y=K===1?26:[30,24,32][j],R=o.big?17:K>2?11:K===2?13:15;s+=stem(50,80,x,y+(o.head==='lily'||o.head==='funnel'?0:R*.6),o.bulb?3:1.5)+headOn(x,y,R)}}
  if(o.spikes)for(const [x,l] of [[44,40],[56,46],[50,34]])s+='<path d="M50 78Q'+x+' 60 '+(x+(x-50)*.4)+' '+(78-l)+'" stroke="#e6e0b8" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
  if(o.fruit==='straw')for(const [x,y] of [[30,74],[68,70]])s+='<path d="M50 78Q'+x+' 60 '+x+' '+(y-6)+'" stroke="#6a9a5a" stroke-width=".8" fill="none"/><path d="M'+(x-5)+' '+(y-5)+'Q'+x+' '+(y-9)+' '+(x+5)+' '+(y-5)+'Q'+(x+4)+' '+(y+4)+' '+x+' '+(y+7)+'Q'+(x-4)+' '+(y+4)+' '+(x-5)+' '+(y-5)+'Z" fill="#d23b2e" '+S+'/>'+[[-2,-2],[2,-1],[0,2],[-2,1],[2,3]].map(([a,b])=>dot(x+a,y+b,.5,'#f6e27a',false)).join('')+'<path d="M'+(x-4)+' '+(y-5)+'l4 -3l4 3" fill="#5a8a4a" '+S+'/>'+(x<50?floret('five',42,52,4.4,'#fbf8ea')+dot(42,52,1.4,'#f6e27a',false):'');
  if(o.bulb)pot='<ellipse cx="50" cy="80" rx="9" ry="6" fill="#b08a52" '+S+'/>'+pot}
 else if(k==='cane'){const art=o.leaf==='la'||o.leaf==='li'?null:leafArt(o.leaf,o.pat,lf,c);for(const [x,top,w] of o.tuft?[[44,40,2.4],[58,28,2.2]]:[[50,30,3.4]]){s+='<path d="M'+(50+(x-50)*.3)+' 80Q'+x+' 60 '+x+' '+top+'" stroke="#8a7a5a" stroke-width="'+w+'" fill="none"/>';
   if(!art)for(let i=0;i<11;i++){const a=(i-5)*17,len=(o.leaf==='li'?26:24)-Math.abs(a)*.06,wd=o.leaf==='li'?2:5.4;s+=o.pat==='edge'?strap(x,top+2,Math.sin(a*Math.PI/180)*len,len*Math.cos(a*Math.PI/180)*.9+4,wd+1.2,c)+strap(x,top+2,Math.sin(a*Math.PI/180)*len,len*Math.cos(a*Math.PI/180)*.9+4,wd-.4,lf):strap(x,top+2,Math.sin(a*Math.PI/180)*len,len*Math.cos(a*Math.PI/180)*.9+4,wd,i%2?lf:shade(lf,.8))}
   else for(let i=0;i<6;i++){const y=top+38-i*8,a=(i%2?-1:1)*(62-i*8);s+=place(art,x,Math.min(76,y),a,(o.big?.4:.34)-i*.012)}}}
 else if(k==='trail'){pot='<path d="M50 6L34 42M50 6L66 42M50 6V42" stroke="#8a7a5a" stroke-width=".7"/><path d="M33 42h34l-4 13H37Z" fill="#b85c38" '+S+'/><path d="M31.5 40h37v3.4h-37Z" fill="#c8693f" '+S+'/>';
  const art=o.beads||!o.leaf?null:leafArt(o.leaf,o.pat,lf,c,o.m),sc=o.large?.26:o.leaf==='tri'?.2:.17;
  for(let i=0;i<6;i++){const x0=36+i*5.6,dx=(i-2.5)*7,len=38+((i*13)%16);let d='M'+x0+' 42Q'+f(x0+dx*.8)+' 50 '+f(x0+dx)+' '+(54+len);s+='<path d="'+d+'" stroke="'+(o.pat==='stripes2'?'#6a4a7a':'#5a8a4a')+'" stroke-width="1" fill="none"/>';
   const m=o.beads?9:art?5:6;for(let j=1;j<=m;j++){const u=j/m,x=x0+dx*(1.6*u-.6*u*u),y=42+12*u+(len)*u*u*.999+(1-u)*u*8;if(o.beads)s+=dot(x+(j%2?1.6:-1.6),y,2.2,'#7fb06a')+dot(x+(j%2?1:-2.2),y-.6,.6,'#dff0c8',false);else if(art)s+=place(art,x,y,(j%2?1:-1)*(100+u*40)+dx,sc);else s+=dot(x+(j%2?2:-2),y,1.6,lf,false)}
   if(o.fl&&!o.balls)for(const u of [.35,.7])s+=floret(o.fl,x0+dx*(1.6*u-.6*u*u)+2,42+12*u+len*u*u,o.fl==='funnel'?4.6:4,c,dx*2)}
  if(art)for(let i=0;i<5;i++)s+=place(art,38+i*6,42,(i-2)*26,sc);
  if(o.fl){for(let i=0;i<(o.balls?1:6);i++)s+=o.balls?'':floret(o.fl,36+i*5.6,36-(i%2)*4,o.fl==='funnel'?5:4.4,i%2?c:lt,(i-2.5)*20);if(o.balls)for(const [bx,by] of [[26,66],[72,74]]){for(let j=0;j<10;j++){const a=j*2.4,rr=6.4*Math.sqrt((j+.5)/10);s+=floret('star5',bx+rr*Math.cos(a),by+rr*Math.sin(a),2.8,j%2?c:lt)+dot(bx+rr*Math.cos(a),by+rr*Math.sin(a),.7,'#b8322e',false)}}}
  return s+pot}
 else if(k==='rosette'){const t=o.type;
  if(t==='ech'||t==='hens'){const one=(x,y,R,col)=>'<g transform="translate('+x+' '+y+') scale(1 .7)">'+ring(9,R,R*.34,shade(col,.86),0,.6)+ring(7,R*.72,R*.3,col,20,.6)+ring(5,R*.44,R*.24,shade(col,1.1),8,.6)+dot(0,0,R*.1,shade(col,1.2))+'</g>';
   if(t==='ech')s=one(50,62,26,'#8fb8b4')+'<path d="M60 56Q76 30 70 14" stroke="#c98a8a" stroke-width="1.2" fill="none"/>'+[[71,16],[74,22],[69,24]].map(([x,y])=>'<path d="M'+x+' '+y+'l3 -5l2 5Z" fill="#f08a5a" '+S+'/>').join('');else s=one(50,58,20,'#7fa86a')+[[24,70],[76,70],[34,78],[66,78],[50,80]].map(([x,y])=>one(x,y,8,'#8fb87a')).join('')}
  else if(t==='aloe'){for(let i=0;i<9;i++){const a=(i-4)*17,q=a*Math.PI/180,len=50-Math.abs(a)*.25,x=50+len*Math.sin(q),y=82-len*Math.cos(q);s+='<path d="M'+(50-5)+' 82L'+f(x)+' '+f(y)+'L'+(50+5)+' 82Z" fill="'+(i%2?'#7fae7a':'#6f9e6a')+'" '+S+'/>';for(let j=1;j<6;j++){const u=j/6;s+='<path d="M'+f(45+(x-45)*u)+' '+f(82+(y-82)*u)+'l-1.6 -.8M'+f(55+(x-55)*u)+' '+f(82+(y-82)*u)+'l1.6 -.8" stroke="#f1f4e0" stroke-width=".7"/>'}}}
  else if(t==='sword'){for(const [x,dx,len] of [[40,-8,52],[46,-3,64],[52,2,58],[58,7,48],[49,0,40]]){s+=strap(x,82,dx,len,7,'#d8cf6a')+strap(x,82,dx,len-1,5,'#3f7a50');for(let j=1;j<8;j++){const u=j/8;s+='<path d="M'+f(x+dx*u-2.2)+' '+f(82-len*u)+'q2.2 -2 4.4 0" stroke="#1f3f2c" stroke-width="1" fill="none" opacity=".8"/>'}}}
  else if(t==='brom'){for(let i=0;i<9;i++){const a=(i-4)*20,len=44-Math.abs(a)*.12,dx=Math.sin(a*Math.PI/180)*len*1.1;s+=strap(50,82,dx,len*Math.cos(a*Math.PI/180)*.9+8,7,'#7f9f90');for(let j=1;j<6;j++){const u=j/6;s+='<path d="M'+f(50+dx*u*u-3)+' '+f(82-(len*Math.cos(a*Math.PI/180)*.9+8)*u)+'h6" stroke="#e6eee8" stroke-width="1.4" opacity=".8"/>'}}
   s+=stem(50,70,50,44,2.4,'#c96a8a')+'<g transform="translate(50 36)">'+ring(12,20,4.4,c,0,.3)+ring(9,13,3.6,lt,14,.3)+[0,1,2,3,4].map(i=>dot(5*Math.cos(i*1.26),5*Math.sin(i*1.26)-2,1.5,'#6f7fd0',false)).join('')+'</g>'}
  else{pot='<path d="M30 92Q50 84 72 92Q60 98 38 97Z" fill="#8a6a4a" '+S+'/>';for(let i=0;i<13;i++){const a=(i-6)*14,q=a*Math.PI/180,len=40+((i*7)%14);s+='<path d="M50 88Q'+f(50+len*.5*Math.sin(q))+' '+f(88-len*.9)+' '+f(50+len*Math.sin(q)*1.2)+' '+f(88-len*Math.cos(q)*.8)+'" stroke="'+(i%2?'#a9bfb4':'#8fa89c')+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>'}}}
 else if(k==='cactus'){const t=o.type;
  if(t==='barrel'){s='<ellipse cx="50" cy="58" rx="24" ry="25" fill="#5f9a5a" '+S+'/><ellipse cx="50" cy="58" rx="24" ry="25" fill="url(#sh)"/>';for(const x of [-18,-9,0,9,18]){s+='<path d="M'+(50+x)+' 34Q'+(50+x*1.5)+' 58 '+(50+x)+' 82" stroke="#2f5f3a" stroke-width=".8" fill="none"/>';for(let j=0;j<5;j++){const y=40+j*9,px=50+x*(1+.45*Math.sin((j+.5)/5*Math.PI));s+='<path d="M'+f(px)+' '+y+'l-3 -2.4M'+f(px)+' '+y+'l3 -2.4M'+f(px)+' '+y+'l0 -3.6M'+f(px)+' '+y+'l-2.6 2M'+f(px)+' '+y+'l2.6 2" stroke="#e8c84a" stroke-width=".8" stroke-linecap="round"/>'}}s+=dot(50,34,4,'#e8c84a')}
  else if(t==='pads'){const pad=(x,y,rx,ry,a)=>'<g transform="rotate('+a+' '+x+' '+y+')"><ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#6fa868" '+S+'/><ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="url(#sh)"/>'+[[-.4,-.5],[.4,-.4],[0,-.1],[-.5,.2],[.5,.3],[0,.6],[-.2,-.75],[.2,.1]].map(([u,w])=>dot(x+u*rx,y+w*ry,.8,'#e8d89a',false)+'<path d="M'+f(x+u*rx)+' '+f(y+w*ry)+'l1.6 -1.6" stroke="#8a7a3a" stroke-width=".4"/>').join('')+'</g>';
   s=pad(50,64,13,17,0)+pad(34,40,10,13,-28)+pad(66,38,10,13,24)+pad(52,22,7,9,6)+'<g transform="translate(70 24)">'+ring(8,6,2,'#f1cf3a')+'</g>'}
  else{const seg=(x,y,a,l)=>'<g transform="translate('+f(x)+' '+f(y)+') rotate('+f(a)+')"><path d="M0 0'+(o.teeth?'L-3 -2L-4.4 '+f(-l*.3)+'L-3 '+f(-l*.36)+'L-4.4 '+f(-l*.66)+'L-3 '+f(-l*.72)+'L-2.4 '+f(-l)+'H2.4L3 '+f(-l*.72)+'L4.4 '+f(-l*.66)+'L3 '+f(-l*.36)+'L4.4 '+f(-l*.3)+'L3 -2Z':'C-5 -2 -4 '+f(-l*.4)+' -3 '+f(-l*.5)+'C-5 '+f(-l*.6)+' -4 '+f(-l*.9)+' -2.4 '+f(-l)+'H2.4C4 '+f(-l*.9)+' 5 '+f(-l*.6)+' 3 '+f(-l*.5)+'C4 '+f(-l*.4)+' 5 -2 0 0Z')+'" fill="#5f9a5a" '+S+'/><path d="M0 0V'+f(-l)+'" stroke="#2f5f3a" stroke-width=".5"/></g>';
   for(const sg of [-1,1])for(const [a0,bend] of [[34,26],[62,30],[12,14]]){let x=50+sg*4,y=80,a=sg*a0;for(let j=0;j<4;j++){s+=seg(x,y,a,12);x+=12*Math.sin(a*Math.PI/180);y-=12*Math.cos(a*Math.PI/180);a+=sg*bend}s+='<g transform="translate('+f(x)+' '+f(y)+') rotate('+f(a)+')">'+ring(5,9,2.6,c,0,.5)+ring(5,6,2.2,lt,36,.5)+'<path d="M0 0v-12" stroke="#f6f0d0" stroke-width=".8"/></g>'}}}
 else if(k==='fern'){const t=o.type;
  if(t==='plume')for(const [dx,len] of [[-26,40],[-12,56],[3,62],[18,52],[30,36],[-36,24]]){const d='M50 80Q'+f(50+dx*.4)+' '+f(80-len*.7)+' '+f(50+dx)+' '+f(80-len);s+='<path d="'+d+'" stroke="#4f9a55" stroke-width="7.4" fill="none" stroke-linecap="round"/><path d="'+d+'" stroke="#2f6a3a" stroke-width="7.4" fill="none" stroke-dasharray=".7 1.3" opacity=".7"/>'}
  else if(t==='needle')for(const [dx,len] of [[-40,10],[-30,34],[-12,50],[8,52],[28,40],[40,14]]){s+='<path d="M50 80Q'+f(50+dx*.5)+' '+f(80-len*1.2)+' '+f(50+dx)+' '+f(80-len*.5)+'" stroke="#6a8a4a" stroke-width=".8" fill="none"/>';for(let j=1;j<=12;j++){const u=j/12,x=50+dx*(u*u*.0+u)*1,y=80-len*1.2*2*u*(1-u)-len*.5*u*u;s+='<path d="M'+f(x)+' '+f(y)+'l-2.4 -3.4M'+f(x)+' '+f(y)+'l2.4 -3M'+f(x)+' '+f(y)+'l0 3" stroke="#4f9a55" stroke-width=".9" stroke-linecap="round"/>'}}
  else if(t==='lace')for(const [y,w,dx] of [[30,22,-6],[42,30,10],[54,34,-12],[66,30,8]]){s+=stem(50,80,50+dx,y+6,.8,'#6a5a3a');for(let r=0;r<5;r++)for(let j=-6;j<=6;j++){const span=w*(1-r/5.5);if(Math.abs(j)*4>span)continue;s+='<path d="M'+f(50+dx+j*3)+' '+f(y+6-r*2.6)+'l'+(j<0?-2.4:2.4)+' -1.6" stroke="#4f9a55" stroke-width=".7" stroke-linecap="round"/>'}}
  else for(const [dx,len] of t==='big'?[[-34,30],[-18,52],[4,58],[26,46],[38,22]]:[[-28,40],[-6,56],[20,48]]){const tri=t==='tri',n=tri?9:10;s+='<path d="M50 80Q'+f(50+dx*.4)+' '+f(80-len*.8)+' '+f(50+dx)+' '+f(80-len)+'" stroke="#3f6a3a" stroke-width="1" fill="none"/>';
    for(let j=1;j<=n;j++){const u=j/(n+.6),x=50+dx*(.8*u+.2*u*u)*1,y=80-len*(1.6*u-.6*u*u)*.99,pl=tri?(u<.25?4:16*(1-u)+3):(t==='big'?9:6)*(1-u*.6),ang=Math.atan2(dx,len)*180/Math.PI;for(const sg of [1,-1]){s+='<ellipse cx="'+f(x+sg*pl*.5)+'" cy="'+f(y)+'" rx="'+f(pl*.5)+'" ry="'+(tri?1.4:t==='big'?2:1.5)+'" fill="#4f9a55" stroke="'+INK+'" stroke-width=".4" transform="rotate('+f(ang+sg*-18)+' '+f(x)+' '+f(y)+')"/>';if(tri&&pl>6)for(let q=1;q<4;q++)s+='<path d="M'+f(x+sg*pl*q/4)+' '+f(y-1.4)+'l'+f(sg*1.4)+' -2.6M'+f(x+sg*pl*q/4)+' '+f(y+1.4)+'l'+f(sg*1.4)+' 2.6" stroke="#4f9a55" stroke-width="1" transform="rotate('+f(ang+sg*-18)+' '+f(x)+' '+f(y)+')"/>'}}}}
 else if(k==='palm'){if(o.type==='sago'){s='<path d="M42 80Q40 64 44 56h12Q60 64 58 80Z" fill="#7a5a3a" '+S+'/>'+[60,66,72,78].map(y=>'<path d="M43 '+y+'l7 -3l7 3" stroke="#4a3320" stroke-width=".6" fill="none"/>').join('');for(let i=0;i<9;i++){const a=(i-4)*21,q=a*Math.PI/180,len=40,x2=50+len*Math.sin(q),y2=56-len*Math.cos(q)*.85;s+='<path d="M50 56L'+f(x2)+' '+f(y2)+'" stroke="#2f5f3a" stroke-width="1.2"/>';for(let j=2;j<=11;j++){const u=j/12,x=50+(x2-50)*u,y=56+(y2-56)*u,nx=Math.cos(q),ny=Math.sin(q)*.85,l=5.4*(1-u*.4);s+='<path d="M'+f(x-nx*l)+' '+f(y-ny*l-1)+'L'+f(x)+' '+f(y)+'L'+f(x+nx*l)+' '+f(y+ny*l-1)+'" stroke="#2f6a3f" stroke-width="1" fill="none"/>'}}}
  else for(const [dx,len] of [[-38,30],[-24,52],[-6,62],[14,58],[32,44],[42,22]]){s+='<path d="M50 80Q'+f(50+dx*.3)+' '+f(80-len)+' '+f(50+dx)+' '+f(80-len*.82)+'" stroke="#4a7a3a" stroke-width="1" fill="none"/>';for(let j=2;j<=9;j++){const u=j/9.5,x=50+dx*(.6*u+.4*u*u),y=80-len*(1.9*u-1.08*u*u),l=11*(1-Math.abs(u-.5));s+='<path d="M'+f(x)+' '+f(y)+'q'+f(-l*.5)+' '+f(-l*.3)+' '+f(-l)+' '+f(l*.2)+'M'+f(x)+' '+f(y)+'q'+f(l*.5)+' '+f(-l*.4)+' '+f(l)+' '+f(l*.1)+'" stroke="'+(j%2?'#4f9a55':'#3f8a4a')+'" stroke-width="1.5" fill="none" stroke-linecap="round"/>'}}}
 else if(k==='tree'){const t=o.type;
  if(t==='tiers'){s=stem(50,80,50,8,2.2,'#7a5a3a');for(let i=0;i<6;i++){const y=70-i*10.5,w=30-i*4.4;for(const sg of [1,-1]){s+='<path d="M50 '+y+'Q'+(50+sg*w*.5)+' '+(y-2)+' '+(50+sg*w)+' '+(y+2-i*.3)+'" stroke="#3f7a4a" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M50 '+y+'Q'+(50+sg*w*.5)+' '+(y-2)+' '+(50+sg*w)+' '+(y+2-i*.3)+'" stroke="#2a5a34" stroke-width="2.6" fill="none" stroke-dasharray=".6 1.4" opacity=".7"/>'}}}
  else if(t==='weep'){s=stem(50,80,50,30,2.4,'#b0a08a');for(const [dx,top,drop] of [[-28,24,40],[-14,14,30],[0,10,24],[14,14,32],[28,24,42]]){s+='<path d="M50 34Q'+(50+dx*.6)+' '+(top-4)+' '+(50+dx)+' '+top+'Q'+(50+dx*1.14)+' '+(top+drop*.5)+' '+(50+dx*1.1)+' '+(top+drop)+'" stroke="#8a7a5a" stroke-width=".8" fill="none"/>';for(let j=0;j<7;j++){const u=j/7,x=50+dx*(1+u*.1),y=top+drop*u;s+='<path d="M'+f(x)+' '+f(y)+'q'+(j%2?5:-5)+' '+(o.wavy?1:2)+' '+(j%2?6:-6)+' 7q'+(j%2?-5:5)+' -1 '+(j%2?-6:6)+' -7Z" fill="'+(j%2?'#3f8a50':'#4f9a5a')+'" stroke="'+INK+'" stroke-width=".4"/>'}}}
  else if(t==='jade'){const br=(x,y,a,l,d)=>{const q=a*Math.PI/180,x2=x+l*Math.sin(q),y2=y-l*Math.cos(q);s+='<path d="M'+f(x)+' '+f(y)+'L'+f(x2)+' '+f(y2)+'" stroke="#8a8a5a" stroke-width="'+(1.6+d*1.2)+'" stroke-linecap="round"/>';if(d>0){br(x2,y2,a-30,l*.74,d-1);br(x2,y2,a+28,l*.7,d-1)}else for(const sg of [1,-1])s+='<ellipse cx="'+f(x2+sg*4.6)+'" cy="'+f(y2-2)+'" rx="4.6" ry="3.2" fill="#5fa060" '+S+' transform="rotate('+(sg*-30)+' '+f(x2)+' '+f(y2)+')"/><ellipse cx="'+f(x2+sg*3.4)+'" cy="'+f(y2+5)+'" rx="4" ry="2.8" fill="#4f9050" '+S+' transform="rotate('+(sg*24)+' '+f(x2)+' '+f(y2)+')"/>'};br(50,80,0,18,2)}
  else if(t==='thorn'){for(const [dx,top] of [[-12,26],[8,16]]){const x=50+dx;s+='<path d="M'+(50+dx*.3)+' 80Q'+x+' 60 '+x+' '+top+'" stroke="#8a8a7a" stroke-width="3" fill="none"/>';for(let j=0;j<7;j++)s+='<path d="M'+f(50+dx*.3+(x-50-dx*.3)*(j/7))+' '+(76-j*7)+'l'+(j%2?4:-4)+' -2" stroke="#5a5a4a" stroke-width=".8"/>';for(const a of [-70,-30,30,70])s+=place(leafSvg(blade('ob','e',{n:14}).d,'M50 99V8','#4f9a55'),x,top+4,a,.16);for(const sg of [1,-1])s+='<ellipse cx="'+(x+sg*4)+'" cy="'+(top-6)+'" rx="4.4" ry="3.6" fill="'+c+'" '+S+'/>';s+=dot(x,top-6,1.2,'#f6e27a',false)+stem(x,top,x,top-4,.8)}}
  else{s=stem(50,80,50,14,2.4,'#7a6a4a');const art=leafArt(o.leaf,o.pat,lf,c);for(let i=0;i<(o.leaf==='palmc'?5:6);i++){const y=72-i*(o.leaf==='palmc'?13:10.5),sg=i%2?1:-1;s+=o.leaf==='palmc'?'<path d="M50 '+y+'L'+(50+sg*14)+' '+(y-8)+'" stroke="#5a8a4a" stroke-width="1"/>'+place(art,50+sg*14,y+2,sg*30,.3):place(art,50,y,sg*(64-i*7),o.leaf==='fid'?.34:.36)}if(o.sheath)s+='<path d="M50 14Q52 6 49 0Q47 6 50 14Z" fill="#c8504a" '+S+'/>'}}
 else if(k==='bush'){if(o.type==='heath'){for(let i=0;i<9;i++){const dx=(i-4)*8,len=44-Math.abs(dx)*.4;s+='<path d="M50 80Q'+f(50+dx*.5)+' '+f(80-len*.6)+' '+f(50+dx)+' '+f(80-len)+'" stroke="#5a7a4a" stroke-width=".9" fill="none"/>';for(let j=1;j<=9;j++){const u=j/9,x=50+dx*(.5*2*u*(1-u)+u*u),y=80-len*(.6*2*u*(1-u)+u*u);s+='<path d="M'+f(x)+' '+f(y)+'l-2.4 -1.6M'+f(x)+' '+f(y)+'l2.4 -1.6" stroke="#3f7a4a" stroke-width=".8"/>'+(j>4?'<ellipse cx="'+f(x+(j%2?2.2:-2.2))+'" cy="'+f(y+1)+'" rx="1.3" ry="1.9" fill="'+c+'" stroke="'+INK+'" stroke-width=".3"/>':'')}}}
  else{const art=leafArt(o.leaf||'ov',o.pat,lf,c,o.leaf==='divided'?'e':'e');for(let j=0;j<16;j++){const a=j*2.39996,rr=20*Math.sqrt((j+.5)/16),x=50+rr*Math.cos(a)*1.1,y=54+rr*Math.sin(a)*.9;s+=stem(50,80,x,y+6,.7,'#6a9a5a')+place(art,x,y+7,(x-50)*2.4,o.leaf==='divided'?.2:.19)}
   if(o.fruit==='pepper')for(const [x,y,col] of [[38,36,c],[50,30,'#f0a030'],[62,36,c],[44,46,'#7a3a8a'],[57,44,c]])s+='<path d="M'+(x-2.6)+' '+y+'Q'+x+' '+(y-13)+' '+(x+2.6)+' '+y+'Q'+x+' '+(y+3)+' '+(x-2.6)+' '+y+'Z" fill="'+col+'" '+S+'/><path d="M'+x+' '+(y+1.6)+'v3" stroke="#4a7a3a" stroke-width="1.2"/>'}}
 else if(k==='mat'){for(let i=0;i<11;i++){const dx=(i-5)*8.4,y=78-Math.cos(i*1.3)*4-(5-Math.abs(i-5))*1.6;s+='<path d="M50 80Q'+f(50+dx*.6)+' '+f(y-6)+' '+f(50+dx)+' '+f(y+(Math.abs(dx)>30?8:0))+'" stroke="#8a9a5a" stroke-width="1.6" fill="none"/>';for(let j=1;j<5;j++){const u=j/5;s+='<ellipse cx="'+f(50+dx*u)+'" cy="'+f(80+(y-80)*u-3)+'" rx="1.5" ry="3.4" fill="#6fa868" stroke="'+INK+'" stroke-width=".3" transform="rotate('+(j%2?40:-40)+' '+f(50+dx*u)+' '+f(80+(y-80)*u-3)+')"/>'}}
  for(const [x,y] of [[30,66],[44,58],[58,62],[72,68],[50,70],[36,76],[66,76]])s+=o.fl==='daisy'?'<g transform="translate('+x+' '+y+')">'+ring(14,7.4,1.5,c,0,.9)+dot(0,0,2.2,'#f6e27a',false)+'</g>':floret('five',x,y,6,c)+dot(x,y,1.6,'#f6e9b0',false)}
 else if(k==='climb'){s='<path d="M38 80V22Q50 4 62 22V80M38 44H62M38 62H62" stroke="#b09a6a" stroke-width="1.2" fill="none"/><path d="M50 80C30 70 70 60 44 48C28 40 66 34 50 16" stroke="#5a8a4a" stroke-width="1.4" fill="none"/>';const art=leafArt(o.leaf||'el',o.pat,lf,c);for(const [x,y,a] of [[40,72,-60],[60,64,60],[46,52,-70],[58,40,64],[44,30,-56],[54,20,40]])s+=place(art,x,y,a,.2);
  if(o.head)for(const [x,y,R] of [[30,50,11],[70,36,12],[36,22,9]])s+='<g transform="translate('+x+' '+y+')">'+bloom({kind:'funnel'},c,R)+'</g>';else for(const [x,y] of [[30,56],[70,44]])for(let j=0;j<5;j++){const a=-90+(j-2)*34;s+=rot('<path d="M-1 0V-7" stroke="'+c+'" stroke-width="2.2"/>'+ring(5,3.4,1.3,c,0,.5).replace('<g','<g transform="translate(0 -8)"><g')+'</g>',a+90,x,y)}}
 return s+pot}
const cache=new Map();
const POTTED=['clump','cane','trail','rosette','cactus','fern','palm','tree','bush','mat','climb'];
export function plateSvg(id,color='pink',set='studio'){
 const [h,lf,marks]=traits[id].split('|'),o=opts(h),c=o.c||COL[color]||COL.pink,seed=hash(id)%97,glassSet=set==='glass';
 const tint=c==='#fbf6e2'?'#d9c9e6':c;
 if(glassSet){
  const back='<path d="M0 0H100V70H0Z" fill="#dcebe6" opacity=".55"/><path d="M33 0V70M67 0V70M0 34H100" stroke="#fff" stroke-width="1.6" opacity=".8"/><path d="M0 70H100" stroke="#a9c0b4" stroke-width="1"/><ellipse cx="50" cy="40" rx="32" ry="28" fill="'+tint+'" opacity=".14" filter="url(#b)"/><path d="M0 97H100V100H0Z" fill="#c9b79a" opacity=".8"/>';
  const body=POTTED.includes(o.kind)||o.kind==='euc'?(o.kind==='euc'?hero(o,c,lf)+POT():potted(o,c)):hero(o,c,lf)+POT();
  return shell(seed,'#f3f8f1','#e3efe3',back,'<use href="#H" transform="translate(1.4 1.6)" filter="url(#w)" opacity=".3"/><g id="H">'+body+'</g>')}
 const back='<ellipse cx="50" cy="36" rx="34" ry="30" fill="'+tint+'" opacity=".2" filter="url(#b)"/><ellipse cx="'+(30+seed%40)+'" cy="70" rx="26" ry="16" fill="#f3c6d2" opacity=".35" filter="url(#b)"/><path d="M0 92H100V100H0Z" fill="#e9cfd6" opacity=".7"/>';
 const glass='<path d="M40 76Q38 90 41 97H59Q62 90 60 76Z" fill="#cfe6ee" opacity=".55" stroke="#6f97a8" stroke-width=".7"/><path d="M40.6 82H59.4" stroke="#6f97a8" stroke-width=".5" opacity=".7"/><path d="M43 79V94" stroke="#fff" stroke-width="1.2" opacity=".7"/>';
 const body=hero(o,c,lf);
 return shell(seed,'#fdf6f3','#f8e6ea',back,'<use href="#H" transform="translate(1.4 1.6)" filter="url(#w)" opacity=".35"/><g id="H">'+body+'</g>'+glass)}
export function plateURL(id,color,set){if(!cache.has(id))cache.set(id,uri(plateSvg(id,color,set)));return cache.get(id)}
export const features=id=>hasArt(id)?traits[id].split('|')[2].split(';'):[];
export const describe=id=>features(id).join('; ');
