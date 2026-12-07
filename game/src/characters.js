import { path, line, ellipse } from './backdrop.js';

function fen(ctx,x,y,time,walking) {
  ctx.save();ctx.translate(x,y);
  ellipse(ctx,0,0,25,5,'#142e3655');
  const step=walking?Math.sin(time*13)*8:0;
  path(ctx,[[-13,-39],[-3,-39],[-4+step,-5],[-18+step,-5]],'#273a48');
  path(ctx,[[3,-39],[13,-39],[18-step,-5],[5-step,-5]],'#203441');
  ellipse(ctx,-12+step,-3,11,4,'#202e38');ellipse(ctx,13-step,-3,11,4,'#202e38');
  path(ctx,[[-15,-89],[8,-90],[20,-62],[17,-32],[-24,-31],[-23,-59]],'#398487','#162f3b',2);
  path(ctx,[[-12,-87],[-4,-65],[-5,-32],[-23,-31],[-23,-62]],'#2b626d');
  line(ctx,[[2,-66],[3,-39]],'#83b7ab',1);ellipse(ctx,4,-52,2,2,'#d5ba7d');
  path(ctx,[[13,-84],[23,-74],[29,-49],[23,-44],[14,-62]],'#337982','#15333c',2);
  ellipse(ctx,26,-44,5,6,'#dcb48b');
  path(ctx,[[-20,-82],[-28,-59],[-23,-45],[-16,-47],[-18,-62],[-9,-81]],'#418c8b','#1c414a',2);
  ellipse(ctx,-21,-44,5,6,'#deb58c');
  ctx.fillStyle='#c58a67';ctx.fillRect(-7,-100,14,14);
  path(ctx,[[-12,-117],[10,-118],[14,-104],[20,-100],[12,-95],[-3,-94],[-14,-102]],'#edc299','#373e45',1.5);
  path(ctx,[[-14,-114],[-10,-124],[4,-128],[17,-122],[17,-115]],'#203e49','#122e38',2);
  path(ctx,[[-17,-115],[22,-115],[27,-111],[-16,-108]],'#46737a','#183743',2);
  line(ctx,[[8,-106],[12,-106]],'#233743',2);
  path(ctx,[[-13,-92],[9,-92],[13,-84],[-12,-83]],'#d5a05e');
  path(ctx,[[-12,-86],[-30,-76],[-33,-56],[-25,-59],[-20,-76],[0,-84]],'#dba663','#795942',1);
  line(ctx,[[-16,-114],[-13,-103],[-20,-82],[-28,-60]],'#ffcf8e99',1.5);
  ctx.restore();
}
function odile(ctx,x,y) {
  ctx.save();ctx.translate(x,y);ellipse(ctx,0,0,25,5,'#152c3655');
  path(ctx,[[-16,-28],[-7,-27],[-8,-5],[-21,-4]],'#293746');path(ctx,[[5,-27],[15,-26],[20,-4],[8,-4]],'#233442');
  ellipse(ctx,-14,-3,11,4,'#192d36');ellipse(ctx,16,-3,11,4,'#192d36');
  path(ctx,[[-12,-105],[13,-105],[22,-68],[24,-22],[-29,-22],[-20,-69]],'#754b68','#26333f',2);
  path(ctx,[[-15,-101],[-1,-82],[-5,-24],[-28,-22],[-20,-69]],'#593b58');
  line(ctx,[[4,-84],[5,-31]],'#c19783');
  for(let y=-76;y<-35;y+=14)ellipse(ctx,7,y,2,2,'#d9b57a');
  path(ctx,[[16,-99],[26,-86],[27,-62],[10,-48],[5,-54],[18,-68],[12,-83]],'#815574','#293440',2);ellipse(ctx,7,-50,5,5,'#e2c1a2');
  path(ctx,[[-18,-100],[-29,-82],[-28,-56],[-22,-53],[-20,-79],[-9,-95]],'#65445f','#283340',2);ellipse(ctx,-24,-52,5,6,'#dfbd9e');
  line(ctx,[[-24,-46],[-32,-5]],'#b7a071',3);
  ctx.fillStyle='#d9b89b';ctx.fillRect(-7,-114,13,14);
  ellipse(ctx,-4,-127,14,19,'#ddbea3');ellipse(ctx,10,-142,11,10,'#ded5c0');
  path(ctx,[[-18,-129],[-17,-141],[-4,-148],[8,-143],[11,-135],[-1,-136],[-9,-126]],'#ece0c6','#51465a',1);
  path(ctx,[[5,-129],[17,-125],[9,-121],[8,-112],[-4,-109],[-12,-117],[-13,-129]],'#e5c4a5');
  ctx.strokeStyle='#d4b269';ctx.lineWidth=2;ctx.beginPath();ctx.arc(-5,-126,5,0,7);ctx.moveTo(11,-126);ctx.arc(7,-126,5,0,7);ctx.stroke();
  line(ctx,[[-1,-126],[3,-126]],'#c8a55f',1.5);line(ctx,[[1,-115],[7,-115]],'#7c5c5c');
  path(ctx,[[-12,-105],[-1,-95],[9,-105],[9,-98],[-2,-88],[-15,-100]],'#c2a385');
  ellipse(ctx,-11,-79,4,4,'#e0bf78');
  line(ctx,[[-17,-138],[-18,-127],[-12,-105],[-20,-72],[-29,-23]],'#ffd6a088',1.5);
  ctx.restore();
}
export function drawCharacters(ctx,state) {
  if(state.scene==='lamp-room'){
    fen(ctx,state.fenX,438,state.time,Math.abs(state.targetX-state.fenX)>1);
    if(state.spliced)tamm(ctx,473,438);return;
  }
  fen(ctx,state.fenX,438,state.time,Math.abs(state.targetX-state.fenX)>1);
  if(state.scene!=='landing'){
    odile(ctx,595,435);
    tamm(ctx,789,439);
  }
  if(state.ending){
    // Fen raises his hand to the departing mail; the same pose is seen in play.
    line(ctx,[[state.fenX+20,368],[state.fenX+35,344],[state.fenX+31,319]],'#398487',10);
    ellipse(ctx,state.fenX+31,316,5,7,'#edc299');
    line(ctx,[[state.fenX+27,313],[state.fenX+25,304]],'#edc299',2);
  }
}

function tamm(ctx,x,y) {
  ctx.save();ctx.translate(x,y);ellipse(ctx,0,0,28,5,'#10273388');
  path(ctx,[[-16,-38],[-3,-38],[-5,-4],[-22,-4]],'#23313d');path(ctx,[[3,-38],[17,-38],[22,-4],[8,-4]],'#1b2d38');
  path(ctx,[[-18,-100],[15,-100],[28,-43],[20,-30],[-27,-30],[-28,-51]],'#554c41','#1d2e36',2);
  path(ctx,[[-18,-100],[-5,-76],[-10,-33],[-27,-30]],'#384346');
  path(ctx,[[11,-95],[26,-86],[31,-60],[23,-55],[12,-79]],'#6d6150','#26333b',2);ellipse(ctx,28,-55,5,6,'#c99d75');
  ellipse(ctx,0,-115,14,18,'#cfa57d');path(ctx,[[-20,-126],[-13,-143],[11,-140],[22,-124]],'#695844','#23313b',2);
  ellipse(ctx,0,-125,34,6,'#302f32');line(ctx,[[-17,-129],[18,-129]],'#c29259',2);
  path(ctx,[[-16,-101],[22,-53],[17,-48],[-21,-97]],'#bc8956');path(ctx,[[4,-63],[31,-67],[33,-37],[3,-34]],'#9f6744','#352f30',2);line(ctx,[[6,-57],[30,-60]],'#d5ab76',2);
  const glow=ctx.createRadialGradient(-33,-41,0,-33,-41,74);glow.addColorStop(0,'#ffc66b70');glow.addColorStop(1,'#ffc66b00');ctx.fillStyle=glow;ctx.fillRect(-107,-115,148,148);
  line(ctx,[[-24,-83],[-32,-59],[-33,-52]],'#645849',8);ellipse(ctx,-33,-53,5,5,'#d7ae83');
  ctx.strokeStyle='#b98e53';ctx.lineWidth=2;ctx.strokeRect(-42,-46,19,26);ctx.fillStyle='#ffd889';ctx.fillRect(-39,-42,13,18);ellipse(ctx,-33,-31,3,9,'#fff0bf');path(ctx,[[-46,-47],[-20,-47],[-26,-53],[-40,-53]],'#2c3338');
  line(ctx,[[-20,-126],[-16,-139],[11,-137]],'#ffd29088',1.5);
  line(ctx,[[-22,-98],[-28,-71],[-27,-34]],'#ffd29088',1.5);
  ctx.restore();
}
