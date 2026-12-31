'use strict';
// Each strip is a single Blender cycle. Travel and articulation have separate clocks.
const flightCycles={moth:.48,leaf:3.1,swallow:.65,fish:.93,meteor:6};
function paintScene(el,id){
  const scene=mk('div','painting',el);
  scene.setAttribute('aria-hidden','true');
  scene.style.setProperty('--landscape', 'url("'+new URL('assets/scenes/',document.baseURI).href+id+'.webp")');
  if(id==='train'){
    // Mirror alternating tiles. The train moves this track by up to two tile widths.
    el.panorama=mk('div','panorama',scene,'<i></i><i></i><i></i>');
  }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const air=mk('div','airflow',scene);
  const fly=(kind,x,y,size,route,duration,phase)=>{
    const lane=mk('div','flight '+route,air);
    lane.style.cssText=`left:${x}%;top:${y}%;width:${size}vmin;animation-duration:${duration}s;animation-delay:-${phase*duration}s`;
    const actor=mk('i',kind,lane);
    if(flightCycles[kind]){
      const frames=mk('div','cycle',actor);
      frames.style.cssText=`background-image:url(assets/scenes/${kind}.svg);animation-duration:${flightCycles[kind]}s;animation-delay:-${phase*5}s`;
    }
  };
  switch(id){
    case 'night':
      for(let i=0;i<3;i++)fly('streak',13+i*29,10+i*4,.9,'shoot',14,i/3);
      break;
    case 'garden':
      fly('moth',18,41,5.8,'flutter',9,.25);
      fly('moth',72,32,4.7,'flutter',12,.7);
      break;
    case 'balloons':
      for(let i=0;i<9;i++)fly('streamer',i*11,0,1.3,'drift',13+i%4,(i*.37)%1);
      break;
    case 'bushes':
      for(let i=0;i<7;i++)fly('leaf',i*14,0,3.8,'drift',10+i%3,(i*.41)%1);
      for(let i=0;i<9;i++)fly('glint',11+i*9,55+i%3,3,'glimmer',3.3,i*.27);
      break;
    case 'farm':
      for(let i=0;i<3;i++)fly('swallow',0,20+i*3,6-i*.8,'soar',16,.42-i*.043);
      break;
    case 'sea':
      for(let i=0;i<5;i++)fly('fish',0,27+(i%3)*5,6-i*.45,'swim',19,.52-i*.046);
      break;
    case 'train':
      for(let i=0;i<3;i++)fly('swallow',0,23+i*4,5-i*.6,'glide',11,.62+i*.045);
      break;
    case 'winter':
      for(let i=0;i<15;i++)fly('frost',6+i*6,63+(i*17)%36,2+i%3,'gleam',4+i%3,i*.38);
      break;
    case 'space':
      for(let i=0;i<4;i++)fly('meteor',0,19+i*4,6-i,'orbit',37,.6-i*.05);
      break;
    case 'party':
      for(let i=0;i<6;i++)fly('lantern',10+i*15,70,3+i%3,'rise',17+i%3,(i*.39)%1);
      break;
  }
}

// A success sends a wave through the background, behind hints and targets.
function sceneryCheer(el){
  el.querySelectorAll('.flight > i').forEach((actor,i)=>{
    actor.animate([{transform:'none'},{transform:'translateY(-5vmin) rotate(-18deg) scale(1.35)'},{transform:'none'}],
      {delay:i*45,duration:920,easing:'ease-in-out'});
  });
}
