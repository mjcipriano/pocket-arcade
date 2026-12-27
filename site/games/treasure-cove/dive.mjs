// The dive: a scrolling underwater scene. The world is plain DOM (so every find is a real button),
// with one canvas on top for fish, bubbles and sparkles.
import {fx} from '../../shared/feedback.mjs';
import {ITEM,AREA,QUALITY} from './items.mjs';
import {W,H,floorY,ceilY,layout,SIGNATURE} from './layout.mjs';
import {THEME,nearSVG,farSVG} from './scene.mjs';
import {itemHTML,mermaidSVG,creatureSVG,CREATURES,clamSVG,chestSVG,rockSVG,moundSVG,grapesSVG,chestKeySVG,kelpFrond,hullSVG,satchelIcon,slabSVG,grassTuft,crateSVG,bellSVG,hasPainted,paintedURL} from './art.mjs';
import {gearValue} from './state.mjs';
import {rng,dayKey} from './rng.mjs';

const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const esc=s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));

export function startDive(root,ctx){
  const {state,area}=ctx,theme=THEME[area];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const capacity=gearValue(state,'satchel'),maxSpeed=215*gearValue(state,'fin'),brush=gearValue(state,'brush');
  const seed=dayKey()+':'+state.dives,r=rng('dive:'+area+':'+seed);
  const plan=layout(area,seed,{tutorial:ctx.tutorial,tide:ctx.tide,seen:state.seen,dailyOpen:!state.daily.caught});
  const bag=[],pocket={key:false,grapes:false};
  let left=ctx.tideSeconds||gearValue(state,'charm'),total=left,turning=false,ended=false,paused=false,time=0,raf=0,last=0;
  let tutStep=ctx.tutorial?0:-1,swum=0,dailyCaught=false;

  root.innerHTML=`<div class="dive area-${area}" tabindex="0" aria-label="${esc(AREA[area].name)}. Touch and hold to swim. Finds are buttons." style="--w0:${theme.water[0]};--w1:${theme.water[1]};--w2:${theme.water[2]};--ray:${theme.ray}">
    <div class="far"></div>
    <div class="rays" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    <div class="world"><div class="near"></div><div class="ships" aria-hidden="true"></div><div class="things"></div><div class="nori" aria-hidden="true">${mermaidSVG()}</div><div class="fronds" aria-hidden="true"></div></div>
    <canvas class="fx" aria-hidden="true"></canvas>
    <div class="edge" aria-hidden="true" hidden>➤</div>
    <div class="hud">
      <div class="tide" role="img" aria-label="Tide"><span>Tide</span><div class="tide-bar"><i></i></div></div>
      <div class="pocket" aria-live="polite"></div>
      <button class="bagbtn" type="button">${satchelIcon()}<b>0/${capacity}</b></button>
      <button class="homebtn" type="button">Head home</button>
    </div>
    <div class="coach" hidden><span class="coach-face"></span><p></p></div>
  </div>`;
  const el=root.firstElementChild,q=s=>el.querySelector(s);
  const world=q('.world'),things=q('.things'),nori=q('.nori'),far=q('.far'),canvas=q('.fx'),g=canvas.getContext('2d'),coach=q('.coach'),edge=q('.edge');
  if(hasPainted('backdrop-'+area)){far.style.background=`url("${paintedURL('backdrop-'+area)}") center/cover`}
  q('.near').innerHTML=nearSVG(area,plan.seed);
  // swaying kelp (more of it in the forest), some in front of the mermaid
  const fronds=q('.fronds');let frondHTML='';
  const kelpN=area==='kelp'?26:area==='trench'?6:area==='pools'?4:area==='grotto'?3:area==='meadow'?0:10;
  for(let i=0;i<kelpN;i++){const x=r.range(40,W-40),h=r.range(area==='kelp'?260:120,area==='kelp'?620:300),fy=floorY(area,x);
    frondHTML+=`<i class="frond${r.chance(.3)?' front':''}" style="left:${Math.round(x)}px;top:${Math.round(fy-h+8)}px;animation-delay:${(-r()*6).toFixed(1)}s;animation-duration:${r.range(5,8).toFixed(1)}s">${kelpFrond(Math.round(h),i%2)}</i>`}
  if(area==='meadow')for(let i=0;i<46;i++){const x=r.range(30,W-30),h=Math.round(r.range(90,200)),fy=floorY(area,x);
    frondHTML+=`<i class="frond grass${r.chance(.25)?' front':''}" style="left:${Math.round(x)}px;top:${Math.round(fy-h+10)}px;margin-left:-50px;animation-delay:${(-r()*5).toFixed(1)}s;animation-duration:${r.range(3.4,5.6).toFixed(1)}s">${grassTuft(h,r.int(6,9),i%2)}</i>`}
  // rock-pool anemones fold shut when Nori brushes past
  const anems=[];
  if(area==='pools')for(let i=0;i<9;i++){const x=Math.round(r.range(120,W-80)),y=Math.round(floorY(area,x))-10,col=r.pick(['#ff8fa8','#ffb26b','#c79bf2','#7fe0c8']);anems.push({x,y});
    frondHTML+=`<i class="anem" style="left:${x}px;top:${y}px"><svg viewBox="0 0 60 50" width="60" height="50" aria-hidden="true"><g class="anem-arms" stroke="${col}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M30 34Q14 24 8 10M30 34Q22 20 20 4M30 34Q30 18 30 2M30 34Q38 20 40 4M30 34Q46 24 52 10"/></g><path d="M14 48Q14 30 30 30Q46 30 46 48Z" fill="#e8739a" stroke="#27384f" stroke-width="2.5"/></svg></i>`}
  fronds.innerHTML=frondHTML;
  const anemEls=[...fronds.querySelectorAll('.anem')];
  if(area==='grotto'){const gl=document.createElement('div');gl.className='gloom';gl.setAttribute('aria-hidden','true');el.insertBefore(gl,canvas)}
  const gloom=q('.gloom');

  // ── view and camera ──
  let vw=1,vh=1,zoom=1,dpr=1;const cam={x:0,y:0};
  function resize(){
    const b=el.getBoundingClientRect();if(!b.width)return;
    // Fit the view to the shorter side, so a phone turned on its side zooms out instead of in.
    // The floor keeps the 64px finds at least 44px on screen.
    zoom=clamp(Math.min(b.width/390,b.height/560),.7,1.45);vw=b.width/zoom;vh=b.height/zoom;dpr=Math.min(2,devicePixelRatio||1);
    canvas.width=Math.round(b.width*dpr);canvas.height=Math.round(b.height*dpr);
    const fw=Math.round(vw+(W-vw)*.35),fh=Math.round(vh+(H-vh)*.35);
    if(!hasPainted('backdrop-'+area)&&far.dataset.size!==fw+'x'+fh){far.dataset.size=fw+'x'+fh;far.innerHTML=farSVG(area,plan.seed,fw,fh)}
  }
  const ro=new ResizeObserver(resize);ro.observe(el);resize();

  // ── the mermaid ──
  const startX=220,m={x:startX,y:floorY(area,startX)-230,vx:0,vy:0,face:1,ang:0,tx:startX+40,ty:floorY(area,startX)-200,phase:0,cheer:0,reach:0};
  const part=name=>nori.querySelector('.m-'+name);
  const parts={tail1:part('tail1'),tail2:part('tail2'),fluke:part('fluke'),hair:part('hairback'),arm:part('arm'),armb:part('armback'),head:part('head'),bag:part('bag')};
  let frameN=0,held=false,goal=null,brushing=null,bx=0,by=0,bacc=0;const keys=new Set();
  const toWorld=ev=>{const b=el.getBoundingClientRect();return {x:(ev.clientX-b.left)/zoom+cam.x,y:(ev.clientY-b.top)/zoom+cam.y}};
  el.addEventListener('pointerdown',ev=>{
    if(ev.target.closest('button,.hud,.coach'))return;
    const pnt=toWorld(ev);try{el.setPointerCapture(ev.pointerId)}catch{}
    // a swipe that starts just beside a buried or kelp-hidden find still brushes it
    brushing=spots.find(s=>s.stage!=='gone'&&((s.type==='buried'&&s.left>0)||(s.type==='kelp'&&!s.parted)||(s.type==='grass'&&s.comb<3))&&Math.hypot(pnt.x-s.x,pnt.y-s.y)<72&&near(s))||null;
    if(brushing){bx=ev.clientX;by=ev.clientY;bacc=0;return}
    held=true;goal=null;m.tx=pnt.x;m.ty=pnt.y;
    if(!reduced)bubble(pnt.x,pnt.y,3,2);
  });
  el.addEventListener('pointermove',ev=>{
    if(brushing){bacc+=Math.abs(ev.clientX-bx)+Math.abs(ev.clientY-by);bx=ev.clientX;by=ev.clientY;if(bacc>22){bacc=0;if(brushing.stage!=='gone')act(brushing,true)}return}
    if(!held)return;const pnt=toWorld(ev);m.tx=pnt.x;m.ty=pnt.y});
  const release=()=>{held=false;brushing=null};
  el.addEventListener('pointerup',release);el.addEventListener('pointercancel',release);
  el.addEventListener('keydown',ev=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(ev.key)){keys.add(ev.key);goal=null;ev.preventDefault()}});
  el.addEventListener('keyup',ev=>keys.delete(ev.key));
  el.addEventListener('blur',()=>keys.clear(),true);

  // ── finds, tokens and creatures ──
  const spots=[];
  const near=s=>Math.hypot(m.x+m.face*30-s.x,m.y+10-s.y)<92;
  function spotLabel(s){
    const name=ITEM[s.item]?.name;
    if(s.kind==='token')return s.what==='bell'?'The harbour bell. Ring it.':s.what==='key'?'A small chest key':'A bunch of sea grapes';
    if(s.decoy)return s.comb>=3?'Combed seagrass, nothing here':'A thick tuft of seagrass';
    if(s.kind==='creature')return CREATURES[s.who].name+' the '+CREATURES[s.who].kind;
    return {open:name+', lying in the open',buried:s.left>0?'Something half-buried in the sand':name+', brushed clean of sand',clam:'A clam that opens and closes',kelp:s.parted?name+', behind the parted kelp':'Something behind the kelp',
      crab:s.moved?name+', uncovered':'A rock with a crab on it',chest:s.opened?name+', in the open chest':'A locked chest',drift:name+', drifting down',
      rock:s.lift>=3?name+', under the lifted stone':'A flat stone covered in limpets',grass:s.comb>=3?name+', in the combed seagrass':'A thick tuft of seagrass',crate:s.knock>=3?name+', floating up from the crate':'A lost crate with its lid nailed down',dark:s.lit?name+', in the lantern light':'Something in the dark'}[s.type];
  }
  function render(s){
    const it=s.item?`<span class="it">${itemHTML(s.item)}</span>`:'';
    let h='';
    if(s.what==='bell')h=`<span class="bellw">${bellSVG()}</span>`;
    else if(s.kind==='token')h=`<span class="it">${s.what==='key'?chestKeySVG():grapesSVG()}</span>`;
    else if(s.type==='rock')h=it+`<span class="slabw">${slabSVG(s.x)}</span>`;
    else if(s.type==='grass')h=it+`<span class="tuft"><i>${grassTuft(112,9,0)}</i><i>${grassTuft(98,8,1)}</i></span>`;
    else if(s.type==='crate')h=`<span class="cratew">${crateSVG()}</span>`+it;
    else if(s.kind==='creature')h=`<span class="cr">${creatureSVG(s.who)}</span>`+(s.who==='moss'?`<span class="hole"></span>`:'');
    else if(s.type==='buried')h=it+`<span class="mound">${moundSVG()}</span>`;
    else if(s.type==='clam')h=`<span class="clamw">${clamSVG()}</span>`+it;
    else if(s.type==='kelp')h=it+`<span class="curtain"><i>${kelpFrond(150,0)}</i><i>${kelpFrond(170,1)}</i><i>${kelpFrond(140,0)}</i><i>${kelpFrond(160,1)}</i></span>`;
    else if(s.type==='crab')h=it+`<span class="rockw">${rockSVG(s.x)}</span><span class="crabw">${creatureSVG('crab')}</span>`;
    else if(s.type==='chest')h=`<span class="chestw">${chestSVG()}</span>`+it;
    else h=it;
    s.el.innerHTML=h+'<span class="ring"></span>';
    s.el.setAttribute('aria-label',spotLabel(s));
  }
  function addSpot(s){
    s.kind=s.kind||'find';s.stage='there';
    if(s.type==='buried')s.left=4;
    if(s.type==='rock')s.lift=0;if(s.type==='grass')s.comb=0;if(s.type==='crate')s.knock=0;
    s.el=document.createElement('button');s.el.type='button';
    s.el.className='spot k-'+s.kind+' t-'+(s.type||s.what||s.who)+(s.daily?' daily':'')+(s.decoy?' decoy':'');
    s.el.style.left=s.x+'px';s.el.style.top=s.y+'px';
    render(s);things.append(s.el);spots.push(s);
    let stroke=0,px=0,py=0,down=false;
    let holdT=0;
    s.el.addEventListener('pointerdown',ev=>{down=true;px=ev.clientX;py=ev.clientY;stroke=0;try{s.el.setPointerCapture(ev.pointerId)}catch{}
      if(s.type==='rock'&&s.lift<3){clearTimeout(holdT);holdT=setTimeout(()=>{if(down&&near(s)&&s.lift<3){s.lift=2;s.swiped=true;act(s)}},650)}});
    s.el.addEventListener('pointermove',ev=>{
      if(!down||!(s.type==='buried'||s.type==='kelp'||s.type==='grass'))return;
      stroke+=Math.abs(ev.clientX-px)+Math.abs(ev.clientY-py);px=ev.clientX;py=ev.clientY;
      if(stroke>22){stroke=0;s.swiped=true;if(near(s))act(s,true);else go(s)}
    });
    const up=()=>{down=false;clearTimeout(holdT)};s.el.addEventListener('pointerup',up);s.el.addEventListener('pointercancel',up);
    s.el.addEventListener('click',()=>{if(s.swiped){s.swiped=false;return}if(near(s))act(s);else go(s)});
    return s;
  }
  for(const s of plan.spots)addSpot({...s});
  for(const t of plan.tokens)addSpot({...t,kind:'token',what:t.kind});
  for(const cr of plan.creatures)addSpot({...cr,kind:'creature',x0:cr.x,y0:cr.y,calm:0});
  function go(s){goal=s;held=false;const side=m.x<s.x?-1:1;m.tx=s.x+side*34;m.ty=s.y-(s.kind==='creature'?4:26)}
  function say(text,who='pip',ms=5200){
    coach.hidden=false;coach.querySelector('.coach-face').innerHTML=creatureSVG(who);coach.querySelector('p').textContent=text;
    ctx.say(text);clearTimeout(say.t);if(ms)say.t=setTimeout(()=>{coach.hidden=true},ms);
  }
  function ping(s,ms=6000){s.el.classList.add('ping');pinged=s;clearTimeout(ping.t);ping.t=setTimeout(()=>{s.el.classList.remove('ping');if(pinged===s)pinged=null},ms)}
  let pinged=null;
  const whereWords=s=>{const dx=s.x-m.x;return (Math.abs(dx)<160?'very close by':Math.abs(dx)<600?'a little way':'far')+' to the '+(dx<0?'left':'right')};

  function arrive(s){
    if(s.stage==='gone')return;
    if(s.kind==='token'||s.kind==='creature')return act(s);
    if(s.type==='open'||s.type==='drift'||s.type==='crab'||s.type==='chest'||s.type==='dark')return act(s);
    if(s.type==='rock')return s.lift>=3?act(s):say('Lift the stone: tap it three times, or press and hold.','pip',4200);
    if(s.type==='grass')return s.comb>=3?act(s):say('Comb through the seagrass: swipe across it, or tap three times.','pip',4200);
    if(s.type==='crate')return s.knock>=3?act(s):say('Knock the lid loose: tap the crate three times.','pip',4200);
    if(s.type==='buried')return s.left>0?say('Brush the sand away: swipe across it, or tap a few times.','pip',4200):act(s);
    if(s.type==='kelp')return s.parted?act(s):say('Part the kelp: swipe across it, or tap twice.','pip',4200);
    if(s.type==='clam')return say('The clam opens and closes on a rhythm. Tap while it is open.','pip',4200);
  }
  async function act(s,swipe=false){
    if(ended||s.stage==='gone'||s.busy)return;
    m.reach=.5;
    if(s.what==='bell')return ringBell(s);
    if(s.type==='rock'&&s.lift<3){
      s.lift++;fx.tone(150+s.lift*40,.09,'triangle',.09);fx.buzz(10);puff(s.x,s.y+10,'#ecd9a6',4);s.el.dataset.lift=s.lift;
      if(s.lift>=3){s.el.classList.add('lifted');render(s);fx.cue('pop');bubble(s.x,s.y,5,2.5)}
      return;
    }
    if(s.type==='grass'&&s.comb<3){
      s.comb++;fx.cue('whoosh',1.3+s.comb*.1);s.el.dataset.comb=s.comb;
      if(s.comb>=3){s.el.classList.add('combed');render(s);
        if(s.decoy){s.stage='gone';s.el.disabled=true;const real=spots.filter(x=>x.type==='grass'&&!x.decoy&&x.stage!=='gone'&&x.comb<3).sort((a,b)=>Math.abs(a.x-s.x)-Math.abs(b.x-s.x))[0];
          const b=document.createElement('i');b.className='bitsy';b.innerHTML=creatureSVG('bitsy');s.el.append(b);fx.cue('pop',1.4);if(real)ping(real);
          return say(real?'Nothing here but Bitsy, a baby seahorse! She darts off toward a tuft that does hide something, '+whereWords(real)+'.':'Nothing here but Bitsy, a baby seahorse, who waves her tail.','bitsy',5200)}
        fx.cue('pop');if(swipe)setTimeout(()=>act(s),420)}
      return;
    }
    if(s.type==='crate'&&s.knock<3){
      s.knock++;fx.tone(110+s.knock*30,.07,'square',.07);fx.buzz(12);s.el.classList.remove('nope');void s.el.offsetWidth;s.el.classList.add('nope');
      if(s.knock>=3){s.el.classList.remove('nope','rattle');s.el.classList.add('popped');render(s);fx.cue('pop');bubble(s.x,s.y-20,7,3);say('The lid pops off and something floats up!','pip',2600)}
      return;
    }
    if(s.type==='dark'&&!s.lit){
      const gl=spots.find(x=>x.who==='glim');if(gl&&!gl.follow)ping(gl);
      s.el.classList.remove('nope');void s.el.offsetWidth;s.el.classList.add('nope');
      return say(gl&&!gl.follow?'Too dark to tell what it is. Glim the little anglerfish can light the way: find Glim, '+whereWords(gl)+', and tap.':'Too dark to tell what it is. Wait for Glim to catch up.','glim',5200);
    }
    if(s.kind==='token'){
      pocket[s.what]=true;gone(s);fx.cue('coin');pocketUI();
      return say(s.what==='key'?'A little key! It must open a chest somewhere.':'Sea grapes. A crab would love these.','pip',4000);
    }
    if(s.kind==='creature')return meet(s);
    if(s.type==='buried'&&s.left>0){
      s.left=Math.max(0,s.left-brush);fx.cue('tap',1+.12*(4-s.left));puff(s.x,s.y+6,'#ecd9a6',7);
      s.el.style.setProperty('--bury',(s.left/4).toFixed(2));
      if(s.left<=0){s.el.classList.add('cleared');render(s);fx.cue('pop');if(!swipe)return;setTimeout(()=>act(s),380)}
      return;
    }
    if(s.type==='kelp'&&!s.parted){
      s.parts=(s.parts||0)+(swipe?2:1);fx.cue('whoosh',1.2);
      if(s.parts>=2){s.parted=true;s.el.classList.add('parted');render(s);if(swipe)setTimeout(()=>act(s),420)}
      else s.el.classList.add('half');
      return;
    }
    if(s.type==='clam'&&!s.open){
      s.miss=(s.miss||0)+1;s.el.classList.remove('nope');void s.el.offsetWidth;s.el.classList.add('nope');fx.tone(180,.08,'sine',.08);
      return say(s.miss>=2?'Nearly! The clam is yawning wider now. Tap when you see inside.':'Not yet. Wait for it to open, then tap.','pip',3200);
    }
    if(s.type==='crab'&&!s.moved){
      if(!pocket.grapes){const gr=spots.find(x=>x.what==='grapes'&&x.stage!=='gone');if(gr)ping(gr);
        return say('Pockets the crab: "I\'ll shift this rock for a bunch of sea grapes. I spotted some '+(gr?whereWords(gr):'nearby')+'."','pockets',6000)}
      pocket.grapes=false;pocketUI();s.moved=true;s.el.classList.add('moved');render(s);fx.cue('plant');
      return say('Pockets: "Lovely! One rock, moved." Something was under it.','pockets',4200);
    }
    if(s.type==='chest'&&!s.opened){
      if(!pocket.key){const k=spots.find(x=>(x.what==='key'||x.who==='moss')&&x.stage!=='gone');if(k)ping(k);
        s.el.classList.remove('nope');void s.el.offsetWidth;s.el.classList.add('nope');fx.tone(160,.1,'triangle',.08);
        return say(k&&k.who==='moss'?'Locked. Moss the eel keeps the key, '+whereWords(k)+'. Moss is shy: float nearby and wait.':'Locked. The key is somewhere '+(k?whereWords(k):'nearby')+'.','pip',6000)}
      pocket.key=false;pocketUI();s.opened=true;s.el.classList.add('opened');render(s);fx.cue('level');burst(s.x,s.y-20,'#ffe58a',16);
      return say('The chest creaks open!','pip',2600);
    }
    return collect(s);
  }
  function gone(s){s.stage='gone';s.el.classList.add('taken');s.el.disabled=true;if(goal===s)goal=null;setTimeout(()=>s.el.remove(),500)}
  async function collect(s){
    if(bag.length>=capacity){
      s.busy=true;const swap=await satchelFull(s);s.busy=false;
      if(swap==null)return;
      const out=bag.splice(swap,1)[0];
      take(s,true);
      addSpot({key:'d'+time,type:'open',x:clamp(Math.round(m.x+m.face*50),60,W-60),y:0,item:out.id,q:out.q,daily:out.daily}).el.classList.add('settle');
      const d=spots[spots.length-1];d.y=Math.round(floorY(area,d.x))-24;d.el.style.top=d.y+'px';
      return;
    }
    take(s);
  }
  function take(s){
    let ql=s.q;const caught=s.type==='drift';
    if(caught){ql=2;say('Caught it before it touched the sand! '+ITEM[s.item].name+', pristine.','pip',3600)}
    bag.push({id:s.item,q:ql,from:area,daily:!!s.daily});if(s.daily)dailyCaught=true;
    gone(s);m.cheer=.7;fx.cue('pop',1+bag.length*.04);fx.cue('coin');burst(s.x,s.y,'#fff6c8',12);bagUI(true);
    ctx.say(ITEM[s.item].name+' in the satchel. '+bag.length+' of '+capacity+'.');
    if(tutStep>=1&&tutStep<=3&&s.key==='s'+(tutStep-1))tutorial(tutStep+1);
    if(bag.length===capacity&&tutStep<0&&!caught)say('The satchel is full. Head home, or swap a find for a better one.','pip',5000);
  }
  function satchelFull(s){
    const list=bag.map((b,i)=>`<button type="button" class="pick" data-i="${i}"><span class="pick-art">${itemHTML(b.id)}</span><span>Leave ${esc(ITEM[b.id].name)}</span></button>`).join('');
    paused=true;
    return ctx.dialog(`<h2>The satchel is full</h2><p>To carry <b>${esc(ITEM[s.item].name)}</b>, choose a find to leave behind on the sand.</p><div class="pick-new">${itemHTML(s.item)}</div><div class="picks">${list}</div><button type="button" class="plain" data-i="">Leave the new find</button>`)
      .then(v=>{paused=false;return v===''||v==null?null:+v});
  }
  function bagUI(bump){
    const b=q('.bagbtn');b.querySelector('b').textContent=bag.length+'/'+capacity;b.setAttribute('aria-label','Satchel: '+bag.length+' of '+capacity+' finds. Open satchel.');
    b.classList.toggle('full',bag.length>=capacity);if(bump){b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
  }
  function pocketUI(){q('.pocket').innerHTML=(pocket.key?`<span title="Chest key" aria-label="Carrying a chest key" role="img">${chestKeySVG()}</span>`:'')+(pocket.grapes?`<span title="Sea grapes" aria-label="Carrying sea grapes" role="img">${grapesSVG()}</span>`:'')}
  bagUI();
  q('.bagbtn').addEventListener('click',async()=>{
    paused=true;
    const list=bag.length?bag.map((b,i)=>`<button type="button" class="pick" data-i="${i}"><span class="pick-art">${itemHTML(b.id)}</span><span>${esc(ITEM[b.id].name)}<small>Leave behind</small></span></button>`).join(''):'<p>Nothing yet. Finds you pick up ride home in here.</p>';
    const v=await ctx.dialog(`<h2>Satchel · ${bag.length} of ${capacity}</h2><div class="picks">${list}</div><button type="button" class="plain" data-i="">Close</button>`);
    paused=false;
    if(v!==''&&v!=null){const out=bag.splice(+v,1)[0],x=clamp(Math.round(m.x+m.face*50),60,W-60);addSpot({key:'d'+time,type:'open',x,y:Math.round(floorY(area,x))-24,item:out.id,q:out.q,daily:out.daily}).el.classList.add('settle');bagUI()}
  });
  q('.homebtn').addEventListener('click',()=>finish('home'));

  async function meet(s){
    const name=CREATURES[s.who].name;
    const todo=()=>spots.filter(x=>x.stage!=='gone'&&x.kind==='find'&&!x.decoy);
    if(s.who==='tuck'){
      const best=todo().sort((a,b)=>ITEM[b.item].rare-ITEM[a.item].rare||ITEM[b.item].value-ITEM[a.item].value)[0];
      if(!best)return say('Tuck: "Nothing left, friend. You have a sharp eye."','tuck');
      ping(best,8000);fx.cue('good');return say('Tuck the hermit crab: "I know every stone here. The best thing left is '+whereWords(best)+'."','tuck',6000);
    }
    if(s.who==='dot'){
      const crab=spots.find(x=>x.type==='crab'&&!x.moved&&x.stage!=='gone'),chest=spots.find(x=>x.type==='chest'&&!x.opened&&x.stage!=='gone');
      const give=what=>{pocket[what]=true;pocketUI();const t=spots.find(x=>x.what===what&&x.stage!=='gone');if(t)gone(t);fx.cue('coin')};
      if(crab&&!pocket.grapes){give('grapes');return say('Dot the blenny pops out of a pool: "Looking for these? I was saving them." Sea grapes!','dot',5200)}
      if(chest&&!pocket.key){give('key');return say('Dot: "I found this in my pool. It is no use to a fish." A chest key!','dot',5200)}
      return say('Dot blows a bubble and grins.','dot',3000);
    }
    if(s.who==='mellow'){
      const t=spots.filter(x=>x.type==='grass'&&x.stage!=='gone'&&x.comb<3).sort((a,b)=>(!!a.decoy-!!b.decoy)||Math.abs(a.x-s.x)-Math.abs(b.x-s.x))[0];
      if(!t||t.decoy||(s.uses||0)>=3)return say('Mellow the dugong munches peacefully.','mellow',3200);
      s.uses=(s.uses||0)+1;t.comb=3;t.el.dataset.comb=3;t.el.classList.add('combed');render(t);ping(t);fx.cue('plant');
      return say('Mellow grazes a tuft right down to the sand, '+whereWords(t)+'. There was something in it!','mellow',5200);
    }
    if(s.who==='clack'){
      const t=spots.filter(x=>x.type==='crate'&&x.stage!=='gone'&&x.knock<3).sort((a,b)=>Math.abs(a.x-s.x)-Math.abs(b.x-s.x))[0];
      if(!t||(s.uses||0)>=2)return say('Clack the lobster clicks his claws. "All in a day\'s work."','clack',3200);
      s.uses=(s.uses||0)+1;t.knock=3;t.el.classList.remove('rattle');t.el.classList.add('popped');render(t);ping(t);fx.cue('pop');bubble(t.x,t.y-20,7,3);
      return say('Clack: "Stuck lid? Allow me." Snip! A crate springs open, '+whereWords(t)+'.','clack',5200);
    }
    if(s.who==='glim'){
      if(s.follow)return say('Glim glows a little brighter. "Right behind you!"','glim',3000);
      s.follow=true;fx.cue('level');return say('Glim the little anglerfish: "Dark in here, isn\'t it? I will swim beside you. Things show up in my light."','glim',5600);
    }
    if(s.who==='snip'){
      const i=bag.findIndex(b=>b.q<2);
      if(s.used||i<0)return say(s.used?'Snip waves his feelers. "Always a pleasure."':'Snip the cleaner shrimp: "Bring me a find that needs a polish."','snip',3600);
      s.used=true;bag[i].q=2;fx.cue('good');return say('Snip the cleaner shrimp nibbles the '+ITEM[bag[i].id].name+' spotless. It is pristine now.','snip',5200);
    }
    if(s.who==='pip'){
      const cand=spots.filter(x=>x.stage!=='gone'&&x.kind!=='creature'&&!x.decoy&&x.what!=='bell').sort((a,b)=>Math.hypot(a.x-m.x,a.y-m.y)-Math.hypot(b.x-m.x,b.y-m.y))[0];
      if(!cand)return say('Pip: "You have found everything here. What a haul!"','pip');
      ping(cand);fx.cue('good');
      const how={buried:'half-buried',clam:'inside a clam',kelp:'behind some kelp',crab:'under the crab\'s rock',chest:'in a chest',drift:'drifting down',open:'lying in the open',rock:'under a flat stone',grass:'in a tuft of seagrass',crate:'in a lost crate',dark:'in the dark'}[cand.type]||'waiting';
      return say('Pip: "I saw something '+how+', '+whereWords(cand)+'. Follow the sparkle!"','pip',6000);
    }
    if(s.who==='brine'){
      if(s.used)return say('Old Brine nods slowly. "Mind the tide, little one."','brine',3600);
      s.used=true;left+=22;total=Math.max(total,left);fx.cue('water');
      return say('Old Brine: "Hold my shell a moment. There is a slower current here." The tide waits a little longer.','brine',5200);
    }
    if(s.who==='inkwell'){
      if(s.used)return say('Inkwell waves three arms. "A pleasure doing business!"','inkwell',3600);
      if(!bag.length)return say('Inkwell: "I have a surprise wrapped in kelp. Bring me any find and we shall swap."','inkwell',5200);
      paused=true;
      const list=bag.map((b,i)=>`<button type="button" class="pick" data-i="${i}"><span class="pick-art">${itemHTML(b.id)}</span><span>Swap ${esc(ITEM[b.id].name)}</span></button>`).join('');
      const v=await ctx.dialog(`<div class="portrait">${creatureSVG('inkwell')}</div><h2>Inkwell's swap</h2><p>"I am holding a surprise, wrapped in a kelp leaf. Swap it for one of your finds?"</p><div class="picks">${list}</div><button type="button" class="plain" data-i="">Not now</button>`);
      paused=false;if(v===''||v==null)return;
      bag.splice(+v,1,{id:s.offer,q:2,from:area});s.used=true;fx.cue('sell');m.cheer=.7;bagUI(true);
      return say('Inkwell unwraps the leaf: '+ITEM[s.offer].name+'! Into the satchel it goes.','inkwell',5200);
    }
    if(s.who==='moss'){
      if(s.given)return say('Moss blinks happily from the hole.','moss',3000);
      if(!s.out)return say('Moss is shy and has ducked out of sight. Float quietly nearby and wait.','moss',4200);
      s.given=true;pocket.key=true;pocketUI();fx.cue('coin');
      return say('Moss: "…you were so quiet. Here. I kept this key safe." A chest key!','moss',5200);
    }
  }

  function ringBell(s){
    fx.tone(523,.9,'sine',.12);setTimeout(()=>fx.tone(392,1.2,'sine',.1),180);fx.buzz([20,60,20]);
    s.el.classList.remove('ring');void s.el.offsetWidth;s.el.classList.add('ring');
    const crates=spots.filter(x=>x.type==='crate'&&x.stage!=='gone'&&x.knock<3);
    for(const cr of crates){cr.el.classList.add('rattle');setTimeout(()=>cr.el.classList.remove('rattle'),5000)}
    if(!s.rung&&drops.length){s.rung=true;const d=drops.shift(),x=clamp(Math.round(s.x+r.range(-160,160)),80,W-80);
      const bird=document.createElement('i');bird.className='diverbird';bird.style.left=x+'px';bird.innerHTML=creatureSVG('diver');things.append(bird);setTimeout(()=>bird.remove(),4200);
      setTimeout(()=>{if(!ended)addSpot({key:'f'+time,type:'drift',x,y:260,item:d.item,q:d.q,daily:d.daily,ph:r()*6})},1500);
      return say('Bonnng! The crates rattle in answer'+(crates.length?' ('+crates.length+' still shut)':'')+', and Skim the cormorant dives down with something in her beak.','diver',6000)}
    return say(crates.length?'Bonnng! '+crates.length+' crate'+(crates.length>1?'s rattle':' rattles')+' in answer. Follow the shaking.':'Bonnng! Nothing rattles back. Every crate is open.','pip',4200);
  }
  const AREA_HINT={pools:'These are rock pools. Finds hide under the flat stones: tap a stone three times, or press and hold, to lift it. Tuck and Dot live here and like to help.',
    meadow:'The grass hides things. Swipe across a thick tuft, or tap it three times, to comb through. Some tufts only hide a baby seahorse.',
    harbour:'Crates fell from the quay long ago. Tap a crate three times to knock the lid loose. Ring the harbour bell and the shut crates rattle.',
    grotto:'It is dark in the grotto. Tap Glim the little anglerfish and she will swim beside you: finds only show in her light.'};
  function areaHint(){
    if(!SIGNATURE[area]||state.hints.includes(area))return false;
    state.hints.push(area);ctx.save();
    const first=area==='grotto'?spots.find(x=>x.who==='glim'):spots.filter(x=>x.type===SIGNATURE[area]&&!x.decoy).sort((a,b)=>a.x-b.x)[0];
    if(first){first.el.classList.add('teach');setTimeout(()=>first.el.classList.remove('teach'),14000)}
    say(AREA_HINT[area],'pip',11000);return true;
  }

  // ── tutorial ──
  function tutorial(step){
    tutStep=step;for(const s of spots)s.el.classList.remove('teach');
    const mark=i=>spots.find(s=>s.key==='s'+i)?.el.classList.add('teach');
    if(step===0)say('Touch and hold the water to swim. Nori follows your finger. (Arrow keys work too.)','pip',0);
    if(step===1){mark(0);say('See the scallop on the sand? Tap it and Nori will fetch it.','pip',0)}
    if(step===2){mark(1);say('Something is half-buried. Tap it, then brush the sand away with a few swipes or taps.','pip',0)}
    if(step===3){mark(2);say('This clam opens and closes. Tap it while it is open to take what is inside.','pip',0)}
    if(step===4){tutStep=-1;nextShip=time+9;state.tut.dive=true;ctx.save();say('Lovely! Now explore. The satchel holds '+capacity+' finds. Press Head home when you like, or drift until the tide turns. Tap me whenever you want a hint.','pip',9000)}
  }

  // ── ships and drifting finds ──
  let nextShip=ctx.tutorial?9999:11,ships=[];const drops=[...plan.drops];
  function launchShip(){
    const hull=document.createElement('i');hull.className='hull';hull.innerHTML=hullSVG();q('.ships').append(hull);
    const dir=r.chance(.5)?1:-1,cx=clamp(m.x+r.range(-120,180),300,W-300);
    ships.push({el:hull,x:cx-dir*760,dir,dropX:cx,dropped:false,cx});
    ctx.toast('A ship is passing overhead. Watch for something falling!');ctx.say('A ship is passing overhead. Watch for something falling!');fx.tone(70,.9,'sine',.07);
  }
  function stepShips(dt){
    if(time>nextShip&&drops.length&&!ships.length){launchShip();nextShip=time+30}
    for(const s of ships){
      s.x+=s.dir*62*dt;s.el.style.transform=`translate3d(${s.x-210}px,0,0) scaleX(${s.dir})`;
      if(!s.dropped&&(s.x-s.dropX)*s.dir>=0){s.dropped=true;const d=drops.shift();if(d){const sp=addSpot({key:'f'+time,type:'drift',x:Math.round(s.dropX),y:70,item:d.item,q:d.q,daily:d.daily,ph:r()*6});if(d.daily)say('Today\'s tide special is drifting down. Catch it!','pip',4200);splash(sp.x,60)}}
      if(Math.abs(s.x-s.cx)>900){s.el.remove();s.done=true}
    }
    ships=ships.filter(s=>!s.done);
    for(const s of spots)if(s.type==='drift'&&s.stage!=='gone'){
      s.y+=30*dt;s.x+=Math.sin(time*1.4+s.ph)*16*dt;const fy=floorY(area,s.x)-24;
      if(s.y>=fy){s.y=fy;s.type='open';s.el.className=s.el.className.replace('t-drift','t-open')+' settle';render(s);puff(s.x,s.y+14,'#ecd9a6',6);fx.tone(240,.05,'sine',.05)}
      s.el.style.left=Math.round(s.x)+'px';s.el.style.top=Math.round(s.y)+'px';
    }
  }

  // ── particles and fish (canvas) ──
  const bubbles=[],sparks=[],motes=[],schools=[];
  for(let i=0;i<(reduced?14:38);i++)motes.push({x:Math.random(),y:Math.random(),z:.4+Math.random()*.8,p:Math.random()*6});
  for(let i=0;i<(reduced?2:4);i++){const fish=[];const n=6+(i%3)*2;for(let k=0;k<n;k++)fish.push({ox:r.range(-70,70),oy:r.range(-36,36),ph:r()*6,dx:0,dy:0});
    schools.push({x:r.range(0,W),y:r.range(160,floorY(area,900)-160),v:(i%2?1:-1)*r.range(18,34),col:theme.fish[i%3],fish,size:r.range(7,11)})}
  function bubble(x,y,n=1,rad=3){for(let i=0;i<n&&bubbles.length<90;i++)bubbles.push({x:x+(Math.random()-.5)*14,y,r:rad*(.5+Math.random()),vy:28+Math.random()*30,ph:Math.random()*6,life:3+Math.random()*2})}
  function burst(x,y,col,n){if(reduced)n=Math.min(n,4);for(let i=0;i<n;i++){const a=Math.random()*6.28,v=40+Math.random()*90;sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,life:.7+Math.random()*.4,col,r:2+Math.random()*2.5,star:true})}}
  function puff(x,y,col,n){if(reduced)n=2;for(let i=0;i<n;i++)sparks.push({x:x+(Math.random()-.5)*30,y,vx:(Math.random()-.5)*50,vy:-20-Math.random()*40,life:.6+Math.random()*.5,col,r:4+Math.random()*5})}
  function splash(x,y){bubble(x,y,8,3)}
  const vents=[r.range(500,900),r.range(1100,1500),r.range(1600,1900)];
  function drawFX(dt){
    g.setTransform(dpr*zoom,0,0,dpr*zoom,0,0);g.clearRect(0,0,vw,vh);
    g.fillStyle=area==='grotto'?'#9ff5ea':'#ffffff';
    for(const o of motes){if(!reduced){o.y-=dt*.006*o.z;o.x+=Math.sin(time*.3+o.p)*dt*.004;if(o.y<0)o.y=1}
      const x=((o.x*vw*1.4-cam.x*.2*o.z)%vw+vw)%vw,y=o.y*vh;g.globalAlpha=.16+.12*o.z;g.beginPath();g.arc(x,y,1.1*o.z,0,6.3);g.fill()}
    for(const sc of schools){
      sc.x+=sc.v*dt;if(sc.x<-140)sc.x=W+140;if(sc.x>W+140)sc.x=-140;
      const dirx=Math.sign(sc.v);
      for(const fs of sc.fish){
        const wx=sc.x+fs.ox+Math.sin(time*.9+fs.ph)*8,wy=sc.y+fs.oy+Math.sin(time*1.3+fs.ph)*6;
        const ddx=wx+fs.dx-m.x,ddy=wy+fs.dy-m.y,d=Math.hypot(ddx,ddy);
        if(d<95&&d>1){fs.dx+=ddx/d*(95-d)*5*dt;fs.dy+=ddy/d*(95-d)*5*dt}
        fs.dx*=1-Math.min(1,dt*.9);fs.dy*=1-Math.min(1,dt*.9);
        const x=wx+fs.dx-cam.x,y=wy+fs.dy-cam.y;if(x<-20||x>vw+20||y<-20||y>vh+20)continue;
        const s=sc.size,wag=Math.sin(time*9+fs.ph)*s*.25;
        g.globalAlpha=.95;g.fillStyle=sc.col;g.beginPath();g.ellipse(x,y,s,s*.48,0,0,6.3);g.fill();
        g.beginPath();g.moveTo(x-dirx*s*.8,y);g.lineTo(x-dirx*s*1.7,y-s*.5+wag);g.lineTo(x-dirx*s*1.7,y+s*.5+wag);g.closePath();g.fill();
        g.fillStyle='#27384f';g.beginPath();g.arc(x+dirx*s*.5,y-s*.1,s*.13,0,6.3);g.fill();
      }
    }
    g.strokeStyle='#ffffff';g.lineWidth=1.2;
    for(let i=bubbles.length-1;i>=0;i--){const b=bubbles[i];b.y-=b.vy*dt;b.x+=Math.sin(time*3+b.ph)*10*dt;b.life-=dt;if(b.life<=0||b.y<0){bubbles.splice(i,1);continue}
      g.globalAlpha=Math.min(.75,b.life);g.beginPath();g.arc(b.x-cam.x,b.y-cam.y,b.r,0,6.3);g.stroke();g.globalAlpha*=.25;g.fillStyle='#fff';g.fill()}
    for(let i=sparks.length-1;i>=0;i--){const s=sparks[i];s.x+=s.vx*dt;s.y+=s.vy*dt;s.vx*=.96;s.vy=s.vy*.96+(s.star?40:10)*dt;s.life-=dt;if(s.life<=0){sparks.splice(i,1);continue}
      g.globalAlpha=Math.min(1,s.life*1.6)*(s.star?1:.55);g.fillStyle=s.col;g.beginPath();
      if(s.star){const x=s.x-cam.x,y=s.y-cam.y,q2=s.r*1.8;g.moveTo(x,y-q2);g.quadraticCurveTo(x,y,x+q2,y);g.quadraticCurveTo(x,y,x,y+q2);g.quadraticCurveTo(x,y,x-q2,y);g.quadraticCurveTo(x,y,x,y-q2)}
      else g.arc(s.x-cam.x,s.y-cam.y,s.r,0,6.3);
      g.fill()}
    g.globalAlpha=1;
  }

  // ── main loop ──
  function step(dt){
    time+=dt;
    // steering
    if(keys.size){const kx=(keys.has('ArrowRight')?1:0)-(keys.has('ArrowLeft')?1:0),ky=(keys.has('ArrowDown')?1:0)-(keys.has('ArrowUp')?1:0);m.tx=m.x+kx*160;m.ty=m.y+ky*160}
    if(goal&&goal.stage!=='gone'&&(goal.type==='drift'||['brine','mellow','glim'].includes(goal.who))){m.tx=goal.x-(m.x<goal.x?30:-30);m.ty=goal.y-20}
    const dx=m.tx-m.x,dy=m.ty-m.y,dist=Math.hypot(dx,dy);
    let wx=0,wy=0;if(dist>6){const sp=Math.min(maxSpeed,dist*2.6);wx=dx/dist*sp;wy=dy/dist*sp}
    const ease=1-Math.exp(-dt*3.6);m.vx+=(wx-m.vx)*ease;m.vy+=(wy-m.vy)*ease;
    const ox=m.x,oy=m.y;
    m.x=clamp(m.x+m.vx*dt,50,W-50);m.y=clamp(m.y+m.vy*dt,ceilY(area),floorY(area,m.x)-40);
    const speed=Math.hypot(m.x-ox,m.y-oy)/Math.max(dt,.001);swum+=Math.hypot(m.x-ox,m.y-oy);
    if(Math.abs(m.vx)>14)m.face=m.vx>0?1:-1;
    const want=clamp(Math.atan2(m.vy,Math.abs(m.vx)+30),-.7,.7);m.ang+=(want-m.ang)*(1-Math.exp(-dt*5));
    if(goal&&goal.stage!=='gone'&&near(goal)&&speed<90){const s=goal;goal=null;arrive(s)}
    if(tutStep===0&&swum>150)tutorial(1);
    // tide
    if(tutStep<0&&!ended){left-=dt;if(left<=26&&!turning){turning=true;el.classList.add('turning');fx.cue('water');say('The tide is turning. A last look around, then the current will carry Nori home.','pip',6000)}if(left<=0)finish('tide')}
    q('.tide-bar i').style.transform=`scaleX(${clamp(left/total,0,1).toFixed(3)})`;
    // creatures
    for(const s of spots){
      if(s.kind!=='creature'||s.stage==='gone')continue;
      if(s.who==='brine'){s.x=s.x0+Math.sin(time/9)*240;s.y=s.y0+Math.sin(time/3.1)*18;s.el.style.left=Math.round(s.x)+'px';s.el.style.top=Math.round(s.y)+'px';s.el.classList.toggle('flip',Math.cos(time/9)<0)}
      if(s.who==='pip'){s.y=s.y0+Math.sin(time*1.2)*8;s.el.style.top=Math.round(s.y)+'px'}
      if(s.who==='mellow'){s.x=s.x0+Math.sin(time/13)*300;s.y=floorY(area,s.x)-120+Math.sin(time/2.7)*10;s.el.style.left=Math.round(s.x)+'px';s.el.style.top=Math.round(s.y)+'px';s.el.classList.toggle('flip',Math.cos(time/13)<0)}
      if(s.who==='glim'){
        if(s.follow){const gx=m.x-m.face*56,gy=m.y-52,k=1-Math.exp(-dt*2.6);s.x+=(gx-s.x)*k;s.y+=(gy-s.y)*k;s.el.classList.toggle('flip',m.face<0)}else s.y=s.y0+Math.sin(time*1.4)*10;
        s.el.style.left=Math.round(s.x)+'px';s.el.style.top=Math.round(s.y)+'px';
        for(const d of spots)if(d.type==='dark'&&d.stage!=='gone'){const lit=!!s.follow&&Math.min(Math.hypot(d.x-s.x,d.y-s.y),Math.hypot(d.x-m.x,d.y-m.y))<210;if(lit!==!!d.lit){d.lit=lit;d.el.classList.toggle('lit',lit);d.el.setAttribute('aria-label',spotLabel(d));if(lit)fx.tone(880,.05,'sine',.04)}}
        if(gloom){const gs=spots.find(x=>x.who==='glim');gloom.style.setProperty('--lx',((m.x-cam.x)*zoom).toFixed(0)+'px');gloom.style.setProperty('--ly',((m.y-cam.y)*zoom).toFixed(0)+'px');gloom.style.setProperty('--lr',((gs.follow?170:70)*zoom).toFixed(0)+'px')}
      }
      if(s.who==='moss'&&!s.given&&!s.out){const d=Math.hypot(m.x-s.x,m.y-s.y);if(d<170&&speed<26)s.calm+=dt;else if(d>230||speed>120)s.calm=0;const out=s.calm>2.2;if(out!==!!s.out){s.out=out;s.el.classList.toggle('peek',out);if(out){fx.cue('pop',.8);say('Moss peeks out, holding something shiny. Tap gently.','moss',4200)}}}
    }
    for(const s of spots)if(s.type==='clam'&&s.stage!=='gone'){const period=s.miss>=2?3.4:2.6,open=((time+s.x*.01)%period)>period*(s.miss>=2?.4:.55);if(open!==!!s.open){s.open=open;s.el.classList.toggle('open',open);s.el.setAttribute('aria-label',open?'An open clam with something inside. Tap now.':'A clam that opens and closes');if(open&&near(s))fx.tone(660,.05,'sine',.05)}}
    if(anems.length&&(frameN++%6===0))anems.forEach((a,i)=>anemEls[i].classList.toggle('shut',Math.hypot(a.x-m.x,a.y-30-m.y)<110));
    stepShips(dt);
    // bubbles
    if(!reduced){if(speed>40&&Math.random()<dt*speed/26)bubble(m.x+m.face*46,m.y-10,1,2.4);if(Math.random()<dt*2.5)bubble(vents[Math.floor(Math.random()*3)],floorY(area,1000),1,3)}
    // camera
    const cx=clamp(m.x+m.face*vw*.12-vw/2,0,Math.max(0,W-vw)),cy=clamp(m.y-vh*.5,0,Math.max(0,H-vh));
    const ce=1-Math.exp(-dt*4);cam.x+=(cx-cam.x)*ce;cam.y+=(cy-cam.y)*ce;
    world.style.transform=`scale(${zoom}) translate3d(${-cam.x.toFixed(1)}px,${-cam.y.toFixed(1)}px,0)`;
    far.style.transform=`scale(${zoom}) translate3d(${(-cam.x*.35).toFixed(1)}px,${(-cam.y*.35).toFixed(1)}px,0)`;
    // pose
    m.phase+=dt*(reduced?1.5:3+speed/26);m.cheer=Math.max(0,m.cheer-dt);m.reach=Math.max(0,m.reach-dt);
    const amp=reduced?3:6+Math.min(14,speed/12),bob=reduced?0:Math.sin(time*1.6)*3;
    nori.style.transform=`translate3d(${(m.x-96).toFixed(1)}px,${(m.y-48+bob).toFixed(1)}px,0) scaleX(${m.face}) rotate(${(m.ang*57.3).toFixed(1)}deg)`;
    const R=(node,a,x,y)=>node.setAttribute('transform',`rotate(${a.toFixed(1)} ${x} ${y})`);
    R(parts.tail1,Math.sin(m.phase)*amp*.5,104,60);R(parts.tail2,Math.sin(m.phase-.9)*amp,62,62);R(parts.fluke,Math.sin(m.phase-1.8)*amp*1.5,32,62);
    R(parts.hair,Math.sin(m.phase*.5-.6)*4-Math.min(10,speed/22)+m.ang*-14,148,44);
    const armA=m.cheer>0?-46:m.reach>0||(goal&&Math.hypot(goal.x-m.x,goal.y-m.y)<150)?-8:22+Math.sin(m.phase*.5)*8+Math.min(18,speed/10);
    parts.armA=(parts.armA??armA)+(armA-(parts.armA??armA))*(1-Math.exp(-dt*9));R(parts.arm,parts.armA,134,58);R(parts.armb,parts.armA*.6+10,134,56);
    R(parts.head,-m.ang*18+(m.cheer>0?-8:0),150,58);R(parts.bag,Math.sin(m.phase*.5-1)*5,128,56);
    // off-screen hint arrow
    if(pinged&&pinged.stage!=='gone'){const sx=(pinged.x-cam.x)*zoom,sy=(pinged.y-cam.y)*zoom,bw=vw*zoom,bh=vh*zoom;
      if(sx<0||sx>bw||sy<0||sy>bh){edge.hidden=false;const ex=clamp(sx,26,bw-26),ey=clamp(sy,90,bh-110);edge.style.transform=`translate(${ex}px,${ey}px) rotate(${Math.atan2(sy-ey,sx-ex)}rad)`}else edge.hidden=true}
    else edge.hidden=true;
    drawFX(dt);
  }
  function frame(now){
    raf=requestAnimationFrame(frame);
    const dt=Math.min(.05,(now-last)/1000||0);last=now;
    if(paused||ended||document.hidden)return;
    step(dt);
  }
  // a soft, slow underwater hum pattern
  const hum=setInterval(()=>{if(!paused&&!ended&&!document.hidden&&fx.sound){fx.tone([98,110,82,123][Math.floor(time/6)%4],2.4,'sine',.035);if(Math.random()<.5)fx.tone(880+Math.random()*440,.05,'sine',.025)}},6000);

  function finish(reason){
    if(ended)return;ended=true;clearInterval(hum);coach.hidden=true;
    if(tutStep>=0){state.tut.dive=true}
    fx.cue(reason==='tide'?'water':'whoosh');
    const icons=bag.map(b=>`<span class="haul-it">${itemHTML(b.id)}</span>`).join('');
    const panel=document.createElement('div');panel.className='diveend';
    panel.innerHTML=`<div class="diveend-card" role="dialog" aria-label="Dive over"><h2>${reason==='tide'?'The tide is turning':'Heading home'}</h2><p>${reason==='tide'?'The current gathers Nori up and carries her gently back to the cove':'Nori turns for the cove'}${bag.length?' with <b>'+bag.length+' find'+(bag.length>1?'s':'')+'</b> in her satchel.':'. The satchel is empty this time, and that is fine.'}</p><div class="haul">${icons}</div><button type="button" class="primary">To the cove</button></div>`;
    el.append(panel);ctx.say(panel.querySelector('p').textContent);
    const b=panel.querySelector('button');b.focus();b.addEventListener('click',()=>{stop();ctx.onEnd({bag,dailyCaught,reason})});
  }
  function stop(){cancelAnimationFrame(raf);clearInterval(hum);clearTimeout(say.t);clearTimeout(ping.t);ro.disconnect()}
  if(ctx.tutorial)tutorial(0);else if(!areaHint())say(AREA[area].name+'. '+AREA[area].blurb+(ctx.tide&&!state.daily.caught?' Today: '+ctx.tide.name+'.':''),'pip',4600);
  raf=requestAnimationFrame(frame);
  const api={stop,finish,get m(){return m},get spots(){return spots},get bag(){return bag},get pocket(){return pocket},get cam(){return cam},get zoom(){return zoom},set left(v){left=v},get left(){return left},step,el};
  return api;
}
