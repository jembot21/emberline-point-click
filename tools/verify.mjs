import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createState, act, objective } from '../game/src/puzzles.js';
import { applyShot } from '../game/src/shots.js';
import { updateWalking, bindInput } from '../game/src/input.js';
import { drawBackdrop } from '../game/src/backdrop.js';
import { drawCharacters } from '../game/src/characters.js';
import { drawHotspots, sceneHotspots, cursorLabel } from '../game/src/hotspots.js';
import { drawDialogue, choose, epilogue } from '../game/src/dialogue.js';
import { drawInventory } from '../game/src/inventory.js';
import { drawLampRoom } from '../game/src/lamp-room.js';
import { drawLanding } from '../game/src/landing.js';
import { drawJournal, rhyme } from '../game/src/journal.js';

// A strict canvas double catches missing render methods and invalid geometry.
let painted = 0;
const lettering=[];
const gradient = { addColorStop(offset,color) { assert(offset>=0 && offset<=1);assert.equal(typeof color,'string'); } };
const context = new Proxy({
  measureText(text) { return { width: text.length*8 }; },
  createLinearGradient() { return gradient; },
  createRadialGradient() { return gradient; },
  fillText(text,x,y) { lettering.push({text,x,y,font:this.font,color:this.fillStyle});painted++; },
}, {
  get(target,key) {
    if(key in target)return target[key];
    if(['save','restore','translate','scale','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','fill','stroke','ellipse','arc','roundRect','quadraticCurveTo','fillText','clearRect'].includes(key))return (...args)=>{
      for(const arg of args)if(typeof arg==='number')assert(Number.isFinite(arg),`Bad ${key} coordinate`);
      painted++;
    };
    throw new Error(`Unmocked canvas method: ${String(key)}`);
  },
  set(target,key,value) { target[key]=value;return true; },
});
for(const name of ['cover','talk','splice','ending']) {
  const state=createState();applyShot(state,name);
  (state.scene==='lamp-room'?drawLampRoom:state.scene==='landing'?drawLanding:drawBackdrop)(context,state);drawCharacters(context,state);drawHotspots(context,state);drawDialogue(context,state);drawInventory(context,state);drawJournal(context,state);
  assert(state.items.length>=2);
  if(name==='cover'){assert.equal(cursorLabel(state),'Use Brass Crank on Winch Wheel');assert(state.lamp && state.spliced && state.mirror && !state.brake);assert.equal(state.scene,'platform');assert.equal(state.fenX,461);assert.deepEqual(state.items,['crank','flask','rope','pouch','seal']);assert.match(state.dialogue.text,/There she glows/);assert(state.memories.includes('Turned the landing mirror to the observatory.'));}
  if(name==='talk'){assert(!state.journal);assert.equal(state.dialogue.choices.length,3);assert.match(state.dialogue.text,/storm night/);assert(!state.key);choose(state,0);assert(state.riddleTrue && state.key);}
  if(name==='splice'){assert(state.lamp && state.spliced && state.mirror && state.journal && state.rhyme);assert.equal(state.scene,'lamp-room');assert.deepEqual(state.items,['crank','flask','rope','pouch','seal']);assert(state.memories.length>=4);assert(lettering.some(({text,font})=>text==='✓ SIGNAL   ✓ CABLE   ✓ MIRROR   ○ BRAKE' && font==='bold 25px sans-serif'));}
  if(name==='ending'){assert(state.ending && state.brake && state.mirror && state.departure===.8 && !state.epilogue);assert.equal(state.scene,'landing');assert.equal(state.fenX,520);assert(state.sealed && state.riddleTrue && state.rhymeBeforeLamp);assert.match(epilogue(state).join(' '),/Tamm’s seal guarded/);}
  console.log(`PASS preset ${name}: real puzzle state and ${painted} cumulative paint operations`);
}
// Exercise the real event handlers, walking, gating, and a complete fresh game.
const state=createState(), handlers={},keys={};
globalThis.window={addEventListener:(name,fn)=>keys[name]=fn};
const canvas={addEventListener:(name,fn)=>handlers[name]=fn,focus(){},getBoundingClientRect(){return{left:0,top:0,width:1024,height:640};}};
bindInput(canvas,state,()=>Object.assign(state,createState()));
const click=(x,y)=>handlers.pointerdown({clientX:x,clientY:y});
const key=key=>keys.keydown({key,preventDefault(){}});
const walk=()=>{for(let i=0;i<180;i++)updateWalking(state,1/60);};
const target=id=>{const h=sceneHotspots(state).find(h=>h.id===id);assert(h,`Missing target ${id} in ${state.scene}`);click(h.x+h.w/2,h.y+h.h/2);walk();};
const item=id=>click(125+state.items.indexOf(id)*145+68,580);
target('steps');assert.equal(state.scene,'landing');assert.equal(state.fenX,240);
key('1');target('mirror');assert.match(state.dialogue.text,/Brass-backed/);assert(!state.mirror);
key('3');target('mirror');assert(!state.mirror);assert.match(state.dialogue.text,/until the lamp burns/);
key('j');assert(state.journal);key('Escape');target('down');assert.equal(state.scene,'platform');assert.equal(state.fenX,880);assert(!state.journal);
target('odile');assert.equal(state.key,false);assert.match(state.dialogue.text,/No key/);
target('bench');assert.equal(state.items.length,1);
target('shelf');assert.equal(state.items.length,2);
item('crank');target('winch');assert.equal(state.ending,false);
item('flask');target('lamp');assert(!state.lamp);assert.match(state.dialogue.text,/wick is ash/);key('Escape');
target('tamm');assert(!state.sealEarned);assert.match(state.dialogue.text,/sleet/);
target('door');assert.equal(state.scene,'lamp-room');assert(!sceneHotspots(state).some(h=>h.id==='tamm'));
key('1');target('board');assert(state.rhyme && state.journal);assert.match(rhyme,/ring the bell/);key('Escape');
key('3');target('drawer');assert(state.items.includes('wick'));target('exit');assert.equal(state.scene,'platform');
item('wick');target('lamp');assert(state.wick);assert(!state.items.includes('wick'));assert.match(state.dialogue.text,/old wick was ash/);
item('flask');target('lamp');assert(state.lamp);assert.match(state.dialogue.text,/twelve/);
target('odile');assert(!state.key);assert.equal(state.dialogue.choices.length,3);
click(440,525);assert(!state.key);assert.equal(state.riddleMisses,1);assert.match(state.dialogue.text,/Wind can knock/);
key('6');assert(!state.key);assert.equal(state.riddleMisses,2);key('4');assert(state.key && state.riddleTrue);assert(state.items.includes('key'));
target('odile');key('4');key('4');assert.match(state.dialogue.text,/dawn car east/);
item('key');target('cage');assert.equal(state.items.length,4);
item('crank');target('winch');assert.equal(state.ending,false);assert.match(state.dialogue.text,/Rope first/);
item('rope');target('cable');assert(state.spliced);
const count=state.items.length;target('tamm');assert(state.sealEarned);assert.equal(state.items.length,count+1);assert.match(state.dialogue.text,/steady splice/);
target('tamm');assert.equal(state.items.length,count+1);assert.match(state.dialogue.text,/pouch still needs/);
click(510,30);assert(state.journal);click(510,30);assert(!state.journal);key('j');assert(state.journal);key('Escape');assert(!state.journal);
item('seal');handlers.pointermove({clientX:125+state.items.indexOf('pouch')*145+68,clientY:580});assert.equal(cursorLabel(state),'Use Wax Seal on Sealed Mail Pouch');item('pouch');assert(state.sealed);assert.match(state.dialogue.text,/seventeen secrets/);
target('tamm');assert.match(state.dialogue.text,/guarded both/);
target('door');assert(sceneHotspots(state).some(h=>h.id==='tamm'));target('exit');
item('crank');target('winch');assert(!state.ending && !state.mirror);assert.match(state.dialogue.text,/mist will swallow/);assert.equal(objective(state),'Turn the landing mirror to the observatory.');
key('Escape');target('steps');assert.equal(state.scene,'landing');
key('j');assert(state.journal);key('Escape');target('mirror');assert(state.mirror);assert.match(state.dialogue.text,/window just winked back/);
assert.equal(objective(state),'Free the brake with the brass crank.');
const mirrorDeeds=state.memories.length;target('mirror');assert.equal(state.memories.length,mirrorDeeds);assert.match(state.dialogue.text,/Already turned/);
target('down');assert.equal(state.scene,'platform');assert(!state.journal);
item('crank');target('winch');assert(state.ending);
key('Enter');assert(state.ending && state.epilogue);assert.match(epilogue(state).join(' '),/seventeen letters/);
key('Enter');assert(!state.ending);assert.equal(state.items.length,0);
key('Tab');assert.equal(state.hover,'door');key('Tab');assert.equal(state.hover,'bench');key('Enter');assert.equal(state.items.length,0);walk();assert(state.items.includes('crank'));
key('I');assert.equal(state.selected,'crank');key('Escape');assert.equal(state.selected,null);
key('1');assert.equal(state.verb,'Look');key('2');assert.equal(state.verb,'Talk');key('3');assert.equal(state.verb,'Use');
console.log('PASS mouse + keyboard: locked key, pickups, wrong uses, walk-then-act, unlit mirror refusal, winch mirror gate, full chain, real epilogue, restart');
// Alternate run: skip the rhyme until after lighting, and leave the seal unused.
const alternate=createState();
for(const id of ['bench','shelf','door','drawer','exit'])act(alternate,id,null,'Use');
act(alternate,'lamp','wick');act(alternate,'lamp','flask');assert(!alternate.rhymeBeforeLamp);
act(alternate,'odile',null,'Talk');choose(alternate,0);act(alternate,'cage','key');act(alternate,'cable','rope');
assert.match(epilogue(alternate)[1],/trust still waits/);act(alternate,'tamm',null,'Talk');assert.match(epilogue(alternate)[1],/fly gossiping/);
act(alternate,'door',null,'Use');act(alternate,'board',null,'Look');assert(!alternate.rhymeBeforeLamp);act(alternate,'exit',null,'Use');
act(alternate,'steps',null,'Use');act(alternate,'mirror',null,'Use');act(alternate,'down',null,'Use');
act(alternate,'winch','crank');assert(alternate.ending && !alternate.sealed);assert.match(epilogue(alternate)[2],/by hand/);
key('Escape');
// Keyboard users can also apply the seal to the carried pouch.
Object.assign(state,createState());applyShot(state,'splice');state.journal=false;
for(let i=0;i<5 && state.selected!=='seal';i++)key('I');assert.equal(state.selected,'seal');key('Enter');assert(state.sealed);
assert.equal(new Set(state.memories).size,state.memories.length);
console.log('PASS alternate epilogues, optional unsealed finish, journal provenance and keyboard seal');
for(const file of readdirSync(new URL('../game/src/',import.meta.url))) {
  const source=readFileSync(new URL(`../game/src/${file}`,import.meta.url),'utf8');
  assert(!/\bfetch\s*\(|https?:\/\//.test(source),`${file}: unexpected network use`);
  assert(!/\b(?:bezierCurveTo|setTransform|drawImage|shadowBlur|clip)\b/.test(source),`${file}: unsupported canvas API`);
}
console.log('PASS offline source check');

// Boot the actual entry module in each preset, then run a frame.
for(const preset of ['', 'cover','talk','splice','ending']) {
  let nextFrame;
  globalThis.requestAnimationFrame=callback=>{nextFrame=callback;};
  globalThis.location={search:preset?`?state=${preset}`:''};
  globalThis.document={getElementById:id=>id==='game'?{...canvas,getContext:()=>context}:{textContent:''}};
  await import(`../game/src/main.js?test=${preset}`);
  assert.equal(typeof nextFrame,'function');nextFrame(16);
  const snapshot=window.emberline.snapshot();
  if(preset!=='ending'){
    const tracker=`${snapshot.lamp?'✓':'○'} SIGNAL · ${snapshot.spliced?'✓':'○'} CABLE · ${snapshot.mirror?'✓':'○'} MIRROR · ${snapshot.brake?'✓':'○'} BRAKE · CARRIED ${snapshot.items.length} · DEEDS ${snapshot.memories.length}`;
    assert(lettering.some(({text,y,font,color})=>text===tracker && y===52 && font==='12px sans-serif' && color==='#c8a878'));
  }
  assert(!lettering.some(({text})=>/TWO ROOMS TO EXPLORE|SEVEN THINGS TO MEND/.test(text)));
  assert.equal(snapshot.ending,preset==='ending');
  if(preset==='ending'){
    assert.equal(snapshot.scene,'landing');assert(snapshot.mirror);assert.equal(snapshot.departure,.8);
    const expectedEpilogue=epilogue(snapshot);
    assert(!snapshot.epilogue);key('Enter');nextFrame(32);
    assert(window.emberline.snapshot().epilogue);
    assert.deepEqual(epilogue(window.emberline.snapshot()),expectedEpilogue);
    assert(lettering.some(({text})=>text.includes('·  MIRROR TURNED')));
  }
  console.log(`PASS entry boot and complete frame: ${preset || 'fresh game'}`);
}
