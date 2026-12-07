// The station is painted with paths, layered washes, and seeded ink marks.
export function path(ctx, points, fill, stroke, width = 1) {
  ctx.beginPath(); points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y)); ctx.closePath();
  if (fill) { ctx.fillStyle=fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle=stroke; ctx.lineWidth=width; ctx.stroke(); }
}
export function line(ctx, points, color, width=1) {
  ctx.beginPath(); points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y)); ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
}
export function ellipse(ctx,x,y,rx,ry,color) {ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();}
export function wash(ctx,x,y,r,color) {
  const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,`${color.slice(0,7)}00`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
}
// A soft pigment fringe beneath a silhouette, offset like wet paper bleed.
export function bleed(ctx,points,color) {
  ctx.save();ctx.translate(1.5,-1.5);path(ctx,points,color,color,4);ctx.restore();
}
export function mist(ctx,x,y,rx,ry) {
  ellipse(ctx,x,y,rx,ry,'#e6d6e908');
  ellipse(ctx,x,y,rx*.94,ry*.72,'#e6d6e90c');
  ellipse(ctx,x,y,rx*.86,ry*.42,'#e6d6e90c');
}
export function foreground(ctx) {
  path(ctx,[[0,435],[24,443],[41,431],[72,452],[83,464],[0,478]],'#102c37');
  path(ctx,[[958,462],[975,445],[993,450],[1010,434],[1024,441],[1024,480]],'#102a35');
  pine(ctx,9,476,38,'#0b2631');pine(ctx,1018,478,44,'#0b2631');
}
function pine(ctx,x,y,size,color) {
  line(ctx,[[x,y-size*.85],[x,y+4]],color,2);
  for(let i=0;i<4;i++) {const yy=y-size+i*size*.2,w=size*(.16+i*.065);path(ctx,[[x,yy],[x-w,yy+size*.43],[x+w,yy+size*.43]],color);}
}
function valley(ctx,night) {
  const g=ctx.createLinearGradient(0,60,0,460);g.addColorStop(0,night?'#202e49':'#343b59');g.addColorStop(.24,'#66516e');g.addColorStop(.48,night?'#7d8296':'#b88288');g.addColorStop(.7,'#a69a9a');g.addColorStop(1,'#477b81');ctx.fillStyle=g;ctx.fillRect(0,0,1024,460);
  wash(ctx,440,140,330,'#bb82963a');wash(ctx,700,330,310,'#65b5b22e');wash(ctx,130,180,260,'#d3a26722');
  for(let i=0;i<24;i++){
    const y=72+i*12;
    ellipse(ctx,180+(i*113)%800,y,280+i%4*55,8+i%5*3,i%2?'#fbd0aa08':'#243a5b0b');
    line(ctx,[[300+(i*59)%420,y],[900+(i*13)%110,y-6]],'#e7b6b30c',4+i%3*3);
  }
  wash(ctx,831,155,155,night?'#e4e5c83d':'#ffe2b642');
  for(let i=0;i<49;i++){const x=328+(i*137)%685,y=89+(i*53)%96;ellipse(ctx,x,y,i%9===0?1.5:.8,i%9===0?1.5:.8,'#fff0c599');}
  wash(ctx,849,144,90,'#fff1b72b');
  ellipse(ctx,849,144,34,34,'#efe2b5');ellipse(ctx,838,136,32,32,night?'#768298':'#a38c93');
  for(let i=0;i<12;i++) {
    const x=385+i*63,y=99+(i%4)*14;line(ctx,[[x,y],[x+48,y-4],[x+91,y-1]],'#f6c4a332',3);
  }
  path(ctx,[[220,292],[333,204],[377,226],[467,147],[516,214],[560,195],[624,261],[730,176],[778,211],[851,178],[940,239],[1024,191],[1024,460],[220,460]],'#777f90');
  path(ctx,[[397,218],[467,147],[501,193],[474,184],[458,197],[450,183]],'#c9b9b0');
  mist(ctx,650,277,410,31);
  path(ctx,[[418,372],[560,251],[621,293],[723,220],[800,275],[903,223],[1024,296],[1024,460],[418,460]],'#5d7f89');
  mist(ctx,747,320,390,28);
  path(ctx,[[455,440],[604,337],[682,351],[787,285],[865,312],[966,267],[1024,307],[1024,461]],'#436976');
  mist(ctx,725,371,420,25);
  path(ctx,[[590,458],[688,398],[817,375],[913,311],[1024,343],[1024,460]],'#274f60');
  wash(ctx,805,373,240,'#74b6b423');wash(ctx,535,264,170,'#bd91a12a');
  for(let i=0;i<48;i++) {const x=350+i*15,y=375+Math.sin(i*.61)*18;pine(ctx,x,y,18+(i%5)*5,'#365f6b');}
  for(let i=0;i<23;i++) pine(ctx,655+i*18,449+Math.sin(i)*9,42+i%4*12,'#1c4354');
  // The observatory is a distant silhouette at the end of the journey.
  bleed(ctx,[[931,233],[931,206],[958,195],[979,206],[979,233]],'#c6b4b24d');
  path(ctx,[[931,233],[931,206],[958,195],[979,206],[979,233]],'#354c60');
  ellipse(ctx,955,204,24,15,'#3a4b61');ctx.fillStyle='#364a60';ctx.fillRect(931,204,48,8);
  line(ctx,[[956,189],[956,182]],'#d6b78d',2);
  ctx.fillStyle='#f4c78b';ctx.fillRect(953,216,5,9);wash(ctx,955,220,19,'#ffcd7f38');
  line(ctx,[[767,435],[801,422],[818,410],[853,401]],'#b0b6a159',3);
  for(let i=0;i<9;i++) {const x=761+i*15,y=411-(i%3)*8;path(ctx,[[x,y],[x+6,y-6],[x+12,y],[x+12,y+12],[x,y+12]],'#365263');ctx.fillStyle='#e8b67b';ctx.fillRect(x+5,y+3,2,3);}
}
function cable(ctx,state) {
  line(ctx,[[271,148],[1024,93]],'#1b303b',7);
  line(ctx,[[271,142],[1024,87]],'#e1b785',1);
  line(ctx,[[303,220],[1024,133]],'#172c37',5);
  if(state.spliced) {
    line(ctx,[[504,196],[590,186]],'#c5a473',11);
    for(let i=0;i<13;i++)line(ctx,[[505+i*6,190-i*.7],[509+i*6,202-i*.7]],'#725641',2);
    line(ctx,[[506,190],[494,181],[486,184]],'#c5a473',3);
  } else {
    for(let i=0;i<6;i++)line(ctx,[[536+i*4,191],[533+i*5,207+i%3*4]],'#cbb392',1.5);
  }
}
function station(ctx,state) {
  // Timber wall, bevelled posts, copper roof and wood-grain joinery.
  path(ctx,[[0,133],[248,119],[295,164],[285,433],[0,451]],'#694f4a');
  const wall=ctx.createLinearGradient(0,0,290,0);wall.addColorStop(0,'#514249');wall.addColorStop(.65,'#95715a');wall.addColorStop(1,'#55434a');ctx.fillStyle=wall;ctx.fillRect(0,159,285,269);
  wash(ctx,112,219,150,'#e4b16a2b');wash(ctx,252,331,130,'#ac718c32');wash(ctx,25,390,140,'#3b959526');
  for(let i=0;i<18;i++) {const x=i*17;line(ctx,[[x,170],[x,428]],'#3e354043',2);line(ctx,[[x+3,183],[x+3,419]],'#e7b27818');}
  bleed(ctx,[[0,126],[238,108],[310,147],[299,154],[238,123],[0,141]],'#e1ad8860');
  path(ctx,[[0,132],[240,116],[309,151],[301,169],[0,156]],'#3c4148','#182f38',3);
  path(ctx,[[0,126],[238,108],[310,147],[299,154],[238,123],[0,141]],'#a86d56');
  for(let i=0;i<18;i++)line(ctx,[[i*15,126-i],[i*15+23,141-i*.1]],'#d6936840');
  ctx.fillStyle='#233841';ctx.fillRect(27,191,103,91);ctx.strokeStyle='#b28c60';ctx.lineWidth=6;ctx.strokeRect(28,191,103,91);
  const glass=ctx.createLinearGradient(30,195,125,275);glass.addColorStop(0,'#e5b16c');glass.addColorStop(1,'#865b4e');ctx.fillStyle=glass;ctx.fillRect(35,198,89,77);
  line(ctx,[[77,196],[77,278]],'#3d4243',6);line(ctx,[[32,236],[128,236]],'#3d4243',5);
  path(ctx,[[35,199],[68,199],[35,231]],'#f8d79b38');
  // The open lamp-room entrance spills warm light onto the platform.
  ctx.fillStyle='#352c32';ctx.fillRect(23,325,82,114);ctx.strokeStyle='#bd8b58';ctx.lineWidth=4;ctx.strokeRect(23,325,82,114);
  const door=ctx.createLinearGradient(26,325,102,440);door.addColorStop(0,'#f6c67d');door.addColorStop(1,'#a56540');ctx.fillStyle=door;ctx.fillRect(29,329,70,108);
  line(ctx,[[47,331],[47,435]],'#72523e',4);line(ctx,[[30,358],[98,358]],'#82563c',3);
  path(ctx,[[29,438],[99,438],[195,452],[3,458]],'#ffd28335');wash(ctx,65,377,102,'#ffbb4b27');
  ctx.fillStyle='#1b333d';ctx.fillRect(150,196,111,105);ctx.strokeStyle='#b39a71';ctx.lineWidth=3;ctx.strokeRect(150,196,111,105);
  ctx.fillStyle='#dec69b';ctx.font='10px sans-serif';ctx.textAlign='center';ctx.fillText('MOONRISE LINE',206,213);ctx.font='25px Georgia';ctx.fillText('19:40',206,243);ctx.font='9px sans-serif';ctx.fillText('LAST CAR · NIGHT MAIL',206,262);ctx.fillText('KEEP THE LIGHT',206,283);ctx.textAlign='left';
  // Oiled shelf with the actual collectable.
  ctx.fillStyle='#372e31';ctx.fillRect(83,306,109,9);ctx.fillStyle='#c08b58';ctx.fillRect(81,303,114,5);
  if(!state.items.includes('flask')) {
    ctx.fillStyle='#c77b3f';ctx.fillRect(131,277,18,25);ctx.fillStyle='#f0c581';ctx.fillRect(136,270,8,9);ctx.fillStyle='#633e32';ctx.fillRect(134,266,12,6);
  }
  ctx.fillStyle='#a88460';ctx.fillRect(94,289,17,14);ctx.fillStyle='#ddd0ae';ctx.fillRect(96,286,13,5);
  line(ctx,[[270,174],[270,426]],'#352f36',17);line(ctx,[[276,175],[276,425]],'#a37956',4);
  // The signal is a brass, glass-sided lantern on a hooked post.
  line(ctx,[[330.5,426.5],[330.5,208.5],[345.5,193.5]],'#c6b89655',11);
  line(ctx,[[329,428],[329,210],[344,195]],'#23353a',8);line(ctx,[[332,425],[332,212]],'#a08354',2);
  if(state.lamp)wash(ctx,329,247,119,'#ffcf7b85');
  path(ctx,[[308,225],[352,225],[347,272],[313,272]],state.lamp?'#facd79':'#38434a','#c5a16a',3);
  path(ctx,[[301,225],[359,225],[348,213],[313,213]],'#b58c54','#3b3b3d',2);
  ellipse(ctx,329,211,5,7,'#d0ab68');
  line(ctx,[[322,227],[322,269]],'#695143',2);line(ctx,[[338,227],[338,269]],'#695143',2);
  if(state.lamp){ellipse(ctx,330,249,6,14,'#fff1b8');ellipse(ctx,330,254,3,8,'#fffbe8');}
  ctx.fillStyle='#987543';ctx.fillRect(311,271,37,6);
  // An old keeper's workbench.
  path(ctx,[[145,393],[260,386],[280,395],[162,405]],'#c29667','#493e3d',2);
  path(ctx,[[163,405],[170,438],[179,438],[179,403]],'#62483c');path(ctx,[[256,398],[252,431],[262,431],[268,398]],'#62483c');
  ctx.fillStyle='#7b5c47';ctx.fillRect(179,410,73,13);line(ctx,[[179,416],[250,416]],'#a98358');
  if(!state.items.includes('crank'))line(ctx,[[182,389],[205,390],[205,381],[219,381]],'#d8b47a',4);
  // Mechanical wheel, three spokes and bolted housing.
  path(ctx,[[305,435],[319,396],[385,395],[403,435]],'#38444a','#172e37',2);
  ellipse(ctx,356,395,32,32,'#6e7264');ellipse(ctx,356,395,25,25,'#243b44');
  for(let i=0;i<6;i++){const a=i*Math.PI/3;line(ctx,[[356,395],[356+26*Math.cos(a),395+26*Math.sin(a)]],'#bc9562',4);}
  ellipse(ctx,356,395,9,9,'#d7ae70');ctx.fillStyle='#34414a';ctx.fillRect(352,391,8,8);line(ctx,[[335,433],[385,433]],'#c09863',3);
}
export function drawCar(ctx,x,y,scale=1,mail=false) {
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  bleed(ctx,[[-71,-57],[-82,-59],[-68,-76],[48,-76],[62,-59],[62,29],[49,39],[-71,39]],'#e5b89755');
  line(ctx,[[-8,-142],[-8,-91],[9,-71]],'#29343c',7);ellipse(ctx,-8,-143,12,9,'#b59465');ellipse(ctx,-8,-143,5,4,'#34434c');
  path(ctx,[[-68,-76],[48,-76],[62,-59],[-82,-59]],'#2c444c','#d5b180',2);
  const g=ctx.createLinearGradient(-70,-60,70,30);g.addColorStop(0,'#ba6b4e');g.addColorStop(1,'#713d40');ctx.fillStyle=g;ctx.fillRect(-71,-57,120,96);
  path(ctx,[[49,-57],[62,-62],[62,29],[49,39]],'#633b40','#23343b',2);
  for(let i=0;i<3;i++){ctx.fillStyle='#f1ce91';ctx.fillRect(-62+i*36,-48,28,43);path(ctx,[[-61+i*36,-47],[-36+i*36,-47],[-61+i*36,-14]],'#f9e5b950');}
  ctx.fillStyle='#2a4149';ctx.fillRect(-71,-3,120,5);ctx.fillRect(-78,34,134,8);
  line(ctx,[[-69,44],[52,44]],'#e0b27b',2);ctx.fillStyle='#f5d3a1';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillText('WREN HOLLOW',-10,17);ctx.font='8px sans-serif';ctx.fillText('NIGHT POST  /  07',-10,29);
  if(mail){ctx.fillStyle='#b77f57';ctx.fillRect(-30,-36,31,23);ellipse(ctx,-14,-22,4,4,'#a24543');}
  line(ctx,[[-81,-60],[-68,-75],[48,-75],[61,-60],[61,28]],'#ffe0a5aa',2);
  wash(ctx,-8,-27,90,mail?'#ffcb683d':'#ffcb681a');
  ctx.restore();
}
export function drawBackdrop(ctx,state) {
  valley(ctx,state.ending);
  cable(ctx,state);
  // Cliff platform in converging planks.
  path(ctx,[[0,420],[732,397],[845,453],[0,478]],'#78655c','#263944',2);
  for(let i=0;i<16;i++)line(ctx,[[i*49,412-i*.8],[i*55,464]],'#403d4277',1.5);
  for(let i=0;i<5;i++)line(ctx,[[0,428+i*9],[776+i*13,413+i*9]],'#bd9a6b55');
  path(ctx,[[0,455],[846,451],[835,468],[0,479]],'#36424a');line(ctx,[[0,455],[840,451]],'#d3ad78',3);
  path(ctx,[[679,466],[727,525],[738,525],[719,465]],'#233d48');
  line(ctx,[[734,402],[734,358],[816,398],[816,440]],'#38464b',5);line(ctx,[[741,373],[811,408]],'#a88c67',2);
  station(ctx,state);
  ctx.fillStyle='#f2d3a0';ctx.font='22px Georgia';ctx.fillText('E M B E R L I N E',24,181);
  // Stone steps rise beyond the car, their warm edges catching the signal.
  for(let i=0;i<6;i++){
    const x=853+i*25,y=450-i*17;
    path(ctx,[[x,y],[x+32,y-5],[x+49,y+5],[x+49,y+16],[x,y+17]],i%2?'#626b6b':'#777c75','#293e47',2);
    line(ctx,[[x,y],[x+32,y-5],[x+49,y+5]],'#c3b193',2);
  }
  line(ctx,[[868,411],[868,383],[1005,294],[1005,350]],'#263d47',4);
  line(ctx,[[870,381],[1007,292]],'#c0aa88',1.5);
  if(!state.ending)drawCar(ctx,850,361,1,state.cage);
  else {const t=Math.min(1,state.departure);drawCar(ctx,850+t*45,361-t*109,1-t*.22,true);}
  // The mail cage: an iron frame, brass lock and hanging letters.
  ctx.fillStyle='#2e3d42';ctx.fillRect(667,354,83,80);ctx.fillStyle='#b78c61';ctx.fillRect(675,385,65,37);
  for(let i=0;i<5;i++)line(ctx,[[675+i*16,356],[675+i*16,431]],'#1b3039',4);
  for(let i=0;i<4;i++)line(ctx,[[668,359+i*24],[748,359+i*24]],'#a08c70',2);
  path(ctx,[[665,352],[707,337],[751,352]],'#2b3a42','#b5986e',2);ctx.strokeStyle='#ba9a63';ctx.lineWidth=3;ctx.strokeRect(666,352,84,82);
  if(state.cage){line(ctx,[[750,354],[773,362],[773,433],[750,433]],'#a8916b',3);ctx.fillStyle='#273a42';ctx.fillRect(677,384,61,41);}
  else {ellipse(ctx,709,393,6,8,'#d7b271');ctx.fillStyle='#493d3a';ctx.fillRect(708,392,2,5);}
  foreground(ctx);
  // Seeded paper speckles and fine etched grain, never random per frame.
  ctx.save();ctx.globalAlpha=.06;
  let seed=7142;
  for(let i=0;i<2600;i++){seed=(seed*1664525+1013904223)>>>0;const x=seed%1024;seed=(seed*1664525+1013904223)>>>0;const y=85+seed%370;ctx.fillStyle=i%2?'#fff0c5':'#172e37';ctx.fillRect(x,y,i%3+1,1);}
  ctx.restore();
}

// One quiet edge wash, after characters and before interface lettering.
export function drawVignette(ctx) {
  const shade=ctx.createRadialGradient(510,290,170,510,290,580);
  shade.addColorStop(0,'#101e3000');shade.addColorStop(.65,'#101e3009');shade.addColorStop(1,'#101e3070');
  ctx.fillStyle=shade;ctx.fillRect(0,64,1024,418);
}
