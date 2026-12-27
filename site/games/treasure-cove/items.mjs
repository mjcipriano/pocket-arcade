// Everything Nori can find. One row per kind of item:
// [id, name, family, colour, size 1-5, fit, shape, areas, age 1-6, value, rarity 1-3, tags, note, fact]
// fit decides which shelf slots take it: tiny (jars, cubbies), small, wide, tall (niches), hang (hooks).
// "fact" is only filled for natural things and is kept to what is actually true.
const rows=[
// ── shells ──
['scallop-coral','Coral Scallop','shell','orange',2,'small','fan','reef',1,2,1,'scallop','Sunset-orange, ribbed like a little fan.','Scallops have two small "ears" beside the hinge and a flat fan shape. A cockle is rounder and plumper, with no ears, and looks heart-shaped when you look at it end-on.'],
['scallop-gold','Sunny Scallop','shell','gold',2,'small','fan','reef',1,2,1,'scallop','Yellow as a lemon drop.','A living scallop can swim by clapping its two shells together, squirting water out to hop away from danger.'],
['scallop-violet','Violet Scallop','shell','violet',2,'small','fan','reef kelp',1,3,2,'scallop','Dusky purple with paler ribs.','Scallops have many tiny eyes around the edge of the shell, often a bright blue, that sense light and movement.'],
['scallop-white','Snowy Scallop','shell','white',2,'small','fan','reef',1,2,1,'scallop','Chalk white and perfectly ribbed.','The ribs of a scallop fan out from the hinge. Count the fine lines across them: they are growth rings, added as the shell got bigger.'],
['scallop-rose','Rose Scallop','shell','pink',2,'small','fan','reef kelp',1,3,2,'scallop','Blush pink, the hardest of the five to spot.','A scallop shell is two halves joined at a straight hinge. One half is often flatter than the other.'],
['cockle','Common Cockle','shell','brown',1,'small','round','reef',1,1,1,'','Plump, creamy and deeply ribbed.','Cockles are round and puffed up, with both halves the same. Look at a closed cockle end-on, along the hinge, and it is shaped like a heart. No "ears" by the hinge: that is how you tell it from a scallop.'],
['limpet','Limpet','shell','grey',1,'small','round','reef',1,1,1,'','A tiny striped tent of a shell.','A limpet clamps to rock with a strong foot. Many wander off to graze on algae at high tide, then return to the very same spot, their "home scar".'],
['periwinkle','Periwinkle','shell','brown',1,'tiny','spiral','reef kelp',1,1,1,'','A small dark snail shell, round as a berry.','Periwinkles graze algae off rocks with a radula, a ribbon-like tongue covered in rows of tiny teeth.'],
['cowrie','Tiger Cowrie','shell','brown',2,'small','round','reef',1,3,2,'','Glossy as glazed china, with freckles.','A cowrie is shiny because the living animal wraps its soft mantle right over the shell, polishing it. Cowries were once used as money in many parts of the world.'],
['moon-snail','Moon Snail','shell','white',2,'small','spiral','reef kelp',1,2,1,'','Smooth and round, like a small moon.','Found a shell with one neat round hole in it? A moon snail may have drilled it. They bore through other shells to reach the animal inside.'],
['sand-dollar','Sand Dollar','shell','white',2,'small','flat','reef',1,3,2,'','A pale disc with a flower pressed into it.','A sand dollar is a flat sea urchin. The five-petal "star" on top marks where rows of special tube feet used for breathing poked through its hard case, called a test.'],
['auger','Auger Shell','shell','orange',3,'tall','long','reef wreck',1,3,2,'','A tall twisting spire, like a unicorn horn.','Auger snails live buried in sand in warm seas. Each turn of the spire is one whorl, added as the animal grew.'],
['mussel','Blue Mussel','shell','blue',2,'small','long','kelp',1,1,1,'','Inky blue outside, pearly inside.','Mussels tie themselves to rocks with strong threads they make themselves, called byssal threads, sometimes nicknamed the beard.'],
['razor','Razor Clam','shell','brown',3,'tall','long','kelp',1,2,1,'','Long, narrow and straight as a ruler.','Razor clams are named after old folding razors. Alive, they stand upright in the sand and can dig down remarkably fast.'],
['top-shell','Top Shell','shell','pink',2,'small','spiral','kelp',1,2,1,'','A striped cone, like a spinning top.','Top shells are named for their toy-like shape. Under the outer layer the shell is mother-of-pearl.'],
['abalone','Abalone','shell','aqua',3,'wide','flat','kelp',1,4,2,'','Rough outside; a pool of rainbows inside.','An abalone has a row of small holes along its shell that water flows out through. Its shimmering lining is nacre, the same material as pearls.'],
['urchin','Urchin Test','shell','green',2,'small','round','kelp',1,3,2,'','A delicate bumpy dome, light as paper.','The shell of a sea urchin is called a test. Each bump is where a spine was attached, and the pattern repeats five times around.'],
['whelk','Whelk','shell','grey',3,'small','spiral','kelp wreck',1,2,1,'','A sturdy grey spiral with a pointed top.','Whelks are hunters, mostly of cool and temperate seas, with a plain, spindle-shaped shell. A true conch lives in warm seas, grazes on algae, and grows a wide flared lip. Look at the lip to tell them apart.'],
['conch','Queen Conch','shell','pink',4,'wide','spiral','kelp wreck',1,5,2,'','Big, heavy, with a sunrise-pink lip.','A grown queen conch has a broad flared lip, glossy pink inside. Young conchs have not grown the flare yet and can be mistaken for other snails.'],
['oyster','Oyster Shell','shell','grey',3,'small','flat','wreck',1,2,1,'','Craggy and grey, layered like slate.','An oyster feeds by filtering seawater. A single oyster can clean many litres of water in a day.'],
['nautilus','Nautilus Shell','shell','orange',4,'wide','spiral','trench',1,7,3,'','Cream with flame stripes, coiled tight.','Inside, a nautilus shell is divided into chambers. The animal lives only in the newest, outermost one and uses the rest to control how it floats.'],
// ── sea glass ──
['glass-frost','Frost Sea Glass','glass','white',1,'tiny','smooth','reef',3,1,1,'','A cloudy white pebble of glass.','Sea glass is ordinary broken glass that the sea has tumbled against sand and stones for many years, until the edges are round and the surface is frosted. White is the most common colour.'],
['glass-amber','Amber Sea Glass','glass','orange',1,'tiny','smooth','reef kelp',3,1,1,'','Honey-brown and softly glowing.','Brown and amber sea glass usually began as bottles. It takes decades of tumbling to frost a piece completely.'],
['glass-green','Green Sea Glass','glass','green',1,'tiny','smooth','reef kelp',3,1,1,'','Bottle green, smooth as a sweet.','Real sea glass has a pitted, frosty skin and no sharp edges. Under a magnifier you can see tiny c-shaped marks from years of knocks.'],
['glass-aqua','Aqua Sea Glass','glass','aqua',1,'tiny','smooth','kelp',3,2,2,'','The colour of shallow water.','Pale aqua glass often comes from old bottles and jars, tinted by a little iron in the sand the glass was made from.'],
['glass-cobalt','Cobalt Sea Glass','glass','blue',1,'tiny','smooth','wreck',3,3,2,'','A deep, serious blue.','Cobalt blue glass was made mostly for medicine and poison bottles. Far less of it was made than clear, brown or green glass, so blue sea glass is harder to find.'],
['glass-lavender','Lavender Sea Glass','glass','violet',1,'tiny','smooth','castle',3,3,2,'','Palest purple, like dusk.','Some old clear glass was made with manganese. Years of sunlight slowly turn it lavender.'],
['glass-red','Ruby Sea Glass','glass','red',1,'tiny','smooth','trench',3,6,3,'','One of the rarest colours. Worth a wish.','Red sea glass is among the rarest, simply because very little red glass was ever made.'],
['marble','Glass Marble','glass','blue',1,'tiny','round','wreck kelp',3,2,2,'','A swirl of blue caught in a clear ball.',''],
// ── pearls ──
['pearl-white','Moon Pearl','pearl','white',1,'tiny','round','reef',1,4,2,'shiny','Small, round, softly bright.','A pearl forms when something irritating gets inside a mollusc, often a tiny parasite. The animal coats it in layer after layer of nacre until it is smooth.'],
['pearl-pink','Blush Pearl','pearl','pink',1,'tiny','round','kelp',1,5,2,'shiny','Pink as the inside of a conch.','Pearls are not only white. Their colour depends on the kind of mollusc that made them and the lining of its shell.'],
['pearl-gold','Honey Pearl','pearl','gold',1,'tiny','round','castle',1,6,3,'shiny','Warm gold, kept by a patient clam.','Nacre is laid down in extremely thin layers. Light bouncing between them gives a pearl its glow.'],
['pearl-black','Midnight Pearl','pearl','black',1,'tiny','round','trench',1,8,3,'shiny','Dark, with green and violet lights in it.','"Black" pearls are usually dark grey, green or purple. They come from oysters whose shells have a dark lining.'],
// ── coins ──
['coin-copper','Copper Penny','coin','brown',1,'tiny','round','reef wreck',3,1,1,'','Worn nearly smooth by the sand.',''],
['coin-silver','Silver Bit','coin','grey',1,'tiny','round','kelp wreck',3,2,1,'shiny','A sailor\'s wage, long since spent on nothing.',''],
['coin-gold','Gold Doubloon','coin','gold',1,'tiny','round','wreck castle',4,5,2,'shiny','Still bright. Gold never rusts.',''],
['coin-holed','Holed Coin','coin','green',1,'tiny','round','wreck trench',4,3,2,'','Green with age, with a square hole to string it by.',''],
['coin-crown','Crown Coin','coin','gold',1,'tiny','round','castle',5,6,3,'shiny','Stamped with a tiny castle and a crown.',''],
// ── jewellery ──
['ring-gold','Plain Gold Ring','jewel','gold',1,'tiny','round','wreck',3,4,2,'shiny','Somebody\'s promise, kept safe by the sea.',''],
['ring-ruby','Ruby Ring','jewel','red',1,'tiny','round','castle',5,7,3,'shiny','One red stone, deep as a held breath.',''],
['locket','Heart Locket','jewel','gold',2,'hang','round','wreck',3,5,2,'shiny','It still opens. Inside: a curl of faded ribbon.',''],
['necklace','Pearl String','jewel','white',2,'hang','odd','wreck',3,6,3,'shiny','A string of small pearls on a gold clasp.',''],
['brooch','Emerald Brooch','jewel','green',2,'small','round','castle',5,6,3,'shiny','A green stone in a ring of gold leaves.',''],
['tiara','Silver Tiara','jewel','grey',3,'wide','odd','castle',5,8,3,'shiny','Light as a wave crest, set with sea-blue stones.',''],
// ── things from ships ──
['fork','Dinner Fork','ship','grey',3,'tall','long','wreck',3,2,1,'cutlery','One tine a little bent.',''],
['spoon','Teaspoon','ship','grey',2,'tall','long','wreck',3,2,1,'cutlery tea','Just the size for stirring.',''],
['knife','Butter Knife','ship','grey',3,'tall','long','wreck',3,2,1,'cutlery','Blunt and friendly.',''],
['bottle-green','Green Bottle','ship','green',4,'tall','long','kelp wreck',3,2,1,'holds','Thick dark glass with a dimple in the base.',''],
['bottle-blue','Message Bottle','ship','blue',4,'tall','long','wreck trench',3,5,2,'holds','Corked tight. There is a rolled note inside.',''],
['key-iron','Iron Key','ship','black',2,'hang','long','wreck',3,2,1,'','Heavy and plain. It opened something sensible.',''],
['key-brass','Brass Key','ship','gold',2,'hang','long','wreck castle',4,3,2,'','A fancy bow shaped like a clover.',''],
['button-brass','Brass Button','ship','gold',1,'tiny','round','kelp wreck',3,1,1,'','An anchor stamped on the front.',''],
['button-bone','Bone Button','ship','white',1,'tiny','round','reef wreck',3,1,1,'','Four holes and a chipped rim.',''],
['compass','Brass Compass','ship','gold',2,'small','round','wreck',3,5,2,'way','The needle still swings, slowly.','A compass needle is a small magnet. It lines itself up with the Earth\'s magnetic field, so one end points to magnetic north.'],
['spyglass','Spyglass','ship','brown',4,'tall','long','wreck',3,5,2,'way','Three sliding tubes of brass and leather.',''],
['teacup','Willow Teacup','ship','blue',2,'small','round','wreck castle',3,3,1,'tea holds','White china with a blue pattern.',''],
['saucer','Tea Saucer','ship','white',2,'small','flat','wreck',3,2,1,'tea','Belongs under a cup.',''],
['teapot','Blue Teapot','ship','blue',4,'wide','round','wreck',3,5,2,'tea holds','Round-bellied, with its lid still on.',''],
['sugar-bowl','Sugar Bowl','ship','white',2,'small','round','wreck',3,3,2,'tea holds','Two handles and a tiny lid.',''],
['music-box','Music Box','ship','red',3,'wide','odd','wreck trench',3,7,3,'music','Wind it and three notes still play.',''],
['fig-face','Figurehead Face','ship','brown',4,'wide','odd','wreck',4,6,3,'figure mystery','A carved wooden face, calm as a calm sea.',''],
['fig-wing','Figurehead Wing','ship','brown',4,'wide','odd','wreck',4,6,3,'figure mystery','A carved wing with flecks of gold paint.',''],
['bell','Ship\'s Bell','ship','gold',3,'hang','odd','wreck',3,5,2,'music time','It rings beautifully underwater: bonnng.','On sailing ships the bell was struck every half hour to mark the time through each watch.'],
['watch','Pocket Watch','ship','gold',2,'small','round','wreck',3,5,2,'time shiny','Stopped at a quarter past four.',''],
['hourglass','Sandglass','ship','brown',3,'tall','odd','wreck',3,4,2,'time','The sand still runs.','Before reliable clocks, sailors timed their watches with a sandglass, turning it each time it ran out.'],
// ── castle relics ──
['goblet','Golden Goblet','relic','gold',3,'tall','odd','castle',5,6,2,'holds shiny','For toasts nobody remembers.',''],
['crown','Coral Crown','relic','gold',3,'wide','odd','castle',5,9,3,'shiny','Small enough for a child, or a mermaid.',''],
['candlestick','Silver Candlestick','relic','grey',4,'tall','long','castle',5,4,2,'','It held light in the great hall.',''],
['knight','Chess Knight','relic','white',2,'small','odd','castle',5,4,2,'','A marble horse, waiting for its turn.',''],
['tile','Mosaic Tile','relic','aqua',2,'small','flat','castle',5,3,1,'','A square of tiny glazed pieces: a wave.',''],
['signet','Wax Seal Stamp','relic','red',2,'small','odd','castle',5,4,2,'','It pressed a castle into soft wax.',''],
['glass-shard','Window Jewel','relic','violet',2,'small','flat','castle',5,4,2,'','A diamond of stained glass in a lead frame.',''],
['harp','Hand Harp','relic','gold',4,'wide','odd','castle',5,8,3,'music mystery','Three strings left, and they still hum.',''],
['gargoyle','Fish Spout','relic','grey',4,'wide','odd','castle',5,6,3,'mystery','A stone fish that once poured rain off the roof.',''],
// ── curios ──
['sea-bean','Sea Bean','curio','brown',1,'tiny','round','reef',1,2,2,'','A hard, glossy seed with a dark band.','Sea beans are seeds of tropical plants that fall into rivers and float on ocean currents, sometimes for years, before washing up far away.'],
['purse','Mermaid\'s Purse','curio','black',2,'small','odd','kelp',1,3,2,'mystery','A leathery little pouch with a horn at each corner.','A "mermaid\'s purse" is the empty egg case of a skate or a small shark. The young fish grew inside it for months before swimming out.'],
['ammonite','Ammonite','curio','brown',3,'small','spiral','trench castle',6,8,3,'mystery','A stone spiral, older than the castle by far.','Ammonites were sea animals related to squid and the nautilus. They died out about 66 million years ago, leaving their coiled shells as fossils.'],
['shark-tooth','Fossil Shark Tooth','curio','black',2,'small','odd','trench',6,6,2,'','A dark triangle with saw edges.','Sharks shed and replace teeth all their lives. Fossil teeth are dark because minerals from the mud and sand around them slowly soaked in and coloured them.'],
['moonstone','Moonstone','curio','blue',1,'tiny','round','trench',2,7,3,'shiny','A milky pebble with blue light sliding inside.','Moonstone is a kind of feldspar. Its floating glow comes from light scattering between very thin layers inside the stone.'],
];
export const ITEMS=rows.map(([id,name,fam,col,size,fit,shape,areas,age,value,rare,tags,note,fact])=>{
  const t=tags.split(' ').filter(Boolean);
  return {id,name,fam,col,size,fit,shape,areas:areas.split(' '),age,value,rare,tags:t,mystery:t.includes('mystery'),note,fact};
});
export const ITEM=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
export const FAMILIES={shell:'Shells and tests',glass:'Sea glass',pearl:'Pearls',coin:'Coins',jewel:'Jewellery',ship:'Ship things',relic:'Castle relics',curio:'Curios'};
// Colour names in spectrum order, used for gradient rows. The last four are neutrals.
export const HUES=['red','orange','gold','green','aqua','blue','violet','pink','white','grey','brown','black'];
export const SIZES=['','tiny','small','medium','large','huge'];
export const QUALITY=['Worn','Fine','Pristine'];
export const AREAS=[
  {id:'reef',name:'Reef Shallows',need:0,blurb:'Bright sand, coral heads and scallops.'},
  {id:'kelp',name:'Kelp Forest',need:8,blurb:'Tall green curtains with things tucked behind.'},
  {id:'wreck',name:'The Wreck of the Lark',need:18,blurb:'A tea-clipper asleep on her side.'},
  {id:'castle',name:'Castle Ruins',need:30,blurb:'Drowned halls, arches and old gold.'},
  {id:'trench',name:'Moonlit Trench',need:44,blurb:'Deep blue quiet, lit from above by the moon.'},
];
export const AREA=Object.fromEntries(AREAS.map(a=>[a.id,a]));
export const SETS=[
  {id:'scallops',name:'The Five Scallops',items:['scallop-coral','scallop-gold','scallop-violet','scallop-white','scallop-rose'],pearls:8,gift:'shell-string'},
  {id:'rainbow',name:'Rainbow of Sea Glass',items:['glass-red','glass-amber','glass-green','glass-aqua','glass-cobalt','glass-lavender'],pearls:14,gift:'glow-jar'},
  {id:'spirals',name:'Spiral Shells',items:['periwinkle','moon-snail','top-shell','whelk','conch'],pearls:8,gift:null},
  {id:'pearls',name:'Four Pearls',items:['pearl-white','pearl-pink','pearl-gold','pearl-black'],pearls:16,gift:null},
  {id:'coins',name:'The Coin Run',items:['coin-copper','coin-silver','coin-gold','coin-holed','coin-crown'],pearls:12,gift:null},
  {id:'tea',name:'The Lark\'s Tea Set',items:['teacup','saucer','teapot','sugar-bowl','spoon'],pearls:12,gift:'tea-table'},
  {id:'cutlery',name:'A Place Setting',items:['fork','knife','spoon'],pearls:6,gift:null},
  {id:'navigator',name:'Navigator\'s Kit',items:['compass','spyglass','hourglass','watch'],pearls:12,gift:null},
  {id:'figurehead',name:'The Figurehead',items:['fig-face','fig-wing'],pearls:10,gift:null},
  {id:'court',name:'The Castle Court',items:['crown','goblet','candlestick','signet'],pearls:14,gift:null},
  {id:'fossils',name:'Deep Time',items:['ammonite','shark-tooth'],pearls:8,gift:null},
];
// Pairs that like to sit side by side (a discovered display bonus).
export const FRIENDS=[['teacup','saucer'],['compass','spyglass'],['fork','knife'],['pearl-white','oyster'],['crown','goblet'],['locket','key-brass'],['music-box','bell'],['cockle','scallop-white'],['whelk','conch'],['knight','tile'],['bottle-blue','bottle-green'],['ammonite','nautilus'],['fig-face','fig-wing'],['watch','hourglass']];
export function isFriend(a,b){return FRIENDS.some(([x,y])=>(x===a&&y===b)||(x===b&&y===a))}
