export const items = {
  crank: { name: 'Brass Crank', description: 'A square socket. Just the shape of the winch spindle.' },
  flask: { name: 'Ember Oil Flask', description: 'Oil pressed from emberseed. A little light, bottled.' },
  key: { name: 'Cage Key', description: 'Odile trusts me with the night mail now.' },
  rope: { name: 'Coil of Rope', description: 'Waxed hemp. Enough for a keeper’s splice.' },
  pouch: { name: 'Sealed Mail Pouch', description: 'Seventeen letters. One smells faintly of my father’s tobacco.' },
  wick: { name: 'Spare Wick', description: 'Clean cotton braid. The old wick has burned to ash.' },
  seal: { name: 'Wax Seal', description: 'Tamm’s night-post seal. Click the mail pouch, or clear the target and press Enter, to guard its stories.' },
};
export function drawItem(ctx, id, x, y, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#e5b566'; ctx.fillStyle = '#b78441'; ctx.lineWidth = 5;
  if (id === 'crank') {
    ctx.beginPath(); ctx.moveTo(-13, 7); ctx.lineTo(-13, -6); ctx.lineTo(9, -6); ctx.lineTo(9, -16); ctx.stroke();
    ctx.fillStyle = '#6cbab5'; ctx.fillRect(3, -21, 14, 9);
  } else if (id === 'flask') {
    ctx.fillStyle = '#cf733b'; ctx.beginPath(); ctx.roundRect(-11, -8, 22, 27, 6); ctx.fill();
    ctx.fillStyle = '#f4c66d'; ctx.fillRect(-4, -16, 8, 11); ctx.fillStyle = '#694638'; ctx.fillRect(-6, -20, 12, 6);
    ctx.fillStyle = '#ffe5a0'; ctx.beginPath(); ctx.moveTo(0,-2); ctx.quadraticCurveTo(-13,12,0,14); ctx.quadraticCurveTo(10,10,0,-2); ctx.fill();
  } else if (id === 'rope') {
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(0, 0, 14-i*3, 15-i*2, .3, 0, Math.PI*2); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(7, 12); ctx.lineTo(17, 18); ctx.stroke();
  } else if (id === 'key') {
    ctx.beginPath(); ctx.arc(-7,-9,7,0,Math.PI*2); ctx.moveTo(-2,-4); ctx.lineTo(12,12); ctx.lineTo(17,7); ctx.moveTo(8,8); ctx.lineTo(13,3); ctx.stroke();
  } else if (id === 'wick') {
    ctx.strokeStyle='#f4dfb1';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-17,12);ctx.quadraticCurveTo(3,-20,17,8);ctx.stroke();
    ctx.strokeStyle='#a98960';ctx.lineWidth=1;for(let i=-12;i<15;i+=5){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+4,7);ctx.stroke();}
  } else if (id === 'seal') {
    ctx.fillStyle='#b94149';ctx.beginPath();ctx.arc(0,2,16,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#edbb78';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,2,10,0,Math.PI*2);ctx.stroke();ctx.font='bold 18px Georgia';ctx.fillStyle='#f5d294';ctx.fillText('T',-6,9);
  } else {
    ctx.fillStyle = '#bd7952'; ctx.beginPath(); ctx.roundRect(-18, -13, 36, 29, 4); ctx.fill();
    ctx.strokeStyle = '#e7c190'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-18,-13); ctx.lineTo(0,3); ctx.lineTo(18,-13); ctx.stroke();
    ctx.fillStyle = '#932f40'; ctx.beginPath(); ctx.arc(0,3,5,0,7); ctx.fill();
  }
  ctx.restore();
}
export function drawInventory(ctx, state) {
  ctx.fillStyle = '#0d242d'; ctx.fillRect(0, 549, 1024, 91);
  ctx.strokeStyle = '#b38a55'; ctx.beginPath(); ctx.moveTo(18,549.5); ctx.lineTo(1006,549.5); ctx.stroke();
  ['Look','Talk','Use'].forEach((verb, i) => {
    ctx.fillStyle = state.verb === verb ? '#ddbb80' : '#23404a'; ctx.fillRect(20, 559+i*24, 91, 21);
    ctx.fillStyle = state.verb === verb ? '#152e35' : '#dccbad'; ctx.font = 'bold 11px sans-serif'; ctx.fillText(`${i+1}  ${verb.toUpperCase()}`, 30, 574+i*24);
  });
  for (let i = 0; i < 6; i++) {
    const x = 125 + i*145, id = state.items[i];
    ctx.fillStyle = id === state.selected ? '#355a59' : '#19343d'; ctx.fillRect(x, 558, 137, 64);
    ctx.strokeStyle = id === state.selected ? '#f1c477' : '#39515a'; ctx.strokeRect(x+.5,558.5,136,63);
    if (id) {
      drawItem(ctx, id, x+68, 582, .76);
      ctx.fillStyle = '#f3ddba'; ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(items[id].name, x+68, 614); ctx.textAlign = 'left';
    } else { ctx.fillStyle = '#45606a'; ctx.font = '18px Georgia'; ctx.fillText('·', x+65, 593); }
  }
  ctx.fillStyle = '#90a6aa'; ctx.font = '11px sans-serif'; ctx.fillText('TAB / ENTER explore   I inventory   J journal   ESC release   •   Choose an item, then its destination.', 126, 635);
}
