import { path, line, ellipse, wash } from './backdrop.js';

export const roomHotspots = [
  {id:'exit',name:'Platform Door',x:47,y:221,w:105,h:215,walk:181,labelX:100,labelY:202},
  {id:'drawer',name:'Wick Drawer',x:232,y:342,w:159,h:63,walk:300,labelX:307,labelY:331},
  {id:'board',name:'Notice Board',x:205,y:164,w:230,h:131,walk:354,labelX:317,labelY:150},
  {id:'clock',name:'Stopped Clock',x:468,y:158,w:84,h:83,walk:490,labelX:511,labelY:143},
  {id:'tamm',name:'Tamm',x:437,y:294,w:77,h:147,walk:400,labelX:473,labelY:281},
];

export function drawLampRoom(ctx,state) {
  const wall=ctx.createLinearGradient(0,80,0,460);wall.addColorStop(0,'#322d36');wall.addColorStop(.55,'#815239');wall.addColorStop(1,'#352c30');
  ctx.fillStyle=wall;ctx.fillRect(0,82,1024,379);
  wash(ctx,690,300,390,'#f6ad593b');wash(ctx,110,310,180,'#89b8bc24');
  wash(ctx,390,214,270,'#d27d5930');wash(ctx,824,170,230,'#b4778c28');wash(ctx,480,385,260,'#e5a04d22');
  for(let i=0;i<18;i++)ellipse(ctx,90+(i*137)%900,105+i*18,170+i%3*60,9+i%4*5,i%2?'#f4c28a08':'#241d360c');
  ctx.fillStyle='#f2c887';ctx.font='22px Georgia';ctx.fillText('THE LAMP ROOM',34,125);
  for(let x=0;x<1024;x+=46){line(ctx,[[x,90],[x,413]],'#e7ad651b',2);line(ctx,[[x+5,95],[x+5,410]],'#201e2860',3);}
  path(ctx,[[0,412],[1024,412],[1024,461],[0,461]],'#73513a');
  for(let i=0;i<14;i++)line(ctx,[[i*80,411],[i*85-60,461]],'#382c2c',2);
  line(ctx,[[0,91],[1024,91]],'#bb8d57',7);line(ctx,[[179,95],[179,416]],'#372b2c',13);
  ctx.fillStyle='#142e3c';ctx.fillRect(47,219,105,219);
  const dusk=ctx.createLinearGradient(0,220,0,438);dusk.addColorStop(0,'#9a8290');dusk.addColorStop(1,'#294d5d');ctx.fillStyle=dusk;ctx.fillRect(55,227,89,204);
  path(ctx,[[55,348],[87,308],[109,334],[144,295],[144,431],[55,431]],'#315261');
  ctx.strokeStyle='#cf9e60';ctx.lineWidth=5;ctx.strokeRect(47,219,105,219);ellipse(ctx,132,345,4,4,'#ffce7d');
  // The keeper's bench and labelled spare-parts shelves.
  path(ctx,[[206,343],[414,343],[432,359],[214,366]],'#d6a265','#3d2b28',3);
  ctx.fillStyle='#724431';ctx.fillRect(224,365,182,43);ctx.strokeStyle='#d2a06b';ctx.strokeRect(232,371,159,28);ellipse(ctx,312,385,6,3,'#e6b472');
  line(ctx,[[232,408],[228,445]],'#342a2c',10);line(ctx,[[398,408],[405,445]],'#342a2c',10);
  if(!state.wick){ctx.fillStyle='#efe0b4';ctx.fillRect(262,348,47,6);line(ctx,[[265,346],[305,346]],'#9e7750',2);}
  ctx.fillStyle='#312a2c';ctx.fillRect(205,164,230,131);ctx.strokeStyle='#bb8955';ctx.lineWidth=5;ctx.strokeRect(205,164,230,131);
  ctx.fillStyle='#dec38e';ctx.fillRect(221,178,198,102);ctx.fillStyle='#4d382b';ctx.font='bold 17px Georgia';ctx.fillText('KEEPER’S RHYME',236,202);ctx.font='15px Georgia';ctx.fillText('Wick • Lamp • Cable • Brake',230,230);ctx.font='italic 15px Georgia';ctx.fillText('A verse to bring them home.',230,257);
  ellipse(ctx,510,198,43,43,'#2a2830');ellipse(ctx,510,198,35,35,'#dec697');
  for(let i=0;i<12;i++){const a=i*Math.PI/6;line(ctx,[[510+29*Math.sin(a),198-29*Math.cos(a)],[510+32*Math.sin(a),198-32*Math.cos(a)]],'#694833',2);}
  line(ctx,[[510,198],[486,211]],'#533a30',3);line(ctx,[[510,198],[493,212]],'#533a30',4);ellipse(ctx,510,198,3,3,'#9e543b');
  ctx.fillStyle='#efd09e';ctx.font='14px Georgia';ctx.fillText('19:40 — still waiting',451,256);
  for(let y=200;y<360;y+=70){ctx.fillStyle='#302b2c';ctx.fillRect(609,y,355,9);for(let i=0;i<7;i++){ctx.fillStyle=i%2?'#8c6143':'#bc8c52';ctx.fillRect(625+i*46,y-35,28,34);}}
  const glow=ctx.createRadialGradient(691,303,0,691,303,210);glow.addColorStop(0,'#ffc65b80');glow.addColorStop(1,'#ffc65b00');ctx.fillStyle=glow;ctx.fillRect(481,93,420,420);
  ctx.fillStyle='#c49150';ctx.font='24px Georgia';ctx.fillText('THE LAMP ROOM',606,145);
  ctx.fillStyle='#c8a171';ctx.font='italic 17px Georgia';ctx.fillText('Spare parts for the longest nights',605,175);
  // A great spare signal lantern on the far bench.
  path(ctx,[[626,312],[753,312],[741,391],[639,391]],'#c49551','#e4bd77',4);ellipse(ctx,691,351,14,29,'#ffe09a');line(ctx,[[659,316],[659,388]],'#644b36',4);line(ctx,[[720,316],[720,388]],'#644b36',4);
  path(ctx,[[612,311],[767,311],[733,289],[645,289]],'#b78143');ctx.fillStyle='#6a4432';ctx.fillRect(599,397,360,20);
  wash(ctx,691,350,145,'#ffca5d65');wash(ctx,691,347,65,'#fff0ba70');
  const corners=ctx.createRadialGradient(590,300,120,590,300,650);corners.addColorStop(0,'#161c2900');corners.addColorStop(.62,'#161c2910');corners.addColorStop(1,'#161c29b0');ctx.fillStyle=corners;ctx.fillRect(0,82,1024,379);
  for(let i=0;i<750;i++){const x=(i*151)%1024,y=86+(i*67)%365;ctx.fillStyle=i%2?'#fbdca712':'#201e3212';ctx.fillRect(x,y,2+i%4,1);}
}
