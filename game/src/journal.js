import { wrapText } from './dialogue.js';

export const rhyme = 'Wick trimmed true and lamp lit bright, / cable spliced against the night, / brake freed last, then ring the bell — / the last car climbs, and all is well.';
export function remember(state,line) { if(!state.memories.includes(line))state.memories.push(line); }
export function drawJournal(ctx,state) {
  if(!state.journal)return;
  ctx.fillStyle='#ecdbb8';ctx.beginPath();ctx.roundRect(280,82,724,367,7);ctx.fill();ctx.strokeStyle='#ac8050';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#523a2b';ctx.font='bold 30px Georgia';ctx.fillText('THE KEEPER’S JOURNAL',304,120);
  ctx.font='15px sans-serif';ctx.fillText('J / ESC',918,119);
  ctx.font='bold 25px sans-serif';ctx.fillText(`${state.lamp?'✓':'○'} SIGNAL   ${state.spliced?'✓':'○'} CABLE   ${state.mirror?'✓':'○'} MIRROR   ${state.brake?'✓':'○'} BRAKE`,304,165);
  ctx.strokeStyle='#ab895a';ctx.beginPath();ctx.moveTo(304,179);ctx.lineTo(980,179);ctx.stroke();
  ctx.font='italic 30px Georgia';
  if(state.rhyme)rhyme.split(' / ').forEach((verse,i)=>ctx.fillText(verse,304,215+i*35));
  else wrapText(ctx,'A verse waits on the Lamp Room notice board.',304,215,660,35);
  ctx.font='bold 17px sans-serif';ctx.fillText('DEEDS THE VALLEY REMEMBERS',304,350);
  ctx.font='22px Georgia';
  const shown=state.memories.slice(-3);
  if(!shown.length)ctx.fillText('Your first deed awaits.',304,380);
  shown.forEach((memory,i)=>ctx.fillText(`• ${memory}`,304,378+i*28));
}
