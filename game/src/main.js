import { drawBackdrop } from './backdrop.js';
import { drawCharacters } from './characters.js';
import { drawHotspots, cursorLabel } from './hotspots.js';
import { drawDialogue } from './dialogue.js';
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
  ctx.fillStyle='#102b36f5';ctx.fillRect(0,0,1024,82);
  ctx.fillStyle='#f1d3a0';ctx.font='29px Georgia,serif';ctx.fillText('E M B E R L I N E',24,36);
  ctx.fillStyle='#c6a986';ctx.font='italic 15px Georgia';ctx.fillText('The Last Car Up',318,35);
  ctx.textAlign='right';ctx.fillStyle='#d1b486';ctx.font='10px sans-serif';ctx.fillText('WREN HOLLOW  /  A KEEPER’S TALE',998,25);
  ctx.fillStyle='#8eb4b5';ctx.fillText(`${state.lamp?'●':'○'} SIGNAL    ${state.spliced?'●':'○'} CABLE    ${state.brake?'●':'○'} BRAKE`,998,45);ctx.textAlign='left';
  ctx.strokeStyle='#9b7d51';ctx.beginPath();ctx.moveTo(24,50.5);ctx.lineTo(1000,50.5);ctx.stroke();
  ctx.fillStyle='#f3d5aa';ctx.font='12px sans-serif';ctx.fillText(objective(state),24,70);
}
function ending() {
  ctx.fillStyle='#102b36ed';ctx.fillRect(37,152,615,227);ctx.strokeStyle='#cca974';ctx.lineWidth=1;ctx.strokeRect(44.5,159.5,600,212);
  ctx.textAlign='center';ctx.fillStyle='#a9c7bf';ctx.font='11px sans-serif';ctx.fillText('W R E N   H O L L O W   •   M O O N R I S E',345,192);
  ctx.fillStyle='#f3d8a6';ctx.font='32px Georgia';ctx.fillText('THE MAIL FLIES TONIGHT',345,245);
  ctx.fillStyle='#d8cdb5';ctx.font='italic 17px Georgia';ctx.fillText('Some things are worth keeping a light for.',345,282);
  ctx.fillStyle='#a6c6bd';ctx.font='12px sans-serif';ctx.fillText('SIGNAL LIT  ·  CABLE SPLICED  ·  BRAKE FREED  ·  17 LETTERS ABOARD',345,323);
  ctx.fillStyle='#d8b983';ctx.font='11px sans-serif';ctx.fillText('A complete journey — kept by Fen, remembered by Odile.',345,348);ctx.textAlign='left';
  ctx.fillStyle='#102932';ctx.fillRect(0,549,1024,91);ctx.fillStyle='#e6c695';ctx.font='italic 15px Georgia';ctx.fillText('In the pouch: a letter addressed to the keeper of the light.',39,579);
  ctx.fillStyle='#294a53';ctx.fillRect(735,568,248,41);ctx.fillStyle='#f3d6a4';ctx.font='12px sans-serif';ctx.fillText('KEEP THE LIGHT AGAIN  ↵',773,593);
  ctx.fillStyle='#849fa5';ctx.font='10px sans-serif';ctx.fillText('EMBERLINE  /  THE END',39,614);
}
function draw(timestamp) {
  const dt=Math.min((timestamp-previous)/1000,.04);previous=timestamp;
  updateWalking(state,dt);
  if(!preset)state.time+=dt;
  if(state.ending && preset!=='ending')state.departure=Math.min(1,state.departure+dt*.19);
  ctx.clearRect(0,0,1024,640);drawBackdrop(ctx,state);drawCharacters(ctx,state);header();
  if(!state.ending){
    drawHotspots(ctx,state);
    const label=cursorLabel(state);ctx.font='bold 13px sans-serif';const width=ctx.measureText(label).width+36;
    ctx.fillStyle='#102b36f2';ctx.beginPath();ctx.roundRect((1024-width)/2,99,width,29,14);ctx.fill();ctx.strokeStyle='#d4ad72';ctx.stroke();ctx.fillStyle='#ffe0a1';ctx.textAlign='center';ctx.fillText(label,512,118);ctx.textAlign='left';
    drawInventory(ctx,state);
  } else ending();
  drawDialogue(ctx,state);
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
canvas.focus();
// Read-only snapshot for browser verification, not a second path through the game.
window.emberline={ snapshot:()=>JSON.parse(JSON.stringify(state)) };
