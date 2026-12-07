import { drawBackdrop, drawVignette } from './backdrop.js';
import { drawCharacters } from './characters.js';
import { drawHotspots, cursorLabel } from './hotspots.js';
import { drawDialogue, epilogue } from './dialogue.js';
import { drawLampRoom } from './lamp-room.js';
import { drawLanding } from './landing.js';
import { drawJournal } from './journal.js';
import { drawInventory } from './inventory.js';
import { createState, objective } from './puzzles.js';
import { bindInput, updateWalking } from './input.js';
import { applyShot } from './shots.js';

const canvas=document.getElementById('game');
const ctx=canvas.getContext('2d');
const state=createState();
const preset=new URLSearchParams(location.search).get('state');
applyShot(state,preset);
bindInput(canvas,state,()=>{Object.assign(state,createState());});
let previous=0;
function header() {
  ctx.fillStyle='#102b36f5';ctx.fillRect(0,0,1024,64);
  ctx.fillStyle=state.journal?'#d9b77d':'#2d4b51';ctx.beginPath();ctx.roundRect(471,14,148,29,5);ctx.fill();ctx.fillStyle=state.journal?'#233a3d':'#f5d7a4';ctx.font='bold 13px sans-serif';ctx.fillText('J  KEEPER’S JOURNAL',480,34);
  ctx.textAlign='right';ctx.fillStyle='#d1b486';ctx.font='bold 18px sans-serif';ctx.fillText('☾ 19:40 · MOONRISE',998,36);ctx.textAlign='left';
  ctx.fillStyle='#f3d5aa';ctx.font='18px Georgia';ctx.fillText(objective(state),24,27);
  ctx.fillStyle='#c8a878';ctx.font='12px sans-serif';
  ctx.fillText(`${state.lamp?'✓':'○'} SIGNAL · ${state.spliced?'✓':'○'} CABLE · ${state.mirror?'✓':'○'} MIRROR · ${state.brake?'✓':'○'} BRAKE · CARRIED ${state.items.length} · DEEDS ${state.memories.length}`,24,52);
}
function ending() {
  ctx.fillStyle='#102b36ed';ctx.fillRect(27,152,700,273);ctx.strokeStyle='#cca974';ctx.lineWidth=1;ctx.strokeRect(34.5,159.5,685,258);
  ctx.textAlign='center';ctx.fillStyle='#a9c7bf';ctx.font='11px sans-serif';ctx.fillText('W R E N   H O L L O W   •   M O O N R I S E',345,192);
  ctx.fillStyle='#f3d8a6';ctx.font='32px Georgia';ctx.fillText('THE MAIL FLIES TONIGHT',345,245);
  ctx.fillStyle='#e0b778';ctx.font='bold 15px sans-serif';ctx.fillText('WHAT ODILE WILL TELL THE VALLEY',377,280);
  ctx.fillStyle='#efe0c4';ctx.font='17px Georgia';epilogue(state).forEach((text,i)=>ctx.fillText(text,377,310+i*27));
  ctx.fillStyle='#a6c6bd';ctx.font='12px sans-serif';ctx.fillText('SIGNAL LIT  ·  CABLE SPLICED  ·  MIRROR TURNED  ·  BRAKE FREED  ·  17 LETTERS ABOARD',377,399);ctx.textAlign='left';
  ctx.fillStyle='#102932';ctx.fillRect(0,549,1024,91);ctx.fillStyle='#e6c695';ctx.font='italic 15px Georgia';ctx.fillText('In the pouch: a letter addressed to the keeper of the light.',39,579);
  ctx.fillStyle='#294a53';ctx.fillRect(735,568,248,41);ctx.fillStyle='#f3d6a4';ctx.font='12px sans-serif';ctx.fillText('KEEP THE LIGHT AGAIN  ↵',773,593);
  ctx.fillStyle='#849fa5';ctx.font='10px sans-serif';ctx.fillText('EMBERLINE  /  THE END',39,614);
}
function draw(timestamp) {
  const dt=Math.min((timestamp-previous)/1000,.04);previous=timestamp;
  updateWalking(state,dt);
  if(!preset)state.time+=dt;
  if(state.ending && preset!=='ending')state.departure=Math.min(1,state.departure+dt*.19);
  ctx.clearRect(0,0,1024,640);
  ctx.save();
  if(state.ending && !state.epilogue){
    const cliff=ctx.createLinearGradient(0,455,0,592);cliff.addColorStop(0,'#233d48');cliff.addColorStop(1,'#102531');
    ctx.fillStyle=cliff;ctx.fillRect(0,455,1024,137);
  }
  if(state.scene==='lamp-room')drawLampRoom(ctx,state);else if(state.scene==='landing')drawLanding(ctx,state);else drawBackdrop(ctx,state);drawCharacters(ctx,state);drawVignette(ctx);ctx.restore();
  if(!state.ending || state.epilogue)header();
  if(!state.ending){
    drawHotspots(ctx,state);
    const label=cursorLabel(state);ctx.font='bold 13px sans-serif';const width=ctx.measureText(label).width+36;
    ctx.fillStyle='#102b36f2';ctx.beginPath();ctx.roundRect(1000-width,99,width,29,14);ctx.fill();ctx.strokeStyle='#d4ad72';ctx.stroke();ctx.fillStyle='#ffe0a1';ctx.textAlign='center';ctx.fillText(label,1000-width/2,118);ctx.textAlign='left';
    drawInventory(ctx,state);
    drawJournal(ctx,state);
  } else if(state.epilogue)ending();
  else {
    ctx.fillStyle='#102932';ctx.fillRect(0,592,1024,48);
    ctx.textAlign='center';ctx.fillStyle='#f3d8a6';ctx.font='bold 32px Georgia';ctx.fillText('THE MAIL FLIES TONIGHT',512,626);ctx.textAlign='left';
  }
  if(!state.ending)drawDialogue(ctx,state);
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
canvas.focus();
// Read-only snapshot for browser verification, not a second path through the game.
window.emberline={ snapshot:()=>JSON.parse(JSON.stringify(state)) };
