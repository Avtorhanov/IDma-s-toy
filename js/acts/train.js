'use strict';
(()=>{
/* ---------- drawings ---------- */
const INK='#3a2150',GLD='#ffc93c',TEAL='#12a9a3',TEAL2='#0b8480',RED='#ee4056';
/* cargo and wagons: red circle, blue square, yellow triangle */
const SHAPES=[
 {n:'Круг',c:'#ff4d5e',d:'#c92a45',l:'#ff8a90',fy:50,g:a=>`<circle cx="50" cy="50" r="42" ${a}/>`},
 {n:'Квадрат',c:'#3f7dff',d:'#2454c7',l:'#86adff',fy:50,g:a=>`<rect x="11" y="11" width="78" height="78" rx="9" ${a}/>`},
 {n:'Треугольник',c:'#ffc21a',d:'#d58a00',l:'#ffe07a',fy:64,g:a=>`<path d="M50 10 L93 86 H7Z" stroke-linejoin="round" ${a}/>`}];
const eyes2=(x1,x2,y,r,m)=>[x1,x2].map(x=>`<g class="bl"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><g class="eye" data-m="${m}"><circle cx="${x}" cy="${y}" r="${(r*.58).toFixed(1)}" fill="${INK}"/><circle cx="${(x+r*.2).toFixed(1)}" cy="${(y-r*.24).toFixed(1)}" r="${(r*.2).toFixed(1)}" fill="#fff"/></g></g>`).join('');
const cargoG=i=>{const s=SHAPES[i];return s.g(`fill="${s.c}" stroke="#fff" stroke-width="6"`)+`<ellipse cx="${i===2?42:32}" cy="${i===2?42:27}" rx="8" ry="4.5" fill="#fff" opacity=".5" transform="rotate(${i===2?-58:-32} ${i===2?42:32} ${i===2?42:27})"/>`+eyes2(39,61,s.fy-3,8,3)+`<path d="M42 ${s.fy+10} Q50 ${s.fy+19} 58 ${s.fy+10}" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle cx="28" cy="${s.fy+8}" r="5" fill="#fff" opacity=".35"/><circle cx="72" cy="${s.fy+8}" r="5" fill="#fff" opacity=".35"/>`};
const CARGO=i=>`<svg viewBox="0 0 100 100">${cargoG(i)}</svg>`;
const wheel=(cx,cy,r,cls='')=>`<g class="wh ${cls}" style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${RED}" stroke="${INK}" stroke-width="${(r*.2).toFixed(1)}"/>${[0,60,120].map(a=>`<path d="M${cx-r*.78} ${cy} H${cx+r*.78}" stroke="#ffd9c2" stroke-width="${(r*.16).toFixed(1)}" stroke-linecap="round" transform="rotate(${a} ${cx} ${cy})"/>`).join('')}<path d="M${cx-r*.62} ${cy+r*.52} A${r*.82} ${r*.82} 0 0 0 ${cx+r*.62} ${cy+r*.52}Z" fill="${INK}"/><circle cx="${cx}" cy="${cy}" r="${(r*.26).toFixed(1)}" fill="${GLD}"/></g>`;
/* engine 310x240: body here, the parts a child taps are separate drawings on top */
const BODY=`<svg viewBox="0 0 310 240">
<rect x="8" y="172" width="22" height="12" rx="5" fill="${INK}"/><rect x="24" y="166" width="246" height="24" rx="10" fill="${INK}"/>
<path d="M262 188 H296 Q304 206 306 232 H252Z" fill="${RED}"/><path d="M268 190 L262 230 M280 190 L281 230 M291 190 L299 230" stroke="#ffd9c2" stroke-width="4" stroke-linecap="round"/>
${wheel(222,214,20,'sm')}
<rect x="96" y="92" width="140" height="80" rx="18" fill="${TEAL}"/><rect x="96" y="146" width="140" height="26" rx="12" fill="${TEAL2}"/><rect x="104" y="100" width="100" height="10" rx="5" fill="#fff" opacity=".3"/>
<rect x="126" y="92" width="9" height="80" fill="${GLD}"/><rect x="168" y="92" width="9" height="80" fill="${GLD}"/>
<path d="M26 64 H108 V172 H26 Q22 172 22 166 V70Z" fill="${TEAL}"/><path d="M22 140 H108 V172 H26 Q22 172 22 166Z" fill="${TEAL2}"/>
<rect x="36" y="78" width="58" height="50" rx="10" fill="#fff3c9" stroke="${GLD}" stroke-width="6"/><path d="M46 118 L66 86 M62 120 L82 88" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9"/>
<rect x="36" y="146" width="58" height="8" rx="4" fill="${GLD}"/>
<path d="M8 66 Q10 44 34 42 H98 Q122 44 122 66Z" fill="${RED}"/><path d="M8 60 H122 V68 Q122 72 118 72 H12 Q8 72 8 68Z" fill="#c42a47"/>
<circle cx="236" cy="130" r="55" fill="${INK}"/><circle cx="236" cy="130" r="48" fill="${GLD}"/><circle cx="236" cy="130" r="43" fill="#fff0d9"/>
<g class="sl"><path d="M207 126 q10 10 20 0 M245 126 q10 10 20 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="236" cy="146" rx="6" ry="4.5" fill="${INK}"/></g>
<g class="aw"><g transform="translate(236 121)">${eyes2(-17,17,0,14,5)}</g><path d="M218 143 Q236 163 254 143 Q236 149 218 143Z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
<circle cx="207" cy="142" r="7.5" fill="#ff7aa8" opacity=".55"/><circle cx="265" cy="142" r="7.5" fill="#ff7aa8" opacity=".55"/></svg>`;
const CHIM=`<svg viewBox="0 0 80 80"><path d="M27 86 L21 20 H59 L53 86Z" fill="${INK}"/><path d="M33 80 L29 26 H36 L39 80Z" fill="#fff" opacity=".18"/><rect x="12" y="6" width="56" height="18" rx="9" fill="${GLD}"/><rect x="18" y="9" width="30" height="5" rx="2.5" fill="#fff" opacity=".6"/><rect x="21" y="62" width="38" height="9" rx="4.5" fill="${RED}"/></svg>`;
const WHIS=`<svg viewBox="0 0 60 60"><path d="M8 62 V44 A22 22 0 0 1 52 44 V62Z" fill="${GLD}"/><path d="M14 46 A16 16 0 0 1 26 30" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><rect x="24" y="6" width="12" height="20" rx="3" fill="#ffdf80" stroke="#d98900" stroke-width="3"/><path d="M19 8 Q30 -6 41 8Z" fill="${RED}"/><rect x="4" y="54" width="52" height="9" rx="4.5" fill="#d98900"/></svg>`;
const LAMP=`<svg viewBox="0 0 60 60"><defs><linearGradient id="tr-beam"><stop offset="0" stop-color="#fff6b8" stop-opacity=".95"/><stop offset="1" stop-color="#fff6b8" stop-opacity="0"/></linearGradient></defs><path class="beam" d="M46 20 L210 -26 V92 L46 42Z" fill="url(#tr-beam)"/><rect x="18" y="0" width="20" height="8" rx="4" fill="${INK}"/><rect x="6" y="6" width="42" height="48" rx="13" fill="${INK}"/><circle class="glass" cx="31" cy="31" r="17" fill="#8d7aa8"/><circle class="lit" cx="31" cy="31" r="17" fill="#fff2a1"/><circle cx="31" cy="31" r="17" fill="none" stroke="${GLD}" stroke-width="5"/><ellipse cx="25" cy="24" rx="5" ry="3" fill="#fff" opacity=".8"/></svg>`;
const WHEELS=`<svg viewBox="0 0 160 76">${wheel(38,38,33)}${wheel(118,38,33)}<g class="rod"><rect x="31" y="32" width="94" height="12" rx="6" fill="${GLD}" stroke="#d98900" stroke-width="2.5"/><circle cx="38" cy="38" r="4" fill="${INK}"/><circle cx="118" cy="38" r="4" fill="${INK}"/></g></svg>`;
const WAGON=i=>{const s=SHAPES[i];return `<div class="pas"></div><svg viewBox="0 0 160 150"><rect x="146" y="108" width="24" height="9" rx="4" fill="${INK}"/>${wheel(38,130,19)}${wheel(122,130,19)}
<path d="M8 34 H152 L147 112 Q146 120 138 120 H22 Q14 120 13 112Z" fill="${s.c}"/><path d="M12 100 H148 L147 112 Q146 120 138 120 H22 Q14 120 13 112Z" fill="${s.d}"/><rect x="2" y="26" width="156" height="15" rx="7.5" fill="${s.l}"/>
<g transform="translate(43.5 38) scale(.73)">${s.g(`fill="${s.d}" stroke="#fff" stroke-width="6" stroke-dasharray="13 8"`)}${s.g(`class="dip" fill="${INK}" opacity=".45"`)}<g class="fill">${cargoG(i)}</g></g></svg>`};
const HOUSE=`<svg viewBox="0 0 200 180"><rect x="92" y="0" width="5" height="34" fill="#8a4b52"/><path class="flag" d="M97 2 L132 11 L97 21Z" fill="${RED}"/><rect x="22" y="78" width="156" height="102" rx="6" fill="#fff1d8"/><path d="M22 158 H178 V180 H22Z" fill="#f0cfa8"/><path d="M8 88 L46 40 H154 L192 88 Q194 94 186 94 H14 Q6 94 8 88Z" fill="#d9525c"/><path d="M8 88 L12 82 H188 L192 88 Q194 94 186 94 H14 Q6 94 8 88Z" fill="#b53b4e"/><path d="M66 60 L100 26 L134 60 V92 H66Z" fill="#fff1d8"/><path d="M58 62 L100 20 L142 62" stroke="#b53b4e" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="100" cy="66" r="17" fill="#fff" stroke="${GLD}" stroke-width="5"/><path d="M100 57 V66 L107 70" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M82 180 V128 A18 18 0 0 1 118 128 V180Z" fill="#8a4b52"/><circle cx="111" cy="152" r="3" fill="${GLD}"/>${[36,134].map(x=>`<rect x="${x}" y="112" width="30" height="34" rx="6" fill="#ffd75e" stroke="#c98a5e" stroke-width="4"/><path d="M${x+15} 112 V146 M${x} 129 H${x+30}" stroke="#c98a5e" stroke-width="3"/>`).join('')}</svg>`;
const SUN=`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#fff2b8" opacity=".35"/><circle cx="50" cy="50" r="38" fill="#ffe27a"/>${face(50,52,26,'#a24a1c',false)}</svg>`;
const TREE=(c,c2)=>`<svg viewBox="0 0 60 80"><rect x="26" y="44" width="8" height="36" rx="3" fill="#8a4b3a"/><circle cx="30" cy="28" r="24" fill="${c}"/><circle cx="18" cy="38" r="14" fill="${c}"/><circle cx="43" cy="38" r="13" fill="${c2}"/><circle cx="22" cy="20" r="6" fill="#fff" opacity=".22"/></svg>`;
const PINE=`<svg viewBox="0 0 60 80"><rect x="26" y="62" width="8" height="18" rx="2" fill="#8a4b3a"/><path d="M30 2 L46 28 H14Z M30 16 L52 48 H8Z M30 32 L57 68 H3Z" fill="#7f9a45" stroke="#7f9a45" stroke-width="3" stroke-linejoin="round"/><path d="M30 2 L46 28 H36 L52 48 H40 L57 68 H34Z" fill="#5f7d3a" opacity=".5"/></svg>`;
const TUFT=c=>`<svg viewBox="0 0 60 40"><path d="M12 40 Q8 24 4 20 M22 40 Q22 22 18 12 M34 40 Q34 24 42 14 M44 40 Q48 28 56 24" stroke="#8fa046" stroke-width="5" fill="none" stroke-linecap="round"/>${[[18,10],[43,13]].map(([x,y])=>[0,72,144,216,288].map(a=>`<circle cx="${x}" cy="${y-6}" r="5" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')+`<circle cx="${x}" cy="${y}" r="4" fill="#ff9f1c"/>`).join('')}</svg>`;
const TREES=[TREE('#f08a4b','#d96c3c'),PINE,TREE('#c4b04a','#a3943a'),TREE('#ee6f5a','#cf5148')];
/* step 3 controls: --v goes 0..1 while a finger holds */
const FURN=`<svg viewBox="0 0 120 120"><path d="M42 20 V2 H64 V20Z" fill="${INK}"/><rect x="8" y="14" width="104" height="98" rx="18" fill="${INK}"/><rect x="14" y="20" width="92" height="86" rx="13" fill="#6b4a7d"/><path d="M26 94 V62 A34 34 0 0 1 94 62 V94Z" fill="#2b1236" stroke="${GLD}" stroke-width="6" stroke-linejoin="round"/><g class="fire"><path d="M60 28 C84 52 88 66 84 80 Q80 92 60 92 Q40 92 36 80 C32 66 46 58 60 28Z" fill="#ff7a2f"/><path d="M60 48 C74 62 76 72 73 82 Q70 90 60 90 Q50 90 47 82 C44 72 54 66 60 48Z" fill="#ffd23f"/>${eyes2(53,67,76,5.5,1.8)}<path d="M55 84 Q60 89 65 84" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/></g></svg>`;
const LEVER=`<svg viewBox="0 0 120 120"><g class="arm"><rect x="54" y="26" width="12" height="70" rx="6" fill="#d8c7e6" stroke="${INK}" stroke-width="4"/><circle cx="60" cy="22" r="20" fill="${RED}" stroke="#fff" stroke-width="5"/>${eyes2(53,67,20,6,2)}<path d="M54 30 Q60 36 66 30" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/></g><path d="M12 116 V104 A48 34 0 0 1 108 104 V116Z" fill="${INK}"/><path d="M26 108 A36 25 0 0 1 94 108" stroke="${GLD}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="60" cy="102" r="8" fill="${TEAL}"/></svg>`;
const GAUGE=`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="${INK}"/><circle cx="60" cy="60" r="49" fill="${GLD}"/><circle cx="60" cy="60" r="41" fill="#fff6e6"/><path d="M33 80 A34 34 0 0 1 36 36" stroke="#3ec46d" stroke-width="10" fill="none"/><path d="M36 36 A34 34 0 0 1 84 36" stroke="#ffd23f" stroke-width="10" fill="none"/><path d="M84 36 A34 34 0 0 1 87 80" stroke="${RED}" stroke-width="10" fill="none"/>${eyes2(50,70,72,6.5,2.2)}<path d="M50 84 Q60 94 70 84" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/><g class="ndl"><path d="M56 60 L60 24 L64 60Z" fill="${INK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g><circle cx="60" cy="60" r="7" fill="${RED}"/></svg>`;
/* a signal with a face: red and asleep, then green and awake */
const SIGNAL=`<svg viewBox="0 0 100 120"><rect x="44" y="100" width="12" height="150" fill="${INK}"/><rect x="8" y="4" width="84" height="106" rx="30" fill="${INK}"/><rect x="14" y="10" width="72" height="94" rx="25" fill="#6b4a7d"/><circle cx="50" cy="57" r="33" fill="#ff4d5e"/><g class="sl"><path d="M31 55 q6 7 12 0 M57 55 q6 7 12 0" stroke="#7a1030" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M44 71 h12" stroke="#7a1030" stroke-width="4" stroke-linecap="round"/></g><g class="aw"><circle cx="50" cy="57" r="33" fill="#3ddc6e"/>${eyes2(39,61,54,8,3)}<path d="M39 67 Q50 80 61 67" stroke="#0d4a2a" stroke-width="4.5" fill="none" stroke-linecap="round"/></g><path d="M22 34 Q50 14 78 34" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="36" cy="40" rx="7" ry="4" fill="#fff" opacity=".5" transform="rotate(-30 36 40)"/></svg>`;
const GEM=c=>`<svg viewBox="0 0 40 40"><path d="M10 6 H30 L38 17 L20 37 L2 17Z" fill="${c}"/><path d="M10 6 L15 17 L20 37 L2 17Z M30 6 L25 17 H15 L20 6Z" fill="#fff" opacity=".35"/></svg>`;

/* ---------- sounds ---------- */
/* steam whistle: a three-note chord with breath, short and long: tu-tuuu */
function whistle(v=1){[[0,.2],[.27,.75]].forEach(([t,d])=>{[466,587,740].forEach((f,k)=>voice(f*.97,{t,f2:f,d,type:'triangle',lp:2600,v:.06*v,vib:5,vibf:9,a:.04}));hiss({t,d:d*.95,v:.05*v,f:2600,q:.8,a:.03})})}
function chuff(v=.5,hi=0){hiss({d:.13,v:.16*v,f:hi?1250:820,f2:hi?700:420,q:.7,a:.008});tone(hi?92:74,{f2:52,d:.1,v:.1*v,type:'triangle'})}
function bell(){[0,.22].forEach(t=>{tone(1174,{t,d:.7,v:.12});tone(2350,{t,d:.4,v:.05});tone(3520,{t,d:.2,v:.02})})}
const clank=()=>{tone(330,{f2:180,d:.12,v:.14,type:'triangle'});hiss({d:.06,v:.2,f:2400,q:2})};
const NUMS=['Один','Два','Три','Четыре','Пять'];
const NAMES={bunny:'Зайка',bear:'Мишка',cat:'Котик',panda:'Панда',fox:'Лисичка',frog:'Лягушка',pig:'Хрюшка'};

/* ---------- the train ---------- */
function engine(par,cls,css=''){const E=piece(par,'eng '+(cls||''),BODY,css);
  E.whl=piece(E._k,'pt4',WHEELS,'--x:41.3%;--y:84%;--w:51.6%');E.ch=piece(E._k,'pt1',CHIM,'--x:55.5%;--y:20%;--w:25.8%');E.wi=piece(E._k,'pt2',WHIS,'--x:44%;--y:26%;--w:17%');E.la=piece(E._k,'pt3',LAMP,'--x:93.5%;--y:71%;--w:17%');
  E.ch.style.setProperty('--x','63%');wheelsOf(E);return E}
function wheelsOf(p){p._wh=[...p.querySelectorAll('.wh')];p._rod=p.querySelector('.rod')}
/* a = angle of the big wheels in radians */
function roll(p,a){p._wh.forEach(w=>{w.style.transform=`rotate(${(w.classList.contains('sm')?a*1.65:a).toFixed(3)}rad)`});if(p._rod)p._rod.style.transform=`translate(${(17*Math.cos(a)).toFixed(1)}px,${(17*Math.sin(a)).toFixed(1)}px)`}
function wagon(par,i,cls,css=''){const w=piece(par,'wag '+(cls||''),WAGON(i),css);w._pas=w.querySelector('.pas');w._i=i;w._n=0;wheelsOf(w);return w}
const seatHTML=kind=>`<div class="an"><div class="anb">${animal(kind)}<i class="paw" style="background:${AN[kind].fur}"></i></div></div>`;
/* put an animal into a wagon: one sits in the middle, two share the bench */
function seat(w,kind,pop=true){w._n++;w.querySelectorAll('.pk').forEach(p=>p.classList.remove('up'));const d=mk('div','',null,seatHTML(kind)).firstChild;w._pas.appendChild(d);const all=[...w._pas.querySelectorAll('.an:not(.pk)')];all.forEach((e,k)=>{e.style.left=all.length>1?(k?'51%':'3%'):'27%'});lively(d);
  if(pop)d.firstChild.animate([{transform:'translateY(70%)'},{transform:'translateY(-14%)',offset:.6},{transform:'translateY(0)'}],{duration:480,easing:'ease-out'});return d}
/* somebody on a platform jumps into the wagon in an arc */
function board(p,w,kind,then){const [x0,y0]=box(p._k),wr=w._k.getBoundingClientRect(),pw=p._k.getBoundingClientRect().width||1,k=wr.width*.46/pw,dx=wr.left+wr.width*.5-x0,dy=wr.top+wr.height*.08-y0,up=Math.min(0,dy)-12*U();
  p.classList.add('fly');SFX.boing(1.2);
  p._k.animate(EZ([{transform:'translate(0,0) scale(1)'},{transform:'translate(0,6%) scale(1.12,.84)',offset:.14},{transform:`translate(${(dx*.55).toFixed(1)}px,${up.toFixed(1)}px) scale(${((1+k)/2).toFixed(2)}) rotate(${dx<0?-14:14}deg)`,offset:.55},{transform:`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${k.toFixed(2)})`}]),{duration:820,fill:'forwards'});
  later(()=>{p.style.visibility='hidden';seat(w,kind);jelly(w._s);clank();if(then)then()},810)}
/* steam from the chimney */
function puff(E,o={}){if(!E.offsetParent)return;const r=E.ch._k.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height*.05,s=(o.s||1)*r.width*.85,dx=(o.dx||0)*U()+R(-1.5,1.5)*U(),up=(o.up||17)*U();
  if(o.heart){part(x,y,s*1.1,'heart',pick(HEARTS),[{transform:'translate(0,0) scale(.3)',opacity:1},{transform:`translate(${dx*.5}px,${-up*.6}px) scale(1) rotate(${R(-14,14)}deg)`,opacity:1,offset:.4},{transform:`translate(${dx}px,${-up*1.5}px) scale(1.25) rotate(${R(-20,20)}deg)`,opacity:0}],1700);return}
  part(x,y,s,'dot',pick(['#fff','#fff','#ffece0']),[{transform:'translate(0,0) scale(.35)',opacity:.95},{transform:`translate(${dx*.4}px,${-up*.55}px) scale(1)`,opacity:.9,offset:.4},{transform:`translate(${dx}px,${-up}px) scale(1.7)`,opacity:0}],o.d||1300)}
/* a big round of steam */
function steam(E,n=6,o={}){for(let k=0;k<n;k++)later(()=>puff(E,Object.assign({s:R(.9,1.3),dx:R(-9,9),up:R(16,26)},o)),k*90)}

/* everything that moves while the train rides: far mountains, hills, bushes, sleepers, wheels */
function motor(el){const m={v:0,to:0,pos:0,raf:0,last:0,acc:0,beat:0,scroll:true};
  m.go=to=>{m.to=to;if(!m.raf){m.last=performance.now();m.raf=requestAnimationFrame(tick)}};
  function tick(now){m.raf=0;if(!el.isConnected||!started)return;const dt=Math.min(.05,(now-m.last)/1000);m.last=now;m.v+=(m.to-m.v)*Math.min(1,dt*2.4);if(!m.to&&m.v<.015)m.v=0;
    const d=m.v*dt*95;m.pos+=d;const a=(m.wa=(m.wa||0)+d/8.5);roll(el.E,a);el.W.forEach(w=>roll(w,a*1.5));
    if(m.scroll){const u=U(),tile=1.3*Math.max(innerWidth,innerHeight);m.sc=(m.sc||0)+d*u;el.par.forEach(([e,k])=>{e.style.transform=`translateX(${(-(m.sc*k)%tile).toFixed(1)}px)`});const sl=6*u;el.rails.forEach(r=>{r.style.transform=`translateX(${(-m.sc%sl).toFixed(1)}px)`});el.tl.style.transform=`translateX(${(-m.sc%(.3*innerWidth)).toFixed(1)}px)`}
    m.acc+=d;if(m.acc>15){m.acc=0;m.beat++;puff(el.E,{s:.9,dx:m.scroll?-10-14*m.v:-6,heart:m.hearts&&m.beat%2});chuff(.35+.3*m.v,m.beat%2)}
    if(m.v||m.to)m.raf=requestAnimationFrame(tick)}
  return m}

/* ---------- steps ---------- */
const modeCls=(el,add)=>{['load','ride','fin','mapon'].forEach(c=>el.classList.toggle(c,c===add))};
const ensure=el=>el.W.forEach(w=>w.classList.add('full'));
const duck=el=>el.W.forEach(w=>w.querySelectorAll('.pk').forEach(p=>p.classList.remove('up')));
/* the engine and wagons stay toys through the whole level */
function toys(el){el.E.classList.add('toy');el.E._toy=()=>{el.E.classList.add('on');whistle(.5);steam(el.E,3);SFX.giggle()};
  el.W.forEach((w,i)=>{w.classList.add('toy');w._toy=()=>{clank();const p=w.querySelector('.pk');w._pas.querySelectorAll('.an:not(.pk)').forEach((a,k)=>hopS(a.firstChild,k*90,'-18%'));if(p&&!w._n){p.classList.add('up');SFX.giggle(1+i*.1);later(()=>p.classList.remove('up'),1700)}}})}

/* 1. cargo by shape */
function loadStage(el){duck(el);modeCls(el,'load');
  const L=mk('div','layer cargo',el);
  const order=pick([[1,2,0],[2,0,1],[1,0,2],[2,1,0]]);
  const homes=el.W.map((w,i)=>({p:w,color:SHAPES[i].l,f:[.5,.5],gw:'82%'}));
  const items=order.map((i,k)=>{const p=piece(L,'crg actor slot'+k,CARGO(i),'');p._k.animate([{transform:'translateY(-60vmin) rotate(-40deg)',opacity:0},{transform:'translateY(0) rotate(0)',opacity:1,offset:.7},{transform:'translateY(-12%)',offset:.84},{transform:'translateY(0)'}],{duration:900,delay:k*170,easing:'ease-in',fill:'backwards'});return {p,i,home:homes[i]}});
  items.sort(()=>Math.random()-.5);
  const st=dragStage({items,homes,choices:3,R:15,delay:1500,
    onPick(it){say(SHAPES[it.i].n,{soft:true})},
    onRight(it,h,x,y,n){const s=SHAPES[it.i];say(s.n);clank();SFX.chime(n+3,.1);burst(x,y,{colors:[s.c,s.l,'#fff'],shapes:['dot','star'],n:16,r:17});ring(x,y,'#fff',18);
      const a=box(h.p._k)[0]?h.p._k.getBoundingClientRect().width*.5:0,b=it.p._k.getBoundingClientRect().width||1;it.p._k.animate([{transform:'scale(1)'},{transform:`scale(${(a/b).toFixed(2)})`}],{duration:260,fill:'forwards',easing:'ease-in'});
      later(()=>{h.p.classList.add('full');it.p.style.visibility='hidden';jelly(h.p._s);puff(el.E)},280)},
    onWrong(it,h){wiggle(h.p._k,500);SFX.boop();later(()=>jelly(it.home.p._s),420)}});
  const e0=st.end;st.end=()=>{e0();ensure(el);L.style.display='none';el.classList.remove('load')};return st}

/* 2. drive along the rails */
function driveStage(el){duck(el);ensure(el);
  const M=mk('div','map',el),land=mk('div','mland',M),kinds=['bunny','bear','cat'];M.animate([{opacity:0},{opacity:1}],{duration:500});modeCls(el,'mapon');
  const sts=kinds.map(k=>({kind:k,h:piece(M,'mhouse deco',HOUSE,''),a:piece(M,'mpas actor',animal(k),'')}));
  const cars=[2,1,0].map(i=>{const w=wagon(M,i,'car full');w._len=18;return w});cars.reverse();
  const E=engine(M,'car on');E._len=27;const all=[E,...cars];E._off=0;let o=13.5+1;cars.forEach(c=>{o+=c._len/2;c._off=o;o+=c._len/2+1});all.forEach(c=>{c._d=1;c.style.setProperty('--w',c._len+'vmin')});
  let T0=[],len=0,stops=[],s=0,k=0,id=null,off=0,tgt=0,raf=0,last=0,acc=0,beat=0,fxy=null,W=0,H=0,ang=0;
  const at=v=>{let a=0,b=T0.length-1;if(v<=0)return [T0[0].x+v,T0[0].y];if(v>=len)return [T0[b].x,T0[b].y];while(b-a>1){const m=(a+b)>>1;T0[m].s<=v?a=m:b=m}const p=T0[a],q=T0[b],t=(v-p.s)/((q.s-p.s)||1);return [p.x+(q.x-p.x)*t,p.y+(q.y-p.y)*t]};
  /* the track is a mountain road: rows joined by hairpins; the side view of the train turns over at every hairpin */
  function layout(){W=innerWidth;H=innerHeight;const u=U(),ys=portrait?[.285,.555,.84]:[.46,.875],Y=ys.map(v=>v*H),P=[[-95*u,Y[0]]],n=Y.length;
    Y.forEach((y,r)=>{const right=r%2===0,G=(Y[r+1]||y)-y,rx=Math.min(15*u,G*.5||15*u),a=13*u+rx,x0=r?a:-40*u,x1=r===n-1?W+30*u:W-a,m=Math.max(2,Math.round((x1-x0)/(34*u)));
      for(let j=0;j<=m;j++){const x=x0+(x1-x0)*j/m;P.push([right?x:W-x,y+(j&&j<m?(j%2?-1.7:1.7)*u:0)])}
      if(r<n-1){const xe=right?W-a:a,q=right?1:-1;[[.62,.14],[1,.5],[.62,.86]].forEach(([fx0,fy0])=>P.push([xe+q*rx*fx0,y+G*fy0]))}});
    T0=[];len=0;for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;for(let j=0;j<14;j++){const t=j/14,t2=t*t,t3=t2*t,c=q=>.5*(2*p1[q]+(p2[q]-p0[q])*t+(2*p0[q]-5*p1[q]+4*p2[q]-p3[q])*t2+(3*p1[q]-p0[q]-3*p2[q]+p3[q])*t3);T0.push({x:c(0),y:c(1),s:0})}}
    T0.forEach((p,i)=>{if(i)len+=Math.hypot(p.x-T0[i-1].x,p.y-T0[i-1].y);p.s=len});
    const find=(x,y)=>{let b=0,d=1e9;T0.forEach(p=>{const e=Math.hypot(p.x-x,(p.y-y)*4);if(e<d){d=e;b=p.s}});return b};
    /* house x and row of every station */
    const hs=portrait?[[.76,0],[.24,1],[.77,2]]:[[.64,0],[.52,1],[.13,1]];
    stops=[find(portrait?26*u:Math.max(26*u,W*.2),Y[0])];
    sts.forEach((q,i)=>{const [hx,r]=hs[i],dir=r%2?-1:1,x=hx*W,gy=at(find(x,Y[r]))[1];q.h.style.cssText=`left:${(x+dir*5*u).toFixed(1)}px;top:${(gy-1.6*u).toFixed(1)}px;--w:24vmin`;q.a.style.cssText=`left:${(x-dir*2*u).toFixed(1)}px;top:${(gy-.6*u).toFixed(1)}px;--w:15vmin`+(q.gone?';visibility:hidden':'');q.x=x;q.y=gy;stops.push(find(x-dir*24*u,Y[r]))});
    draw(u,Y,hs)}
  function draw(u,Y,hs){const hill=(y,c,a,ph,r1)=>{let d=`M${-4*u} ${H+4*u} L${-4*u} ${y.toFixed(1)}`;for(let i=0;i<=12;i++)d+=` L${(W*i/12+(i===12?4*u:0)).toFixed(1)} ${(y+Math.sin(i*.9+ph)*a).toFixed(1)}`;return `<path d="${d} L${W+4*u} ${H+4*u}Z" fill="${c}" stroke="${c}" stroke-width="${r1?0:2*u}" stroke-linejoin="round"/>`};
    const pt=q=>q.map(p=>`${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L'),nrm=o=>T0.map((p,i)=>{const a=T0[Math.max(0,i-1)],b=T0[Math.min(T0.length-1,i+1)],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;return [p.x-dy/l*o,p.y+dx/l*o]});
    const mid='M'+pt(T0.map(p=>[p.x,p.y])),mt=(x,w,h,c)=>`<path d="M${x-w} ${Y[0]} L${x} ${Y[0]-h} L${x+w} ${Y[0]}Z" fill="${c}" stroke="${c}" stroke-width="${3*u}" stroke-linejoin="round"/><path d="M${x} ${Y[0]-h} L${x-w*.27} ${Y[0]-h*.73} L${x-w*.08} ${Y[0]-h*.79} L${x+w*.07} ${Y[0]-h*.7} L${x+w*.27} ${Y[0]-h*.73}Z" fill="#fff1e0" stroke="#fff1e0" stroke-width="${u}" stroke-linejoin="round"/>`;
    const cols=portrait?['#e9b95f','#d9a24f','#c28c46']:['#e9b95f','#cf9a4b'],top=Math.min(Y[0]*.62,34*u);
    let s0=`<circle cx="${W*.5}" cy="${Y[0]-13*u}" r="${15*u}" fill="#fff0b3" opacity=".8"/>`+mt(W*.12,26*u,top+4*u,'#e99a86')+mt(W*.86,34*u,top+2*u,'#e08a7c')+mt(W*.36,28*u,top*.72,'#eba58c');
    Y.forEach((y,r)=>{s0+=hill(y-8*u,cols[r],2.2*u,r*2);if(r)s0+=hill(y-5.4*u,'rgba(255,240,190,.13)',2.4*u,r*2+1,1)});
    s0+=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${mid}" stroke="#f6dcae" stroke-width="${8*u}"/><path d="${mid}" stroke="#8a5140" stroke-width="${5.2*u}" stroke-linecap="butt" stroke-dasharray="${1.3*u} ${2.1*u}"/><path d="M${pt(nrm(1.55*u))}" stroke="#5b4468" stroke-width="${.85*u}"/><path d="M${pt(nrm(-1.55*u))}" stroke="#5b4468" stroke-width="${.85*u}"/></g>`;
    const pond=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k*u/10})"><ellipse rx="100" ry="36" fill="#f6dcae"/><ellipse rx="90" ry="29" fill="#6fcfd6"/><path d="M-60 -6 H-22 M8 12 H52 M-10 -14 H14" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><g transform="translate(${-14} -14)"><path d="M-24 6 Q-30 -8 -20 -6 Q-8 -2 0 -4 Q-4 -28 14 -28 Q30 -26 26 -10 Q24 14 0 14 Q-18 14 -24 6Z" fill="#fff"/><path d="M26 -18 L40 -14 L26 -9Z" fill="#ff8c1a"/><circle cx="17" cy="-18" r="3" fill="${INK}"/></g></g>`;
    s0+=portrait?pond(W*.55,(Y[0]+Y[1])/2+3*u,1.35):pond(W*.30,(Y[0]+Y[1])/2-1*u,1.15);
    /* trees stand where there is no track */
    const tr=portrait?[[.10,Y[0]-5*u,1,13],[.47,Y[0]-5.5*u,0,12],[.10,(Y[0]+Y[1])/2+2*u,2,15],[.29,(Y[0]+Y[1])/2-5*u,1,12],[.74,Y[1]-6*u,3,13],[.92,(Y[1]+Y[2])/2+3*u,0,16],[.70,(Y[1]+Y[2])/2-2*u,1,13],[.36,Y[2]-6*u,2,12],[.14,Y[2]+15*u,1,13],[.88,Y[2]+16*u,3,13]]
      :[[.04,Y[0]-5*u,1,13],[.36,Y[0]-5.5*u,0,12],[.80,Y[0]-5*u,1,13],[.05,(Y[0]+Y[1])/2-1*u,3,13],[.41,(Y[0]+Y[1])/2+5*u,1,13],[.72,(Y[0]+Y[1])/2+6*u,2,13]];
    land.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${s0}</svg>`+tr.map(([x,y,i,w])=>`<div class="mtree" style="left:${(x*W).toFixed(1)}px;top:${y.toFixed(1)}px;width:${w}vmin">${TREES[i]}</div>`).join('')}
  function pose(){const u=U();all.forEach(c=>{const b=c._len*.28*u,m=s-c._off*u,[ax,ay]=at(m-b),[bx,by]=at(m+b),dx=bx-ax,dy=by-ay;if(Math.abs(dx)>b*.35&&Math.sign(dx)!==c._d){c._d=Math.sign(dx);c.classList.toggle('flip',c._d<0)}
      const a=Math.max(-32,Math.min(32,Math.atan2(dy,Math.abs(dx))*57.3));c.style.transform=`translate(${((ax+bx)/2).toFixed(1)}px,${((ay+by)/2+.9*u).toFixed(1)}px) translate(-50%,-100%)`;c._k.style.transform=`rotate(${a.toFixed(1)}deg)`;c.style.zIndex=3+Math.round((ay+by)/2/H*20)});
    ang=s/(3.3*u);roll(E,ang);cars.forEach(w=>roll(w,ang*1.5))}
  const eng=()=>{const [x,y]=at(s);return [x,y-7*U()]};
  /* the point of the open part of the track nearest to the finger */
  function proj(x,y,lo,hi){let b=lo,d=1e9;const st0=2.5*U();for(let v=lo;v<=hi;v+=st0){const [a,c]=at(v),e=Math.hypot(a-x,c-5*U()-y);if(e<d){d=e;b=v}}return [b,d]}
  function aim(x,y){const [v,d]=proj(x,y,stops[k],stops[k+1]+8*U());if(d<34*U())tgt=Math.max(stops[k],Math.min(stops[k+1],v+off))}
  function run(){if(!raf&&ST===st){last=performance.now();raf=requestAnimationFrame(tick)}}
  function tick(now){raf=0;if(ST!==st||!M.isConnected)return;const u=U(),dt=Math.min(.05,(now-last)/1000);last=now;const d=tgt-s,sp=Math.min(150*u,Math.abs(d)*9+8*u)*dt;
    if(Math.abs(d)<=Math.max(sp,.4)){s=tgt}else s+=Math.sign(d)*sp;pose();lastAct=Date.now();acc+=Math.min(sp,Math.abs(d));
    if(acc>8*u){acc=0;beat++;puff(E,{s:1,dx:E._d*-7,up:12,d:950});chuff(.6,beat%2);const [ex,ey]=eng();if(id==null)lookAt(ex+E._d*30*u,ey,500)}
    if(!st.lock&&stops[k+1]-s<4*u){st.lock=true;tgt=stops[k+1];arrive()}
    if(Math.abs(tgt-s)>.3)raf=requestAnimationFrame(tick)}
  function arrive(){const q=sts[k],w=cars[k],n=k;bell();buzz(25);hopS(E._s,0,'-8%');gHop();
    later(()=>{say(NAMES[q.kind]);q.gone=true;board(q.a,w,q.kind,()=>{const [x,y]=box(w._k,.5,0);numPop(x,y-6*U(),n+1);burst(x,y,{colors:HEARTS,shapes:['heart'],n:7,r:13,g:-.4});SFX.chime(n+3);el.W[2-n]&&seat(el.W[n],q.kind,false)})},380);
    later(()=>{whistle(.6);steam(E,4,{up:14});jelly(E._s);k++;if(k>=sts.length){k=sts.length-1;stageDone();return}st.lock=false;lastAct=Date.now()-3600;if(id!=null&&fxy){off=0;aim(...fxy);run()}},1650)}
  const ahead=()=>{const p=[eng()],n=Math.max(2,Math.ceil((stops[k+1]-s)/(13*U())));for(let j=1;j<=n;j++){const [x,y]=at(s+(stops[k+1]-s)*j/n);p.push([x,y-5*U()])}return p};
  const st={kind:'drive',miss:0,lock:true,selfHint:true,
    begin(){layout();s=tgt=stops[0]-42*U();pose();later(()=>{tgt=stops[0];run();whistle(.7)},500);later(()=>{if(ST!==st)return;st.lock=false;lastAct=Date.now();if(id!=null&&fxy){aim(...fxy);run()}else st.hint()},1900)},
    down(e,x,y){if(id!=null)return true;const [ex,ey]=eng(),dE=Math.hypot(ex-x,ey-y),car=e.target.closest('.car');
      if(car)press(car._s);const [v,d]=proj(x,y,stops[k],stops[k+1]);
      if(dE>24*U()&&!car&&d>13*U()){const a=e.target.closest('.mpas');if(a){press(a._s);SFX.giggle();const q=sts.find(q=>q.a===a);say(NAMES[q.kind],{soft:true});st.miss++;return true}st.miss++;return false}
      id=e.pointerId;fxy=[x,y];off=dE<24*U()?Math.max(-6*U(),Math.min(6*U(),s-v)):0;if(!st.lock){SFX.pick();buzz(12);aim(x,y);run()}return true},
    move(e,x,y){if(id!==e.pointerId)return;fxy=[x,y];lastAct=Date.now();if(st.lock)return;off*=.96;aim(x,y);run()},
    up(e){if(id!==e.pointerId)return;id=null;fxy=null;lastAct=Date.now()},
    dragging(){return id!=null},
    gesture(){if(st.lock||id!=null||raf)return null;return {t:'drag',pts:ahead()}},
    hint(){const g=st.gesture();if(!g)return;demoPath(g.pts);gPoint(sts[k].x,sts[k].y-16*U());jelly(sts[k].a._s)},
    relayout(){const f=(s-stops[k])/((stops[k+1]-stops[k])||1);id=null;layout();s=st.lock&&f>.5?stops[k+1]:stops[k]+Math.max(0,f)*(stops[k+1]-stops[k]);tgt=s;pose()},
    end(){cancelAnimationFrame(raf);raf=0;M.classList.add('gone');el.classList.remove('mapon');kinds.forEach((q,i)=>{if(!el.W[i]._n)seat(el.W[i],q,false)})}};
  return st}

/* 3. hold to build up steam: off we go, into the tunnel, out again */
const TX=['102vw','88vw','-70vw','-250vw'];
function tunnel(el,k,ms){const from=TX[el.tk||0];el.tk=k;[el.tun,el.tunf].forEach(t=>{t.style.visibility='visible';t.style.transform=`translateX(${TX[k]})`;t.animate([{transform:`translateX(${from})`},{transform:`translateX(${TX[k]})`}],{duration:ms,easing:k===3?'ease-in':'ease-in-out'})});
  later(()=>{el.classList.toggle('dark',k===2);if(k===2){whistle(.5);SFX.giggle(.8)}if(k===3){el.tun.style.visibility=el.tunf.style.visibility='hidden'}},k===3?ms*.55:k===2?ms*.45:0)}
function steamStage(el){duck(el);ensure(el);modeCls(el,'ride');el.E.classList.add('on');el.E.la.classList.add('on');el.m.scroll=true;el.m.go(.16);
  const L=mk('div','layer ctl',el),list=[FURN,LEVER,GAUGE].map((s,i)=>{const p=piece(L,'ct actor ct'+i,s,'');p.animate([{opacity:0,scale:'.3'},{opacity:1,scale:'1.1',offset:.7},{opacity:1,scale:'1'}],{duration:600,delay:300+i*160,fill:'backwards'});return p});
  let n=0,snd=0;const base=[.16,.4,.62,1];
  const st=holdStage({list,dur:1500,f:[.5,.5],
    onStart(p){p.classList.add('hot');clank()},
    onProg(p,v,now){p._k.style.setProperty('--v',v.toFixed(3));el.m.go(base[n]+v*.45);if(now-snd>150){snd=now;puff(el.E,{s:.7+v*.8,dx:-8,up:14+v*12})}},
    onStop(p){p.classList.remove('hot');SFX.puff();el.m.go(base[n]);let v=p._v||0;later(()=>{if(!p._hd)p._k.style.setProperty('--v',v)},0)},
    onDone(p,x,y,i){n=i+1;p.classList.remove('hot');p.classList.add('on');p._k.style.setProperty('--v',1);el.m.go(base[n]);whistle(.8);steam(el.E,7);burst(x,y,{colors:GOLD,shapes:['star','dot'],n:18,r:20});jelly(p._s);numPop(x,y-9*U(),n);
      tunnel(el,n,n===1?900:n===2?2100:1500);if(n===2)later(()=>say('Тоннель!'),900)}});
  const e0=st.end;st.end=()=>{e0();L.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'}).onfinish=()=>{L.style.display='none'}};
  return st}

/* simple 1: everybody aboard */
function boardStage(el){duck(el);modeCls(el,'load');const L=mk('div','layer cargo',el),list=[],kinds=['bunny','bear','cat','frog','panda'],to=[0,1,2,0,1];
  kinds.forEach((k,i)=>{const p=piece(L,'wait actor wt'+i,animal(k),'');p._k.animate([{transform:'translateY(60%)',opacity:0},{transform:'translateY(-14%)',opacity:1,offset:.7},{transform:'translateY(0)',opacity:1}],{duration:560,delay:150+i*130,fill:'backwards',easing:'ease-out'});
    T(p,[.5,.6],(x,y,n)=>{const w=el.W[to[n]];say(NUMS[n]);numPop(x,y-9*U(),n+1);SFX.note(n);board(p,w,k,()=>{const [a,b]=box(w._k,.5,0);burst(a,b,{colors:HEARTS,shapes:['heart'],n:6,r:12,g:-.4});SFX.chime(n+2);puff(el.E)})},()=>{},list)});
  const st=tapStage(list);st.end=()=>{L.style.display='none';el.classList.remove('load')};return st}
/* simple 2: green light everywhere, and the train sets off */
function signalStage(el){duck(el);ensure(el);modeCls(el,'ride');el.E.classList.add('on');el.m.scroll=true;const L=mk('div','layer sigs',el),list=[];
  [0,1,2,3].forEach(i=>{const p=piece(L,'sig actor sg'+i,SIGNAL,'');p.animate([{opacity:0,translate:'0 12vmin'},{opacity:1,translate:'0 0'}],{duration:500,delay:200+i*130,fill:'backwards',easing:'ease-out'});
    T(p,[.5,.47],(x,y,n)=>{say(n===3?'Поехали!':'Зелёный!',{soft:n!==3});bell();SFX.chime(n+2,.1);ring(x,y,'#b8ffd0',22);burst(x,y,{colors:['#3ddc6e','#b8ffd0','#fff'],n:14,r:18});steam(el.E,3);hopS(el.E._s,120,'-7%');el.W.forEach((w,j)=>hopS(w._s,200+j*80,'-6%'));
      if(n===3){whistle();el.m.go(1);later(()=>{L.animate([{transform:'translateX(0)'},{transform:'translateX(-120vw)'}],{duration:1500,easing:'ease-in',fill:'forwards'})},350)}},
      (x,y)=>{SFX.chime(5);ring(x,y,'#b8ffd0',18)},list)});
  const st=tapStage(list);st.end=()=>{later(()=>{L.style.display='none'},900)};return st}

/* ---------- landscape tiles, 1000 wide, drawn twice so they can scroll for ever ---------- */
const tile=(cls,h,s)=>`<svg class="${cls}" viewBox="0 0 2000 ${h}"><g>${s}</g><g transform="translate(1000 0)">${s}</g></svg>`;
const peak=(x,w,h,c,c2,H)=>`<path d="M${x-w} ${H} L${x} ${H-h} L${x+w} ${H}Z" fill="${c}" stroke="${c}" stroke-width="16" stroke-linejoin="round"/><path d="M${x} ${H-h} L${x+w} ${H} H${x+w*.15}Z" fill="${c2}" opacity=".55"/><path d="M${x} ${H-h} L${x-w*.26} ${H-h*.74} L${x-w*.09} ${H-h*.8} L${x+w*.05} ${H-h*.7} L${x+w*.26} ${H-h*.74}Z" fill="#fff3e4" stroke="#fff3e4" stroke-width="7" stroke-linejoin="round"/>`;
const FAR=peak(170,150,190,'#f2a68c','#e08a7c',260)+peak(500,190,235,'#ee9b86','#d97f78',260)+peak(820,165,180,'#f2a68c','#e08a7c',260)+peak(330,110,120,'#f6b697','#ea9d88',260)+peak(670,100,115,'#f6b697','#ea9d88',260);
const HILLS=`<path d="M0 60 Q120 0 260 50 T520 44 T780 40 T1000 60 V150 H0Z" fill="#e7a95c"/><path d="M0 100 Q160 50 330 92 T660 84 T1000 100 V150 H0Z" fill="#d9b55a"/>`;
const svgIn=(s,x,y,w)=>`<g transform="translate(${x} ${y}) scale(${w/60})">${s.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`;
const NEAR=svgIn(TREES[1],40,10,58)+svgIn(TREES[0],230,0,66)+svgIn(TREES[2],420,22,50)+svgIn(TREES[3],600,4,62)+svgIn(TREES[1],690,26,44)+svgIn(TREES[2],880,8,60);

ACTS.train={id:'train',name:'Паровозик',cheer:'Ту-ту!',tint:'#f58a5e',bg:'linear-gradient(#f98a63,#ffb47c 34%,#ffe0a6 72%)',
 icon:`<svg viewBox="0 0 100 100"><path d="M60 14 a9 9 0 0 1 14 -7 a10 10 0 0 1 17 6 a8 8 0 0 1 -4 14 H66 a8 8 0 0 1 -6 -13Z" fill="#fff"/><path d="M61 52 L58 32 H78 L75 52Z" fill="${INK}"/><rect x="54" y="27" width="28" height="9" rx="4.5" fill="${GLD}"/><rect x="34" y="44" width="54" height="32" rx="12" fill="${TEAL}"/><path d="M8 34 H42 V76 H12 Q8 76 8 72Z" fill="${TEAL}"/><rect x="15" y="41" width="20" height="16" rx="4" fill="#fff3c9"/><path d="M3 36 Q4 22 14 22 H38 Q47 22 48 36Z" fill="${RED}"/><circle cx="77" cy="59" r="17.5" fill="${GLD}"/><circle cx="77" cy="59" r="14" fill="#fff0d9"/><circle cx="72" cy="56" r="3" fill="${INK}"/><circle cx="82" cy="56" r="3" fill="${INK}"/><path d="M71 63 Q77 70 83 63" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="6" y="71" width="84" height="8" rx="4" fill="${INK}"/>${[26,58].map(x=>`<circle cx="${x}" cy="81" r="14" fill="${RED}" stroke="${INK}" stroke-width="5"/><circle cx="${x}" cy="81" r="4.5" fill="${GLD}"/>`).join('')}<path d="M80 80 H92 L98 95 H78Z" fill="${RED}"/></svg>`,
 music:{bpm:100,wave:'triangle',
  lead:[67,0,71,74,74,0,71,0, 72,0,76,74,72,0,69,0, 67,0,71,74,79,0,74,0, 76,74,72,69,67,0,0,0],
  bass:[43,0,50,0,43,0,50,0, 48,0,55,0,48,0,55,0, 43,0,50,0,47,0,50,0, 50,0,54,0,43,0,50,0]},
 tell:{dev:['Разбуди паровозик!','Положи фигурки в вагончики!','Веди паровозик по рельсам!','Нажми и держи!'],simple:['Разбуди паровозик!','Посади зверят в вагончики!','Зажги зелёный свет!']},
 build(el){
  el.sun=piece(el,'tsun deco actor',SUN,'');
  [[12,80,24,20],[22,110,17,62]].forEach(([top,dur,w,o])=>{const c=mk('div','cloud',el,CLOUD);c.style.cssText=`top:${top}%;width:${w}vmin;animation-duration:${dur}s;animation-delay:${-dur*o/100}s;opacity:.75`});
  const l1=mk('div','par p1',el,tile('',260,FAR)),l2=mk('div','par p2',el,tile('',150,HILLS));mk('div','grd',el);const l3=mk('div','par p3',el,tile('',90,NEAR));
  el.par=[[l1,.06],[l2,.2],[l3,.62]];
  el.house=piece(el,'house deco',HOUSE,'');
  /* tunnel: rock and dark hall behind the train, stone arches in front of it */
  el.tun=mk('div','tun',el,`<svg class="rock" viewBox="0 0 1000 100" preserveAspectRatio="none"><path d="M0 100 L18 62 L34 48 L48 12 L70 -5 H930 L952 14 L968 46 L984 60 L1000 100Z" fill="#a9606f"/><path d="M18 62 L34 48 L48 12 L60 30 L46 66 L30 80Z M930 -5 L952 14 L968 46 L950 40Z" fill="#c27a7c"/><path d="M30 44 Q200 34 400 42 T760 38 T970 44 V52 Q760 45 560 50 T200 46 T24 54Z M52 14 Q240 6 460 13 T950 12 V17 Q700 12 480 18 T50 20Z" fill="#fff" opacity=".08"/></svg><div class="den" style="left:40%;top:23%">${animal('hedgehog')}</div><div class="den" style="left:60%;top:27%">${animal('fox')}</div><div class="hall"></div>`);el.tl=mk('div','tlights',el.tun.querySelector('.hall'));for(let k=0;k<11;k++){const g=mk('i','',el.tl);g.style.left=(k*30+4)+'vw'}
  [[14,22,8,'#ffd23f'],[24,34,6,'#7fe0e6'],[38,14,9,'#ff9ec4'],[47,30,7,'#ffd23f'],[58,18,6,'#7fe0e6'],[66,35,8,'#b9a2ff'],[78,16,8,'#ff9ec4'],[88,30,6,'#ffd23f']].forEach(([x,y,w,c])=>{const g=mk('div','gem',el.tun,GEM(c));g.style.cssText=`left:${x}%;top:${y*.8}%;width:${w}vmin`});
  /* flowers on the meadow between the two tracks (portrait) */
  [[9,51,'#ff6f7d'],[30,58,'#fff'],[93,50,'#ffd23f'],[66,49.5,'#fff'],[12,97.5,'#ffd23f'],[88,97,'#ff6f7d'],[93,63,'#ff6f7d'],[7,64,'#ffd23f']].forEach(([x,y,c])=>{const t=mk('div','tuft',el,TUFT(c));t.style.cssText=`left:${x-4}%;top:${y-2}%;width:8vmin`});
  mk('div','rail up',el,'<i></i>');mk('div','rail lo',el,'<i></i>');el.rails=[...el.querySelectorAll('.rail i')];
  mk('div','plat',el);
  el.tr=mk('div','layer tr',el);
  el.W=[0,1,2].map(i=>wagon(el.tr,i,'w'+i));el.E=engine(el.tr,'main');
  ['mouse','frog','chick'].forEach((k,i)=>{const d=mk('div','',null,seatHTML(k)).firstChild;d.classList.add('pk');d.style.left='27%';el.W[i]._pas.appendChild(d)});
  el.tunf=mk('div','tun tunf',el,'<div class="arch a1"></div><div class="arch a2"></div>');
  el.m=motor(el);const E=el.E,wake=()=>E.classList.add('on');
  T(E.ch,[.5,.4],(x,y)=>{wake();steam(E,8);SFX.puff();chuff(.8);later(()=>chuff(.8,1),180);say('Труба',{soft:true});hopS(E._s,150,'-5%')},()=>{steam(E,4);chuff(.8);later(()=>chuff(.7,1),160)});
  T(E.wi,[.5,.5],(x,y)=>{wake();whistle();wiggle(E.wi._k,700);for(let k=0;k<6;k++)later(()=>part(x,y-4*U(),R(2.4,4)*U(),'dot','#fff',[{transform:'translate(0,0) scale(.4)',opacity:.95},{transform:`translate(${R(-10,6)*U()}px,${-R(8,15)*U()}px) scale(1.5)`,opacity:0}],800),k*70);say('Свисток',{soft:true})},()=>{whistle(.8);wiggle(E.wi._k,500)});
  T(E.la,[.5,.5],(x,y)=>{wake();SFX.chime(5);ring(x,y,'#fff6b8',26);burst(x,y,{colors:GOLD,shapes:['star'],n:14,r:18});say('Фонарь',{soft:true})},(x,y)=>{SFX.chime(6);ring(x,y,'#fff6b8',22);E.la.classList.toggle('on')});
  T(E.whl,[.5,.5],(x,y)=>{wake();spinW(el);say('Колёса',{soft:true});burst(x,y+4*U(),{colors:['#fff','#ffe0b0'],shapes:['dot'],n:12,r:16,g:-.2})},()=>spinW(el));
  /* any wagon will do: one target for all three */
  const mid=el.W[1],t=T(mid,[.5,.5],()=>{wake();say('Кто там?',{soft:true});el.W.forEach((w,i)=>later(()=>{press(w._s);w.querySelector('.pk').classList.add('up');SFX.giggle(1+i*.15);const [a,b]=box(w._k,.5,0);burst(a,b,{colors:[SHAPES[i].l,'#fff'],n:7,r:11})},i*190))},()=>{if(stageIx){el.W.forEach(w=>w._toy());return}el.W.forEach((w,i)=>{const p=w.querySelector('.pk');p.classList.toggle('up');later(()=>{if(!stageIx)p.classList.add('up')},420+i*120)});SFX.giggle()});
  el.W.forEach(w=>{w.classList.add('t');w._t=t});toys(el);
  every(()=>{if(E.classList.contains('on')&&!el.m.v&&!busy)puff(E,{s:.6,up:11,d:1500})},1500);
 },
 ambient(x,y){chuff(.6);for(let k=0;k<4;k++)part(x+R(-2,2)*U(),y,R(4,7)*U(),'dot','#fff',[{transform:'translate(0,0) scale(.3)',opacity:.9},{transform:`translate(${R(-8,8)}px,${-R(7,14)*U()}px) scale(1.3)`,opacity:0}],900,k*70)},
 g:[[27,17],[50,16]],
 simple:[boardStage,signalStage],
 dev:[loadStage,driveStage,steamStage],
 /* off to the right, then the whole train rolls in past the station, waving */
 finale(el){const m=el.m,tr=el.tr;ensure(el);duck(el);el.E.classList.add('on');['bunny','bear','cat'].forEach((k,i)=>{if(!el.W[i]._n)seat(el.W[i],k,false)});
  m.go(1.1);m.hearts=true;whistle();el.classList.remove('load');
  tr.animate([{transform:'translateX(0)'},{transform:'translateX(115vw)'}],{duration:950,easing:'ease-in',fill:'forwards'});
  later(()=>{modeCls(el,'fin');el.classList.remove('dark');el.tun.style.visibility=el.tunf.style.visibility='hidden';m.scroll=false;tr.getAnimations().forEach(a=>a.cancel());el.classList.add('wave');
    tr.animate([{transform:'translateX(-112vw)'},{transform:'translateX(0)'}],{duration:2300,easing:'cubic-bezier(.2,.55,.35,1)'});later(()=>m.go(0),1500);later(()=>{whistle();const [x,y]=box(el.E.ch._k,.5,0);for(let k=0;k<3;k++)later(()=>burst(x+R(-14,6)*U(),y-R(6,16)*U(),{colors:HEARTS,shapes:['heart'],n:16,r:26,size:4,g:-.25,d:1500}),k*260);el.W.forEach((w,i)=>later(()=>hopS(w._s,0,'-9%'),i*140));jelly(el.E._s)},2150)},960)}
};
function spinW(el){const E=el.E,t0=performance.now(),a0=el.m.wa||0;[0,150,300,450,600].forEach((d,i)=>later(()=>chuff(.7,i%2),d));
  if(el.m.v)return;const f=now=>{if(!el.isConnected||el.m.v)return;const t=Math.min(1,(now-t0)/1300),a=a0+(1-Math.pow(1-t,2))*Math.PI*4;el.m.wa=a;roll(E,a);if(t<1)requestAnimationFrame(f)};requestAnimationFrame(f);
  E._s.animate([{transform:'translateX(0)'},{transform:'translateX(1.2%)'},{transform:'translateX(-1%)'},{transform:'translateX(.8%)'},{transform:'translateX(0)'}],{duration:900})}
})();
