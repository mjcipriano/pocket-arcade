// Identification items for FFA career development events: tools, supplies, pests, diseases,
// disorders, weeds, crops, insects and forest products. Item names and numbers follow the
// National FFA 2026 handbooks named in `lists`; descriptions are study notes written for this game.
// Line format: number|name|art|identifying note|cause or Latin name|management or extra
// A third field starting with @ copies art and notes from `shared`.
const shared={
aphid:'bug:aphid|Small, soft, pear-shaped insects clustered on new growth and under leaves; they leave sticky honeydew and white cast skins.|Insect with piercing-sucking mouthparts|Protect natural enemies such as lady beetles and lacewings; treat when colonies build.',
scale:'bug:scale|Small immobile bumps or waxy shells stuck to stems and leaves; heavy feeding yellows foliage, and soft scales (not armored scales) leave sticky honeydew.|Insect with piercing-sucking mouthparts under a protective cover|Treat the mobile crawler stage; horticultural oil targets crawlers, and dormant oil the overwintering scales.',
mite:'bug:mite|Fine pale stippling on leaves with delicate webbing; the tiny eight-legged pests gather under leaves in hot, dry conditions.|Arachnid (eight legs), not an insect; pierces cells and removes their contents|Keep plants well watered, rinse foliage, release predatory mites or apply a miticide.',
leafhopper:'bug:leafhopper|Slender wedge-shaped insects that run sideways or jump away when disturbed; feeding causes pale stippling and browned, curled leaf edges.|Insect with piercing-sucking mouthparts|Monitor with sticky cards and treat when numbers build.',
leafminer:'leaf:mine|Pale winding tunnels or blotches inside a leaf, between its upper and lower surfaces.|Insect larva feeding inside the leaf|Remove mined leaves and leaf debris; monitor the adult flies with sticky cards.',
slug:'bug:slug|Ragged holes in leaves and flowers with silvery slime trails; soft-bodied animals that feed at night and in damp weather.|Mollusk (not an insect) with rasping mouthparts|Remove hiding places, hand-pick at night, use traps or baits.',
whitefly:'bug:whitefly|Tiny white winged insects found with their flat, immobile nymphs under leaves; they produce honeydew.|Insect with piercing-sucking mouthparts (the national Agronomy insect list codes whitefly as rasping-sucking)|Yellow sticky cards for monitoring; insecticidal soap, oil or biological controls.',
thrips:'bug:thrips|Very slender, tiny insects hiding in flowers and buds; feeding leaves silvery scars, black specks and distorted blooms.|Insect with rasping-sucking mouthparts (the national Agronomy insect list codes thrips as piercing-sucking); can carry tospoviruses|Blue or yellow sticky cards, screening and predatory mites.',
botrytis:'leaf:graymold|Spots on petals and leaves that grow a fuzzy gray mass of spores in humid air.|Fungal|Remove spent blooms and debris, space plants, ventilate to lower humidity, apply fungicide if needed.',
powdery:'leaf:powdery|White to gray powdery patches on the upper leaf surface, buds and young shoots.|Fungal; favored by humid air without needing wet leaves|Improve air movement, grow resistant cultivars, apply fungicide early.',
rootrot:'stem:rootrot|Plants wilt and yellow although the medium is wet; roots are brown and soft and the outer layer slips off the core.|Several soil organisms: water molds (Pythium, Phytophthora) and fungi (Rhizoctonia, Thielaviopsis)|Improve drainage, avoid overwatering, use clean media and containers, discard badly rotted plants.',
canker:'stem:canker|A sunken, discolored dead area of bark on a stem or trunk; shoots beyond it may wilt and die back.|Usually fungal, sometimes bacterial; enters through a wound or stressed tissue|Prune well below the canker in dry weather, disinfect tools, avoid wounding and stress.',
irondef:'leaf:iron|Newest leaves turn yellow between the veins while the veins stay green.|Abiotic: iron unavailable, most often because the root zone pH is too high|Lower the pH of the medium or soil; apply chelated iron.',
ndef:'leaf:nitrogen|Older, lower leaves turn evenly pale green to yellow first, and growth is stunted.|Abiotic: too little nitrogen, a mobile nutrient that moves to new growth|Apply a nitrogen fertilizer at the labeled rate.',
frost:'leaf:frost|Tender new growth turns water-soaked, then limp and black or brown, soon after a cold night.|Abiotic: ice crystals rupture plant cells|Protect or cover tender plants; wait to prune until new growth shows the extent of injury.',
dampoff:'stem:damping|Seedlings fail to emerge, or pinch in at the soil line and topple over in patches.|Several soil organisms: water molds (Pythium, Phytophthora) and fungi (Rhizoctonia, Fusarium)|Clean trays and fresh media, good drainage and air movement, avoid overwatering.',
rust:'leaf:rust|Raised orange, yellow or rusty-brown pustules, usually on the underside of leaves, filled with powdery spores.|Fungal; many rusts need two different host plants to complete their life cycle|Remove infected leaves, keep foliage dry, grow resistant cultivars, apply fungicide.',
ladybeetle:'beetle:#c9342b:spots:#222|Dome-shaped beetle, usually red or orange with black spots; the larva is dark, spiny and alligator-shaped.|Beneficial predator|Adults and larvae eat aphids, scales and mites. Protect them.',
lacewing:'bug:lacewing|Delicate pale green insect with large, clear, net-veined wings and golden eyes; eggs sit on thin stalks.|Beneficial predator|The larvae, called aphid lions, eat aphids, mites and other soft-bodied pests.'
};
const sources={
 FL:['National FFA Floriculture CDE Handbook, 2026 edition (revised June 2025)','https://www.ffa.org/participate/cdes/floriculture/'],
 NL:['National FFA Nursery/Landscape CDE Handbook, 2026 edition (revised May 2026)','https://www.ffa.org/participate/cdes/nursery-landscape/'],
 FO:['National FFA Forestry CDE Handbook, 2026 edition (revised January 2026)','https://www.ffa.org/participate/cdes/forestry/'],
 AG:['National FFA Agronomy CDE Handbook, 2026 edition (revised January 2026)','https://www.ffa.org/participate/cdes/agronomy/'],
 AGM:['National FFA Agronomy CDE Handbook 2017–2021, Machinery List (copy hosted by Pennsylvania FFA); 2017–2021 list — not in the current handbook','https://paffa.org/system/ckeditor_assets/attachments/1047/35442_2017_CDE_Handbook.pdf'],
 NLE:['National FFA Nursery/Landscape CDE Handbook 2022–2026, equipment and supplies list revised July 2022 (copy hosted by New Mexico FFA); the 2026 edition prints no equipment list','https://www.nmffa.org/uploads/4/1/0/7/41075673/nursery_landscape_id_lists_2025_with_tools.pdf']
};
const data={
'FL|Floriculture|Equipment and supply identification|tool':`
301|#100 ribbon (satin, sheer, wired)|floral:ribbon:20|The widest ribbon on the list, about 4 inches across. Ribbon numbers rise with width.||Large bows on outdoor decorations such as lamp posts and railings.
302|#3 ribbon (satin, sheer, wired)|floral:ribbon:4|Narrow ribbon about 5/8 inch wide. Ribbon numbers rise with width.||Bows and trim.
303|#40 ribbon (satin, sheer, wired)|floral:ribbon:14|Wide ribbon about 2 1/2 inches across. Ribbon numbers rise with width.||Large bows on outdoor decorations such as lamp posts and railings.
304|#9 ribbon (satin, sheer, wired)|floral:ribbon:8|Medium ribbon about 1 1/2 inches wide; makers vary slightly. Ribbon numbers rise with width.||Bows and trim.
305|18-gauge floral wire|floral:wire:3|Thick, stiff straight wire. The lower the gauge number, the thicker the wire.||Supports heavy stems and blooms.
306|28-gauge floral wire|floral:wire:1|Very fine, flexible wire. The higher the gauge number, the thinner the wire.||Fine wiring and securing bows.
307|Anvil-and-blade pruner|tool:anvil|Hand pruner with one straight blade that closes down onto a flat plate (the anvil).||Suited to dead or woody stems; it can crush soft green stems.
308|Backflow preventer|irrig:backflow|Valve assembly in a water line that lets water flow one way only.||Keeps fertilizer or pesticide solution from being drawn back into the clean water supply.
309|Bouquet sleeve|floral:sleeve|Clear plastic (polypropylene) bag-like sleeve, often with a sealed bottom, that holds a bunch of fresh cut flowers. It protects the bouquet and a sealed bottom keeps moisture in.||
310|Bulb planter|tool:bulbplanter|Hand tool with a cylinder, often marked for depth, that lifts out a plug of soil.||Makes a planting hole for bulbs.
311|Cardette|floral:cardette|Plastic pick with a pronged head, pushed into an arrangement or pot.||Holds the enclosure card.
312|Cell pack containers|pot:cellpack|Thin plastic packs of joined small cells that fit into a flat.||Bedding plants are grown in them.
313|Ceramic container|pot:ceramic|Container made from clay or a similar nonmetallic mineral hardened by firing at high temperature (earthenware, porcelain).||
314|Chemical resistant gloves|gear:gloves|Unlined, long-cuffed gloves of nitrile, neoprene or similar material.||Worn when mixing and applying pesticides; the label names the type required.
315|Chenille stem|floral:chenille|Wire covered in short fuzzy fibers, also called a pipe cleaner.||Used in corsage and craft work.
316|Coconut coir|media:coir|Brown, fibrous material made from coconut husks, sold loose or as compressed bricks.||A growing-media component that holds water and air; an alternative to peat.
317|Compressed air sprayer|irrig:pumpsprayer|Tank with a hand pump on top, a hose and a spray wand.||Pumping pressurizes the tank to spray pesticides or other liquids.
318|Corsage box|floral:corsagebox|Small clear or windowed box.||Packages and protects a finished corsage or boutonniere.
319|Corsage pin|floral:pin|Long straight pin with a pearl or teardrop head.||Fastens a corsage or boutonniere to clothing.
320|Corsage snips|tool:snips|Small scissors-like cutters.||
321|Drip emitter, irrigation|irrig:emitter|Small plastic device that plugs into irrigation tubing and releases water a drop at a time.||Delivers a measured flow to one pot or plant.
322|Dry foam|media:dryfoam|Firm, dense foam, usually gray, that does not absorb water.||Holds dried and artificial stems.
323|Dust mask|gear:dustmask|Light cup-shaped mask over the nose and mouth, held by elastic bands.||Filters nuisance dust such as peat and perlite; it does not protect against pesticide vapors.
324|Duster|irrig:duster|Applicator worked by a plunger or a hand crank.||Blows dry pesticide dust onto plants.
325|Ellepot propagation cubes|media:ellepot|Small plugs of growing mix wrapped in a thin paper sleeve, set in a tray.||Used to root cuttings and start seedlings; the paper breaks down after planting.
326|Enclosure card|floral:card|Printed card, supplied with an envelope, that carries the sender's message (for example 'Thinking of you' or 'Get well soon') with a floral order. The cardette (311) is the pick that holds it.||
327|Fern (greening) pins|floral:greeningpin|U-shaped wire pins shaped like hairpins.||Pin foliage and other materials in place.
328|Fertilizer injector|irrig:injector|Device plumbed into the water line with a suction tube running to a stock tank.||Meters concentrated fertilizer solution into irrigation water at a set ratio.
329|Floral adhesive|floral:adhesive|Fast-drying, waterproof liquid glue in a tube, made for fresh flowers and often called cold glue; it bonds poorly to damp surfaces.||Used for corsages and glued designs.
330|Floral foam|media:foam|Green, lightweight brick that soaks up water.||Holds fresh stems in place and supplies them with water.
331|Floral knife|tool:knife|Small knife with a short, sharp, straight blade, often folding.||Makes clean angled cuts on flower stems.
332|Floral preservative|floral:preservative|Powder in packets or liquid concentrate that is mixed into vase water.||Supplies sugar, lowers pH and slows microbial growth to extend vase life.
333|Floral stem tape|floral:stemtape|Stretchy, waxy paper tape, often green, that sticks to itself when stretched.||Covers wires and binds corsage stems.
334|Fogger|irrig:fogger|Machine that breaks liquid into a very fine mist that hangs in the air.||Applies pesticides throughout a greenhouse.
335|Gas mask|gear:gasmask|Full-face mask with a clear lens and a filter canister.||Protects the eyes and lungs from toxic gases and vapors.
336|Glass vase|pot:vase|Glass vessel, usually round and deeper than it is wide, used for holding flowers or as an ornament.||
337|Glue gun|floral:gluegun|Electric tool that melts glue sticks.||Attaches dry and artificial materials; not used on fresh flowers.
338|Glue pan|floral:gluepan|Small electric heated pan that keeps glue pellets melted.||Stems and materials are dipped into the glue.
339|Glue sticks|floral:gluestick|Solid cylindrical sticks of hot-melt adhesive that are fed into a heated glue gun, where they melt and then cool quickly to form a bond. Used to secure stems, ribbons and other decorative materials.||
340|Granular fertilizer|media:granular|Dry fertilizer in small granules.||Spread over or mixed into soil; nutrients become available as it dissolves.
341|Greenhouse thermostat|meter:thermostat|Temperature-sensing control mounted at plant level, often in a shaded, aspirated box.||Switches heaters, fans and vents on and off.
342|Hanging basket|pot:basket|Plastic pot made to hang, commonly 8 to 10 inches across.||Grows plants overhead.
343|Hearing protection|gear:earmuff|Padded ear muffs on a headband, or ear plugs.||Reduces noise from engines and machinery.
344|Hook-and-blade pruners (bypass pruners)|tool:bypass|Hand pruner whose blade slides past a hook like scissors.||Makes clean, close cuts on live green stems.
345|Hose punch|irrig:punch|Hand tool with a sharp hollow tip.||Punches holes in polyethylene pipe for drip emitters and tubing.
346|Hose repair coupling|irrig:coupling|Barbed or clamping fitting that joins two cut ends of hose.||Mends a hose after a damaged section is cut out.
347|Hose-end repair fitting|irrig:endfitting|Replacement threaded male or female hose end that clamps onto cut hose.||Replaces a damaged hose end.
348|Hose-end sprayer|irrig:hosesprayer|Spray head on a jar that screws onto a garden hose.||Water flow draws concentrate from the jar and sprays the mixture.
349|Hose-end washer|irrig:washer|Washer that fits inside a hose coupling.||Seals the connection so it does not leak.
350|Impulse sprinkler|irrig:impulse|Sprinkler whose spring-loaded arm strikes the water stream, turning the head in steps.||Waters a full or partial circle.
351|Drip irrigation tape|irrig:driptape|Flat drip tubing laid along crop rows.||Waters row crops at the roots.
352|Irrigation timer|irrig:timer|Clock or electronic controller connected to irrigation valves.||Turns watering on and off on a schedule.
353|Mist nozzle (mist bed)|irrig:mist|Small nozzle that breaks water into a very fine spray.||Keeps cuttings moist in a propagation bed.
354|Nosegay holder|floral:nosegay|Rigid hand-held bouquet holder with a straight handle and floral foam, used to build round and nosegay-style bridal bouquets. A nosegay is a small bunch of flowers.||
355|Nursery container|pot:nursery|Sturdy plastic pot, usually black, sized by trade class numbers such as #1 and #3 rather than true gallons.||Grows and sells woody plants.
356|Oscillating sprinkler|irrig:oscillating|Sprinkler with a curved bar of nozzles that rocks back and forth.||Waters a rectangular area.
357|Peat moss|media:peat|Brown, fibrous, partly decomposed sphagnum from bogs; acidic.||A growing-media base that holds water well.
358|Peat pots|pot:peat|Pots pressed from peat.||Planted pot and all.
359|Pest strips|floral:peststrip|Strips hung among plants: sticky cards (usually yellow) that trap flying insects, or insecticide-impregnated strips.||Monitor or reduce flying insect pests.
360|pH testing meter|meter:ph|Hand-held meter with a probe.||Measures how acidic or alkaline a solution or medium is.
361|Polyethylene film|floral:film|Clear, flexible plastic sheeting sold on large rolls.||Covers greenhouses, usually in two air-inflated layers.
362|Polyethylene pipe|irrig:polypipe|Flexible black plastic pipe sold in coils.||Carries irrigation water; emitters are punched into it.
363|Pot covers|pot:cover|Decorative foil or other wrapping material, sold as flat sheets or as preformed covers, that florists put around a potted plant's pot; a ribbon may be tied around it to hold it in place.||
364|Propagation mat|floral:mat|Flat mat with an electric heating element inside.||Gives bottom heat to speed germination and rooting.
365|Propagation trays|pot:tray|Shallow plastic flats, plain or divided into many small plug cells.||Used to start seeds and root cuttings.
366|PVC (polyvinyl chloride) pipe|irrig:pvc|Rigid plastic pipe joined with solvent cement.||Used for irrigation main and supply lines.
367|PVC pipe cutter|tool:pvccutter|Ratcheting hand cutter with one wide blade closing into a curved cradle.||Makes clean square cuts on plastic pipe.
368|Resin-coated fertilizer|media:resin|Small round beads (prills) with a hard coating.||Controlled-release fertilizer: nutrients pass slowly through the coating over months.
369|Respirator|gear:respirator|Half-face mask with replaceable filter cartridges on each side.||Filters pesticide vapors and particles; some labels require one.
370|Ribbon shears|tool:shears|Scissors kept for ribbon and fabric.||Cuts ribbon and fabric cleanly.
371|Rice hulls|media:hulls|Seed husks of rice.||Used in growing media for aeration, in place of perlite.
372|Rockwool propagation cubes|media:rockwool|Cubes of spun mineral fiber.||A sterile medium for seeds and cuttings, common in hydroponics.
373|Rose and stem flower stripper|tool:stripper|Hand-held tool pulled down a stem.||Removes thorns and leaves from stems.
374|Safety goggles|gear:goggles|Close-fitting eye protection with a flexible frame and strap.||Shields eyes from chemical splashes.
375|Sand|media:sand|Coarse mineral grains.||Adds weight and drainage to growing media; used in propagation.
376|Scoop shovel|tool:scoop|Shovel with a wide, deep, flat-bottomed blade.||Moves loose material such as media, mulch or grain.
377|Shade fabric|floral:shade|Woven or knitted mesh, usually black, rated by the percent of light it blocks.||Reduces light and heat over a crop.
378|Sharpening stone|tool:stone|Also called a whetstone: an abrasive stone used to sharpen the edges of steel tools such as knives and pruners.||
379|Sheet moss|media:sheetmoss|Moss sold in flat sheets.||A decorative covering in designs.
380|Siphon injector|irrig:siphon|Small brass fitting between faucet and hose with a thin suction tube to a bucket.||Draws concentrated fertilizer into the hose water at a fixed ratio of about 1:16.
381|Soil moisture meter|meter:moisture|Meter with a long metal probe and a dial or display.||Shows how wet the root zone is.
382|Solenoid valve|irrig:solenoid|Irrigation valve operated by an electric coil.||Opens and closes electrically on a signal from a timer or controller.
383|Spaghetti tubing (1/4 inch diameter or less)|irrig:spaghetti|Very thin, flexible tubing.||Carries water from a supply line to individual pots.
384|Spanish moss|media:spanish|Gray, stringy, hanging strands; a rootless bromeliad (Tillandsia usneoides), not a true moss.||Covers mechanics and soil in designs.
385|Sphagnum moss|media:sphagnum|Dried bog moss with long fibers.||Holds moisture.
386|Spray suit|gear:suit|Chemical-resistant coverall.||Keeps pesticide off the skin and clothing during application.
387|Square point (flat) shovel|tool:square|Shovel with a flat, straight-edged blade.||Levels and squares off soil and edges.
388|Styrofoam|media:styrofoam|White, rigid, lightweight plastic foam in sheets, blocks and shapes.||A base for dried and artificial designs.
389|Sure-Stik cling|floral:cling|Sticky, waterproof, clay-like adhesive sold on a roll.||Fixes floral foam, candles and pin holders in place.
390|Tulle|floral:tulle|Sheer, often stiffened net of silk, rayon or nylon, used chiefly for veils and ballet costumes.||
391|Vermiculite|media:vermiculite|Light, gold-tan, shiny flakes of heat-expanded mica.||Holds water and nutrients in growing media and covers germinating seed.
392|Water breaker|irrig:breaker|Round nozzle head with many small holes, fitted to a hose or wand.||Gives a soft, full flow that does not wash out the medium.
393|Water picks|floral:waterpick|Pointed plastic tube with a rubber cap.||Filled with water and pushed into a design to supply a single stem.
394|Water soluble fertilizer|media:soluble|Dry fertilizer that dissolves completely in water.||Liquid feeding.
395|Water tubes|floral:watertube|Plastic vial with a cap that grips a stem.||Holds water for one stem.
396|Waterproof container tape|floral:tape|Narrow, strong, water-resistant tape, usually green.||Straps floral foam into a container.
397|Wire cutter|tool:wirecutter|Pliers-like tool with short hardened jaws.||Cuts floral wire and wired stems without damaging scissors.
398|Wooden pick|floral:woodpick|Short pointed wooden stick, usually green, with a fine wire attached at the top.||Wires bows, cones and pods so they can be inserted into a design.
399|Wrist corsage holder|floral:wristlet|Band with a small mounting plate.||Holds a corsage on the wrist.`,
'FL|Floriculture|Disorder identification|disorder':`
401|Cold temperature (freeze)|@frost
402|Cold water damage|leaf:coldwater|Pale yellow or white rings and blotches on leaves that were wetted with cold water; classic on African violet.|Abiotic: water much colder than the leaf damages leaf cells|Water with room-temperature water and keep it off the foliage.
403|Ethylene damage|leaf:ethylene|Buds and petals drop, leaves bend downward (epinasty), and flowers fade early or fail to open.|Abiotic: ethylene gas from ripening fruit, decaying plant material, engine exhaust or faulty heaters|Ventilate, keep fruit and exhaust away from flowers, remove dying plant material, service heaters.
404|Insufficient water damage|leaf:wilt|Plants wilt, lower leaves yellow and drop, and leaf edges turn dry and brown.|Abiotic: the root zone is too dry|Water thoroughly and check irrigation coverage.
405|Iron deficiency|@irondef
406|Nitrogen deficiency|@ndef
407|Phosphorus deficiency|leaf:phosphorus|Stunted plants with dark green older leaves that may develop purple or reddish tints.|Abiotic: too little available phosphorus, often worsened by cold root zones|Supply phosphorus; keep the root zone warm enough for uptake.
408|Botrytis (gray mold)|@botrytis
409|Damping-off|@dampoff
410|Downy mildew|leaf:downy|Yellow, angular patches on the upper leaf surface with gray to purplish fuzz directly beneath on the underside.|Water mold (oomycete); needs wet leaves and humid air|Keep leaves dry, lower humidity, remove infected plants, apply fungicides labeled for downy mildew.
411|Leaf spot (black)|leaf:blackspot|Dark brown to black spots on leaves, often with a yellow halo; spotted leaves yellow and drop.|Mostly fungal; black spot of rose (Diplocarpon rosae) is the classic example|Remove infected leaves, water at the base, improve air movement, apply fungicide.
412|Powdery mildew|@powdery
413|Root rot|@rootrot
414|Rust|@rust
415|Stem rot|stem:rot|A dark, soft or sunken lesion on the stem at or near the soil line; the plant wilts and collapses.|Fungal (Rhizoctonia, Sclerotinia)|Avoid overwatering; discard infected plants and sanitize.
416|Tospovirus (INSV and TSWV)|leaf:virus|Ring spots, dark streaks and brown dead patches on leaves and stems, with stunted, distorted growth.|Viral (impatiens necrotic spot virus and tomato spotted wilt virus), spread by thrips|No cure: discard infected plants, control thrips and remove weed hosts.
417|Aphids|@aphid
418|Fungus gnats|bug:gnat|Small, dark, long-legged flies running over wet media; the clear larvae with black heads feed on roots.|Insect; larvae chew roots and can spread root disease|Let the medium surface dry, use yellow sticky cards, apply biological larvicides.
419|Leaf miner|@leafminer
420|Leafhopper|@leafhopper
421|Mealybugs|bug:mealybug|White, cottony, waxy masses on stems and leaves.|Insect with piercing-sucking mouthparts|Isolate infested plants and release predators such as the mealybug destroyer or lacewings.
422|Scale|@scale
423|Shore flies|bug:shorefly|Stout dark flies with pale spots on the wings, resting on algae-covered wet surfaces.|Insect; feeds on algae and is mainly a nuisance that leaves fecal specks|Control algae and correct overwatering.
424|Snails/slugs|@slug
425|Spider mites|@mite
426|Thrips|@thrips
427|Whiteflies|@whitefly`,
'NL|Nursery/Landscape|Pests|pest':`
218|Aphid|@aphid
219|Bagworm|bug:bagworm|Spindle-shaped silk bags covered with bits of foliage hanging from twigs, mostly on evergreens such as arborvitae and juniper.|Insect: a caterpillar that feeds from inside its bag|Hand-pick bags in winter; spray young larvae in early summer (Bt works on small larvae).
220|Borer|stem:borer|Holes in bark with sawdust-like frass or oozing sap; branches above die back.|Insect larvae tunneling under bark and in wood|Keep trees vigorous and unwounded; time protective sprays to adult emergence.
221|Leafhopper|@leafhopper
222|Leaf miner|@leafminer
223|Scale|@scale
224|Spider mite|@mite
225|Snail/slug|@slug
226|Tick|bug:tick|Small, flat, oval parasite that clings to skin and swells after feeding on blood; nymphs and adults have eight legs, larvae six.|Arachnid; a health pest of people and animals working in landscapes, able to carry disease|Wear repellent and light-colored clothing, check for ticks after outdoor work, keep grass short.
227|Whitefly|@whitefly
228|White grub|bug:grub|Cream-white, C-shaped larva with a tan head and six legs, found in soil under turf.|Insect: larva of scarab beetles such as Japanese beetle and June beetles; chews grass roots|Sample the root zone and treat only when counts are high; turf lifts like carpet where damage is severe.`,
'NL|Nursery/Landscape|Diseases|disease':`
229|Anthracnose|leaf:anthracnose|Irregular dark, dead blotches on leaves, often along veins, with twig dieback after cool, wet springs.|Fungal|Rake and remove fallen leaves, prune for air movement, grow resistant selections.
230|Apple scab|leaf:scab|Olive-green to brown velvety spots on leaves and fruit; leaves yellow and drop early on apple and crabapple.|Fungal (Venturia inaequalis)|Grow resistant cultivars, remove fallen leaves, apply fungicide from bud break.
231|Black spot|leaf:blackspot|Round black spots with fringed edges on rose leaves; the leaves yellow and fall.|Fungal (Diplocarpon rosae)|Water at the base, remove infected leaves, grow resistant roses, apply fungicide.
232|Botrytis|@botrytis
233|Canker|@canker
234|Cedar-apple rust|leaf:cedarrust|Brown galls on juniper or redcedar that sprout orange jelly-like horns in wet spring weather; yellow-orange spots on apple and crabapple leaves.|Fungal (Gymnosporangium juniperi-virginianae); needs both a juniper and an apple-family host|Grow resistant cultivars; separate the two hosts where practical.
235|Crown gall|stem:gall|Rough, rounded, tumor-like swellings at the base of the stem and on roots.|Bacterial (Agrobacterium tumefaciens), entering through wounds|Reject galled nursery stock, avoid wounding, disinfect tools.
236|Fire blight|stem:fireblight|Shoots and blossoms turn brown to black as if scorched, and shoot tips bend into a shepherd's crook; on pear, apple, crabapple and pyracantha.|Bacterial (Erwinia amylovora)|Prune well below the dead wood in dry weather, disinfect tools, avoid heavy nitrogen, grow resistant cultivars.
237|Powdery mildew|@powdery
238|Root rot|@rootrot`,
'NL|Nursery/Landscape|Weeds|weed':`
239|Annual bluegrass|grass:tuft:#e9efd8|Light green, low-growing grass with boat-shaped leaf tips and whitish seedheads, even in closely mown turf.|Poa annua
240|Broadleaf plantain|herb:rosette:broad:#8a8f5a:spike|Rosette of broad oval leaves with strong parallel veins and slender rat-tail seed spikes.|Plantago major
241|Buckhorn plantain|herb:rosette:narrow:#7a6a4a:knob|Rosette of narrow, ribbed, lance-shaped leaves; a short dense head tops a long leafless stalk.|Plantago lanceolata
242|Chickweed|herb:mat:small:#ffffff:star|Low mat with small opposite leaves and tiny white flowers whose five petals are so deeply notched they look like ten.|Stellaria media
243|Clovers|herb:mat:tri:#f3f0e6:ball|Leaves of three leaflets, often marked with a pale crescent, and round flower heads.|Trifolium spp.
244|Crabgrass|grass:finger:#8a6a8a::wide|Spreading summer annual grass with wide blades and a seedhead of several finger-like spikes.|Digitaria spp.
245|Dandelion|herb:rosette:toothed:#f0c531:puff|Rosette of deeply toothed leaves on a thick taproot; yellow flower heads become white puffballs.|Taraxacum officinale
246|Henbit|herb:upright:scallop:#b565a7:whorl|Square stems with rounded, scalloped leaves that clasp the upper stem, and pink-purple tubular flowers.|Lamium amplexicaule
247|Nutsedge|grass:sedge:#c9b24f|Glossy yellow-green, grass-like leaves in three ranks on a triangular stem; spreads by tubers.|Cyperus spp.
248|Oxalis|herb:mat:heart3:#f0d23c:five|Three heart-shaped leaflets like a shamrock, with small yellow five-petaled flowers and upright seed capsules.|Oxalis spp.
249|Purslane|herb:mat:paddle:#e8cf45:five|Mat of smooth, reddish, fleshy stems with thick paddle-shaped leaves.|Portulaca oleracea
250|Poison ivy|herb:vine:three:#e8e4c9:berry|Woody vine or shrub with alternate leaves of three leaflets, the middle one on a longer stalk; white berries.|Toxicodendron radicans|All parts carry urushiol oil, which causes a skin rash.`,
'NL|Nursery/Landscape|Physiological problems|disorder':`
251|Frost/freeze injury|@frost
252|Iron deficiency|@irondef
253|Leaf scorch (drought/winter burn)|leaf:scorch|Leaf edges and tips, or the tissue between veins, turn brown and dry; evergreens brown on the windward side in winter.|Abiotic: leaves lose water faster than roots can supply it|Water deeply in dry spells and before the ground freezes; mulch; shelter exposed evergreens.
254|Nitrogen deficiency|@ndef
255|Pot-bound roots|stem:potbound|Roots circle densely around the inside of the container, with little medium left visible.|Abiotic: the plant was held too long in its container|Shift up sooner; at planting, cut or tease apart circling roots.
256|String trimmer injury|stem:trimmer|Bark is torn or stripped away in a band at the base of the trunk.|Abiotic: mechanical wounding that can girdle the tree|Keep a mulched, grass-free ring around trunks.
257|2,4-D injury|leaf:herbicide|New leaves are narrow and strap-shaped with crowded, nearly parallel veins; leaves and stems twist and curl.|Abiotic: drift or misapplication of a growth-regulator herbicide|Spray in calm, cool conditions and keep herbicide equipment separate.`,
'NL|Nursery/Landscape|Beneficial insects|beneficial':`
258|Lacewing|@lacewing
259|Lady beetle|@ladybeetle
260|Paper wasp|bug:wasp|Slender wasp with a narrow waist and long dangling legs; builds an open, umbrella-shaped paper comb.|Beneficial predator|Adults feed caterpillars to their young.
261|Praying mantis|bug:mantis|Large, long-bodied insect with a triangular head and spined front legs folded as if in prayer.|Beneficial predator|An ambush predator that eats many kinds of insects.
262|Spider|bug:spider|Eight legs and two body regions, with no wings or antennae; many spin webs.|Beneficial predator (an arachnid, not an insect)|Spiders eat large numbers of insects.`,
'FO|Forestry|Equipment identification|tool':`
1|Abney level|meter:abney|Hand-held sighting tube with a bubble level and a scale.||Measures slope and, with distance, tree height.
2|Altimeter|meter:altimeter|Pistol-grip instrument with a trigger and a rotating scale for several baseline distances (Haga type), or a dial that reads elevation.||Reads elevation; forestry models such as the Haga altimeter measure tree height.
3|Angle gauge|meter:anglegauge|Small gauge with a fixed-width sight held a set distance from the eye.||Trees wider than the sight are counted to estimate basal area.
4|Ascender|gear:ascender|Device that grips a fixed rope.||Used to climb a vertical rope.
5|Axe|tool:axe|Wedge-shaped steel head on a long handle.||Chops and limbs wood.
6|Backpack fire pump|gear:backpackpump|Water tank worn on the back with a hand-operated pump.||Sprays water on small fires and hot spots.
7|Bark gauge|meter:barkgauge|Short steel probe with a sliding scale.||Pushed through the bark to the wood to measure bark thickness.
8|Bulldozer|machine:dozer|Large tractor, usually on continuous tracks, with a metal blade at the front for pushing soil and other material. In wildland fire work a dozer builds fireline and opens and maintains roads.||
9|Cant hook|tool:canthook|Stout handle with a hinged hook and a blunt, toothed tip.||Rolls and turns logs.
10|Carabiner|gear:carabiner|Metal loop with a spring-loaded gate.||Connects ropes and climbing gear.
11|Chainsaw|tool:chainsaw|Engine-driven saw with a cutting chain.||Fells, limbs and bucks trees.
12|Chainsaw chaps|gear:chaps|Leg coverings of cut-resistant fibers that buckle over the trousers.||The fibers jam a moving chain on contact.
13|Chipper|machine:chipper|Machine that reduces whole trees or limbs to chips and blows them out.||Makes chips at the landing.
14|Climbing harness|gear:harness|Saddle of webbing that supports a climber in a sitting position.||Connects the climber to the rope.
15|Clinometer|meter:clinometer|Pocket-sized metal case with a single peephole; you sight a tree with both eyes open and read percent or degrees off a floating scale.||Measures slope angle, and tree height from a known distance.
16|Cruising vest|gear:vest|Vest with many pockets.||Carries forestry equipment for field work.
17|Data recorder|meter:recorder|Rugged hand-held field computer with a keypad or screen.||Records inventory data in the field.
18|Densiometer|meter:densiometer|Small box holding a curved mirror etched with a grid.||Estimates how much of the sky the forest canopy covers.
19|Delimber|machine:delimber|Logging machine that removes branches from felled stems.||Removes limbs.
20|Diameter tape|meter:dtape|Tape graduated so that wrapping it around the trunk reads diameter directly.||Measures diameter at breast height (4.5 feet).
21|Dot grid|meter:dotgrid|Clear sheet printed with evenly spaced dots.||Laid over a map or aerial photo; dots are counted to estimate area.
22|Drip torch|tool:driptorch|Fuel canister with a looped spout and a wick at the tip.||Drips burning fuel to light prescribed burns and backfires.
23|Ear protection|gear:earmuff|Hearing protection, often built into a logging helmet with eye protection.||Protects hearing from saws and machinery.
24|Endloader|machine:loader|Wheeled machine with a bucket or forks on lift arms at the front.||Loads and moves logs and material at the landing.
25|Feller buncher|machine:feller|Machine with a cutting head that grips a standing tree, severs it and gathers several stems.||Cuts trees and lays them down in bunches.
26|Felling wedge|tool:wedge|Tapered plastic or metal wedge.||Driven into the back cut to keep the saw from pinching and to tip the tree.
27|Fiberglass measuring tape|meter:reeltape|Long flexible measuring tape.||Measures horizontal distances.
28|Fire rake|tool:firerake|Long handle with a row of triangular cutting teeth.||Rakes and cuts a fire line down to mineral soil.
29|Fire shelter|gear:shelter|Folded foil-like tent carried in a pouch.||A last-resort shield that reflects heat when a firefighter is trapped.
30|Fire weather kit|meter:weatherkit|Belt pouch holding a sling psychrometer, wind meter, compass and tables.||Measures temperature, relative humidity and wind on a fire.
31|Fire swatter|tool:swatter|Long handle with a wide flap of reinforced rubber.||Smothers flames in grass and light fuels.
32|First aid kit|gear:firstaid|Kit of bandages and supplies.||Treats injuries in the field; required at logging sites.
33|Flow/current meter|meter:flow|Instrument with a propeller linked to a counter.||Measures the velocity of water in a stream.
34|Foot ascender|gear:footascender|Compact toothed-cam device strapped to the foot that grips the rope to make rope ascents more efficient and less tiring; it is used together with another ascender and releases with a backward movement of the foot.||
35|Gas tank|tool:gascan|Portable container for chainsaw fuel. OSHA's logging rules require it to be metal or plastic, hold no more than 5 gallons, and be approved (DOT or a recognized testing laboratory).||
36|GPS receiver|meter:gps|Hand-held unit with a screen and antenna.||Uses satellite signals to fix position, navigate and map boundaries.
37|Hand compass|meter:compass|Pocket compass with a magnetic needle and a degree dial.||Finds direction and bearings.
38|Hand lens|meter:lens|Small pocket magnifier.||Shows fine detail on buds, leaves, insects and wood.
39|Harvester|machine:harvester|Machine that fells, delimbs and bucks a tree.||Processes trees into logs in cut-to-length logging.
40|Hip chain|meter:hipchain|Belt-mounted box that pays out thread through a counter.||Measures the distance walked.
41|Hypo-Hatchet|tool:hypohatchet|Hatchet connected by a tube to a container of herbicide.||Injects a measured dose into the tree with each strike.
42|Increment borer|tool:borer|T-handled hollow auger with a thin extractor.||Removes a pencil-thin core to count rings and measure growth.
43|Jacob staff|meter:jacobstaff|Single straight pole with a pointed foot and a mount on top.||Supports a compass or other instrument.
44|Log rule|meter:logrule|Table or formula, often printed on a stick, such as Doyle, Scribner or International 1/4-inch.||Estimates the board feet in a log from its diameter and length.
45|Logger's tape|meter:loggertape|Self-rewinding steel tape marked for distance on one side and diameter on the other.||Measures log length and tree diameter.
46|Lopper|tool:lopper|Long-handled pruning shears worked with two hands.||Cuts branches too thick for hand pruners.
47|Maul|tool:maul|Heavy, long-handled splitting tool: one side of the head is like a sledgehammer and the other is wedge-shaped like an axe. It splits wood along the grain, and its hardened end is used to drive metal splitting wedges.||
48|Peavy|tool:peavy|Stout handle with a hinged hook and a pointed steel spike at the tip.||Rolls and pries logs.
49|pH meter|meter:ph|Hand-held meter with a probe and a display.||Measures the acidity of soil or water.
50|Planimeter|meter:planimeter|Instrument with a tracing arm and a measuring wheel.||Traces a boundary on a map to measure its area.
51|Plant press|tool:press|Two wooden frames with blotting paper, pulled tight with straps.||Flattens and dries plant specimens.
52|Plastic flagging|floral:flagging|Roll of bright, non-adhesive plastic ribbon.||Marks boundaries, plot centers and trees.
53|Pole saw|tool:polesaw|Saw blade on a long pole.||Prunes high branches from the ground.
54|Pruning saw|tool:pruningsaw|Hand saw with a narrow, often curved blade.||Cuts limbs; many cut on the pull stroke.
55|Pulley|gear:pulley|Grooved wheel in a frame.||Used with a haul line to raise and lower loads.
56|Relaskop|meter:relaskop|Hand-held optical instrument that takes several tree measurements through one eyepiece.||Measures basal area, tree height and upper-stem diameter.
57|Safety glasses|gear:glasses|Impact-resistant glasses.||Protects eyes from chips and debris.
58|Safety hard hat|gear:hardhat|Rigid helmet.||Protects the head from falling or flying objects.
59|Scale stick|meter:scalestick|Flat graduated stick printed with a log rule; combination sticks add Biltmore and Merritt hypsometer scales.||Reads the board-foot volume of a log from its end diameter and length; combination sticks also estimate tree diameter and height.
60|Skidder|machine:skidder|Articulated four-wheel-drive machine with a grapple or winch cable at the rear.||Drags logs from the stump to the landing.
61|Staff compass|meter:staffcompass|Large compass mounted on a staff or tripod.||Runs accurate bearings for boundary and survey lines.
62|Stereoscope|meter:stereoscope|Pair of lenses on folding legs.||Views overlapping aerial photographs in three dimensions.
63|Stump grinder|machine:grinder|Machine with a rotating cutter wheel set with teeth.||Grinds stumps away.
64|Tally book|meter:tallybook|Book of tally sheets.||Keeps field records for timber cruising.
65|Tally meter|meter:tally|Hand-held counting device worked by a button.||Each click adds one to the count.
66|Timber tongs|tool:tongs|Two hinged, curved arms with pointed tips.||Grips a log so it can be lifted or dragged.
67|Tree caliper|meter:caliper|Graduated beam with one fixed and one sliding arm.||Measures trunk or log diameter directly.
68|Tree climbers|gear:spurs|Leg irons with a sharp spur (gaff) at the instep and straps.||Lets a climber ascend a trunk; the spurs wound the bark, so arborists use them only on removals.
69|Tree marking gun|tool:paintgun|Gun that sprays paint.||Marks boundary and sale trees.
70|Tree planting hoe or bar|tool:plantbar|Planting hoe (hoedad) or a dibble bar: a heavy steel blade on a handle.||Opens a slit in the soil for a seedling.
71|Wedge prism|meter:prism|Small wedge of glass that shifts the image of a tree trunk sideways.||Trees whose shifted image still overlaps the trunk are counted for basal area.
72|Yarder|machine:yarder|Machine with a tall tower, winches and cables.||Moves logs to the landing by cable.`,
'FO|Forestry|Tree disorders|disorder':`
1|Aphid|@aphid
2|Asian longhorned beetle|beetle:#1b1b1f:whitespots:#1b1b1f:long|Large glossy black beetle with white spots and very long black-and-white banded antennae; leaves round exit holes in maples and other hardwoods.|Insect: larvae tunnel deep in the wood|An invasive, regulated pest: report it; infested trees are removed and destroyed.
3|Black knot|stem:blackknot|Hard, rough, black elongated swellings on the twigs and branches of cherry and plum.|Fungal (Apiosporina morbosa)|Prune out knots well below the swelling during dormancy.
4|Butt or heart rot|tree:conk|Decayed, soft or hollow wood in the trunk, often marked by conks or mushrooms on the bark or at the base.|Wood-decay fungi, most entering through wounds|Avoid wounding trees during logging and fire.
5|Canker|@canker
6|Chemical damage|leaf:herbicide|Twisted, cupped, spotted or scorched foliage appearing soon after a chemical was applied nearby.|Abiotic: herbicide drift or misapplied chemicals|Follow labels, avoid drift and protect non-target trees.
7|Cicada|bug:cicada|Stout insect with large clear wings and bulging eyes; the female slits twigs to lay eggs, so twig tips brown and hang ("flagging").|Insect: egg-laying wounds on twigs; nymphs suck sap from roots|Established trees outgrow the injury; net small trees in emergence years.
8|Climatic injury (snow, wind, frost, drought, hail)|tree:broken|Broken tops and limbs, bent stems or uprooted trees after severe weather.|Abiotic: weather|Salvage damaged timber promptly.
9|Damping off|@dampoff
10|Douglas-fir beetle|beetle:#4a2f22:gallery:#2a1b14|Reddish-brown boring dust in bark crevices of Douglas-fir and straight egg galleries under the bark; the crown fades to red.|Insect: bark beetle (Dendroctonus pseudotsugae)|Remove windthrown and fire-damaged trees that breed beetles; thin dense stands.
11|Dutch elm disease|tree:flagging|Leaves on one branch wilt, yellow and brown in summer; brown streaks show in the sapwood under the bark.|Fungal (Ophiostoma), spread by elm bark beetles and through root grafts|Remove infected elms promptly, break root grafts, plant resistant elms.
12|Eastern larch beetle|beetle:#3a2a22:gallery:#241812|Bark beetle of tamarack (eastern larch): resin flow and boring dust on the trunk, with needles yellowing in summer.|Insect: bark beetle (Dendroctonus simplex)|Salvage infested and stressed trees.
13|Emerald ash borer|beetle:#1f9d55:plain:#167a40:slim|Slender metallic-green beetle; ash trees show D-shaped exit holes, S-shaped galleries under the bark and thinning crowns.|Insect: larvae feed under the bark and girdle the tree|Do not move firewood; protect valuable ash with systemic insecticide.
14|Fir engraver beetle|beetle:#2a211c:gallery:#15100d:cross|Bark beetle of true firs whose egg gallery runs across the grain and scores the wood.|Insect: bark beetle (Scolytus ventralis)|Keep stands vigorous; healthy firs resist attack.
15|Fir tussock moth|larva:#6b6258:tufts|Hairy caterpillar with dense tufts on its back and long dark hair "pencils"; strips needles from Douglas-fir and true firs, starting with the new growth.|Insect: Douglas-fir tussock moth caterpillar|Outbreaks usually collapse from a natural virus; high-value stands may be sprayed.
16|Fire damage|tree:fire|Charred bark and scorched crown; basal wounds later heal into triangular scars ("cat faces").|Abiotic: fire|Use prescribed fire carefully; scars are entry points for decay.
17|Hemlock woolly adelgid|bug:adelgid|Small white woolly tufts at the base of the needles on the underside of hemlock twigs.|Insect with piercing-sucking mouthparts; invasive|Systemic insecticides on valued trees; predatory beetles are released as biological control.
18|Ips engraver beetle|beetle:#3b2a1e:gallery:#20150e:y|Bark beetle of pines and spruces with Y- or H-shaped galleries; the rear of the wing covers is scooped out and edged with spines.|Insect: bark beetle (Ips)|Avoid leaving fresh slash and stressed trees; thin stands in the cooler months.
19|Lightning damage|tree:lightning|A long strip of bark and wood blown off the trunk, often in a spiral from top to base.|Abiotic: lightning|Remove hazard trees; struck pines often attract bark beetles.
20|Mechanical damage|stem:wound|Bark scraped or torn from the trunk or roots by equipment.|Abiotic: wounding during logging, mowing or construction|Plan skid trails and train operators; wounds admit decay.
21|Mistletoe|tree:mistletoe|Clumps of green shoots growing from a branch (leafy mistletoe), or swollen branches with dense witches' brooms on conifers (dwarf mistletoe).|Parasitic flowering plant that takes water and nutrients from its host|Prune out infected branches; remove infected overstory trees.
22|Mountain pine beetle|beetle:#1c1a19:gallery:#0f0e0d|Popcorn-like pitch tubes on the trunks of lodgepole, ponderosa and other pines, with blue-stained sapwood.|Insect: bark beetle (Dendroctonus ponderosae)|Thin dense stands; remove infested trees before the beetles emerge.
23|Needle cast|leaf:needlecast|Older, inner needles of a conifer spot, turn brown and drop early, leaving thin branches.|Fungal|Improve air movement and avoid planting susceptible species off-site.
24|Nematode|bug:nematode|Microscopic roundworms; pinewood nematode makes a pine wilt and die suddenly with its brown needles still attached.|Nematode; pinewood nematode is carried by pine sawyer beetles|Remove and destroy dead pines before the beetles emerge.
25|Rust|tree:rust|Swollen galls or cankers on pine stems that release orange-yellow spores, as in fusiform rust and white pine blister rust.|Fungal; needs an alternate host such as oaks or currants and gooseberries|Plant resistant stock and prune infected branches.
26|Sawfly|larva:#7d9a5a:rows|Caterpillar-like larvae feeding in groups on needles or leaves; they rear up together when disturbed.|Insect: larvae of a relative of wasps|Hand-pick or prune off colonies on small trees; treat if needed.
27|Scale|@scale
28|Spongy moth|larva:#55504a:bluered|Hairy caterpillar with five pairs of blue dots followed by six pairs of red dots; tan, felt-like egg masses on bark.|Insect (Lymantria dispar), formerly called gypsy moth; defoliates oaks and other hardwoods|Destroy egg masses, band trunks, spray Bt on young larvae.
29|Spruce beetle|beetle:#3a2418:gallery:#1e120b|Reddish-brown boring dust on the bark and around the base of large spruce; needles fade and drop.|Insect: bark beetle (Dendroctonus rufipennis)|Remove windthrow and infested trees.
30|Spruce budworm|larva:#7a5a3a:dots|Brown caterpillar with pale spots that webs and eats the new shoots of fir and spruce; damaged tips turn reddish-brown.|Insect: caterpillar feeding on buds and new needles|Monitor stands during outbreaks; management decisions depend on stand value and defoliation.
31|Sudden oak death|tree:bleeding|Dark, sap-bleeding cankers on the trunks of oaks and tanoak; leaf spots on other hosts such as bay laurel and rhododendron.|Water mold (Phytophthora ramorum)|Quarantines limit the movement of host plants; remove infected hosts.
32|Sunscald|tree:sunscald|Bark on the sun-exposed southwest side of a thin-barked trunk dies, cracks and peels.|Abiotic: bark warmed by sun and then frozen, or suddenly exposed after thinning|Leave shading trees and wrap or shade young trunks.
33|Tent caterpillar|larva:#3a2f25:tent|Silk tents in the branch forks of cherry and other trees in spring, filled with hairy caterpillars.|Insect: caterpillars that leave the tent to feed on leaves|Remove tents and egg bands by hand; healthy trees leaf out again.
34|Western pine beetle|beetle:#33241b:gallery:#1b130e:wind|Winding, crisscrossing galleries under the bark of ponderosa pine; woodpeckers flake off the outer bark.|Insect: bark beetle (Dendroctonus brevicomis)|Thin stands and remove infested trees.
35|Wetwood or slime flux|tree:slime|Dark, wet streaks of sour-smelling sap seeping down the bark from wounds and branch crotches.|Bacterial infection of the inner wood|No cure; keep the tree vigorous and avoid wounding.
36|Wildlife/livestock damage|tree:browse|Browsed shoots, bark rubbed off by antlers, stems gnawed or girdled, or roots trampled.|Animals such as deer, rodents, rabbits, beavers and livestock|Fence or tube seedlings.`,
'FO|Forestry|Forest products: species|wood':`
1|Alder (Alnus sp.)|wood:#c99a6b:fine|Light tan to reddish-brown hardwood with a fine, even grain and little figure.||Furniture, cabinets and millwork.
2|Ash (Fraxinus sp.)|wood:#dcc8a0:ring|Pale, straight-grained hardwood with bold open-pored growth rings; hard and shock-resistant.||Tool handles, sports equipment and furniture.
3|Aspen/cottonwood (Populus spp.)|wood:#e8e1cf:fuzzy|Pale, soft, light hardwood with a faint grain.||Pulp, pallets, boxes and oriented strand board.
4|Baldcypress (Taxodium distichum)|wood:#c2a26b:pecky|Yellowish-brown softwood with decay-resistant heartwood, sometimes riddled with "pecky" pockets.||Siding, outdoor structures and paneling.
5|Basswood (Tilia americana)|wood:#efe6cf:plain|Creamy white, soft and light hardwood with a fine, even texture.||Carving, boxes and window blinds.
6|Beech, American (Fagus grandifolia)|wood:#d8b890:fleck|Pale pinkish-tan, hard, heavy wood covered with tiny dark ray flecks.||Flooring, furniture and tool handles.
7|Birch (Betula sp.)|wood:#e3cfa8:fine|Light-colored, fine and even-grained hardwood.||Plywood, veneer, cabinets and furniture.
8|Cherry, black (Prunus serotina)|wood:#a65a3a:fine|Reddish-brown hardwood with a fine, smooth grain that darkens with age.||Fine furniture, cabinets and veneer.
9|Elm (Ulmus sp.)|wood:#b8946a:wavy|Light brown hardwood with interlocked grain that resists splitting, and wavy bands in each growth ring.||Furniture and crates.
10|Fir, balsam (Abies balsamea)|wood:#eadfc4:soft|Pale, soft, light softwood.||Pulpwood and light framing lumber.
11|Fir, Douglas (Pseudotsuga menziesii)|wood:#d19a66:bold|Reddish-tan softwood with strong contrast between the pale and dark bands of each ring.||Structural lumber, plywood and beams.
12|Hackberry (Celtis occidentalis)|wood:#d6c9a3:wavy|Pale yellowish-gray hardwood with an elm-like grain.||Furniture, boxes and crates.
13|Hemlock (Tsuga sp.)|wood:#e2cfae:soft|Pale, light, non-resinous softwood.||Framing lumber, pulp and paper.
14|Hickory/pecan (Carya spp.)|wood:#c49a6c:ringdark|Very hard, heavy and tough hardwood, pale sapwood with tan to reddish-brown heartwood.||Tool handles, flooring and smoking wood.
15|Larch (Larix sp.)|wood:#bb7d4a:bold|Yellowish- to reddish-brown softwood with distinct growth rings; moderately heavy and strong.||Posts, poles and structural lumber.
16|Maple (Acer sp.)|wood:#ecdcb8:plain|Pale cream hardwood with a fine, tight grain; sugar maple is hard and heavy.||Flooring, cabinets, cutting boards and furniture.
17|Oak, red|wood:#c98f6a:ray|Reddish-tinted hardwood with large open pores and short ray flecks.||Flooring, furniture and cabinets.
18|Oak, white|wood:#bfa06a:raylong|Tan-brown hardwood whose pores are plugged, so the wood holds liquid; long ray flecks.||Barrels, flooring, furniture and boat building.
19|Pine, white|wood:#eedfb5:softknot|Soft, light, creamy softwood with an even texture and faint rings.||Trim, millwork, paneling and patterns.
20|Pine, red|wood:#e0b77c:knot|Pale softwood with reddish-tinted heartwood; moderately strong.||Poles, posts and treated lumber.
21|Pine, southern yellow|wood:#e0aa4e:bold|Heavy, strong, yellowish softwood with bold dark bands in each ring.||Framing, treated decking and poles.
22|Pine, western yellow (ponderosa or lodgepole)|wood:#e8cf9a:softknot|Light, soft, yellowish softwood.||Millwork, doors, windows, studs and posts.
23|Poplar, yellow (Liriodendron tulipifera)|wood:#cfd0a0:green|Light, soft hardwood with pale sapwood and greenish heartwood.||Interior molding, furniture frames and plywood.
24|Redcedar, eastern (Juniperus virginiana)|wood:#a5485a:streak|Purplish-red heartwood streaked with white sapwood, knotty and strongly aromatic.||Closet linings, chests and fence posts.
25|Redcedar, western (Thuja plicata)|wood:#a8643c:straight|Reddish-brown, very light, straight-grained softwood that is aromatic and resists decay.||Shingles, siding, decking and fencing.
26|Sassafras (Sassafras albidum)|wood:#b89a72:ring|Light grayish-brown hardwood with an ash-like grain and a spicy scent.||Fence posts, furniture and boat parts.
27|Spruce (Picea sp.)|wood:#f0e4c4:straight|Pale, light, straight-grained softwood that is strong for its weight.||Framing lumber, pulp and musical instrument soundboards.
28|Sweetgum (Liquidambar styraciflua)|wood:#a8705a:plain|Hardwood with reddish-brown heartwood and interlocked grain.||Veneer, plywood, furniture parts and pulp.
29|Sycamore (Platanus sp.)|wood:#dbb98e:lace|Pale hardwood with interlocked grain; quartersawn boards show a lacy ray-fleck pattern.||Butcher blocks and veneer.
30|Walnut, black (Juglans nigra)|wood:#5a3b28:fine|Dark chocolate-brown heartwood with pale sapwood.||Fine furniture, gunstocks and veneer.
31|Willow, black (Salix nigra)|wood:#cdb598:plain|Very light, soft hardwood with grayish- to light reddish-brown heartwood.||Boxes, crates and furniture.`,
'FO|Forestry|Forest products: engineered and processed|product':`
32|Chips, shavings or mulch|prod:chips|Loose small pieces of wood.||Used for pulp, panels and fuel.
33|Corrugated paper packaging|prod:corrugated|Paperboard with a wavy fluted layer glued between flat liners.||Shipping boxes.
34|Crosstie|prod:crosstie|Heavy rectangular timber, usually preservative-treated.||Supports railroad rails.
35|Finger joint material|prod:fingerjoint|Short pieces of wood joined end to end with interlocking, glued, finger-shaped cuts.||Makes long, straight stock from short pieces.
36|Glued laminated timber|prod:glulam|Layers of dimension lumber glued face to face with the grain running the same way.||Large beams, arches and columns (glulam).
37|Laminated veneer lumber|prod:lvl|Structural lumber made of thin veneers glued together.||Beams and headers (LVL).
38|Medium density fiberboard|prod:mdf|Smooth, uniform panel pressed from fine wood fibers and resin, with no visible grain.||Furniture, molding and interior trim (MDF).
39|Molding and millwork|prod:molding|Wood machined to a shaped profile.||Trim, sashes, doors and other millwork.
40|Oriented strand board|prod:osb|Panel of large, thin wood strands arranged in cross-oriented layers and bonded with resin.||Wall and roof sheathing and subfloors (OSB).
41|Paperboard packaging|prod:paperboard|Strong, lightweight packaging material made from wood pulp or recycled paper pulp, thicker than regular paper but not as heavy as cardboard. Used for cereal, pasta and medicine boxes.||
42|Particle board|prod:particle|Panel pressed from small wood particles and resin; coarser than fiberboard.||Furniture cores, shelving and underlayment.
43|Pellets|prod:pellets|Compressed sawdust, shavings and bark.||Fuel.
44|Pole or piling|prod:pole|Long, round, peeled and preservative-treated timber.||Poles and piles.
45|Primed boards|prod:primed|Boards coated with primer.||
46|Plywood|prod:plywood|Panel made of an odd number of veneer layers glued with the grain of each at right angles to the next.||Sheathing, cabinets and concrete forms.
47|Tongue and groove|prod:tg|Boards milled with a projecting tongue on one edge and a matching groove on the other.||Boards that lock edge to edge.
48|Treated dimensional lumber|prod:treated|Lumber pressure-treated with preservative, sometimes with rows of small incisions.||Decks, sill plates and other outdoor or ground-contact uses.
49|Untreated dimensional lumber|prod:lumber|Sawn and surfaced lumber in standard sizes such as 2x4, with no preservative.||Framing.
50|Veneer|prod:veneer|Very thin sheet of wood sliced or peeled from a log.||Faces of plywood and furniture.`,
'AG|Agronomy|Weeds|weed':`
101|Amaranth, Palmer|herb:upright:diamond:#7c9a4d:longspike|Smooth, hairless pigweed whose leaf stalks are as long as or longer than the blades, with very long seedhead spikes.|Amaranthus palmeri
102|Barnyardgrass|grass:coarse:#7b5a6e::purplebase|Coarse summer grass with flattened stems, often purple at the base, and no ligule where the blade meets the sheath.|Echinochloa crus-galli
103|Bindweed, field|herb:vine:arrow:#f4e9ee:funnel|Twining perennial vine with arrowhead-shaped leaves and white to pink funnel-shaped flowers.|Convolvulus arvensis
104|Brome, downy|grass:droop:#a8707a::hairy|Softly hairy winter annual grass with drooping, one-sided seedheads bearing long awns; also called cheatgrass.|Bromus tectorum
105|Buckwheat, wild|herb:vine:heart:#cfd8b0:tiny|Twining annual vine with heart- to arrow-shaped leaves, a papery sheath at each node and tiny greenish flowers.|Fallopia convolvulus
106|Carrot, wild|herb:upright:ferny:#ffffff:umbel|Finely divided, ferny leaves and a flat white flower cluster that curls into a "bird's nest" as seed sets; Queen Anne's lace.|Daucus carota
107|Cheat|grass:droop:#d9c98a:plump|Winter annual brome of grain fields with an open, drooping seedhead and awns shorter than those of downy brome.|Bromus secalinus
108|Chickweed, common|herb:mat:small:#ffffff:star|Low mat with small opposite leaves and tiny white flowers whose five petals are deeply notched.|Stellaria media
109|Cocklebur, common|herb:upright:rough:#8a7a3a:bur|Rough, sandpapery leaves on purple-spotted stems, with oval burs covered in hooked prickles.|Xanthium strumarium
110|Crabgrass, large|grass:finger:#8a6a8a::wide hairy|Hairy summer annual grass that roots at the nodes and bears a seedhead of finger-like spikes.|Digitaria sanguinalis
111|Crownvetch, trailing|herb:mat:pinnate:#e7a9c9:crown|Trailing perennial legume with many small paired leaflets and pink-and-white flowers in crown-like clusters.|Securigera varia
112|Dandelion|herb:rosette:toothed:#f0c531:puff|Rosette of deeply toothed leaves on a taproot; yellow heads become white puffballs.|Taraxacum officinale
113|Dock, curly|herb:rosette:wavy:#8b4a2c:tallseed|Long leaves with wavy, crisped edges on a thick taproot, and a tall rusty-brown seed stalk.|Rumex crispus
114|Dodder|herb:vine:none:#e9a53a:thread|Leafless, yellow-orange, thread-like stems twining over other plants; a parasite.|Cuscuta spp.
115|Foxtail, giant|grass:foxtail:#9db35f:nod:hairy|Large, nodding, bristly seedhead; the upper leaf surface is covered with short hairs.|Setaria faberi
116|Foxtail, green|grass:foxtail:#86b04a|Soft green, bristly, bottlebrush seedhead held nearly upright; leaves are hairless.|Setaria viridis
117|Foxtail, yellow|grass:foxtail:#d9b23a::yellowhair|Upright seedhead with yellow bristles; long wispy hairs sit on the leaf near its base.|Setaria pumila
118|Goatgrass, jointed|grass:joint:#b9a56a|Winter annual grass resembling wheat, with a narrow cylindrical spike that breaks apart into joints.|Aegilops cylindrica
119|Groundcherry|herb:upright:broad:#e9d25a:lantern|Yellow bell-shaped flowers followed by a berry enclosed in a papery lantern-like husk.|Physalis spp.
120|Groundsel, cressleaf|herb:upright:lobed:#f2cf2e:daisy|Winter annual with a hollow, succulent stem, deeply lobed leaves and clusters of yellow daisy-like flowers; butterweed.|Packera glabella
121|Hairy galinsoga|herb:upright:toothedpair:#ffffff:tinydaisy|Hairy plant with opposite, toothed leaves and tiny flower heads of five small white rays around a yellow center.|Galinsoga quadriradiata
122|Hemlock, poison|herb:upright:ferny:#ffffff:umbelspot|Tall biennial with smooth, hollow, purple-spotted stems, ferny leaves and white umbrella-shaped flower clusters.|Conium maculatum|All parts are highly poisonous.
123|Horsenettle|herb:upright:spiny:#e7e0f5:starberry|Perennial with spines on stems and leaf midribs, white to violet star-shaped flowers and yellow berries.|Solanum carolinense
124|Horseweed (marestail)|herb:upright:crowded:#f3f1e4:tinyheads|Single erect stem crowded with many narrow leaves, branching at the top into many tiny white flower heads.|Conyza canadensis|Also known as Erigeron canadensis.
125|Jimsonweed|herb:upright:coarse:#efe6f7:trumpet|Foul-smelling plant with large, coarsely toothed leaves, white to purple trumpet flowers and a spiny seed capsule.|Datura stramonium|Poisonous.
126|Johnsongrass|grass:panicle:#7b4a5e:tall:midrib rhizome wide|Tall perennial grass with thick scaly rhizomes, a prominent white midrib and an open purplish seedhead.|Sorghum halepense
127|Knapweed, Russian|herb:upright:narrowgray:#c07ab8:thistle|Creeping-rooted perennial with pink-purple thistle-like heads whose bracts have papery tips and no spines.|Rhaponticum repens
128|Knotweed, prostrate|herb:mat:tinyblue:#e9e3d2:tiny|Tough, wiry mat of small blue-green leaves with a papery sheath at each node; common on compacted soil.|Polygonum aviculare
129|Kochia|herb:bush:narrow:#b5523c:none|Bushy annual with narrow hairy leaves that often turns red in autumn and breaks off as a tumbleweed.|Bassia scoparia|Formerly Kochia scoparia.
130|Kudzu|herb:vine:three:#8a4aa0:cluster|Fast-growing perennial vine with hairy stems, large leaves of three leaflets and hanging purple flower clusters.|Pueraria montana var. lobata
131|Lambsquarters, common|herb:upright:goosefoot:#dfe6dc:mealy|Triangular to egg-shaped, toothed leaves with a white mealy coating, heaviest on the new growth.|Chenopodium album
132|Lettuce, prickly|herb:upright:clasp:#e9d86a:tinyheads|Milky sap, leaves that twist to stand on edge, and a row of prickles along the underside of the midrib.|Lactuca serriola
133|Mallow, common|herb:mat:round:#f2e6f0:five|Round, crinkled, shallowly lobed leaves on long stalks; the fruit looks like a tiny wheel of cheese.|Malva neglecta
134|Milkweed, common|herb:upright:pairbroad:#c98aa8:pod|Broad opposite leaves, milky sap, ball-shaped clusters of pink-purple flowers and warty pods of silky-tufted seeds.|Asclepias syriaca
135|Morning glory|herb:vine:heart:#6a7fd0:funnel|Twining annual vine with heart-shaped or three-lobed leaves and funnel-shaped flowers.|Ipomoea spp.
136|Mustard, wild|herb:upright:lobed:#f2d21f:four|Bristly lower leaves with deep lobes, yellow four-petaled flowers and slender beaked seedpods.|Sinapis arvensis
137|Nightshade, black|herb:upright:broad:#ffffff:blackberry|Oval leaves, small white star-shaped flowers and clusters of berries that turn from green to black.|Solanum nigrum
138|Nightshade, silverleaf|herb:upright:silver:#8f6ad0:starberry|Silvery-white, wavy-edged leaves, purple star-shaped flowers and yellow berries; often prickly.|Solanum elaeagnifolium
139|Nutsedge|grass:sedge:#c9b24f|Glossy yellow-green leaves in three ranks on a triangular stem; spreads by tubers (nutlets).|Cyperus spp.
140|Oat, wild|grass:oat:#c9b98a:dark|Looks like cultivated oat, with an open drooping seedhead and dark, hairy seeds bearing a bent, twisted awn.|Avena fatua
141|Onion/garlic, wild|grass:onion:#b8c8a0|Slender, waxy leaves with an onion or garlic odor growing from underground bulbs.|Allium spp.
142|Pennycress, field|herb:upright:clasp:#ffffff:penny|Flat, round, notched seedpods like small coins; crushed plants smell of garlic.|Thlaspi arvense
143|Pigweed, redroot|herb:upright:diamond:#7c9a4d:stubby|Hairy upper stem, a pink to red taproot and short, thick, bristly seedhead spikes.|Amaranthus retroflexus
144|Plantain, broadleaf|herb:rosette:broad:#8a8f5a:spike|Rosette of broad oval leaves with strong parallel veins and slender rat-tail seed spikes.|Plantago major
145|Plantain, buckhorn|herb:rosette:narrow:#7a6a4a:knob|Rosette of narrow, ribbed, lance-shaped leaves; a short dense head tops a long leafless stalk.|Plantago lanceolata
146|Puncturevine|herb:mat:pinnate:#f0d23c:goathead|Prostrate mat with small paired leaflets, yellow flowers and hard burs armed with sharp spines (goatheads).|Tribulus terrestris
147|Purslane, common|herb:mat:paddle:#e8cf45:five|Mat of smooth, reddish, fleshy stems with thick paddle-shaped leaves.|Portulaca oleracea
148|Quackgrass|grass:spike:#8fae6a::rhizome auricle|Perennial grass spreading by sharp-tipped rhizomes, with clasping auricles and a slender spike with two rows of seeds.|Elymus repens
149|Ragweed, common|herb:upright:ferny:#a8b85a:greenspike|Hairy plant with finely divided, ferny leaves and slender spikes of small green flowers that shed allergenic pollen.|Ambrosia artemisiifolia
150|Ragweed, giant|herb:upright:threelobe:#a8b85a:greenspike|Very tall annual with large, rough, opposite leaves cut into three (sometimes five) lobes.|Ambrosia trifida
151|Sandbur, field|grass:bur:#c9b56a|Grass whose seedhead is a row of sharp, spiny burs.|Cenchrus spinifex
152|Shepherd's-purse|herb:rosette:lobed:#ffffff:heartpod|Rosette of lobed leaves and a thin stalk lined with flat, heart-shaped to triangular seedpods.|Capsella bursa-pastoris
153|Sicklepod|herb:upright:pairs3:#f0cf2e:sickle|Legume with leaves of about three pairs of rounded leaflets, widest near the tip, and long, curved, sickle-shaped pods.|Senna obtusifolia
154|Smartweed|herb:upright:lance:#e58aa8:pinkspike|Swollen nodes wrapped in a papery sheath, lance-shaped leaves often marked with a dark blotch, and pink flower spikes.|Persicaria spp.
155|Sowthistle|herb:upright:prickly:#f2cf2e:dandelion|Milky sap, prickly-edged leaves that clasp the stem and yellow dandelion-like flower heads.|Sonchus spp.
156|Spurge, leafy|herb:upright:narrow:#c9d64a:bracts|Deep-rooted perennial with milky sap, narrow leaves and paired yellow-green bracts beneath the flowers.|Euphorbia esula
157|Spurge, prostrate|herb:mat:tinyspot:#d9d2c0:tiny|Flat mat of branching stems with milky sap and tiny, opposite, rounded leaves that lack the central maroon spot of spotted spurge.|Euphorbia prostrata
158|Sunflower, common|herb:upright:coarse:#f2b91f:sunflower|Rough, hairy plant with large heart-shaped leaves and yellow-rayed heads with dark centers.|Helianthus annuus
159|Tansymustard, pinnate|herb:upright:ferny:#eee07a:four|Finely dissected, lacy gray-green leaves, tiny yellow (sometimes whitish) flowers and short pods slightly wider at the tip, like a club.|Descurainia pinnata
160|Thistle, bull|herb:upright:spiny:#b04aa0:bigthistle|Biennial with spiny-winged stems, prickly leaves and large purple heads above spine-tipped bracts.|Cirsium vulgare
161|Thistle, Canada|herb:upright:spinysmall:#b98ad0:smallthistle|Perennial that spreads by creeping roots into patches, with small lavender heads and spineless bracts.|Cirsium arvense
162|Thistle, Russian|herb:bush:spine:#c9b9a0:none|Bushy, red-striped plant whose leaves become short and spine-tipped; breaks off as a tumbleweed.|Salsola tragus
163|Velvetleaf|herb:upright:heartbig:#f0b53a:cupcapsule|Large, heart-shaped, velvety leaves, yellow-orange flowers and a cup-shaped seed capsule ringed with beaks.|Abutilon theophrasti
164|Waterhemp|herb:upright:lance:#7c9a4d:slimspike|Hairless, glossy pigweed with long, narrow leaves and slender seedhead spikes.|Amaranthus tuberculatus`,
'AG|Agronomy|Crops|crop':`
201|Alfalfa|herb:upright:tri:#7a5ac0:cluster|Perennial forage legume with three narrow leaflets toothed at the tip, purple flower clusters and coiled pods.|Medicago sativa
202|Barley|grass:awned:#d9c06a::auricle|Cereal grain whose head carries very long awns; long clasping auricles wrap the stem.|Hordeum vulgare
203|Bermudagrass|grass:finger:#8fa86a:low:stolon|Low, creeping warm-season grass spreading by stolons and rhizomes, with a seedhead of three to seven fingers.|Cynodon dactylon
204|Black bean|seed:bean:#1c1a1e|Small, shiny black dry bean.|Phaseolus vulgaris|
205|Broccoli|veg:broccoli|Thick stalk branching into a large, dark green flower head.|Brassica oleracea var. italica|
206|Buckwheat|herb:upright:heart:#ffffff:cluster|Broadleaf grain crop with heart-shaped leaves, white flowers and dark, three-sided seeds.|Fagopyrum sagittatum|Accepted name today: Fagopyrum esculentum.
207|Cabbage|veg:cabbage|Smooth leaves wrapped into a dense, firm head.|Brassica oleracea|
208|Canola|herb:upright:bluewaxy:#f2d21f:pods|Oilseed crop with waxy blue-green leaves, bright yellow four-petaled flowers and slender pods of small round black seeds.|Brassica napus
209|Cantaloupe|veg:cantaloupe|Melon with a strongly netted rind and orange flesh.|Cucumis melo var. cantalupensis|
210|Carrot|veg:carrot|Tapered taproot, typically orange.|Daucus carota var. sativus|
211|Cauliflower|veg:cauliflower|Dense, usually white head of undeveloped flower buds, called the curd.|Brassica oleracea var. botrytis|
212|Cereal rye|grass:awned:#8fa8a0:slim|Tall cereal with blue-green leaves and a long, slender head.|Secale cereale|
213|Chickpea|seed:chickpea:#e2c79a|Rounded, cream-colored seed with a pointed beak; also called garbanzo bean.|Cicer arietinum
214|Chili pepper|veg:chili|Hot pepper: cultivars of Capsicum annuum (nightshade family) grown for their pungent fruits; capsaicin gives the heat.|Capsicum annuum|
215|Corn|grass:corn:#d9b84a|Tall leafy stalk with a tassel at the top and ears on the stalk.|Zea mays|
216|Cotton|veg:cotton|Plant whose seeds are wrapped in white fiber inside a boll.|Gossypium hirsutum|
217|Cranberry|veg:cranberry|Low, trailing vine with tart red berries.|Vaccinium macrocarpon|
218|Cucumber|veg:cucumber|Creeping vine with thin, spiraling tendrils and long, cylindrical fruits.|Cucumis sativus|
219|Dent corn|seed:kernel:#e3b23c:dent|Corn kernel with a dimple in its crown.|Zea mays var. indentata
220|Dry bean|herb:upright:tri:#f3ead8:pods|Bush or climbing plant whose pods are harvested when mature and dry.|Phaseolus vulgaris|
221|Durum wheat|seed:grain:#d9a441:long|Hard, glassy wheat kernel; the wheat used for pasta.|Triticum durum|Also treated as Triticum turgidum subsp. durum.
222|Flax|herb:upright:narrow:#6a9ae0:five|Slender stems with narrow leaves, sky-blue five-petaled flowers and round capsules of flat, glossy brown seeds.|Linum usitatissimum
223|Hops|veg:hops|Climbing plant with deeply lobed leaves and green cones.|Humulus lupulus|
224|Kentucky bluegrass|grass:panicle:#9ab07a:low|Fine-leaved, sod-forming grass with boat-shaped leaf tips and an open seedhead.|Poa pratensis|
225|Lentil|seed:lens:#a8875a|Small, flat, lens-shaped seed.|Lens culinaris
226|Lettuce|veg:lettuce|Leafy plant with milky sap.|Lactuca sativa|
227|Lima bean|seed:bean:#efe9d8:flat|Large pale green to cream seed.|Phaseolus lunatus|
228|Oat|grass:oat:#d9c98a|Cereal with a loose, open panicle of spikelets.|Avena sativa|
229|Onion|veg:onion|Hollow, tubular leaves rising from a bulb.|Allium cepa|
230|Orchardgrass|grass:clump:#a8b07a|Cool-season bunchgrass with shoots flattened at the base.|Dactylis glomerata|
231|Pea|herb:vine:pairs:#ffffff:pods|Vine with tendrils, large leaf-like stipules and pods.|Pisum sativum|
232|Peanut|veg:peanut|Low legume with four leaflets and yellow flowers; its pegs grow down into the soil, where the pods form.|Arachis hypogaea
233|Pinto bean|seed:bean:#d9b99a:speckle|Mottled variety of the common bean (Phaseolus vulgaris), grown for food and stock feed; 'pinto' means painted or spotted.|Phaseolus vulgaris|
234|Popcorn|seed:kernel:#e3a52c:small|Corn kernel with a hard, starchy shell.|Zea mays var. everta|
235|Potato|veg:potato|Plant grown for the tubers on its underground stems.|Solanum tuberosum|
236|Red bean|seed:bean:#8a2a2a|Small, dark red dry bean.|Phaseolus vulgaris|
237|Red clover|herb:upright:tri:#c0508a:ball|Hairy legume with three leaflets, each marked with a pale V, and rounded rose-pink flower heads.|Trifolium pratense
238|Red wheat|seed:grain:#a8643c|Wheat classes with red bran. Hard red winter and hard red spring kernels are reddish-brown and bullet shaped; soft red winter kernels are tan and barrel shaped. White wheat kernels are light tan.|Triticum aestivum|
239|Rice|grass:droop:#e3b23c:rice:water|Grass of flooded fields that bears its grain in a panicle.|Oryza sativa|
240|Safflower|herb:upright:spiny:#f08a2a:bigthistle|Thistle-like oilseed crop with spiny leaves and yellow to orange flower heads.|Carthamus tinctorius|
241|Sorghum|grass:head:#a8552f|Grass topped with a head (panicle) of grain.|Sorghum bicolor|
242|Soybean|herb:upright:tri:#c9b98a:hairypod|Bushy legume with leaves of three leaflets and hairy pods holding two to four round seeds.|Glycine max
243|Spinach|veg:spinach|Leafy green plant of the amaranth family grown for its edible leaves, which form a dense rosette at the base of the plant.|Spinacia oleracea|
244|Squash|veg:squash|Plant with yellow flowers and fleshy fruits.|Cucurbita pepo|
245|Strawberry|veg:strawberry|Low plant whose red fruit is dotted with seed-like achenes.|Fragaria|The handbook prints “Fragaria L.”; the garden strawberry is Fragaria × ananassa.
246|Sudangrass|seed:grain:#b9844a:hull|Sorghum-type forage grass; the entry is identified from seed.|Sorghum bicolor|Sudangrass is now often treated as Sorghum × drummondii.
247|Sugar beet|veg:sugarbeet|Rosette of leaves above a large, white, cone-shaped root.|Beta vulgaris|
248|Sugarcane|grass:cane:#8fae6a|Very tall perennial grass with thick, juicy stalks.|Saccharum spp.|
249|Sunflower|herb:upright:coarse:#f2b91f:sunflower|Tall plant with one large yellow-rayed head.|Helianthus annuus|
250|Sweet corn|seed:kernel:#e9cf6a:wrinkled|Corn kernel of the type eaten as a vegetable.|Zea mays var. saccharata|
251|Sweet potato|veg:sweetpotato|Trailing vine with triangular or lobed leaves and swollen storage roots.|Ipomoea batatas|
252|Sweetclover|herb:upright:tri:#ffffff:slimspike|Tall, sweet-smelling legume with three leaflets and narrow spikes of small white flowers.|Melilotus albus|
253|Tall fescue|grass:panicle:#9ab07a:coarse:wide|Coarse bunchgrass whose dark green leaves are ribbed above and glossy beneath.|Festuca arundinacea|Also known as Schedonorus arundinaceus.
254|Timothy|grass:cattail:#b9c08a|Bunchgrass with a dense, cylindrical, cattail-like head and a swollen bulb-like stem base.|Phleum pratense
255|Tobacco|veg:tobacco|Tall plant with very large, sticky-hairy leaves and white, pink or red tubular flowers.|Nicotiana tabacum|
256|Tomato|veg:tomato|Hairy plant with divided leaves and fleshy fruits.|Lycopersicon esculentum|Accepted name today: Solanum lycopersicum.
257|Watermelon|veg:watermelon|Trailing vine with lobed leaves and large melons.|Citrullus lanatus|
258|Wheat|grass:wheat:#d9b96a|Cereal grass with a compact spike, bearded or beardless, and short hairy auricles.|Triticum aestivum
259|White bean|seed:bean:#f2efe6|Dry white common bean (Phaseolus vulgaris). The navy bean is smaller than many other white beans, oval and slightly flattened.|Phaseolus vulgaris|
260|White clover|herb:mat:tri:#f3f0e6:ball|Low, creeping legume that roots along its stems, with three leaflets and white flower heads.|Trifolium repens|
261|White wheat|seed:grain:#e6cf9a|Wheat classes with white bran and light tan kernels. Soft white kernels are short and plump; hard white kernels are bullet shaped. Hard red wheat kernels are reddish-brown.|Triticum aestivum|`,
'AG|Agronomy|Insects|insect':`
11|Alfalfa weevil, adult or larva|beetle:#7a5a3a:snout:#5a4028|Small brown snout beetle with a dark stripe down its back; the larva is green with a white stripe and a black head.|Hypera postica · Coleoptera: Curculionidae|C|V
12|Aphid|bug:aphid|Small, soft, pear-shaped insects clustered on new growth, with a pair of tube-like cornicles at the rear.|various species · Homoptera: Aphididae|PS|R
13|Armyworm adult|moth:#b59a6a:dot|Tan to gray-brown moth; the true armyworm moth has a small white dot on each forewing.|Mythimna unipuncta (listed as Pseudaletia unipuncta), Spodoptera frugiperda, Spodoptera exigua · Lepidoptera: Noctuidae|S|IS
14|Armyworm larva|larva:#6b6a45:stripes|Smooth, striped caterpillar; the fall armyworm has a pale inverted Y on its head.|Mythimna unipuncta (listed as Pseudaletia unipuncta), Spodoptera frugiperda, Spodoptera exigua · Lepidoptera: Noctuidae|C|V
15|Bean leaf beetle|beetle:#c9a53a:fourspots:#222|Small yellow, tan or red beetle with a black triangle behind the head, usually four black spots and a black edge to the wing covers.|Cerotoma trifurcata · Coleoptera: Chrysomelidae|C|FV
16|Blister beetle|beetle:#2a2a2e:plain:#2a2a2e:soft|Soft, narrow beetle with a broad head and a distinct neck; black, gray-margined or striped.|Epicauta spp. · Coleoptera: Meloidae|C|V
17|Boll weevil|beetle:#8a7a6a:snout:#6a5a4a:long|Grayish-brown weevil with a long, slender snout about half as long as its body.|Anthonomus grandis grandis · Coleoptera: Curculionidae|C|F
18|Chinch bug|bug:chinch|Tiny black bug with white wings folded flat, each marked with a dark triangle; young nymphs are red with a white band.|Blissus leucopterus · Hemiptera: Lygaeidae|PS|R
19|Colorado potato beetle, adult or larva|beetle:#e6c96a:stripes:#d98a2a|Rounded yellow beetle with ten black stripes; the humpbacked larva is red-orange with two rows of black spots on each side.|Leptinotarsa decemlineata · Coleoptera: Chrysomelidae|C|V
20|Corn earworm adult|moth:#c9b07a:plain|Buff to light brown moth with a dark spot near the middle of each forewing and often a broad dark band toward the outer edge.|Helicoverpa zea · Lepidoptera: Noctuidae|S|IS
21|Corn earworm larva|larva:#8a9a4a:stripes:tan|Caterpillar that varies from green to pink to brown, with lengthwise stripes and a tan head; found feeding in the ear tip.|Helicoverpa zea · Lepidoptera: Noctuidae|C|FV
22|Corn rootworm adult|beetle:#c9c23a:stripes:#c9c23a:slim|Small yellow-green beetle: plain green (northern), black-striped (western) or black-spotted (southern).|Diabrotica spp. · Coleoptera: Chrysomelidae|C|FV
23|Corn rootworm larva|larva:#efe9d2:plain:brown|Slender, creamy-white larva with a brown head and a dark plate at the tail end; found on corn roots.|Diabrotica sp. · Coleoptera: Chrysomelidae|C|V
24|Cutworm adult|moth:#6a5a4a:dagger|Dull gray-brown moth; the black cutworm moth has a black dagger-shaped mark on each forewing.|Agrotis ipsilon, Peridroma saucia, Striacosta albicosta · Lepidoptera: Noctuidae|S|IS
25|Cutworm larva|larva:#4a443c:curl|Plump, greasy-looking, gray to black caterpillar that curls into a C when disturbed; cuts seedlings at the soil line.|Agrotis ipsilon, Peridroma saucia, Striacosta albicosta · Lepidoptera: Noctuidae|C|V
26|European corn borer adult|moth:#d9b96a:zigzag|Small, pale yellow-brown moth with wavy dark bands across the wings, held in a triangle at rest.|Ostrinia nubilalis · Lepidoptera: Pyralidae (now placed in Crambidae)|S|IS
27|European corn borer larva|larva:#d8c9b0:dots:brown|Cream to pinkish-gray caterpillar with a dark head and rows of small dark spots; tunnels in stalks and ears.|Ostrinia nubilalis · Lepidoptera: Pyralidae (now placed in Crambidae)|C|FV
28|Field cricket|bug:cricket|Black to dark brown insect with long antennae, large jumping hind legs and two tail-like cerci.|Gryllus sp. · Orthoptera: Gryllidae|C|F
29|Flea beetle|beetle:#1c1c22:plain:#1c1c22:tiny|Tiny, shiny, dark beetle with enlarged hind legs that jumps like a flea; chews small shot-holes in leaves (the corn flea beetle scratches narrow lines instead).|Chaetocnema pulicaria, Systena blanda, Phyllotreta striolata · Coleoptera: Chrysomelidae|C|V
30|Grain weevil|beetle:#5a3a22:snout:#4a2e1a:tiny|Small dark brown snout beetle found in stored grain; larvae develop inside the kernels.|Sitophilus granarius, Sitophilus oryzae · Coleoptera: Curculionidae|C|F
31|Grasshopper|bug:grasshopper|Large insect with short antennae and long, powerful hind legs for jumping.|various species · Orthoptera: Acrididae|C|V
32|Green lacewing|bug:lacewing|Delicate pale green insect with large, clear, net-veined wings and golden eyes.|Chrysopa sp. · Neuroptera: Chrysopidae|C|B
33|Honeybee|bug:bee|Golden-brown, hairy bee with a banded abdomen and pollen baskets on the hind legs.|Apis mellifera · Hymenoptera: Apidae|CL|B
34|Imported cabbageworm|larva:#6fae4a:velvet|Velvety green caterpillar with a faint yellow stripe down its back; the adult is a white butterfly with black wing spots.|Pieris rapae · Lepidoptera: Pieridae|C|FV
35|Japanese beetle|beetle:#b5682a:tufts:#1f8a4a|Metallic green beetle with copper-brown wing covers and a row of white hair tufts along each side.|Popillia japonica · Coleoptera: Scarabaeidae|C|FV
36|Lady beetle, adult or larva|beetle:#c9342b:spots:#222|Dome-shaped beetle, usually red or orange with black spots; the larva is dark, spiny and alligator-shaped.|various species · Coleoptera: Coccinellidae|C|B
37|Leafhopper|bug:leafhopper|Small, pale green, wedge-shaped insect that moves sideways and hops when disturbed.|Empoasca fabae (potato leafhopper) · Homoptera: Cicadellidae|PS|R
38|Mexican bean beetle, adult or larva|beetle:#c98a3a:manyspots:#c98a3a|Copper-colored, dome-shaped beetle with sixteen black spots; the larva is yellow with branched spines.|Epilachna varivestis · Coleoptera: Coccinellidae|C|FV
39|Saltmarsh caterpillar|larva:#b5803a:hairy|Very hairy caterpillar, yellow-brown to dark; the adult is a white moth with black spots.|Estigmene acrea · Lepidoptera: Arctiidae (now placed in Erebidae)|C|V
40|Spider mite|bug:mite|Tiny eight-legged pests under leaves that cause pale stippling and spin fine webbing.|various species · Trombidiformes: Tetranychidae|PS|R
41|Spittlebug|bug:spittle|Nymphs hide inside a mass of white, frothy "spittle" on stems; adults are small, stout hoppers.|various species · Hemiptera: Cercopidae|PS|R
42|Squash bug|bug:squashbug|Flat-backed, dark gray-brown bug about 5/8 inch long, found on squash and pumpkin; clusters of bronze eggs under leaves.|Anasa tristis · Hemiptera: Coreidae|PS|R
43|Stink bug|bug:stinkbug|Broad, shield-shaped green or brown bug that gives off a strong odor when handled.|various species · Hemiptera: Pentatomidae|PS|R
44|Striped cucumber beetle|beetle:#e6d24a:threestripes:#e6b82a:slim|Small yellow beetle with three black stripes down its back and a black head.|Acalymma vittatum · Coleoptera: Chrysomelidae|C|FV
45|Tarnished plant bug|bug:plantbug|Small, oval, mottled brown bug with a pale Y or V on its back and yellow-tipped wing covers.|Lygus lineolaris · Hemiptera: Miridae|PS|R
46|Thrips|bug:thrips|Tiny, very slender insects with narrow fringed wings, found in flowers and leaf folds.|various species · Thysanoptera: Thripidae|PS|R|The national list codes thrips PS (piercing-sucking) and R (removal of plant fluids): answer the contest that way. Entomology references describe thrips mouthparts as rasping-sucking.
47|Tomato or tobacco hornworm|larva:#5aa04a:horn|Very large green caterpillar with pale diagonal stripes or V marks along its sides and a horn at the rear.|Manduca sp. · Lepidoptera: Sphingidae|C|FV
48|Whitefly|bug:whitefly|Tiny white, moth-like insects that flutter up from the undersides of leaves.|various species · Homoptera: Aleyrodidae|RS|V|The national list codes whitefly RS (rasping-sucking) and V (vegetative part destruction): answer the contest that way. Entomology references describe whiteflies as piercing-sucking sap feeders that remove plant fluids.
49|Wireworm|larva:#c98a3a:wire|Slender, hard, shiny yellow-brown larva of click beetles; lives in soil and bores into seeds and roots.|various species · Coleoptera: Elateridae|C|V`,
'AG|Agronomy|Disorder agents|agent':`
B|Bacteria|agent:bacteria|Caused by bacteria: microscopic, single-celled living organisms.
Ch|Chemical|agent:chemical|Damage after a plant contacts a natural or manufactured pesticide product.
Co|Compaction|agent:compaction|Caused when soil has been compacted.
D|Drought|agent:drought|Caused by a lack of rainfall or irrigation.
Fr|Frost damage|agent:frost|Caused when temperatures drop rapidly or fall below freezing.
Fn|Fungus|agent:fungus|Caused by fungi: spore-producing organisms without chlorophyll, including molds, rusts, mildews and smuts.
Ha|Hail|agent:hail|Caused by hail.
Ht|Heat|agent:heat|Caused by excessive heat.
I|Insect|agent:insect|Insects injure plants by chewing leaves, stems and roots, sucking juices, laying eggs or transmitting diseases.
L|Lightning|agent:lightning|Caused by lightning.
Me|Mechanical|agent:mechanical|Plant parts crushed, cut, punctured, rubbed or struck, by accident or through improper machine operation.
Mo|Moisture|agent:moisture|Caused by overwatering or flooded conditions.
Ne|Nematodes|agent:nematode|Damage from soil nematodes.
Nu|Nutritional|agent:nutrition|Symptoms of a deficiency or toxicity of a plant nutrient, or from a fertilizer application.
P|Pollution|agent:pollution|Caused by a form of pollution, such as air pollution or soil contamination.
S|Sun scald|agent:sun|Damage to plant tissue, especially bark or fruit, from exposure to excessive sunlight.
V|Virus|agent:virus|Caused by a virus: a submicroscopic particle of nucleic acid in a protein coat that multiplies only in living cells.
W|Wind damage|agent:wind|Caused by excessive wind.`,
// A third field of =ID copies the picture and notes of an item defined above.
'NL|Nursery/Landscape|Equipment and supplies identification (2022 list)|tool|NLE':`
260|Anvil-and-blade pruner|=FL-tool-307
261|Ball cart (B&B truck)|tool:ballcart|Hand truck built to carry a root ball.||Moves balled-and-burlapped trees.
262|Bark mulch|media:mulch|Shredded or chipped tree bark.||Spread over the soil to hold moisture and suppress weeds.
263|Bow saw|tool:bowsaw|Narrow blade stretched across a bow-shaped frame.||Cuts downed wood such as logs and firewood.
264|Broadcast (cyclone) spreader|tool:broadcast|Hopper mounted above a spinning disc.||Throws seed or fertilizer in a wide swath.
265|Bubbler head, irrigation|irrig:bubbler|Small irrigation head that releases a gentle flood of water instead of a spray.||Soaks the root zone of a single tree, shrub or planter.
266|Bulb planter|=FL-tool-310
267|Bunker rake|tool:bunkerrake|Wide-headed rake.||Smooths the sand in golf course bunkers.
268|Burlap|media:burlap|Woven fabric.||Wraps root balls of field-dug plants.
269|Compressed air sprayer tank, pressurized|irrig:pumpsprayer|Tank that is pumped full of air pressure with a plunger before spraying through a wand.||Sprays pesticides or other liquids under stored pressure.
270|Core aerifier|machine:aerifier|Machine with hollow tines that pull plugs of soil out of turf.||Relieves compaction and lets air and water reach grass roots.
271|Chain saw|=FO-tool-11
272|Cut-off machine|tool:cutoff|Hand-held engine-powered saw with a large abrasive or diamond disc.||Cuts pavers, wall block and concrete.
273|Drip emitter, irrigation|=FL-tool-321
274|Dry-lock wall block|media:wallblock|Concrete block with a rear lip or pins so that courses lock together without mortar.||Builds segmental retaining walls.
275|Edger (power or hand)|tool:edger|Half-moon blade on a handle, or a wheeled machine with a vertical blade.||Cuts a clean line between turf and a bed or pavement.
276|Edging|media:edging|Strip of plastic, metal or similar material set on edge in the ground.||Separates beds from turf and keeps mulch in place.
277|Erosion netting|floral:netting|Open mesh of jute or coir sold in rolls.||Holds soil and seed on a slope until plants establish.
278|Fertilizer injector|=FL-tool-328
279|Fertilizer tablet|media:tablet|Compressed tablet of slow-release fertilizer.||Placed in the planting hole or root zone to feed a plant over time.
280|Garden (spading) fork|tool:fork|Four flat, sturdy tines on a short D-handle.||Loosens and turns soil and lifts plants.
281|Garden (bow) rake|tool:bowrake|Rigid steel head of short teeth joined to the handle by two curved bows.||Levels soil and breaks up clods.
282|Grafting band|floral:graftband|Flat strip of rubber.||Wraps a graft union to hold it tight while it heals.
283|Grafting knife|tool:graftknife|Knife with a straight blade beveled on one side only.||Makes flat, smooth cuts for grafting.
284|Granular fertilizer|=FL-tool-340
285|Gravity (drop) spreader|tool:dropspreader|Wheeled hopper that lets material fall straight down through openings between the wheels.||Applies seed or fertilizer in precise strips.
286|Ground/pelleted limestone|media:lime|Ground or pelleted limestone.||Raises soil pH.
287|Hedge shears|tool:hedgeshears|Two long straight blades on long handles, worked with both hands.||Shears hedges into formal shapes by hand.
288|Hoe|tool:hoe|Flat blade set at an angle to a long handle.||Chops weeds and cultivates the soil surface.
289|Hook-and-blade pruners|=FL-tool-344
290|Hose-end repair fitting|=FL-tool-347
291|Hose-end sprayer|=FL-tool-348
292|Hose-end washer|=FL-tool-349
293|Hose repair coupling|=FL-tool-346
294|Impact sprinkler|=FL-tool-350
295|Landscape fabric|floral:fabric|Woven or spun synthetic sheet, usually black, that lets water and air pass.||Laid under mulch or stone to suppress weeds.
296|Leaf rake|tool:leafrake|Fan-shaped head of long, springy tines.||Gathers leaves and light debris.
297|Loppers|=FO-tool-46
298|Mattock|tool:mattock|Heavy head with a broad horizontal blade on one side and a pick or axe blade on the other.||Digs and chops in hard or root-filled ground.
299|Measuring wheel|meter:wheel|Wheel on a handle with a counter.||Rolled along the ground to measure distance.
300|Mist nozzle (mist bed)|=FL-tool-353
301|Mower blade balancer|tool:balancer|Cone or pin on a small stand that a mower blade rests on.||Shows whether a sharpened blade is evenly balanced.
302|Nursery container|=FL-tool-355
303|Oscillating sprinkler|=FL-tool-356
304|Peat moss|=FL-tool-357
305|Pick|tool:pick|Heavy steel head with a point at one end and a narrow chisel at the other, on a stout handle.||Breaks up hard, rocky ground.
306|Planting/earth/soil auger|tool:auger|Spiral steel bit turned by a drill or engine.||Bores planting holes.
307|Pole pruner|tool:polepruner|Hooked cutting head worked by a rope, often paired with a saw blade, on a long pole.||Cuts high branches from the ground.
308|Polyethylene pipe|=FL-tool-362
309|Pop-up irrigation head|irrig:popup|Sprinkler whose riser lifts out of the ground under water pressure and drops back when the water stops.||Waters turf without getting in the way of mowing.
310|Post-hole digger|tool:posthole|Two hinged, scoop-shaped blades on a pair of long handles.||Digs narrow, deep holes.
311|Power blower|machine:blower|Engine or motor driving a fan that pushes air through a tube; hand-held or backpack.||Moves leaves and debris with a stream of air.
312|Power hedge trimmer|tool:hedgetrimmer|Powered tool with a long toothed cutting bar.||Shears hedges quickly.
313|Pot-in-pot units|pot:potinpot|A growing container set inside a permanent socket pot sunk in the ground.||Field production of container trees: roots stay insulated and plants do not blow over.
314|Pump sprayer tank, not pressurized|irrig:leversprayer|Sprayer whose hand lever or slide pump pushes liquid out as it is worked; the tank holds no stored air pressure.||Sprays liquids as the operator pumps.
315|Propagation mat|=FL-tool-364
316|Pruning saw|=FO-tool-54
317|Reel mower|machine:reelmower|Mower with a cylinder of spiral blades turning against a fixed bedknife.||Gives a scissor-like, very close cut on fine turf.
318|Resin-coated fertilizer|=FL-tool-368
319|Rotary mower|machine:rotarymower|Mower with a horizontal blade spinning under a deck.||General lawn mowing.
320|Rototiller|machine:tiller|Machine with rotating tines.||Breaks up and mixes soil.
321|Round point shovel|tool:roundshovel|Shovel with a curved blade that ends in a point.||General digging.
322|Scoop shovel|=FL-tool-376
323|Shade fabric|=FL-tool-377
324|Sharpening stone|=FL-tool-378
325|Siphon proportioner|=FL-tool-380
326|Soaker hose|irrig:soaker|Porous hose that weeps water along its whole length.||Waters a bed slowly at soil level.
327|Soil sampling tube|tool:soiltube|Hollow metal tube with a cutaway side and a T-handle.||Pulls a core of soil for testing.
328|Solenoid valve|=FL-tool-382
329|Spade|tool:spade|Flat, nearly straight, square-edged blade on a short handle.||Cuts straight edges and digs.
330|Sphagnum moss|=FL-tool-385
331|Square point (flat) shovel|=FL-tool-387
332|String trimmer|tool:stringtrimmer|Long shaft with an engine or motor at one end and a spinning nylon line at the other.||Trims grass where a mower cannot reach.
333|Thatch rake|tool:thatchrake|Rake with a row of sharp, crescent-shaped blades.||Pulls dead thatch out of turf by hand.
334|Tree caliper|=FO-tool-67
335|Tree wrap|floral:treewrap|Roll of crinkled paper or fabric strip.||Wound around a young trunk to protect it from sunscald and injury.
336|Trowel|tool:trowel|Small hand tool with a pointed scoop blade.||Digs small holes for transplants.
337|Vertical mower|machine:verticalmower|Machine with vertical blades that slice down into the turf.||Cuts out thatch mechanically (dethatching).
338|Water breaker|=FL-tool-392
339|Wire tree basket|pot:wirebasket|Tapered basket of welded wire.||Supports a large balled-and-burlapped root ball.`,
'AG|Agronomy|Machinery (2017–2021 list — not in the current handbook)|machinery|AGM':`
600|Air compressor/hose|ag:compressor|Machine that compresses air into a storage tank.||Supplies compressed air.
601|Air seeder (tool and air cart together)|ag:airseeder|Seeder that meters seed into a fan-driven air stream and carries it through hoses to openers across a wide toolbar.||Seeds small grains and other crops over wide widths.
602|Anemometer|ag:anemometer|Instrument that measures wind speed and direction.||Measures wind.
603|Anhydrous applicator with tank|ag:anhydrous|Toolbar with knives towing a pressure tank.||
604|Articulated tractor|ag:tractor:articulated|Large four-wheel-drive tractor with equal-sized wheels that steers by bending in the middle.||Pulls wide, heavy implements.
605|Auger platform head for combine|ag:head:auger|Combine header for small grains and beans, with augers that feed the crop to the center.||Cuts and gathers small grains and soybeans.
606|Back pack sprayer|irrig:leversprayer|Consists of a tank, a pump, and a spray wand with one or more nozzles. Best suited to small acreage, spot spraying and hard-to-reach areas where a larger sprayer is impractical.||
607|Bale wagon (kick or flat)|ag:balewagon|Wagon that carries hay bales. A bale throw (kicker) wagon has tall steel-tube sides (about 8 ft) and a front gate, and is used with a mechanical bale thrower; a flat rack wagon is the open flat-deck type.||
608|Baler|ag:baler:small|Machine that compresses hay or straw into rectangular or cylindrical bales bound with twine, net or wire.||Packages hay and straw for handling and storage.
609|Bean harvester head|ag:head:bean|Combine header designed for direct harvest of dry edible beans in one pass (flex draper heads work well), instead of the conventional undercutting, windrowing and then combining.||
610|Bed mulcher|ag:bedmulcher|Implement that works the soil on a raised bed.||
611|Bed shaper|ag:bedshaper|Implement that forms raised beds.||
612|Belt pickup head for combine|ag:head:belt|Combine header with pickup belts.||Picks up a crop already cut and lying in a windrow.
613|Broadcast spreader|tool:broadcast|Spreader for fertilizer, lime or seed; spinner types use one or two rotating disks to throw the material, and come as hand-held, cart, three-point-hitch, trailer or truck-mounted units.||
614|Chemigation unit for irrigation|ag:chemigation|Equipment that injects chemicals into an irrigation system.||Applies fertilizer or pesticide through irrigation water.
615|Combine|ag:combine|Large self-propelled machine that reaps, threshes and cleans grain in one pass.||Harvests grain.
616|Conveyer/Elevator/Auger|ag:conveyor|Rotating screw inside a tube, or a belt.||Moves grain and other granular material.
617|Corn head for combine|ag:head:corn|Combine header with a row of pointed snouts.||Harvests corn ears.
618|Cotton picker|ag:cottonpicker|Self-propelled harvester with rows of barbed spindles and a basket or onboard module builder.||Picks cotton from open bolls.
619|Cotton stripper|ag:cottonstripper|Self-propelled harvester whose brushes and bats strip the bolls from the plant.||Harvests cotton bolls, lint and plant parts together.
620|Cultipacker|ag:cultipacker|Heavy roller made of ridged iron wheels.||Firms the seedbed and crushes clods.
621|Disk|ag:disk|Gangs of concave steel blades set at an angle.||Cuts residue and tills the soil.
622|Disk chisel|ag:diskchisel|Implement with a gang of disks in front of rows of chisel shanks.||Cuts residue, then loosens soil deeper in one pass.
623|Draper head for combine or swather|ag:head:draper|Header with a cutter bar and belts that carry the crop sideways.||Cuts small grains.
624|Drawn planter|ag:planter:drawn|Row planter pulled by the tractor drawbar.||Plants row crops at set spacing.
625|Fertilizer density scale (dry fertilizer)|ag:densityscale|Small measuring cup or tube with a scale.||Finds the weight per volume of dry fertilizer to calibrate a spreader.
626|Field cultivator|ag:fieldcultivator|Wide frame with several rows of spring shanks and sweeps.||Shallow tillage that prepares a seedbed and kills small weeds.
627|Field shovel|tool:roundshovel|Round-pointed shovel: an all-purpose tool for digging and turning soil. A spade, by contrast, has a sharp edge for cutting heavy soil and removing sod.||
628|Forage harvester|ag:forageharvester|Machine that chops a crop and blows it through a tall spout.||Chops corn or hay crops for silage.
629|Gauge wheel|ag:gaugewheel|Wheel mounted beside a planter opener or on an implement frame.||Sets and holds working depth.
630|GPS receiver|ag:gpsdome|Receives satellite signals to determine the machine's location, for guidance, yield mapping and variable-rate application.||
631|Grain bin/leg|ag:grainbin|Grain storage bin beside a bucket elevator (the leg).||Stores grain; the leg lifts it.
632|Grain drill (includes no-till)|ag:planter:drill|Machine that sows seed in rows.||Seeds grain crops.
633|Grain dryer|ag:graindryer|Machine that reduces the moisture content of harvested grain.||Dries grain for storage.
634|Hand hoe|tool:hoe|Thin, flat blade on a long handle, used for weeding, cultivating and loosening the soil around plants, and for making furrows.||
635|Hay merger|ag:haymerger|Machine with a pickup and a cross conveyor belt.||Gently moves several windrows into one.
636|Hay mower conditioner|ag:mowercond|Mower with a cutter bar or disks followed by rollers that crimp the stems.||Cuts hay and speeds its drying.
637|Hay rake (reel or wheel)|ag:hayrake|Implement with wheels or a reel of tines.||Rolls cut hay into windrows.
638|Hearing protection|gear:earmuff|Ear muffs or plugs.||
639|Hitch pin|ag:hitchpin|Pin that passes through the implement tongue and the tractor drawbar to connect them, long enough for a keeper to be inserted so it cannot work out. Pin grade and strength matter; ASABE standard S625 covers hitch pins.||
640|Hydraulic cylinder/hose|ag:cylinder|Steel barrel with a sliding polished rod and two hoses.||Converts oil pressure into linear force.
641|In-line ripper|ag:ripper:inline|Heavy toolbar with a single straight row of tall shanks.||Shatters compacted layers deep in the soil.
642|Integral planter|ag:planter:integral|Row planter carried on the tractor's three-point hitch.||Plants row crops.
643|Irrigation – lateral|ag:irrigation:lateral|Line of towers and pipe that travels straight across a field.||Waters rectangular fields.
644|Irrigation – traveling gun|ag:irrigation:gun|Large sprinkler (gun) supplied by a hose that travels across the field.||Waters a strip as the cart is drawn across the field.
645|Irrigation pivot|ag:irrigation:pivot|Line of towers and pipe that turns around a fixed center point.||Waters a circular field.
646|Liquid manure tank/applicator|ag:manuretank|Also called a slurry spreader: transports liquid manure (slurry) from storage and distributes it over fields with a spreading tool at the rear.||
647|Manure sampling kit|ag:samplekit|Supplies for taking a manure sample for nutrient analysis: a clean plastic bucket for mixing subsamples and a labeled plastic wide-mouth container with a screw-top lid (not glass), filled leaving air space; the sample is frozen and sealed in a plastic bag for mailing.||
648|Manure spreader|ag:manurespreader|Box wagon with an apron chain and beaters at the rear.||Spreads solid manure.
649|Module builder|ag:modulebuilder|Machine that compresses harvested cotton into large modules.||Compacts harvested cotton into a module.
650|Moldboard plow|ag:moldboard|Curved steel bottoms that turn the soil over.||Inverts the soil and buries residue.
651|Nurse tank trailer|ag:nursetank|Tank (sometimes two) on a wheeled running gear that is pulled to and from fields to supply the applicator; with anhydrous ammonia, a hose carries product under pressure from the nurse tank to the applicator tool bar.||
652|Pea harvester|ag:peaharvester|Machine with a picking reel on the head that strips pods and some vine from the plants and conveys them up an elevator into a combine section, where the peas are separated from the plant material.||
653|Peanut digger|ag:peanutdigger|Low blades and a shaker conveyor.||Lifts peanut plants, shakes off soil and inverts them in a windrow.
654|Plastic layer|ag:plasticlayer|Implement carrying a roll of plastic film, with wheels and disks that cover its edges.||Lays plastic mulch over a bed.
655|Potato harvester|ag:potatoharvester|Machine with a digging blade and chain conveyors that carry tubers up into a truck.||Digs potatoes and separates them from soil and vines.
656|PPE (all equipment)|gear:suit|Equipment worn to minimize exposure to workplace hazards: gloves, safety glasses and shoes, earplugs or muffs, hard hats, respirators, coveralls, vests and full body suits.||
657|Press wheel|ag:presswheel|Wheel running behind a planter opener.||Closes and firms the seed trench.
658|Pressure gauge|ag:pressuregauge|Round dial with a needle, read in psi.||Shows pressure in a sprayer.
659|Pressure regulator|ag:regulator|Valve with an adjusting knob or screw in the sprayer plumbing.||Holds spray pressure at a set level.
660|PTO shaft|ag:pto|Drive shaft between tractor and implement.||Carries power from the tractor to an implement.
661|Rotary hoe|ag:rotaryhoe|Gangs of spiked wheels that roll over the soil.||Breaks crust and uproots tiny weeds.
662|Round baler|ag:baler:round|Baler with a rounded chamber that rolls hay into a large cylinder.||Makes large round bales.
663|Row crop cultivator|ag:rowcultivator|Toolbar with sets of shanks and sweeps spaced to run between crop rows.||Tills between crop rows without harming the crop.
664|Row crop tractor|ag:tractor:row|Tractor with large rear wheels, smaller front wheels and adjustable wheel spacing.||General power for planting, spraying and cultivating.
665|Row independent forage harvester head|ag:head:rowforage|Header that mounts on a forage harvester and uses rotating cutting members to cut row crops regardless of row spacing or the direction of travel relative to the rows, then feeds the crop to the chopper.||
666|Skid steer|ag:skidsteer|Compact loader with fixed wheels on each side and lift arms beside the cab.||Loads and moves material in tight spaces.
667|Soil penetrometer|ag:penetrometer|Rod with a cone tip, a handle and a pressure dial.||Measures soil strength (resistance to penetration).
668|Soil probe|tool:soiltube|Tool pushed straight into the ground to pull a soil core for testing; 10 to 15 cores per field are mixed into one sample, and a rod may be needed to push stuck soil out of the probe.||
669|Soil sample bag|ag:bag:soil|Bag that holds the one to two cups of mixed, dried soil sent to the testing lab.||
670|Soil thermometer|ag:thermometer|Dial (bimetal) thermometer whose tip is pushed at least 1 1/2 inches into the soil and read after about a minute; used before seeding or transplanting to check that the soil has warmed enough for the crop.||
671|Specialty tractor (orchard, narrow, low profile)|ag:tractor:specialty|Narrow or low tractor, often with smooth fenders.||Works in orchards, vineyards and other tight plantings.
672|Sprayer|ag:sprayer|Tank with a pump and wide folding booms carrying nozzles.||Applies liquids through boom nozzles.
673|Sprayer nozzle/nozzle body|ag:nozzle|Small tip, cap and body clamped to the spray boom.||Forms the spray pattern.
674|Square baler (large or small)|ag:baler:square|Baler that ties rectangular bales with twine.||Makes rectangular bales.
675|Strip tiller|ag:striptill|Implement that tills only the narrow strips where the seed rows will go.||Tills narrow strips where the rows will be planted.
676|Sugar beet harvester|ag:beetharvester|Machine with lifting shares, cleaning rollers and a discharge elevator.||Lifts beets from the soil and loads them.
677|Swather|ag:swather|Self-propelled or tractor-drawn machine with a wide header.||Cuts a crop and lays it in a windrow.
678|Sweep net|ag:sweepnet|Insect-sampling net, 15 inches in diameter as the standard for alfalfa, swung in a 180-degree arc through the top of the crop to collect and count pests for scouting.||
679|Tensiometer|ag:tensiometer|Water-filled tube with a porous ceramic tip and a vacuum gauge.||Measures soil moisture tension to schedule irrigation.
680|Tissue sample bag|ag:bag:tissue|Clean kraft paper bag used for collecting, drying and mailing leaf samples for plant analysis.||
681|Tracked tractor (non-articulating)|ag:tractor:tracked|Tractor that runs on rubber tracks instead of wheels.||Pulls heavy loads with less soil compaction.
682|Vegetable transplanter|ag:planter:transplanter|Machine that sets seedlings into the field.||Sets seedlings into the field.
683|Virtual terminal/monitor/controller|ag:terminal|Display in the cab that serves as the operator interface for implements.||Shows and controls planter, sprayer and guidance functions.
684|V-ripper|ag:ripper:v|Heavy frame with tall shanks arranged in a V.||Shatters compacted layers deep in the soil.
685|Wheel loader|ag:tractor:loader|Machine with a wide front-mounted bucket.||Scoops and loads loose material.`
};
const mouthNames={C:'Chewing',CL:'Chewing-lapping',PS:'Piercing-sucking',RS:'Rasping-sucking',S:'Siphoning'};
const impactNames={B:'Beneficial',F:'Fruit or flower destruction',V:'Vegetative part destruction',FV:'Fruit or flower and vegetative part destruction',IS:'Indicator species',R:'Removal of plant fluids'};
export const categoryNames={machinery:'Machinery',tool:'Tools, equipment and supplies',disorder:'Disorders',pest:'Pests',disease:'Diseases',weed:'Weeds',crop:'Crops',insect:'Insects',beneficial:'Beneficial insects',wood:'Wood species',product:'Forest products',agent:'Disorder agents'};
export const lists=[];
export const items=[];
for(const [head,text] of Object.entries(data)){
 const [code,event,title,category,src=code]=head.split('|'),list={code,event,title,category,source:sources[src][0],url:sources[src][1],items:[]};
 for(const line of text.trim().split('\n')){
  let [num,name,art,clue,cause='',manage='']=line.split('|');
  if(art[0]==='@')[art,clue,cause,manage]=shared[art.slice(1)].split('|');
  if(art[0]==='='){const twin=items.find(x=>x.id===art.slice(1));art=twin.art;clue=twin.clue;manage=twin.use}
  const item={id:code+'-'+category+'-'+num,num,name,art,clue,category,event,list:title};
  if(category==='weed'||category==='crop'){item.latin=cause;item.note=manage}
  else if(category==='insect'){item.latin=cause;item.mouth=mouthNames[manage];item.impact=impactNames[line.split('|')[6]];item.note=line.split('|')[7]||''}
  else if(category==='agent'){} // the handbook does not map agents to causal categories, so none is recorded or quizzed
  else if(category==='tool'||category==='wood'||category==='product'||category==='machinery'){item.use=manage}
  else{item.cause=cause;item.manage=manage}
  list.items.push(item);items.push(item);
 }
 lists.push(list);
}
// Notes no checker could source: pared to plain identity and labelled in the guide and in answer feedback.
const unchecked=new Set(["FL-tool-320", "FO-product-45", "AG-machinery-610"]);
for(const item of items)if(unchecked.has(item.id))item.unchecked=true;
export const uncheckedLabel='Study note not source-checked';
export const itemById=new Map(items.map(item=>[item.id,item]));
// Station name → the lists it draws from.
export const identStations={
 'Floral tools & supplies ID':['FL|tool'],'Floriculture disorders ID':['FL|disorder'],
 'Landscape pests & disorders ID':['NL|pest','NL|disease','NL|disorder','NL|beneficial'],'Landscape weeds ID':['NL|weed'],'Landscape tools & supplies ID':['NL|tool'],
 'Forestry equipment ID':['FO|tool'],'Tree disorders ID':['FO|disorder'],'Forest products ID':['FO|wood','FO|product'],
 'Weed ID':['AG|weed'],'Agronomy machinery ID (2017–2021 list)':['AG|machinery'],'Crop ID':['AG|crop'],'Insect ID':['AG|insect'],'Disorder agents':['AG|agent']
};
export const stationItems=station=>(identStations[station]||[]).flatMap(key=>{const [code,category]=key.split('|');return items.filter(item=>item.id.startsWith(code+'-'+category+'-'))});
const shuffle=(list,rng)=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// --- Guards that keep every offered option false except the key ------------------------------
const kindTests=[['Fungal',/fung/i],['Bacterial',/bacteri/i],['Viral',/\bvir(al|us)/i],['Water mold (oomycete)',/water mold|oomycete/i],['Abiotic (non-living cause)',/abiotic/i],['Nematode',/nematode/i],['Arachnid',/arachnid/i],['Mollusk',/mollusk/i],['Insect',/insect/i]];
// Every kind of cause the text names. A cause question is asked only when there is exactly one.
export const kindsIn=cause=>kindTests.filter(([,test])=>test.test(cause||'')).map(([kind])=>kind);
const kindOf=cause=>{const kinds=kindsIn(cause);return kinds.length===1?kinds[0]:''};
// Hand-made groups of items whose use or management overlaps; distractors never come from the asked item's group.
const classes=[
 '#100 ribbon|#3 ribbon|#40 ribbon|#9 ribbon|Tulle','18-gauge floral wire|28-gauge floral wire|Chenille stem|Wooden pick',
 'Anvil-and-blade pruner|Hook-and-blade pruners|Corsage snips|Floral knife|Ribbon shears|Wire cutter|Rose and stem flower stripper|PVC pipe cutter|Sharpening stone',
 'Gas mask|Respirator|Dust mask','Chemical resistant gloves|Spray suit|Safety goggles|Gas mask|Respirator',
 'Coconut coir|Peat moss|Rice hulls|Sand|Vermiculite|Rockwool propagation cubes|Ellepot propagation cubes','Ellepot propagation cubes|Rockwool propagation cubes|Propagation trays|Peat pots|Cell pack containers|Propagation mat|Mist nozzle',
 'Dry foam|Floral foam|Styrofoam|Nosegay holder|Waterproof container tape|Sure-Stik cling','Sheet moss|Spanish moss|Sphagnum moss|Fern (greening) pins',
 'Granular fertilizer|Resin-coated fertilizer|Water soluble fertilizer|Fertilizer injector|Siphon injector|Hose-end sprayer','Compressed air sprayer|Duster|Fogger|Hose-end sprayer|Pest strips',
 'Impulse sprinkler|Oscillating sprinkler|Mist nozzle|Water breaker|Fogger','Drip emitter|Drip irrigation tape|Spaghetti tubing|Polyethylene pipe|PVC (polyvinyl chloride) pipe|Hose punch',
 'Hose repair coupling|Hose-end repair fitting|Hose-end washer','Irrigation timer|Solenoid valve|Greenhouse thermostat|Backflow preventer','pH testing meter|Soil moisture meter',
 'Water picks|Water tubes|Floral preservative|Glass vase','Glue gun|Glue pan|Glue sticks|Floral adhesive','Floral stem tape|Waterproof container tape|Sure-Stik cling',
 'Corsage pin|Fern (greening) pins|Wrist corsage holder|Corsage box','Ceramic container|Glass vase|Nursery container|Hanging basket|Pot covers|Peat pots|Cell pack containers','Corsage box|Bouquet sleeve|Pot covers',
 'Scoop shovel|Square point (flat) shovel|Bulb planter','Polyethylene film|Shade fabric','Cardette|Enclosure card','Hearing protection|Safety goggles|Dust mask',
 'Abney level|Clinometer|Altimeter|Relaskop|Scale stick','Angle gauge|Wedge prism|Relaskop','Diameter tape|Tree caliper|Scale stick|Log rule|Logger\'s tape|Bark gauge|Relaskop','Cant hook|Peavy|Timber tongs',
 'Endloader|Skidder|Yarder|Timber tongs|Bulldozer','Feller buncher|Harvester|Chainsaw|Delimber|Chipper|Stump grinder','Axe|Maul|Felling wedge|Chainsaw','Lopper|Pole saw|Pruning saw',
 'Ascender|Foot ascender|Tree climbers|Climbing harness|Carabiner|Pulley','Hand compass|Staff compass|GPS receiver|Jacob staff','Fiberglass measuring tape|Logger\'s tape|Hip chain',
 'Tally book|Tally meter|Data recorder','Fire rake|Fire swatter|Backpack fire pump|Bulldozer','Drip torch|Gas tank','Safety glasses|Safety hard hat|Chainsaw chaps|Ear protection|First aid kit|Fire shelter',
 'Dot grid|Planimeter|Stereoscope','Hypo-Hatchet|Tree marking gun','Tree planting hoe or bar|Increment borer','Fire weather kit|Flow/current meter|pH meter','Plant press|Hand lens|Cruising vest|Plastic flagging',
 'Round point shovel|Square point (flat) shovel|Scoop shovel|Spade|Trowel|Garden (spading) fork|Post-hole digger|Planting/earth/soil auger|Mattock|Pick|Hoe|Bulb planter|Rototiller|Soil sampling tube',
 'Bunker rake|Garden (bow) rake|Leaf rake|Thatch rake|Vertical mower|Core aerifier|Power blower|Rototiller','Broadcast (cyclone) spreader|Gravity (drop) spreader|Granular fertilizer|Ground/pelleted limestone|Fertilizer tablet|Resin-coated fertilizer|Fertilizer injector|Siphon proportioner',
 'Anvil-and-blade pruner|Hook-and-blade pruners|Loppers|Hedge shears|Power hedge trimmer|Pole pruner|Pruning saw|Bow saw|Chain saw|Grafting knife|Sharpening stone','Reel mower|Rotary mower|String trimmer|Edger (power or hand)|Vertical mower|Mower blade balancer|Power hedge trimmer',
 'Compressed air sprayer tank, pressurized|Pump sprayer tank, not pressurized|Hose-end sprayer|Fertilizer injector|Siphon proportioner','Bubbler head|Impact sprinkler|Oscillating sprinkler|Pop-up irrigation head|Mist nozzle|Water breaker|Soaker hose|Drip emitter|Polyethylene pipe|Solenoid valve',
 'Bark mulch|Landscape fabric|Edging|Erosion netting|Burlap|Shade fabric|Tree wrap|Peat moss|Sphagnum moss','Ball cart (B&B truck)|Wire tree basket|Burlap|Pot-in-pot units|Nursery container|Spade','Grafting band|Grafting knife|Tree wrap',
 'Measuring wheel|Tree caliper|Soil sampling tube','Dry-lock wall block|Cut-off machine|Edging','Hose repair coupling|Hose-end repair fitting|Hose-end washer|Soaker hose',
 // management
 'Root rot|Stem rot|Damping-off|Damping off|Fungus gnats|Shore flies|Insufficient water damage','Tospovirus (INSV and TSWV)|Thrips','Aphid|Aphids|Mealybugs|Whitefly|Whiteflies|Scale|Spider mite|Spider mites|Leafhopper|Thrips|Hemlock woolly adelgid',
 'Botrytis|Botrytis (gray mold)|Downy mildew|Leaf spot (black)|Powdery mildew|Rust|Anthracnose|Apple scab|Black spot|Cedar-apple rust|Needle cast','Canker|Fire blight|Black knot|Crown gall|Mistletoe|Rust',
 'Douglas-fir beetle|Eastern larch beetle|Fir engraver beetle|Ips engraver beetle|Mountain pine beetle|Spruce beetle|Western pine beetle|Dutch elm disease|Nematode|Emerald ash borer|Asian longhorned beetle|Borer|Climatic injury (snow, wind, frost, drought, hail)|Lightning damage',
 'Mechanical damage|Butt or heart rot|Canker|Crown gall|String trimmer injury|Wetwood or slime flux|Fire damage|Borer|Wildlife/livestock damage','Frost/freeze injury|Cold temperature (freeze)|Leaf scorch (drought/winter burn)|Sunscald|Insufficient water damage|Climatic injury (snow, wind, frost, drought, hail)',
 'Iron deficiency|Nitrogen deficiency|Phosphorus deficiency','Bagworm|Spongy moth|Tent caterpillar|Sawfly|Spruce budworm|Fir tussock moth|Cicada','Chemical damage|2,4-D injury','Leaf miner|Fungus gnats|Snails/slugs|Snail/slug|White grub',
 'Sudden oak death|Dutch elm disease|Butt or heart rot','Cold water damage|Ethylene damage|Insufficient water damage'
].map(group=>group.split('|'));
const short=name=>name.replace(/ \(satin.*$| \(mist bed\)| \(bypass pruners\)| \(1\/4.*$|, irrigation$/,'');
const classOf=new Map();classes.forEach((group,i)=>group.forEach(name=>{(classOf.get(name)||classOf.set(name,new Set()).get(name)).add(i)}));
const words=text=>new Set(text.toLowerCase().replace(/[^a-z ]/g,' ').split(/\s+/).filter(w=>w.length>3&&!/^(with|from|that|this|them|their|into|also|used|such|only|when|where|other|plants?|trees?|each|more|most|well|before|after|needs?|apply|avoid|remove|infected|keep)$/.test(w)).map(w=>w.replace(/(ing|ed|es|s)$/,'')));
const alikeText=(a,b)=>{const x=words(a),y=words(b);let n=0;for(const w of x)if(y.has(w))n++;return n>=2&&n/Math.min(x.size,y.size)>=.34};
const bucket=x=>{const k=kindsIn(x.cause);return /^Abiotic/.test(x.cause||'')?'abiotic':k.some(v=>['Insect','Arachnid','Mollusk'].includes(v))&&!k.some(v=>['Fungal','Bacterial','Viral','Water mold (oomycete)'].includes(v))?'animal':'disease'};
// True when offering b's use or management text beside a's could leave two defensible answers.
export function sameClass(a,b,field){
 if(a===b||a.name===b.name)return true;
 const ca=classOf.get(short(a.name)),cb=classOf.get(short(b.name));if(ca&&cb)for(const i of ca)if(cb.has(i))return true;
 if(field&&a[field]&&b[field]&&(a[field]===b[field]||alikeText(a[field],b[field])))return true;
 if(field==='manage'&&bucket(a)===bucket(b))return true;
 return false;
}
// A species and its own variety are never offered against each other.
export const sameTaxon=(a,b)=>a===b||a.startsWith(b+' ')||b.startsWith(a+' ');
const nounFor=x=>/mite/i.test(x.name)?'mite':/tick/i.test(x.name)?'pest (an arachnid)':/snail|slug/i.test(x.name)?'pest (a mollusk)':({machinery:'machine or item',tool:'item',wood:'wood',product:'forest product',weed:'weed',crop:'crop',insect:'insect',agent:'causal agent',beneficial:'beneficial organism',pest:'pest',disease:'disease'}[x.category]||'problem');
// Builds identification cards for a station. Every prompt stands on its own in words; `item` lets a screen add the picture.
export function identCards(station,rng=Math.random,limit=14){
 const pool=stationItems(station);if(!pool.length)return [];
 const names=cat=>[...new Set(pool.filter(x=>x.category===cat).map(x=>x.name))];
 return shuffle(pool,rng).slice(0,limit).map((x,i)=>{
  const same=names(x.category).filter(n=>n!==x.name),others=(same.length>=3?same:[...new Set(pool.map(p=>p.name))].filter(n=>n!==x.name));
  const pick=(answer,choices)=>shuffle([answer,...shuffle([...new Set(choices)].filter(c=>c!==answer),rng).slice(0,3)],rng);
  const base={station,item:x.id,key:'id/'+x.id};
  const named=x.name+(x.latin&&!/various/.test(x.latin)&&x.category!=='insect'?' ('+x.latin+')':'');
  // The prompt must not spell out its own answer, so the item's name is masked where a note mentions it.
  const esc=w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),first=x.name.split(/[ ,(]/)[0],shown=x.clue.replace(new RegExp(esc(x.name)+(first.length>4&&!/^(white|black|green|field|sweet|water|sugar|grain|round|square|plant|power|sheet|glass|floral|hose-end|irrigation|forage|pressure|safety|tree)$/i.test(first)?'|\\b'+esc(first)+'\\w*':''),'gi'),'this item');
  const variants=[{...base,prompt:'Identify this '+nounFor(x)+': '+shown,answer:x.name,options:pick(x.name,others),why:named+' · '+x.clue+(x.unchecked?' ('+uncheckedLabel+'.)':'')}];
  // Wood uses overlap too much to be diagnostic, so woods are identification-only.
  if(x.use&&x.category==='tool')variants.push({...base,key:base.key+'/use',prompt:x.name+': what is it used for?',answer:x.use,options:pick(x.use,pool.filter(p=>p.use&&p.category==='tool'&&!sameClass(x,p,'use')).map(p=>p.use)),why:x.name+' · '+x.clue+' '+x.use});
  if(x.cause&&kindOf(x.cause)){const kinds=['Fungal','Bacterial','Viral','Water mold (oomycete)','Abiotic (non-living cause)','Insect','Arachnid','Nematode'];variants.push({...base,key:base.key+'/cause',prompt:x.name+': what kind of cause is behind it?',answer:kindOf(x.cause),options:pick(kindOf(x.cause),kinds.filter(k=>!kindsIn(x.cause).includes(k))),why:x.name+' · '+x.cause+'.'})}
  if(x.manage&&x.category!=='beneficial')variants.push({...base,key:base.key+'/manage',prompt:x.name+': which response fits?',answer:x.manage,options:pick(x.manage,pool.filter(p=>p.manage&&p.category!=='beneficial'&&!sameClass(x,p,'manage')).map(p=>p.manage)),why:x.name+' · '+x.cause+'. '+x.manage});
  if(x.mouth){variants.push({...base,key:base.key+'/mouth',prompt:x.name+': which mouthparts does the national insect list give?',answer:x.mouth,options:pick(x.mouth,Object.values(mouthNames)),why:x.name+' · '+x.latin+' · '+x.mouth+' mouthparts.'+(x.note?' '+x.note:'')});
   variants.push({...base,key:base.key+'/impact',prompt:x.name+': which economic impact does the national insect list give?',answer:x.impact,options:pick(x.impact,Object.values(impactNames)),why:x.name+' · '+x.impact+'.'+(x.note?' '+x.note:'')})}
  if((x.category==='weed'||x.category==='crop')&&x.latin)variants.push({...base,key:base.key+'/latin',prompt:x.name+': which scientific name does the national list give?',answer:x.latin,options:pick(x.latin,pool.filter(p=>p.latin&&!sameTaxon(x.latin,p.latin)).map(p=>p.latin)),why:x.name+' · '+x.latin+'. '+x.clue});
  // Lead with the identification card; rotate the follow-up kinds for variety.
  const usable=variants.filter((q,n)=>!n||q.options.length>=3);
  return i%2||usable.length===1?usable[0]:usable[1+Math.floor(rng()*(usable.length-1))];
 }).filter(q=>q.options.length>1);
}
