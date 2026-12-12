import {mix,distractors} from './rules.mjs';
import {identStations,identCards} from './ident.mjs';

// Each station card stores a prompt, a correct response, two alternatives and feedback.
const banks = {
 'Propagation bench': [
  ['A client wants 40 plants identical to a striped cultivar. Which starting material best preserves its pattern?', 'Cuttings from true-to-type shoots', 'Seeds from its open-pollinated flowers', 'Pollen from its largest flower', 'Cuttings copy the donor shoot. Seedlings inherit a new combination of traits.'],
  ['An unrooted leafy cutting wilts in moist medium. What adjustment reduces water loss while roots form?', 'Raise humidity around the leaves', 'Double the fertilizer concentration', 'Move it into direct midday sun', 'Leaves can lose water faster than a rootless stem can replace it. Humid air slows that loss.'],
  ['A grower scratched the hard seed coat before sowing. What barrier was the grower addressing?', 'A coat that restricts water entry', 'A requirement for cold exposure', 'A shortage of stored carbohydrate', 'Scarification opens a hard coat to water. Stratification is a temperature treatment.'],
  ['Seedlings raised indoors scorch on their first sunny afternoon outside. How should the next batch be moved?', 'Increase outdoor exposure gradually', 'Remove all leaves before moving', 'Keep them in darkness the previous day', 'Hardening off gives seedlings time to adjust to brighter light, wind and outdoor temperatures.'],
  ['You divide a clumping perennial. Which piece has the best chance of establishing?', 'A rooted section with a viable shoot bud', 'A loose leaf blade without a node', 'A piece of old flower stalk alone', 'A division carries roots and a growing point so it can resume both water uptake and shoot growth.'],
  ['A shoot has rooted while still attached to its parent. What propagation method did you use?', 'Layering', 'Grafting', 'Seed stratification', 'In layering, the parent supports the shoot while it develops its own roots.']
 ],
 'Plant clinic': [
  ['A plant wilts although its pot is heavy and wet. What should you check first?', 'Drainage and root condition', 'Whether it needs another soaking', 'Whether the flowers need pollinating', 'Wilt signals poor water supply to leaves. Saturated roots can lack oxygen even when water is plentiful.'],
  ['Several trays wilt only at one end of a drip line. What measurement would best test an irrigation problem?', 'Compare emitter output over the same time', 'Count flowers at each end', 'Measure only the air temperature', 'Catching water for equal intervals reveals a delivery difference before you change the whole schedule.'],
  ['New growth is sticky, with clusters of small soft-bodied insects underneath. Which observation most supports aphids?', 'Honeydew and shed white skins', 'Silvery trails across the soil', 'Clean semicircles cut from leaf edges', 'Aphids feed on sap, excrete honeydew and leave cast skins as they grow.'],
  ['A pest appears on two incoming pots. What is the best first step before placing them on the sales bench?', 'Isolate and inspect the shipment', 'Distribute the pots among several benches', 'Mix the incoming soil into other pots', 'Isolation limits spread while you identify the pest and its extent.'],
  ['Young plants lean toward one side of the greenhouse. Which reading would best test your first hypothesis?', 'Light levels on opposite sides', 'Flower diameter at midday', 'Depth of each pot label', 'Shoots often grow toward stronger light. Comparing both sides tests for uneven illumination.'],
  ['A grower suspects high soluble salts after leaf margins burn. Which test directly addresses that hypothesis?', 'Electrical conductivity of a medium extract', 'Air humidity above the bench', 'Soil pH alone', 'Dissolved ions conduct electricity. Conductivity helps assess total soluble salts but does not identify each ion.']
 ],
 'Floral studio': [
  ['In a low dinner centerpiece, the tallest stems block conversation. What revision best meets the brief?', 'Build width with a low focal cluster', 'Raise the focal cluster to seated eye level', 'Add upright line stems in the center', 'A low profile preserves seated sightlines while the focal cluster still draws attention.'],
  ['Your crescent arrangement reads as a tight ball. What would most clearly establish the silhouette?', 'Extend curved line material at the tips', 'Fill every gap between the flowers', 'Make every stem the same length', 'Curved line material traces the outer sweep. Open space helps the crescent read clearly.'],
  ['A bouquet has three equally dominant, widely spaced blooms. How can you create one focal area?', 'Group dominant blooms around one visual center', 'Space all dominant blooms farther apart', 'Give every filler stem equal prominence', 'Grouping creates emphasis and gives the eye a starting point.'],
  ['A florist wants a complementary palette around violet blooms. Which color sits opposite violet on a traditional color wheel?', 'Yellow', 'Blue', 'Red-violet', 'Yellow and violet form a complementary pair. Neighboring hues such as blue-violet create a closer harmony.'],
  ['A delivery of sensitive cut flowers will share a room with ripening apples. What should the florist do?', 'Store the ripening fruit separately', 'Wrap the fruit and flowers together', 'Stand the flower stems in deeper water only', 'Ripening fruit releases ethylene, which can accelerate senescence in sensitive cut flowers.'],
  ['Before stems go into a vase, which foliage should be removed first?', 'Leaves below the intended waterline', 'Every leaf above the waterline', 'Only the smallest leaf on each stem', 'Submerged foliage decays and increases microbial growth in vase water.']
 ],
 'Landscape desk': [
  ['Two trees fit beside a building today. Which dimension best predicts a future conflict with the wall?', 'Mature crown spread', 'Current nursery pot width', 'Current trunk circumference alone', 'Allow space for the mature crown when selecting a planting position.'],
  ['A newly planted tree disappears into the soil like a fence post. What feature should you locate to check planting depth?', 'The trunk flare', 'The highest lateral twig', 'The lowest remaining leaf', 'The flare is where the trunk broadens into structural roots. A buried flare can indicate excessive depth.'],
  ['Two beds share one valve. One needs frequent irrigation and the other needs little. What change best reduces waste?', 'Group plants into separate water-use zones', 'Run both beds on the wetter schedule', 'Increase pressure to both beds', 'Grouping similar water needs lets each zone receive an appropriate schedule.'],
  ['A client wants a view from a path into a layered border. Which arrangement usually keeps all layers visible?', 'Low plants near the path and taller plants behind', 'Tallest plants along the entire front edge', 'Random heights in a single tight row', 'A graduated border reveals foliage and blooms at several heights from the main viewpoint.'],
  ['A bed stays sunny in early spring but darkens after overhead branches leaf out. Which site observation matters for summer plants?', 'Hours of light after the canopy fills', 'The light reading before bud break alone', 'The number of flowers on the canopy trees', 'Deciduous shade changes with the season. Match the site during the period the planting must perform.'],
  ['A new tree is mulched in a cone against its trunk. What adjustment protects its bark?', 'Pull mulch away from the trunk', 'Pack the cone firmly against the bark', 'Cover the flare with another layer', 'A mulch ring can conserve moisture over the roots while leaving the trunk and flare exposed.']
 ],
 'Forestry fieldwork': [
  ['A winter twig has two buds directly across from one another at each node. How do you record the arrangement?', 'Opposite', 'Alternate', 'Whorled in threes', 'Opposite buds occur as a pair at a node. Alternate buds occur singly at successive nodes.'],
  ['A branch appears to have many small leaves. Where should you look to distinguish a whole compound leaf from one leaflet?', 'For an axillary bud at the leaf base', 'For a tooth on the blade edge', 'For the longest vein in each blade', 'The bud sits where the whole leaf attaches to the twig. Individual leaflets lack that axillary bud.'],
  ['You inventory trees on level ground using the US diameter-at-breast-height convention. Where do you measure a straight trunk?', '4.5 feet above the ground', 'At the root flare', 'Halfway to the lowest live branch', 'A standard measurement height makes trunk diameters comparable across trees and inventories.'],
  ['A stand has many seedlings but few saplings. What comparison would best test whether browsing limits recruitment?', 'Compare fenced and unfenced seedling plots', 'Count cones on only the tallest tree', 'Measure the widest stump once', 'An enclosure excludes browsing animals. Comparing otherwise similar plots tests survival and growth under browsing pressure.'],
  ['You need a repeatable estimate of tree density across a stand. Which sampling plan is best?', 'Count stems in representative plots of known area', 'Count only trees beside the access road', 'Record only the five largest crowns', 'Known plot areas allow counts to be scaled, and representative placement reduces selection bias.'],
  ['A tree drops its needles every autumn and regrows them in spring. How should you describe its habit?', 'Deciduous', 'Evergreen', 'Herbaceous annual', 'Deciduous describes seasonal leaf loss. Some conifers shed all their needles seasonally.']
 ]
};
export const mixed = 'Mixed challenge';
export const identStationNames = Object.keys(identStations);
export const stations = [...Object.keys(banks), 'Field notebook', 'Nursery calculations', ...identStationNames];
function stationCards(station, pool, rng) {
 if (identStations[station]) return identCards(station, rng);
 if (station === 'Field notebook') {
  return mix(pool,rng).slice(0,12).map(p=>{
   const alternatives=mix([...new Set(distractors(pool,p).map(o=>o.clue))].filter(c=>c!==p.clue),rng).slice(0,3);
   return {id:p.id,station,prompt:'Which field-guide observation is recorded for '+p.n+' ('+p.s+')?',answer:p.clue,options:mix([p.clue,...alternatives],rng),why:p.n+' · '+p.clue,key:'field/'+p.id};
  }).filter(q=>q.options.length>1);
 }
 if (station === 'Nursery calculations') {
  const n=3+Math.floor(rng()*8), rows=2+Math.floor(rng()*6), cost=2+Math.floor(rng()*7);
  const tasks=[
   [n+' trays each have '+rows+' rows of 6 cells. How many seeds fill every cell?',n*rows*6,'Multiply trays × rows × cells per row.'],
   ['You need '+(n*12-3)+' liners. Trays are sold in packs of 12 liners. How many whole trays must you buy?',n,'Divide the required liners by 12 and round up to a whole tray.'],
   ['A '+n+' m by '+rows+' m bed needs a 5 cm mulch layer. How many liters of mulch is that?',n*rows*50,'5 cm is 0.05 m. Multiply area by depth, then multiply cubic meters by 1,000 to get liters.'],
   ['You sell '+n+' bouquets for '+(cost+rows)+' coins each. Materials cost '+cost+' coins per bouquet. What is the total margin before labor?',n*rows,'Subtract material cost per bouquet from its price, then multiply by the quantity sold.'],
   ['Of 100 seeds sown, '+(60+3*n)+' germinated. At that rate, how many of 200 seeds would you expect to germinate?',2*(60+3*n),'Double the observed count because the new batch is twice as large.'],
   ['You count '+(n+rows)+' trees in a 0.1-hectare plot. What stem density does that estimate per hectare?',10*(n+rows),'Divide the stem count by 0.1 hectare, equivalent to multiplying by ten.']
  ];
  return tasks.map(([prompt,value,method],i)=>({station,prompt,answer:String(value),options:[],typed:true,numeric:true,why:method+' The result is '+value+'.',key:'calc/'+i}));
 }
 return banks[station].map(([prompt,answer,b,c,why],i)=>({station,prompt,answer,why,options:mix([answer,b,c],rng),key:station+'/'+i}));
}
export function bowlRound(pool,topic,limit,recent=[],rng=Math.random){
 const order=topic===mixed?mix(stations,rng):[topic];
 const decks=order.map(station=>mix(stationCards(station,pool,rng),rng).sort((a,b)=>Number(recent.includes(a.key))-Number(recent.includes(b.key))));
 const out=[];
 while(out.length<limit && decks.some(d=>d.length)){
  for(const deck of decks)if(deck.length&&out.length<limit)out.push(deck.shift());
 }
 return out;
}
