import {mix} from './rules.mjs';
import {bowlRound} from './bowl.mjs';

const national='https://www.ffa.org/participate/cdes/';
const california='https://www.calagteachers.org/assets/docs/CurricularCode/CuricularCodeContests/Complete%20Code%202024-2025.pdf';
export const events=[
 ['Floriculture','National FFA',national+'floriculture/',['Floral studio','Greenhouse production','Flower sales','Field notebook','Floral tools & supplies ID','Floriculture disorders ID'],'F'],
 ['Nursery/Landscape','National FFA',national+'nursery-landscape/',['Landscape desk','Propagation bench','Plant clinic','Landscape estimating','Field notebook','Landscape pests & disorders ID','Landscape weeds ID','Landscape tools & supplies ID'],'N'],
 ['Agronomy','National FFA',national+'agronomy/',['Crop scouting','Grain and seed quality','Crop calculations','Weed ID','Crop ID','Insect ID','Disorder agents','Agronomy machinery ID (2017–2021 list)']],
 ['Forestry','National FFA',national+'forestry/',['Forestry fieldwork','Stand management','Forest inventory','Field notebook','Forestry equipment ID','Tree disorders ID','Forest products ID'],'T'],
 ['Environmental & Natural Resources','National FFA',national+'environmental-and-natural-resources/',['Watershed monitoring','Ecology and mapping','Monitoring calculations']],
 ['Floral Design','Georgia FFA','https://www.georgiaffa.org/floraldesigncde',['Floral studio','Design mechanics','Flower sales']],
 ['Land Evaluation','Georgia FFA','https://www.georgiaffa.org/landevaluation',['Soil profile','Land treatment','Slope survey']],
 ['Range','Texas FFA','https://www.texasffa.org/cde-range',['Range plants','Grazing decisions','Forage inventory']],
 ['Cotton','Texas FFA','https://texasffa.org/cde-cotton',['Lint color','Leaf grade']],
 ['Citrus Judging','California FFA',california+'#page=21',['Citrus quality','Fruit identification']],
 ['Vegetable Crop Judging','California FFA',california+'#page=335',['Vegetable identification','Market judging','Packout']],
 ['Fruit Tree Judging','California FFA',california+'#page=196',['Orchard structure','Tree placing and reasons']]
].map(([name,region,url,skills,track])=>({name,region,url,skills,track}));

// Cards describe observable evidence and ask for the decision it supports.
const written={
 'Tree placing and reasons':[
 ['Two young peach trees of the same age are trained to an open center. A has evenly distributed scaffolds; B has three branches rubbing in one sector. Which reason supports A?','A distributes its future fruiting framework more evenly','A must bear the sweeter cultivar','A must have received more water','Compare visible structural merit. Fruit flavor and irrigation history are unsupported.'],
 ['A bearing plum scores well for vigor but has crowded interior wood. Which statement gives a fair concession?','It shows good vigor, although its interior is more crowded','It is perfect because it is vigorous','Its trunk diameter proves its yield next season','A concession recognizes a genuine strength while explaining the trade-off.'],
 ['Which pair of observations best supports a placement on pruning quality?','Well-positioned renewal wood versus crossing, shaded shoots','Grower name versus farm size','Row number versus label color','Describe the resulting canopy and productive wood to support the placement.'],
 ['Two almond trees are being compared today. Which claim can a judge defend at the tree?','Tree 2 has wider scaffold distribution than tree 4','Tree 2 will always outyield tree 4','Tree 4 was never irrigated','A defensible reason compares trees directly on observable evidence.']],
 'Lint color':[
 ['An operator wants to compare the color of two lint samples. Which setup controls viewing conditions?','Use the same standardized light and reference standards','View one in sunlight and one under a warm lamp','Judge each through a different tinted cover','Illumination changes perceived color and can obscure meaningful differences.'],
 ['Two lint samples have equal visible leaf content but one appears yellower. Which assessment changes first?','Color assessment','Leaf content assessment','Staple length from color alone','Color and leaf are separate observations. Yellowness gives evidence for the former.'],
 ['A lint sample looks dull beside its reference. What additional color dimension accompanies yellowness in instrument classing?','Reflectance','Fiber length','Leaf fragment count','Reflectance describes how much light a sample reflects.'],
 ['A screen photograph has an unknown white balance. Which comparison is more defensible for an actual grade?','The physical lint against standards under controlled lighting','Only the uncalibrated photo','The brightest thumbnail','Screen processing and illumination can alter the perceived lint color.']],
 'Leaf grade':[
 ['One sample contains many visible pieces of leaf among the fibers. Which attribute should the judge compare with leaf standards?','Amount of leaf material','Fiber strength','Fiber fineness','Leaf grade describes the leaf matter remaining in ginned lint.'],
 ['Two samples have similar lint color but different amounts of leaf. How should the sheet reflect that?','Evaluate leaf and color independently','Give both the same leaf grade because colors match','Infer fiber strength from the leaf count','The Texas event records both leaf grade and color grade.'],
 ['A student pulls out the visible leaf fragments before judging. What did that change?','The sample being compared to the standards','Only the name on the sample','Only its reference lighting','Removing material makes the judged specimen unrepresentative of its original condition.'],
 ['Which note best documents a leaf-grade comparison?','B has visibly more leaf fragments across its exposed surface than A','B came from a larger farm','A feels longer when pulled','Describe the observed leaf material rather than unrelated production or fiber traits.']],
 'Citrus quality':[
 ['A market class requests sound, uniform mandarins. Which entry best fits?','A uniform lot with intact rind and characteristic maturity','The largest fruit mixed with several decaying ones','A mixed lot with one flawless fruit','Judge the entire entry against the class specification.'],
 ['Citrus fruit has a soft expanding lesion. Which attribute is most directly compromised?','Soundness','Number of segments','Cultivar name','A soft lesion is a condition defect that can reduce marketability.'],
 ['A buyer values juice yield. Which comparison directly measures it?','Juice mass per equal mass of fruit','Orange peel brightness alone','The largest fruit diameter alone','Equal starting mass makes a yield comparison meaningful.'],
 ['A judge gives reasons for placing one lemon lot above another. Which statement is strongest?','Lot 1 is more uniform in shape and has fewer rind injuries than lot 2','Lot 1 is always my favorite grower','Lot 1 won the previous class','Specific comparative observations explain the placing.']],
 'Greenhouse production':[
 ['Cuttings at the edge of a mist bench dry out first. What should you measure before changing the timer?','Water caught at several bench positions','Length of the middle cutting','Number of pots shipped','A catch test distinguishes uneven coverage from a schedule problem.'],
 ['Your greenhouse crop must bloom for a specific sale date. Which record best helps you plan the next batch?','Time from planting to saleable bloom under recorded conditions','Average pot color','Number of visitors to the shop','Crop timing depends on cultivar and growing conditions. Records connect both to a saleable stage.'],
 ['A hanging basket is full on one side and sparse on the other. What observation tests for unequal light?','Compare daily exposure on both sides','Count irrigation valves','Check flower color at noon only','One reading may miss long periods of shade. Compare light exposure over the day.'],
 ['Plants on one bench are stretching and shading one another. Which change directly reduces crowding?','Space the pots farther apart','Use taller labels','Move every pot closer to the center','Spacing lets light reach lower foliage and improves airflow.']],
 'Design mechanics':[
 ['A customer needs a hand-tied bouquet to travel upright. What should you test before delivery?','The binding holds the stems in position','All flower heads are the same size','The ribbon hides every leaf','A secure binding keeps the design together when it leaves the workbench.'],
 ['A low vessel tips when an asymmetrical branch is added. What change improves physical stability?','Use a heavier, broader base','Lengthen the same branch','Turn the vase for the photograph','The base must support the weight and offset of the branch.'],
 ['A design brief asks for rhythm. Which stem placement most clearly leads the eye?','Repeat a bloom along a gradually rising line','Place one bloom behind the container','Scatter all accents at equal visual weight','Repetition with progression directs attention through an arrangement.'],
 ['A bouquet will be photographed from every side. What check matters before delivery?','Rotate it and inspect the silhouette from all sides','Judge only the front elevation','Place all foliage against an imaginary wall','An all-around design needs a finished profile from multiple viewpoints.']],
 'Crop scouting':[
 ['A pale strip follows one pass of a fertilizer applicator. What do you inspect first?','Delivery records and outlets for that pass','The seed color from another field','The nearest tree line only','An abrupt equipment-width pattern suggests an application difference worth checking.'],
 ['To estimate weed pressure across a field, which sample is defensible?','Count at multiple representative points','Count only the worst patch','Count only at the gate','Representative samples measure the field. Map unusual patches separately.'],
 ['Older corn leaves yellow first in a V from tip toward midrib. Which shortage merits testing?','Nitrogen','Calcium','Iron','Nitrogen is mobile in the plant. Older-leaf symptoms and the corn midrib pattern support testing for nitrogen deficiency.'],
 ['A crop has irregular patches of weak growth. What comparison helps a diagnostic lab?','Paired samples from affected and nearby healthy areas','Only the driest dead stems','One bag mixing healthy and affected roots','Paired samples preserve contrasts in plants and soil.']],
 'Grain and seed quality':[
 ['Two seed lots have equal germination but different purity. What compares usable seed most directly?','Pure live seed fraction','Bag volume','Gross seed count alone','Multiply purity by germination, both expressed as fractions.'],
 ['A grain probe will sample a truckload. Which plan reduces bias?','Probe multiple positions and combine representative increments','Skim only the top center','Take one handful at the tailgate','Moisture, fines and damaged kernels can vary within the load.'],
 ['Two grain lots have similar appearance. Which measurement directly informs drying needs?','Kernel moisture content','Number of truck axles','Seed coat color','Moisture determines how much water must be removed for a specified storage target.'],
 ['A buyer specifies freedom from foreign material. Which observation is directly relevant?','Pieces of stems and noncrop seeds in the sample','Kernel width variation within the variety','Size of the combine header','Non-grain material can reduce usable yield and affect a delivery grade.']],
 'Stand management':[
 ['The objective is to give selected crop trees more growing space. Which action addresses competition?','Thin competing stems around selected trees','Remove all regeneration across the stand','Measure heights without changing density','Thinning can release crowns and redistribute growing space.'],
 ['After a harvest the manager wants evidence of regeneration. What should the crew count?','Established seedlings and saplings by species','Only remaining merchantable stems','Only stumps at the landing','Young stems indicate what could form the next stand.'],
 ['Two timber offers use different volume units. What must be reconciled before comparing price?','Units, scaling basis and sale terms','The colors of the bids','Only the highest written number','A price is meaningful only against a comparable quantity and contract.'],
 ['A woodland has dead trees and the plan calls for cavity habitat. What should be inventoried?','Standing snags and existing cavities','Only living tree heights','Only annual seed production','Snags can supply cavities and habitat, so retaining appropriate trees serves that objective.']],
 'Watershed monitoring':[
 ['You want to test whether runoff from a site raises stream turbidity. Which comparison is strongest?','Upstream and downstream samples during the same runoff event','One downstream sample during drought','Rainfall from a different watershed','Paired locations during the event help isolate a local change.'],
 ['After rain, soil washes from bare banks into a creek. Which planting plan targets sediment delivery?','Establish a vegetated riparian buffer','Clear cover along the flow path','Mow right to the waterline','Vegetation slows overland flow and roots stabilize soil.'],
 ['Water looks clear, but a nutrient problem is suspected. What should you do?','Measure the nutrient in a representative water sample','Declare the water nutrient-free','Measure water depth only','Dissolved nutrients may be invisible. Test for the substance of interest.'],
 ['Different teams compare dissolved oxygen in the same pond. Which detail should accompany the results?','Sampling depth, time and temperature','Only the boat color','Only the calendar year','Oxygen can vary through the day, with depth and with water temperature.']],
 'Ecology and mapping':[
 ['On a contour map, closely spaced contours indicate what terrain?','A steeper slope','A wider floodplain in every case','A change in map north','The same elevation change occurs over a shorter horizontal distance.'],
 ['You need to find a rare plant patch next season. What field record is most useful?','Coordinates, datum, date and habitat notes','Only a common name','Only the length of the trail','Location reference and site notes make repeat visits more reliable.'],
 ['An invasive plant removal is being evaluated. Which study best tests recovery?','Repeat fixed-plot surveys in treated and comparison areas','Photograph only the best spot once','Count only removed plants on work day','Repeated comparable observations distinguish recovery from background change.'],
 ['Two vegetation surveys used different plot sizes. What allows a fair density comparison?','Express counts per unit area','Compare raw totals only','Keep only the larger plot','Density standardizes counts to the same area.']],
 'Soil profile':[
 ['A pit shows a dark surface horizon over a clay-enriched subsoil. Which feature distinguishes the layers here?','Changes in color and texture with depth','Direction of the nearest fence','Number of grass seed heads','Horizon descriptions record visible and tactile differences down the profile.'],
 ['A dense restrictive layer is only 20 cm below the surface. What rooting limitation follows?','Limited effective soil depth','Extra room for deep roots','Guaranteed drought resistance','The depth roots can penetrate determines usable rooting volume.'],
 ['A moist sample feels gritty and will barely form a ribbon. Which fraction is most evident?','Sand','Clay','Organic litter alone','Sand feels gritty. Strong, long ribbons suggest more clay.'],
 ['Gray zones with rusty mottles occur below the surface. What should you investigate?','Seasonal saturation and drainage','Wind speed only','Crop variety alone','Alternating wet and aerated conditions can redistribute iron and leave redox features.']],
 'Land treatment':[
 ['A long cultivated slope has narrow runoff channels. Which practice follows lines of equal elevation?','Contour farming','Straight rows up and down the slope','Bare fallow along the fall line','Contour operations cross the direction of steepest descent and can slow runoff.'],
 ['Water repeatedly concentrates in a natural swale. What treatment can carry it with less erosion?','A properly designed grassed waterway','Freshly tilled bare soil in the swale','Removal of cover from the flow path','Permanent cover protects the channel while runoff passes through.'],
 ['Why record past erosion and slope separately during a land evaluation?','One describes prior soil loss and one describes terrain','Both measure the same depth','Slope directly measures fertility','Land-use decisions consider both existing damage and potential limitations.'],
 ['A steep, shallow site is highly erosion-prone under annual tillage. Which alternative best protects soil?','Maintain suitable perennial cover','Increase bare-soil periods','Work soil down the slope','Continuous cover reduces exposure and roots help hold soil.']],
 'Range plants':[
 ['A forage plant has narrow blades with parallel veins and hollow, jointed stems. Which broad group fits?','Grass','Broadleaf forb','Woody shrub','Grasses have nodes on their stems and commonly have parallel-veined leaves.'],
 ['A plant has persistent woody stems branching near ground level. Which range life form fits?','Shrub','Annual grass','Herbaceous forb','Woody stems remain above ground between growing seasons.'],
 ['Which observation distinguishes a perennial from an annual in a permanent plot?','The same established individual regrows in later years','Many seedlings appear once','Flowers open at noon','A perennial individual survives across years. Annual populations can return from seed.'],
 ['A desirable perennial declines as heavy grazing persists on a particular site. What response is being recorded?','A decreaser response on that site','A change in botanical family','Proof that the plant is an annual','Response categories describe abundance under a grazing history and site context.']],
 'Grazing decisions':[
 ['Preferred plants are repeatedly grazed while patches farther from water remain tall. What should you evaluate?','Distribution of animals and access to water','Flower color alone','Only pasture acreage','Uneven use can arise from where animals spend time.'],
 ['Forage growth falls sharply in a drought. Which response reduces grazing demand?','Reduce animal numbers or grazing duration','Assume last year’s forage supply','Increase stocking immediately','Demand must be matched to the smaller forage supply.'],
 ['A grazed pasture is compared with a nearby exclusion cage. What does the cage help estimate?','Forage growth without grazing','Total annual rainfall','Species identity from height alone','Protected growth provides a reference for interpreting utilization.'],
 ['Why record plant composition as well as standing forage weight?','Equal weights can come from very different plant communities','Weight always identifies the dominant species','Composition measures rainfall directly','Changes in species can affect forage value and site condition.']],
 'Vegetable identification':[
 ['Which edible structure is harvested from asparagus?','Young shoot','Storage root','Seed pod','Asparagus spears are emerging shoots harvested before they branch.'],
 ['Which edible structure forms the eyes on a potato?','Buds on a stem tuber','Root hairs on a taproot','Ovules in a fruit','The eyes are buds. Their presence helps identify the potato as modified stem tissue.'],
 ['Which part of broccoli is most prominent in the usual market head?','An immature flower cluster','A swollen taproot','A ripe seed capsule','The head is harvested while its flower buds are compact.'],
 ['Celery stalks sold in a bunch are primarily which structures?','Leaf petioles','Flower scapes','Storage roots','The fleshy petiole connects the leaf blade to the stem.']],
 'Market judging':[
 ['A carrot class calls for five uniform, sound roots. Which lot best meets the brief?','Five similarly sized smooth roots without decay','Five giant roots with deep cracks','A mixed lot containing one exceptional root','Soundness and uniformity apply to the entire entry.'],
 ['Which comparison gives the strongest reason for placing pepper lot A above B?','A has firmer walls and fewer sunken lesions than B','A is simply better','A came from the closest farm','Comparative reasons cite observable differences relevant to market quality.'],
 ['A snap bean class rewards tender pods. Which defect weighs against a lot?','Bulging mature seeds and tough fibrous pods','Consistent characteristic color','Uniform pod length','Overmaturity reduces tenderness in a fresh snap-bean class.'],
 ['Two tomato entries differ in size. What should determine how you use size in placing them?','The class specification and characteristic size for the type','Always favor the single largest fruit','Always favor the smallest lot','Judge comparable entries against the market brief, maturity and condition.']],
 'Orchard structure':[
 ['A training brief calls for a central leader. Which young tree best fits?','One dominant upright leader and spaced scaffold branches','Three equal leaders from one narrow fork','A trunk with all scaffolds on one side','A dominant axis and distributed scaffolds fit the stated training system.'],
 ['Two large limbs meet at a narrow fork with included bark. Which quality concern should be recorded?','Weak branch attachment','Superior pollination','Incorrect fruit color','Included bark can weaken a branch union under load.'],
 ['On a grafted orchard tree, a shoot grows from below the graft union. Which tissue produced it?','Rootstock','Scion cultivar','Pollen donor','A shoot originating below the union belongs to the rootstock.'],
 ['You are comparing two trees trained to an open center. Which observation supports the higher placing?','Well-spaced outward scaffolds admitting light into the center','Dense upright shoots filling the center','Crossing scaffolds that rub together','An open-center framework distributes limbs around a light-admitting interior.']],
 'Fruit identification':[
 ['Which part of an orange supplies the colored zest?','The flavedo (outer colored rind)','The white pith alone','The juice vesicles','The colored outer rind contains aromatic oil glands.'],
 ['A citrus fruit has a leathery aromatic rind and juice-filled segments. What is this specialized berry called?','Hesperidium','Pome','Samara','A hesperidium is the characteristic fruit structure of citrus.'],
 ['A judge needs a repeatable measure of soluble solids in expressed fruit juice. Which instrument is appropriate?','Refractometer','Soil penetrometer','Diameter tape','A refractometer estimates soluble solids from refractive index.'],
 ['A tasting panel compares varieties. What makes its observations more interpretable?','Compare fruit at comparable maturity and record the stage','Choose green fruit from only one variety','Pool all labels before recording','Maturity affects firmness, sugar and acidity. Recording it helps separate variety from stage.']]
};

// Units and assumptions are supplied in the problem so the computation is unambiguous.
function calculations(skill,a,b){
 switch(skill){
 case 'Flower sales':return [
  [`An arrangement uses ${a} roses at 3 coins and ${b} filler stems at 2 coins. What is the material cost?`,3*a+2*b,'Add the extended cost of each kind of stem.'],
  [`A wedding order needs ${a} bouquets of ${b} stems. You have ${a} stems. How many more do you need?`,a*(b-1),'Subtract stems in stock from bouquets times stems per bouquet.'],
  [`A studio charges ${a*10} coins. Materials cost ${a*3} and labor costs ${a*2}. How many coins remain before overhead?`,5*a,'Deduct both direct costs from revenue.']];
 case 'Landscape estimating':return [
  [`A rectangular bed is ${a} m by ${b} m. How many square meters of fabric cover it before overlap?`,a*b,'Multiply length by width.'],
  [`A plan uses 1 cm for 2 m. A path measures ${a} cm on paper. What is its real length in meters?`,2*a,'Multiply the drawing measurement by the scale factor.'],
  [`A straight hedge runs ${a*b} m. Place shrubs every ${b} m with one at each end. How many shrubs?`,a+1,'Divide length by spacing, then add one for the other endpoint.']];
 case 'Crop calculations':return [
  [`A ${a}-hectare field needs ${b*10} kg of seed per hectare. How many kg are needed?`,a*b*10,'Multiply application rate by area.'],
  [`A seed lot is 80% pure and 90% of its pure seed germinates. How many kg of pure live seed are in ${a*100} kg?`,72*a,'Multiply bulk weight by 0.80 and by 0.90.'],
  [`A strip trial yields ${a*b} kg from ${b} equal plots. What is mean yield per plot in kg?`,a,'Divide total yield by plot count.']];
 case 'Forest inventory':return [
  [`A 0.1 ha plot contains ${a+b} qualifying stems. Estimate stems per hectare.`,10*(a+b),'Divide the count by the sampled area.'],
  [`A sale includes ${a*1000} board feet at ${b*100} coins per thousand board feet. What is the sale value?`,a*b*100,'Convert board feet to thousands before multiplying by price.'],
  [`You survey ${a} plots of 0.1 ha in a ${a*2}-ha stand. What percent of the stand did you sample?`,5,'Divide combined sample area by stand area and multiply by 100.']];
 case 'Monitoring calculations':return [
  [`Vegetation covers ${a*5} of 100 grid intersections. What percent cover do you estimate?`,a*5,'Divide hits by intersections and multiply by 100.'],
  [`Three sample plots have ${a}, ${a+b} and ${a+2*b} seedlings. What is the mean count?`,a+b,'Add the three counts and divide by three.'],
  [`A map shows a riparian strip ${a*10} m long and ${b} m wide. What is its area in square meters?`,10*a*b,'Multiply the two perpendicular dimensions.']];
 case 'Slope survey':return [
  [`Elevation rises ${a} m over 100 m horizontally. What is the percent slope?`,a,'Slope percent is rise divided by horizontal run times 100.'],
  [`A ${b}% slope extends ${a*100} m horizontally. How many meters of elevation change is that?`,a*b,'Multiply horizontal distance by slope as a fraction.'],
  [`Two points are ${a} contour intervals apart in elevation. Each interval is ${b} m. What is their elevation difference in meters?`,a*b,'Multiply the number of intervals by the elevation interval.']];
 case 'Forage inventory':return [
  [`A pasture has ${a} hectares with ${b*100} kg of dry forage per hectare. Estimate total dry forage in kg.`,a*b*100,'Multiply the sampled mass per area by pasture area.'],
  [`A manager allocates 25% of ${a*400} kg of standing forage to livestock. How many kg are allocated?`,a*100,'Multiply standing forage by the stated allocation fraction.'],
  [`A grazing plan budgets ${a*b*10} kg of available forage. The herd uses ${b*10} kg per day. How many days does the budget cover?`,a,'Divide available dry forage by daily demand.']];
 case 'Packout':return [
  [`Of 100 peppers, ${a} have decay and ${b} different peppers are undersized. How many meet the brief if the others pass?`,100-a-b,'Subtract both nonoverlapping defect counts.'],
  [`A packing shed grades ${a*100} kg of beans and packs 80% for fresh sale. How many kg are packed?`,80*a,'Multiply incoming weight by the marketable fraction.'],
  [`There are ${a*b+1} marketable heads. Each full crate holds ${b}. How many completely full crates can ship?`,a,'Divide by crate capacity and count only full crates.']];
 default:return [];
 }
}
export function eventPool(event,pool){
 return event.track?pool.filter(p=>p.ref.some(ref=>ref.startsWith(event.track))):pool;
}
export function eventSkills(event,pool){
 return event.skills.filter(skill=>skill!=='Field notebook'||eventPool(event,pool).length>1);
}
export function eventRound(event,pool,focus,limit,recent=[],rng=Math.random){
 const skills=eventSkills(event,pool);
 const rotation=focus==='All event skills'?mix(skills,rng):skills.filter(s=>s===focus);
 const decks=rotation.map(station=>{
  let cards;
  if(written[station]){
   cards=written[station].map(([prompt,answer,b,c,why],i)=>({key:station+'/'+i,station,prompt,answer,options:mix([answer,b,c],rng),why}));
  }else{
   const tasks=calculations(station,3+Math.floor(rng()*12),2+Math.floor(rng()*7));
   cards=tasks.length?tasks.map(([prompt,value,why],i)=>({key:station+'/'+i,station,prompt,answer:String(value),options:[],numeric:true,typed:true,why:why+' The result is '+value+'.'})):bowlRound(eventPool(event,pool),station,12,recent,rng);
  }
  return mix(cards,rng).sort((a,b)=>recent.lastIndexOf(a.key)-recent.lastIndexOf(b.key));
 });
 const result=[];
 while(result.length<limit&&decks.some(deck=>deck.length)){
  for(const deck of decks)if(deck.length&&result.length<limit)result.push({...deck.shift(),event:event.name});
 }
 return result;
}
