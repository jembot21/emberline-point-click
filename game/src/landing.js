import { path, line, ellipse, wash, bleed, mist, foreground, drawCar } from './backdrop.js';

export const landingHotspots = [
  {id:'mirror',name:'Signal Mirror',x:285,y:215,w:110,h:150,walk:345,labelX:340,labelY:200},
  {id:'down',name:'Platform Steps',x:880,y:330,w:130,h:120,walk:930,labelX:940,labelY:318},
];

// The upper overlook: a signal sent across the valley, above the station roofs.
export function drawLanding(ctx,state) {
  const sky=ctx.createLinearGradient(0,0,0,461);
  sky.addColorStop(0,'#202d49');sky.addColorStop(.42,'#77667f');sky.addColorStop(.75,'#b29397');sky.addColorStop(1,'#48737d');
  ctx.fillStyle=sky;ctx.fillRect(0,0,1024,461);
  wash(ctx,280,137,320,'#b47f9a45');wash(ctx,690,250,350,'#81b9b332');wash(ctx,920,170,220,'#e2bd8330');
  for(let i=0;i<58;i++)ellipse(ctx,35+(i*137)%970,35+(i*53)%160,i%9===0?1.4:.7,i%9===0?1.4:.7,'#fff0cf9c');
  wash(ctx,849,144,100,'#e8e0bf32');ellipse(ctx,849,144,34,34,'#efe2b5');ellipse(ctx,838,136,32,32,'#7d8195');
  for(let i=0;i<13;i++)ellipse(ctx,80+(i*91)%960,89+i*17,210+i%4*30,6+i%4*3,'#eac3c20b');
  path(ctx,[[0,278],[95,208],[171,249],[290,158],[359,241],[447,205],[542,266],[666,176],[735,241],[825,173],[922,240],[1024,195],[1024,461],[0,461]],'#7f8297');
  path(ctx,[[247,207],[290,158],[327,210],[295,197],[281,210],[278,192]],'#cab9bb');
  mist(ctx,440,277,570,34);
  path(ctx,[[0,329],[103,281],[203,322],[356,250],[467,301],[570,248],[667,302],[803,229],[864,246],[944,218],[1024,263],[1024,461],[0,461]],'#617f8b');
  mist(ctx,570,323,510,30);
  path(ctx,[[0,402],[148,341],[255,373],[403,302],[523,371],[650,316],[744,343],[855,288],[945,326],[1024,294],[1024,461],[0,461]],'#426977');
  mist(ctx,410,381,590,26);
  path(ctx,[[0,440],[135,398],[249,418],[427,361],[582,412],[727,363],[874,397],[1024,355],[1024,461],[0,461]],'#294f60');
  wash(ctx,530,344,280,'#9ab6bb24');wash(ctx,120,365,210,'#9b7d9f24');
  // A larger view of the same domed observatory; its window answers the mirror.
  const observatory=[[912,250],[912,213],[942,198],[972,213],[972,250]];
  bleed(ctx,observatory,'#d6c1bc50');path(ctx,observatory,'#354c60');
  ellipse(ctx,942,209,32,20,'#455a70');ctx.fillStyle='#354c60';ctx.fillRect(910,209,64,9);
  line(ctx,[[942,191],[942,181]],'#d6b78d',2);
  wash(ctx,943,233,state.mirror?54:25,state.mirror?'#ffd48477':'#ffd48425');
  ctx.fillStyle=state.mirror?'#fff0b9':'#d5b882';ctx.fillRect(939,224,8,17);
  line(ctx,[[938,240],[948,240]],'#e7c18b',2);
  // The haul cable stays overhead; the car is part of the real departure state.
  line(ctx,[[0,180],[1024,63]],'#1b303b',6);line(ctx,[[0,176],[1024,59]],'#e1b785',1);
  line(ctx,[[0,228],[1024,105]],'#1b303b',4);
  if(state.ending){const t=Math.min(1,state.departure);drawCar(ctx,700+t*180,300-t*120,.8,true);}
  // Weathered stone flags, with a clear walking line at Fen's feet (y438).
  path(ctx,[[0,411],[1024,399],[1024,475],[0,475]],'#707574','#273d46',2);
  const floor=ctx.createLinearGradient(0,405,0,475);floor.addColorStop(0,'#929084');floor.addColorStop(1,'#4a575c');ctx.fillStyle=floor;ctx.fillRect(0,414,1024,61);
  for(let i=0;i<13;i++)line(ctx,[[i*87,410],[i*93-30,475]],'#344850',2);
  line(ctx,[[0,439],[1024,431]],'#bcb29a66',2);line(ctx,[[0,462],[1024,455]],'#283e48',2);
  wash(ctx,325,425,150,'#e8b57328');
  // The descending steps stay clear at the right edge.
  for(let i=0;i<4;i++)path(ctx,[[880+i*32,421+i*9],[1024,419+i*9],[1024,428+i*9],[880+i*32,430+i*9]],'#3c505a','#a39e8a',1);
  for(let i=0;i<12;i++){
    const x=24+i*88;line(ctx,[[x,412],[x,327]],'#233b47',5);ellipse(ctx,x,327,4,3,'#c4ac85');
    line(ctx,[[x+2,335],[x+2,409]],'#b19c7955',1);
  }
  line(ctx,[[0,337],[1024,329]],'#243c48',5);line(ctx,[[0,365],[1024,357]],'#243c48',4);
  line(ctx,[[0,334],[1024,326]],'#c3ae8c',1.5);
  for(let i=0;i<28;i++){
    const x=12+i*37,y=410-i%3*2;
    line(ctx,[[x-5,y],[x-8,y-15],[x,y-4],[x+4,y-21],[x+6,y]],i%2?'#6e8777':'#afaa80',1.5);
  }
  // Brass pivot stand and disc: cold toward the cliff, gold toward the light.
  path(ctx,[[301,424],[317,407],[360,407],[380,424]],'#3a4348','#c9a46b',2);
  line(ctx,[[339,411],[339,290]],'#594c3e',13);line(ctx,[[342,405],[342,295]],'#d4b77d',4);
  line(ctx,[[304,258],[304,293],[373,293],[373,258]],'#b08b53',6);
  const disc=[[302,228],[333,214],[369,226],[378,255],[366,281],[332,291],[303,275],[296,249]];
  bleed(ctx,disc,'#e5c8a363');
  path(ctx,disc,'#a58c62');
  if(state.mirror){
    wash(ctx,337,252,133,'#ffcf7955');
    path(ctx,[[350,242],[943,232],[350,265]],'#ffe0a411');
    line(ctx,[[340,251],[943,232]],'#ffe7b66b',1.5);
    ellipse(ctx,337,252,39,39,'#d5aa62');ellipse(ctx,337,252,33,34,'#ffe0a0');
    ellipse(ctx,331,243,24,24,'#fff0c7');
    line(ctx,[[332,225],[332,265]],'#fff6d8',2);line(ctx,[[316,244],[350,244]],'#fff6d8',2);
    line(ctx,[[938,232],[950,232]],'#fff4c7',2);line(ctx,[[944,225],[944,239]],'#fff4c7',2);
  } else {
    ellipse(ctx,337,252,27,39,'#b39769');ellipse(ctx,337,252,21,34,'#627e8d');
    path(ctx,[[324,227],[344,221],[327,278],[319,267]],'#afc4c244');
  }
  ellipse(ctx,304,267,5,5,'#e1bd7c');ellipse(ctx,373,267,5,5,'#e1bd7c');
  foreground(ctx);
  let seed=9147;
  for(let i=0;i<2300;i++){
    seed=(seed*1664525+1013904223)>>>0;const x=seed%1024;seed=(seed*1664525+1013904223)>>>0;
    ctx.fillStyle=i%2?'#fff0c50c':'#172e3710';ctx.fillRect(x,64+seed%409,1+i%3,1);
  }
}
