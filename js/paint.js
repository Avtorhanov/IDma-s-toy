'use strict';
// Sprite bounds in the transparent 1254 px illustrations. Keep the viewport
// local to each part so a character can appear several times without SVG IDs.
const paintings={
  details:{
    hide:[12,51,301,238],chestnut:[320,50,304,237],rose:[631,48,302,240],wool:[938,40,306,248],
    redPlume:[7,341,306,247],down:[321,348,313,240],stem:[640,338,280,269],trough:[928,365,324,206],
    leaf:[31,651,267,251],fence:[314,672,316,203],finch:[628,637,294,265],cloud:[926,659,320,226],
    ferris:[16,928,297,303],air:[335,925,274,318],hat:[654,932,251,307],chimney:[983,932,207,301]
  },
  coast:{
    fish0:[8,41,300,234],fish1:[335,14,279,274],fish2:[630,30,292,249],fish3:[944,10,301,286],
    house0:[6,327,304,304],house1:[317,300,303,332],house2:[629,335,309,297],house3:[945,336,304,296],
    strawberry:[32,639,253,278],cherries:[326,640,282,267],chocolate:[645,648,270,258],heart:[957,661,282,245],
    rocket:[43,926,227,308],pearl:[319,934,296,297],castle:[622,910,322,330],watering:[929,951,325,273]
  },
  sky:{
    star0:[5,9,304,285],star1:[319,10,301,286],star2:[631,9,304,287],star3:[946,9,303,287],
    star4:[5,322,304,288],moon:[323,326,289,289],sun:[622,314,317,314],venus:[948,326,294,294],
    balloon0:[37,636,239,294],balloon1:[351,636,238,294],balloon2:[665,636,237,294],
    balloon3:[978,636,238,294],balloon4:[37,949,238,297],balloon5:[349,949,241,297],
    lid0:[640,952,281,165],box0:[640,1116,281,127],lid1:[955,952,284,165],box1:[955,1116,284,127]
  },
  garden:{
    bud0:[53,8,232,302],bud1:[362,8,224,302],bud2:[667,7,229,303],bud3:[978,7,230,303],
    tulip:[5,335,305,276],sunfl:[311,315,314,311],corn:[626,322,314,297],bell:[941,317,311,297],
    shell0:[1,629,309,280],shell1:[313,629,310,280],shell2:[627,629,311,280],shell3:[941,629,312,280],
    saturn:[1,926,311,318],mars:[313,926,310,318],earth:[626,926,312,318],jupiter:[940,926,312,318]
  },
  town:{
    wagon0:[8,92,297,185],wagon1:[320,92,299,185],wagon2:[634,92,300,185],cab:[956,10,282,284],
    cake:[12,341,288,278],barn:[315,326,308,289],cottage:[630,326,306,292],bush:[943,332,310,284],
    stump:[6,673,303,237],grass:[316,640,302,279],burrow:[624,665,313,244],pond:[939,661,315,258],
    ladybug:[18,993,289,223],snail:[321,983,287,231],bee:[634,957,286,267],frog:[945,990,305,228]
  },
  woods:{
    ginger:[7,12,298,299],orchard:[314,4,311,307],hay:[632,42,302,256],mill:[984,0,226,311],
    oak:[5,314,308,304],mushroom:[332,340,288,275],apple:[652,318,257,295],
    pine:[9,625,300,307],penguin:[333,639,276,296],bunny:[675,624,217,310],hut:[936,638,318,287],
    tent:[0,940,313,307],wheel:[316,943,304,305],station:[623,941,322,296],owl:[958,956,279,288]
  },
  faces:{
    rabbit:[20,4,271,321],bear:[311,45,313,275],fox:[626,23,312,295],hedgehog:[940,43,313,272],
    pig:[1,347,310,259],cat:[313,328,307,286],panda:[621,342,311,275],mouse:[933,348,321,265],
    chick:[7,631,298,280],hen:[315,623,299,299],cow:[592,637,371,278],sheep:[930,637,324,273],
    horse:[3,931,305,309],duck:[309,945,297,287],calf:[592,945,356,290],piglet:[946,972,301,266]
  }
};
const sprites=new Map();
for(const [sheet,parts] of Object.entries(paintings)){
  for(const [name,rect] of Object.entries(parts))sprites.set(name,{sheet,rect});
}
function paint(name,x=0,y=0,w=100,h=w,[left,top,right,bottom]=[0,0,1,1]){
  const {sheet,rect:[u,v,sw,sh]}=sprites.get(name);
  const rect=[u+left*sw,v+top*sh,(right-left)*sw,(bottom-top)*sh];
  x+=w*left;y+=h*top;
  w*=right-left;h*=bottom-top;
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" style="width:${w}px;height:${h}px;overflow:hidden;filter:none" viewBox="${rect.join(' ')}" preserveAspectRatio="none"><image href="assets/paint/${sheet}.webp" width="1254" height="1254"/></svg>`;
}

// Width, height, eye spacing and eye line in the shared 100-unit head rig.
// The chin meets the scarf at y=90. Brow and mouth positions vary by species.
const portraits={
  bunny:[68,87,14,61],bear:[78,69,14,57],fox:[81,76,15,60],hedgehog:[86,75,14,61],
  pig:[77,66,15,55],cat:[76,72,15,57],panda:[78,69,17,59],mouse:[83,68,14,60],
  chick:[72,66,14,57],hen:[74,73,14,54],cow:[92,69,15,53],sheep:[89,70,13,57],
  horse:[73,79,14,56],duck:[72,66,14,55],calf:[90,72,16,54],piglet:[76,67,15,54]
};
// On this sheet a few ears extend into the next row or column of feathers.
// Crop the empty corners separately so the adjoining faces never show.
const portraitBands={
  cow:[[0,0,1,.46],[.075,.44,.905,1]],
  sheep:[[.105,0,1,.4],[0,.38,1,1]],
  hen:[[0,0,.922,.46],[0,.44,1,1]],
  duck:[[0,0,.945,.49],[0,.47,1,1]],
  calf:[[0,0,1,.48],[.08,.46,1,1]]
};
function portraitArt(kind){
  if(kind==='frog')return paint('frog',11,31,78,59);
  const [w,h,gap,y]=portraits[kind];
  const part=rect=>paint(kind==='bunny'?'rabbit':kind,50-w/2,90-h,w,h,rect);
  // Overlap at the roots so the two ear hinges never expose a seam.
  const head=portraitBands[kind]?portraitBands[kind].map(part).join(''):kind==='bunny'?
    `<g class="listen">${part([0,0,.5,.46])}</g>`+
    `<g class="listen other">${part([.5,0,1,.46])}</g>`+part([0,.42,1,1]):part();
  const eye=x=>`<g transform="translate(${x} ${y})">
    <g class="bl">
      <ellipse rx="7.2" ry="8.6" fill="#fff9ee" stroke="#542f30" stroke-width="1.15"/>
      <g class="eye" data-m="1.45">
        <ellipse rx="5.95" ry="7.65" fill="#3b2131"/>
        <ellipse cy="2.4" rx="5" ry="4.85" fill="#aa592e"/>
        <ellipse cy="-.5" rx="4.75" ry="6" fill="#24182b"/>
        <circle cx="-1.9" cy="-3.6" r="2.25" fill="white"/>
        <circle cx="2.5" cy="2.6" r="1" fill="#fff4b1"/>
      </g>
    </g></g>`;
  return head+eye(50-gap)+eye(50+gap);
}
