// Sorting criteria: pure functions from a record (see data.mjs) to a category id, or null when
// the shared tables do not give an unambiguous value. A record is only ever used for a criterion
// that returns a value for it, so "by species" genus cards and neutral rows simply sit that one out.
import {organTip} from '../acquire-all-the-plants/rules.mjs';

const CONIFER=['pine','flat','spr','lar','sca','awl'],BROAD=['s','pal','pin','oak','palc','bip','mitten','tri','tulip'];
const leafParts=r=>(r.leafSpec||'').split(':');
const leafKind=r=>r.tree&&r.leafSpec?leafParts(r)[0]:null;
const text=r=>(r.marks.join('; ')+'; '+(r.clue||'')).toLowerCase();
const flowerKind=r=>r.flower?(r.flower.hero.head||r.flower.hero.kind):r.bloom?r.bloom.kind:null;
// Left out of single criteria because the trait varies with climate or within the group, so no
// one answer is safe. These only ever remove a plant from a level; they never assign a category.
const VARIES={
 ever:/^(Abelia|Lantana|Itea|Bursera|Annona|Swietenia|Sideroxylon|Cytisus|Pyracantha|Ligustrum sinense|Magnolia virginiana|Quercus laurifolia|Quercus nigra|Myrica pensylvanica|Berberis × mentorensis|Viburnum × burkwoodii|Viburnum macrocephalum|Rhododendron spp|Ulmus parvifolia|Spiraea cantoniensis)/,
 arr:/^(Sedum spp|Impatiens|Antirrhinum|Catalpa|Petunia)/,
 margin:/^(Chrysanthemum|Quercus nigra|Euphorbia pulcherrima|Berberis × mentorensis|Osmanthus fragrans|Verbena|Celtis reticulata|Myrica pensylvanica)/,
 light:/^(Cornus|Pinus glabra|Camellia sasanqua|Hydrangea spp|Aloe)/,
 berry:/^(Rhus|Morella|Myrica)/,
 flower:/^(Salvia rosmarinus)/,
 organ:/^(Zantedeschia)/
};
// Genus-level cards ("spp.", "group") stand for many species, so they sit out sorts where species differ.
const genusCard=r=>/\bspp\.?$|\bgroup\b/i.test(r.latin)||/genus card|by species/.test(r.marks.join(';'));
// What a plant's own field marks say about a category, read one mark at a time. Used to keep the
// category and the words shown in "look closer" in step: see stated() below.
const SAYS={
 ever:{evergreen:m=>/\bevergreen\b/.test(m)&&!/semi/.test(m),deciduous:m=>/\bdeciduous\b/.test(m)},
 arr:{opposite:m=>/\bopposite\b/.test(m)&&!/scale/.test(m),alternate:m=>/\balternate\b/.test(m)},
 margin:{entire:m=>/smooth margin|smooth-edged|\bentire\b|untoothed/.test(m),toothed:m=>/tooth|teeth|serrat/.test(m)&&!/flower|petal|bract|calyx|cone|fruit|husk|lobe/.test(m),lobed:m=>/\blobe[sd]?\b/.test(m)&&!/flower|fruit|cap\b|bract|pinna|petal|calyx|lip|tube|sepal|unlobed|acorn|cup|upper lobe/.test(m)},
 compound:{compound:m=>/\bleaflets?\b|\bcompound\b/.test(m)},
 fruit:{acorn:m=>/\bacorns?\b/.test(m),samara:m=>/samara|winged (key|seed|fruit)|\bkeys\b/.test(m),cone:m=>/\bcones?\b/.test(m)&&!/cone-|berry-like cones/.test(m),nut:m=>/\bnuts?\b[^;]*husk/.test(m),berry:m=>/\bberr(y|ies)\b|berry-like fruit/.test(m)&&!/cones/.test(m),pome:m=>/\bpomes?\b|apple-like/.test(m),pod:m=>/\bpods\b/.test(m)&&!/capsule/.test(m)},
 organ:{'true bulb':m=>/\bbulb\b/.test(m),corm:m=>/\bcorm\b/.test(m),tuber:m=>/\btuber\b/.test(m),rhizome:m=>/\brhizomes?\b/.test(m)}
};
// Categories a record's field marks name outright for a criterion.
export function stated(critId,r){const says=SAYS[critId];if(!says)return [];const marks=r.marks.map(m=>m.toLowerCase());return Object.keys(says).filter(c=>marks.some(says[c]))}
// True when the field marks name a different category and not this one.
export const contradicted=(critId,r,c)=>{const st=stated(critId,r);return st.length>0&&!st.includes(c)};
const INSECT_ORDERS={Coleoptera:'complete',Lepidoptera:'complete',Neuroptera:'complete',Hymenoptera:'complete',Diptera:'complete',Hemiptera:'gradual',Orthoptera:'gradual'};

export const criteria=[
{id:'type',world:'plant',name:'Plant types',icon:'🌳',ask:'What kind of plant is it?',
 lesson:'Gardeners first sort plants by how they grow. Trees and shrubs are woody: a tree usually has one main trunk, a shrub several stems from the ground. Conifers bear needle or scale leaves, grasses have narrow blades, and vines climb or trail on long stems.',
 look:'the whole plant: trunk or stems, and the shape of the leaves',re:/trunk|stem|crown|needle|scale|blade|frond|fan|feather|twining|climb|trail|multi|shrub/i,
 cats:[
  {id:'tree',label:'Broadleaf tree',tip:'A woody plant, usually with one main trunk, and flat broad leaves.'},
  {id:'conifer',label:'Conifer',tip:'A woody plant with needle-like or scale-like leaves; most bear their seeds in cones.'},
  {id:'shrub',label:'Shrub',tip:'A woody plant that usually branches into several stems from the base.'},
  {id:'vine',label:'Vine',tip:'A plant with long flexible stems that climb, twine or trail.'},
  {id:'grass',label:'Grass',tip:'Narrow blades with parallel veins, and tiny flowers carried in a seedhead.'},
  {id:'palm',label:'Palm',tip:'A crown of large fan-shaped or feather-shaped leaves, usually on an unbranched stem.'},
  {id:'fern',label:'Fern',tip:'Leaves are fronds; ferns make spores instead of flowers and seeds.'}],
 of(r){if(r.kind!=='plant')return null;const k=leafKind(r),t=r.tree,hero=r.flower?.hero;
  if(r.form==='tree'&&t&&BROAD.includes(k))return t.habit==='multi'?null:'tree'; // multi-stemmed: tree or shrub by site
  if(r.form==='conifer'&&t&&CONIFER.includes(k))return 'conifer';
  if(r.form==='shrub'&&t&&BROAD.includes(k)&&!['cane','broom'].includes(t.habit))return 'shrub';
  if(r.form==='vine'&&(t?t.habit==='vine':['trail','climb'].includes(hero?.kind)||r.flower?.leaf[0]==='opp'))return 'vine';
  if(r.form==='grass'&&t&&t.fruit.startsWith('sd:'))return 'grass';
  if(r.form==='palm'&&(t?t.habit.startsWith('palm'):hero?.kind==='palm'&&hero.type!=='sago'))return 'palm';
  if(r.form==='fern'&&r.genus!=='Asparagus'&&(t?k==='frond':hero?.kind==='fern'))return 'fern';
  return null},
 mark(r,c){return ({tree:'a woody trunk and broad, flat leaves',conifer:'needle or scale leaves on a woody plant',shrub:'woody stems branching from the base',vine:'long climbing or trailing stems',grass:'narrow blades and a seedhead',palm:'a crown of large fan or feather leaves',fern:'fronds, with no flowers'})[c]}},

{id:'ever',world:'plant',name:'Evergreen or deciduous',icon:'🍂',ask:'Does it keep its leaves all year?',
 lesson:'Evergreen plants carry green leaves all year, replacing old ones a few at a time. Deciduous plants drop all their leaves for part of the year, usually winter. Most conifers are evergreen, but larches and baldcypress are conifers that turn colour and drop their needles.',
 look:'the leaves: thick, leathery or needle-like leaves usually last all year; thin soft blades usually drop',re:/evergreen|deciduous|autumn|leathery|glossy|needle/i,
 cats:[{id:'evergreen',label:'Evergreen',tip:'Green leaves stay on the plant all year.'},{id:'deciduous',label:'Deciduous',tip:'All the leaves drop for part of the year.'}],
 of(r){if(r.kind!=='plant'||!r.tree||!['tree','conifer','shrub'].includes(r.form))return null;
  if(VARIES.ever.test(r.latin)||/semi-?evergreen|evergreen or deciduous|deciduous or evergreen|evergreen to deciduous|many evergreen/.test(text(r)))return null;
  return r.tree.ever?'evergreen':'deciduous'},
 mark(r,c){return c==='evergreen'?'keeps green leaves all year (evergreen)':'drops all its leaves for part of the year (deciduous)'}},

{id:'conifer',world:'plant',name:'Conifer or broadleaf',icon:'🌲',ask:'Needles and cones, or broad leaves?',
 lesson:'Conifers are woody plants with needle-like or scale-like leaves: pines, spruces, firs, junipers, yews. Most carry their seeds in woody cones. Broadleaf plants have flat, wide leaf blades and bear flowers. In forestry, conifer wood is called softwood and broadleaf wood is called hardwood.',
 look:'one leaf: a needle or tiny scale, or a flat wide blade',re:/needle|scale|cone|leaf|lobes|leaflets|awl/i,
 cats:[{id:'conifer',label:'Conifer',tip:'Needle-like or scale-like leaves. Most bear seeds in woody cones; junipers have berry-like cones and yews a single seed in a fleshy red cup.'},{id:'broadleaf',label:'Broadleaf',tip:'Flat, wide leaf blades; a flowering plant.'}],
 of(r){if(r.kind!=='plant'||!r.tree)return null;const k=leafKind(r);
  if(r.form==='conifer'&&CONIFER.includes(k))return 'conifer';
  if(['tree','shrub'].includes(r.form)&&BROAD.includes(k))return 'broadleaf';
  return null},
 mark(r,c){return c==='conifer'?'needle-like or scale-like leaves (a conifer)':'flat, wide leaf blades (a broadleaf plant)'}},

{id:'foliage',world:'plant',name:'Conifer foliage',icon:'🌿',ask:'How are the needles carried?',
 lesson:'Look closely at a conifer twig. Pines hold their needles in bundles, wrapped together at the base. Spruces, firs, hemlocks and yews attach each needle singly, while arborvitae, false cypress and many junipers have tiny scale leaves that overlap along the twig.',
 look:'where a needle joins the twig: in a bundle, alone, or as overlapping scales',re:/needle|scale|bundle|sprays|pegs|in \d|2s|twig/i,
 cats:[{id:'bundles',label:'Needles in bundles',tip:'Two to five needles joined at the base: a pine.'},{id:'single',label:'Single needles',tip:'Each needle is attached to the twig on its own.'},{id:'scales',label:'Scale leaves',tip:'Tiny overlapping scales cover the twig.'}],
 of(r){if(r.kind!=='plant'||!r.tree||r.form!=='conifer')return null;const k=leafKind(r);
  return k==='pine'?'bundles':k==='flat'||k==='spr'?'single':k==='sca'&&!leafParts(r).includes('mix')?'scales':null},
 mark(r,c){return ({bundles:'needles held in bundles',single:'needles attached one at a time',scales:'tiny overlapping scale leaves'})[c]}},

{id:'bundle',world:'plant',name:'Pine needle count',icon:'✋',ask:'How many needles in a bundle?',
 lesson:'To name a pine, count the needles in one bundle. The soft white pines carry five slender needles per bundle; the hard pines carry two or three. A few pines mix twos and threes on the same tree, so count more than one bundle.',
 look:'a single bundle: pull one off and count the needles',re:/needles in|bundle/i,
 cats:[{id:'2',label:'Bundles of 2',tip:'Two needles per bundle.'},{id:'3',label:'Bundles of 3',tip:'Three needles per bundle.'},{id:'5',label:'Bundles of 5',tip:'Five needles per bundle: a white pine.'}],
 of(r){if(r.kind!=='plant'||leafKind(r)!=='pine')return null;const n=leafParts(r)[1];return ['2','3','5'].includes(n)?n:null},
 mark(r,c){return 'needles usually in bundles of '+c}},

{id:'compound',world:'plant',name:'Simple or compound leaves',icon:'🍃',ask:'One blade, or many leaflets?',
 lesson:'A simple leaf has one undivided blade, even if it is deeply lobed. A compound leaf is divided into separate leaflets. To tell a leaflet from a leaf, look for the bud: there is a bud where a whole leaf joins the twig, but never at the base of a leaflet.',
 look:'the base of the leaf stalk: the bud marks where one whole leaf begins',re:/leaflet|pinnate|compound|lobes?|leaf\b|simple|divided/i,
 cats:[{id:'simple',label:'Simple leaf',tip:'One blade per leaf stalk, lobed or not.'},{id:'compound',label:'Compound leaf',tip:'The blade is divided into separate leaflets.'}],
 of(r){if(r.kind!=='plant'||!r.tree)return null;const k=leafKind(r);
  return ['s','oak','pal','tulip'].includes(k)?'simple':['pin','bip','palc','tri'].includes(k)?'compound':null},
 mark(r,c){return c==='simple'?'one undivided blade per leaf (simple)':'each leaf divided into separate leaflets (compound)'}},

{id:'ctype',world:'plant',name:'Kinds of compound leaf',icon:'🪶',ask:'How are the leaflets arranged?',
 lesson:'Compound leaves come in patterns. Pinnate: leaflets in two rows along a central stalk, like a feather. Palmate: all the leaflets spread from one point, like fingers from a palm. Bipinnate, or twice-compound: the leaf divides, and each division divides again into leaflets.',
 look:'where the leaflets attach: along a stalk, all at one point, or on side branches',re:/leaflet|pinnate|compound|radiating|twice/i,
 cats:[{id:'pinnate',label:'Pinnate',tip:'Leaflets in two rows along one central stalk.'},{id:'palmate',label:'Palmate',tip:'All leaflets spread from a single point.'},{id:'bipinnate',label:'Twice-compound',tip:'The leaf divides twice before reaching the leaflets.'}],
 of(r){if(r.kind!=='plant')return null;const p=leafParts(r),k=leafKind(r);
  if(!r.tree)return r.flower?.hero.leaf==='palmc'?'palmate':null;
  return k==='pin'?'pinnate':k==='palc'?'palmate':k==='bip'&&p[1]!=='h'?'bipinnate':null},
 mark(r,c){return ({pinnate:'leaflets in rows along a central stalk (pinnate)',palmate:'leaflets spreading from one point (palmate)',bipinnate:'a leaf that divides twice (bipinnate)'})[c]}},

{id:'arr',world:'plant',name:'Leaf arrangement',icon:'🌱',ask:'Paired, or staggered?',
 lesson:'Look at how the leaves attach along the stem. Opposite leaves sit in pairs, facing each other at the same point; alternate leaves are staggered, one at each node. Most trees are alternate, so the opposite ones are worth learning: the memory aid MAD Horse stands for Maple, Ash, Dogwood and Horsechestnut (with its cousins the buckeyes). Others, such as paulownia and the viburnums, are opposite too.',
 look:'the twig or stem, where the leaf stalks join it',re:/opposite|alternate|pairs?\b|paired|whorl/i,
 cats:[{id:'opposite',label:'Opposite',tip:'Two leaves at each node, facing each other.'},{id:'alternate',label:'Alternate',tip:'One leaf at each node, staggered along the stem.'}],
 of(r){if(r.kind!=='plant'||VARIES.arr.test(r.latin))return null;if(/alternate or opposite|opposite or alternate/.test(text(r)))return null;
  if(r.tree){const a=r.tree.arr;return a[0]==='o'?'opposite':a[0]==='a'?'alternate':null}
  if(r.flower){const a=r.flower.leaf[0];return a==='opp'||r.flower.hero.opp?'opposite':a==='alt'?'alternate':null}
  return null},
 mark(r,c){return c==='opposite'?'leaves in opposite pairs':'leaves staggered one per node (alternate)'}},

{id:'margin',world:'plant',name:'Leaf edges',icon:'🪚',ask:'Smooth, toothed or lobed?',
 lesson:'Run your eye along the edge of a leaf blade. An entire margin is smooth all the way round. A toothed margin is lined with small points or scallops, like a saw; a lobed leaf has deep indentations that cut the blade into sections.',
 look:'the very edge of the leaf blade',re:/margin|tooth|teeth|lobe|smooth|serrat|scallop|entire/i,
 cats:[{id:'entire',label:'Smooth edge',tip:'No teeth and no lobes: the margin is entire.'},{id:'toothed',label:'Toothed edge',tip:'Small sharp or rounded teeth line the margin.'},{id:'lobed',label:'Lobed',tip:'Deep indentations divide the blade into lobes.'}],
 of(r){if(r.kind!=='plant'||VARIES.margin.test(r.latin)||genusCard(r))return null;if(/smooth or|smooth-edged or|toothed or|lobed or|lobed and unlobed|or entire/.test(text(r)))return null;
  const T=['s','d','S','C','c','ct','bt'];
  if(r.tree){const p=leafParts(r),k=p[0];if(k==='s')return p[2]==='e'?'entire':T.includes(p[2])?'toothed':null;return ['oak','pal','tulip'].includes(k)?'lobed':null}
  if(r.flower){const l=r.flower.leaf;if(!['opp','alt'].includes(l[0]))return null;return l[2]==='e'?'entire':['s','c','C','S','d'].includes(l[2])?'toothed':null}
  return null},
 mark(r,c){return ({entire:'a smooth leaf edge with no teeth (entire)',toothed:'teeth along the leaf edge',lobed:'a blade cut into lobes'})[c]}},

{id:'oak',world:'plant',name:'Oak lobes',icon:'🌰',ask:'Bristle tips, or rounded lobes?',
 lesson:'Lobed oaks fall into two groups that you can tell by the tips of the lobes. In the red oak group each lobe ends in a tiny bristle. In the white oak group the lobes are rounded and have no bristles.',
 look:'the very tip of one lobe: is there a hair-like bristle?',re:/bristle|rounded lobes|lobes/i,
 cats:[{id:'red',label:'Bristle-tipped lobes',tip:'A hair-like bristle at each lobe tip: red oak group.'},{id:'white',label:'Rounded lobes',tip:'Smooth rounded lobes with no bristle: white oak group.'}],
 of(r){if(r.kind!=='plant'||r.genus!=='Quercus'||leafKind(r)!=='oak')return null;const t=r.marks.join('; ').toLowerCase();
  const red=/bristle-tipped lobes/.test(t),white=/rounded lobes/.test(t);return red&&!white?'red':white&&!red?'white':null},
 mark(r,c){return c==='red'?'a bristle at the tip of each lobe':'rounded lobes with no bristles'}},

{id:'flower',world:'plant',name:'Flower form',icon:'🌼',ask:'What shape is the bloom?',
 lesson:'Flower form is the overall shape of a bloom or flower cluster. A daisy-type “flower” is really a head of many tiny florets: disc florets in the centre and ray florets round the rim. A spire (a spike, raceme or narrow panicle) carries many small flowers up one stem, and an umbel spreads its flower stalks from a single point like umbrella ribs.',
 look:'the whole bloom: one flower, or many small ones, and how they are arranged',re:/head|disc|ray|spike|raceme|umbel|umbrella|spathe|spadix|orchid|lip|floret|bract|daisy/i,
 cats:[
  {id:'daisy',label:'Daisy-type head',tip:'Many tiny florets packed into one head, usually with a ring of ray florets.'},
  {id:'spike',label:'Flower spire',tip:'Many small flowers arranged up one upright stem: a spike, raceme or narrow panicle.'},
  {id:'umbel',label:'Umbel',tip:'Flower stalks spread from one point, like umbrella ribs.'},
  {id:'spathe',label:'Spathe and spadix',tip:'A fleshy spike of minute flowers (spadix) backed by one showy bract (spathe).'},
  {id:'orchid',label:'Orchid',tip:'Two-sided flower with three sepals and three petals, one petal forming a lip.'}],
 of(r){if(r.kind!=='plant'||VARIES.flower.test(r.latin))return null;const k=flowerKind(r);
  return k==='daisy'?'daisy':k==='spike'?'spike':k==='umbel'?'umbel':['spathe','hood','calla'].includes(k)?'spathe':['orchid','slipper','moth','cattleya'].includes(k)?'orchid':null},
 mark(r,c){return ({daisy:'a head of many small florets (daisy type)',spike:'many small flowers up one upright stem',umbel:'flower stalks spreading from one point (umbel)',spathe:'a spadix backed by a showy spathe',orchid:'an orchid flower with a lip'})[c]}},

{id:'fruit',world:'plant',name:'Fruits and cones',icon:'🌰',ask:'What does it bear?',
 lesson:'Fruits and cones are some of the surest clues to a woody plant. An acorn is a nut held in a cup. A samara is a dry, one-seeded fruit with a papery wing, as on maples, ashes and elms, and most conifers carry their seeds in woody cones.',
 look:'the fruit, seed or cone, on the plant or on the ground beneath it',re:/acorn|key|wing|cone|pod|nut|husk|berry|fruit|apple/i,
 cats:[
  {id:'acorn',label:'Acorn',tip:'A nut sitting in a scaly cup.'},
  {id:'samara',label:'Winged fruit (key)',tip:'A samara: a dry fruit with a papery wing that spins or flutters down.'},
  {id:'cone',label:'Woody cone',tip:'Woody scales with the seeds tucked between them.'},
  {id:'nut',label:'Nut in a husk',tip:'A hard-shelled nut enclosed in a husk.'},
  {id:'berry',label:'Berry-like fruit',tip:'A small fleshy fruit, often eaten by birds.'},
  {id:'pome',label:'Apple-like fruit',tip:'A pome: a small apple-like fruit.'},
  {id:'pod',label:'Flat pod',tip:'A legume: a flat pod with a row of seeds.'}],
 of(r){if(r.kind!=='plant'||!r.tree)return null;if(/by species/.test(text(r))&&/fruit|cluster|husk/.test(text(r)))return null;
  const f=r.tree.fruit.split(':'),k=f[0],lk=leafKind(r),broad=BROAD.includes(lk);
  if(k==='cone')return r.form==='conifer'&&CONIFER.includes(lk)?'cone':null;
  if(!broad)return null;
  return k==='acorn'?'acorn':['sam2','keys','disc'].includes(k)?'samara':k==='nut'&&['w','h4','hp','ht'].includes(f[1])?'nut':k==='drupe'&&f[1]!=='mix'&&!VARIES.berry.test(r.latin)&&!/large[^;.]*(fruit|drupe)/.test(text(r))?'berry':k==='pome'&&f[1]!=='mix'?'pome':k==='pod'&&['s','t'].includes(f[1])?'pod':null},
 mark(r,c){return ({acorn:'acorns',samara:'winged fruits (samaras)',cone:'woody cones',nut:'nuts in a husk',berry:'small berry-like fruit',pome:'small apple-like fruit (pomes)',pod:'flat seed pods'})[c]}},

{id:'organ',world:'plant',name:'Storage organs',icon:'🧅',ask:'What does it grow from?',
 lesson:'Many flowers rest underground in a storage organ and regrow from it. The organs look alike at a glance but are built differently. In a true bulb, fleshy leaf scales surround a compressed basal stem. '+organTip.corm,
 look:'the underground part: cut one open, or look for scales, eyes or a solid centre',re:/bulb|corm|tuber|rhizome/i,
 cats:[{id:'true bulb',label:'True bulb',tip:organTip['true bulb']},{id:'corm',label:'Corm',tip:organTip.corm},{id:'tuber',label:'Tuber',tip:organTip.tuber},{id:'rhizome',label:'Rhizome',tip:organTip.rhizome}],
 of(r){return r.kind==='plant'&&!VARIES.organ.test(r.latin)&&['true bulb','corm','tuber','rhizome'].includes(r.organ)?r.organ:null},
 mark(r,c){return 'grows from a '+c}},

{id:'light',world:'plant',name:'Light needs',icon:'☀️',ask:'Sun bench or shade bench?',
 lesson:'Every plant has a light level it grows best in. Full-sun plants want direct sun for most of the day, six hours or more. Shade and indirect-light plants, such as woodland hostas and most foliage houseplants, scorch in strong direct sun.',
 look:'the plant label, and where the plant grows wild: open ground or under a canopy',re:/sun|shade|light/i,
 cats:[{id:'sun',label:'Full sun',tip:'Wants six or more hours of direct sun.'},{id:'shade',label:'Shade or indirect light',tip:'Grows best out of strong direct sun.'}],
 of(r){if(r.kind!=='plant'||VARIES.light.test(r.latin))return null;const t=text(r),c=r.care.light==='sun'?'sun':r.care.light==='filtered'?'shade':null;return c==='sun'&&/shade/.test(t)||c==='shade'&&/full sun/.test(t)?null:c},
 mark(r,c){return c==='sun'?'grows best in full sun':'grows best in shade or indirect light'}},

{id:'water',world:'plant',name:'Water needs',icon:'💧',ask:'Dry bench or damp bench?',
 lesson:'Watering to the plant matters more than watering to the calendar. Drought-tolerant plants, many of which store water in thick leaves or stems, should dry out between waterings. Others, such as astilbes, calatheas and ferns, want soil that stays evenly moist; baldcypress will even stand in water.',
 look:'the leaves and stems: thick and fleshy, or thin and soft',re:/fleshy|thick|succulent|moist|dry|water/i,
 cats:[{id:'dry',label:'Low water',tip:'Let the soil dry between waterings.'},{id:'moist',label:'Even moisture',tip:'Keep the soil evenly moist.'}],
 of(r){return r.kind!=='plant'||r.care.dry===r.care.moist?null:r.care.dry?'dry':'moist'},
 mark(r,c){return c==='dry'?'tolerates drought and wants little water':'wants evenly moist soil'}},

{id:'season',world:'plant',name:'Bloom season',icon:'🗓️',ask:'When does it flower?',
 lesson:'Knowing when a plant flowers lets you plan colour through the year. Spring bloomers such as tulips, daffodils, forsythia and redbud flower as the days warm. Zinnias, sunflowers and coneflowers carry the summer, and chrysanthemums and goldenrod bloom late, in autumn.',
 look:'the season the plant is sold in bloom, and its place in the garden calendar',re:/spring|summer|autumn|fall/i,
 cats:[{id:'spring',label:'Spring bloom',tip:'Flowers as the days warm in spring.'},{id:'summer',label:'Summer bloom',tip:'Flowers in the long days of summer.'},{id:'autumn',label:'Autumn bloom',tip:'Flowers late, as the year cools.'}],
 of(r){return r.kind!=='plant'||r.care.bloom==null?null:['spring','summer','autumn'][r.care.bloom]},
 mark(r,c){return 'blooms in '+c}},

// ---- Bonus worlds from the identification lists ----
{id:'weed',world:'item',name:'Grass or broadleaf weed',icon:'🌾',ask:'Grass weed or broadleaf weed?',
 lesson:'Weed control starts with telling grasses from broadleaf weeds, because many herbicides act on only one of the two groups. Grass weeds have long narrow blades with parallel veins and jointed stems. Broadleaf weeds have wider leaves, usually with netted veins, and often showy flowers.',
 look:'the leaf: a long narrow blade, or a wider leaf with a network of veins',re:/grass|blade|leaves|leaflets|seedhead|rosette|vine/i,
 cats:[{id:'grass',label:'Grass weed',tip:'Narrow blades, parallel veins, jointed stems.'},{id:'broadleaf',label:'Broadleaf weed',tip:'Wider leaves, usually net-veined.'}],
 of(r){if(r.kind!=='item'||r.category!=='weed')return null;const a=r.art.split(':');
  if(a[0]==='grass')return ['sedge','onion'].includes(a[1])?null:'grass';
  return a[0]==='herb'&&a[2]!=='none'?'broadleaf':null},
 mark(r,c){return c==='grass'?'is a grass, with narrow parallel-veined blades':'is a broadleaf weed'}},

{id:'cycle',world:'item',name:'Weed life cycles',icon:'🔁',ask:'One season, or many years?',
 lesson:'An annual weed lives for a single growing season and survives only as seed, so stopping it from seeding controls it. A perennial weed lives for years and regrows from roots, rhizomes or tubers, so its underground parts must be dealt with too.',
 look:'the roots: a small root system pulled whole, or creeping roots and rhizomes that snap and resprout',re:/annual|perennial|biennial|rhizome|taproot|creeping|tuber/i,
 cats:[{id:'annual',label:'Annual',tip:'Completes its life in one season; returns only from seed.'},{id:'perennial',label:'Perennial',tip:'Lives for years; regrows from its roots.'}],
 of(r){if(r.kind!=='item'||r.category!=='weed')return null;const a=/\bannual\b/i.test(r.clue),p=/\bperennial\b/i.test(r.clue),b=/\bbiennial\b/i.test(r.clue);
  return a&&!p&&!b?'annual':p&&!a&&!b?'perennial':null},
 mark(r,c){return 'is '+(c==='annual'?'an annual':'a perennial')}},

{id:'mouth',world:'item',name:'Insect mouthparts',icon:'🐞',ask:'How does it feed?',
 lesson:'How an insect feeds tells you what damage to look for. Chewing mouthparts bite holes and notches out of plants. Piercing-sucking mouthparts are a beak that pierces the plant and draws out sap, and adult moths and butterflies sip nectar through a coiled siphoning tube.',
 look:'the mouth itself, or for a pest the damage: missing tissue means chewing; stippling, curling or yellowing means sap was removed',re:/chew|pierc|suck|siphon|beak|sap|larva|caterpillar|moth|beetle/i,
 cats:[{id:'Chewing',label:'Chewing',tip:'Jaws bite off and grind plant tissue.'},{id:'Piercing-sucking',label:'Piercing-sucking',tip:'A beak pierces the plant and sucks out sap.'},{id:'Siphoning',label:'Siphoning',tip:'A coiled tube sips nectar: adult moths and butterflies.'}],
 // Lacewings sit out: the adult chews but the larva pierces and sucks.
 of(r){return r.kind==='item'&&r.category==='insect'&&!r.note&&!/lacewing/i.test(r.name)&&INSECT_ORDERS[r.order]&&['Chewing','Piercing-sucking','Siphoning'].includes(r.mouth)?r.mouth:null},
 mark(r,c){return 'has '+c.toLowerCase()+' mouthparts'}},

{id:'meta',world:'item',name:'Insect life stages',icon:'🦋',ask:'Larva and pupa, or nymphs?',
 lesson:'Insects with complete metamorphosis pass through egg, larva, pupa and adult, and the larva looks nothing like the adult: beetles, moths, lacewings and bees. Insects with gradual metamorphosis hatch as nymphs that look like small wingless adults: true bugs, aphids, leafhoppers, grasshoppers and crickets.',
 look:'the young: a grub or caterpillar, or a small copy of the adult',re:/larva|grub|caterpillar|nymph|adult|beetle|moth|bug/i,
 cats:[{id:'complete',label:'Complete metamorphosis',tip:'Egg, larva, pupa, adult.'},{id:'gradual',label:'Gradual metamorphosis',tip:'Egg, nymph, adult: no pupa.'}],
 of(r){return r.kind==='item'&&r.category==='insect'&&!r.note?INSECT_ORDERS[r.order]||null:null},
 mark(r,c){return 'belongs to the order '+r.order+(r.listOrder!==r.order?' (the contest list prints the older name '+r.listOrder+')':'')+', whose members here have '+c+' metamorphosis'}},

{id:'cause',world:'item',name:'What went wrong?',icon:'🩺',ask:'What kind of cause is it?',
 lesson:'Plant problems have living causes, such as fungi, bacteria and insects, or non-living (abiotic) ones. Fungal diseases often show as spots, powdery or fuzzy growth, or pustules of spores. Abiotic disorders come from the surroundings, such as cold, drought, a nutrient shortage or chemicals, and do not spread from plant to plant.',
 look:'the pattern: spores or growth on the leaf, an insect or its damage, or an even pattern that follows the weather or the soil',re:/fung|bacteri|abiotic|insect|spore|powder|pustule|ooze|gall|frost|cold|deficien/i,
 cats:[{id:'Fungal',label:'Fungal disease',tip:'Caused by a fungus.'},{id:'Bacterial',label:'Bacterial disease',tip:'Caused by bacteria.'},{id:'Insect',label:'Insect pest',tip:'Caused by an insect.'},{id:'Abiotic (non-living cause)',label:'Abiotic disorder',tip:'A non-living cause: weather, soil, nutrients or chemicals.'}],
 of(r){return r.kind==='item'&&r.category!=='weed'&&r.category!=='insect'&&r.kinds.length===1&&['Fungal','Bacterial','Insect','Abiotic (non-living cause)'].includes(r.kinds[0])?r.kinds[0]:null},
 mark(r,c){return 'cause: '+r.cause.replace(/\.$/,'')}}
];
for(const crit of criteria){
 const raw=crit.rawOf=crit.of.bind(crit);
 crit.of=r=>{const c=raw(r);if(c==null||!SAYS[crit.id]||!contradicted(crit.id,r,c))return c;
  const st=stated(crit.id,r);
  // A drupe-coded row whose field mark says "pome" is a pome; any other disagreement sits the sort out.
  return crit.id==='fruit'&&c==='berry'&&st.length===1&&st[0]==='pome'?'pome':null};
}
export const byId=Object.fromEntries(criteria.map(c=>[c.id,c]));
export const catOf=(crit,cat)=>crit.cats.find(c=>c.id===cat);
// One line for a wrong drop: names the feature and says where to look.
export function why(crit,rec){const c=crit.of(rec);return rec.name+': '+crit.mark(rec,c)+'. Look at '+crit.look+'.'}
// Pool of records per category, for the categories asked for (default: all).
export function pools(crit,records,cats=crit.cats.map(c=>c.id)){
 const out=Object.fromEntries(cats.map(c=>[c,[]]));
 for(const r of records){const c=crit.of(r);if(c!=null&&out[c])out[c].push(r)}
 return out;
}
// Overlapping pairs for the rope loops: each side is one category of one criterion.
export const loops=[
 {id:'ever-needle',a:['ever','evergreen','Evergreen'],b:['conifer','conifer','Conifer'],note:'Larches and baldcypress are conifers that drop their needles; hollies and live oaks are broadleaf evergreens.'},
 {id:'opp-compound',a:['arr','opposite','Opposite leaves'],b:['compound','compound','Compound leaves'],note:'Ashes, boxelder and buckeyes are both: opposite and compound.'},
 {id:'lobed-opp',a:['margin','lobed','Lobed leaves'],b:['arr','opposite','Opposite leaves'],note:'Most maples are lobed and opposite; lobed oaks are alternate.'},
 {id:'ever-berry',a:['ever','evergreen','Evergreen'],b:['fruit','berry','Berry-like fruit'],note:'Evergreen hollies carry berry-like fruit; so do deciduous black cherry and blackgum.'},
 {id:'toothed-alt',a:['margin','toothed','Toothed edge'],b:['arr','alternate','Alternate leaves'],note:'Birches, elms and cherries are both toothed and alternate.'}
];
export function loopSide(side,rec){
 const [cid,cat]=side;
 const v=byId[cid].of(rec);
 return v==null?null:v===cat;
}
