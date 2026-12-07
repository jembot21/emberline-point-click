import { wrapText } from './dialogue.js';

export const rhyme = 'Wick trimmed true and lamp lit bright, / cable spliced against the night, / brake freed last, then ring the bell — / the last car climbs, and all is well.';
export function remember(state,line) { if(!state.memories.includes(line))state.memories.push(line); }
export function drawJournal(ctx,state) {
  if(!state.journal)return;
  ctx.fillStyle='#ecdbb8';ctx.beginPath();ctx.roundRect(566,132,438,315,7);ctx.fill();ctx.strokeStyle='#ac8050';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#523a2b';ctx.font='bold 23px Georgia';ctx.fillText('THE KEEPER’S JOURNAL',585,162);
  ctx.font='13px sans-serif';ctx.fillText('J / ESC to close',870,183);
  ctx.font='bold 16px sans-serif';ctx.fillText(`${state.lamp?'✓':'○'} SIGNAL   ${state.spliced?'✓':'○'} CABLE   ${state.brake?'✓':'○'} BRAKE`,585,208);
  ctx.strokeStyle='#ab895a';ctx.beginPath();ctx.moveTo(585,220);ctx.lineTo(985,220);ctx.stroke();
  ctx.font='bold 14px sans-serif';ctx.fillText('THE KEEPER’S RHYME',585,242);
  ctx.font='italic 17px Georgia';
  if(state.rhyme)rhyme.split(' / ').forEach((verse,i)=>ctx.fillText(verse,585,265+i*21));
  else wrapText(ctx,'A verse waits on the Lamp Room notice board.',585,267,390,21);
  ctx.font='bold 13px sans-serif';ctx.fillText('WHAT THE VALLEY WILL REMEMBER',585,354);
  ctx.font='15px Georgia';
  const shown=state.memories;
  if(!shown.length)ctx.fillText('The page is waiting for your first deed.',585,380);
  shown.forEach((memory,i)=>ctx.fillText(`• ${memory}`,585,375+i*16));
}
