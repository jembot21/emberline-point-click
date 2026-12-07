import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createState, act } from '../game/src/puzzles.js';
import { applyShot } from '../game/src/shots.js';
import { updateWalking, bindInput } from '../game/src/input.js';
import { drawBackdrop } from '../game/src/backdrop.js';
import { drawCharacters } from '../game/src/characters.js';
import { drawHotspots, hotspots, cursorLabel } from '../game/src/hotspots.js';
import { drawDialogue, choose } from '../game/src/dialogue.js';
import { drawInventory } from '../game/src/inventory.js';

// A strict canvas double catches missing render methods and invalid geometry.
let painted = 0;
const gradient = { addColorStop(offset,color) { assert(offset>=0 && offset<=1);assert.equal(typeof color,'string'); } };
const context = new Proxy({
  measureText(text) { return { width: text.length*8 }; },
  createLinearGradient() { return gradient; },
  createRadialGradient() { return gradient; },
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
  drawBackdrop(context,state);drawCharacters(context,state);drawHotspots(context,state);drawDialogue(context,state);drawInventory(context,state);
  assert(state.items.length>=2);
  if(name==='cover')assert.equal(cursorLabel(state),'Use Ember Oil Flask on Signal Lamp');
  if(name==='talk'){assert.equal(state.dialogue.choices.length,2);assert.match(state.dialogue.text,/storm night/);choose(state,0);assert.match(state.dialogue.text,/dawn car/);}
  if(name==='splice'){assert(state.lamp && state.spliced);assert.equal(state.items.length,4);}
  if(name==='ending')assert(state.ending && state.brake && state.departure===1);
  console.log(`PASS preset ${name}: real puzzle state and ${painted} cumulative paint operations`);
}
// Exercise the real event handlers, walking, gating, and a complete fresh game.
const state=createState(), handlers={},keys={};
globalThis.window={addEventListener:(name,fn)=>keys[name]=fn};
const canvas={addEventListener:(name,fn)=>handlers[name]=fn,focus(){},getBoundingClientRect(){return{left:0,top:0,width:1024,height:640};}};
bindInput(canvas,state,()=>Object.assign(state,createState()));
const click=(x,y)=>handlers.pointerdown({clientX:x,clientY:y});
const key=key=>keys.keydown({key,preventDefault(){}});
const walk=()=>{for(let i=0;i<110;i++)updateWalking(state,1/60);};
const target=id=>{const h=hotspots.find(h=>h.id===id);click(h.x+h.w/2,h.y+h.h/2);walk();};
const item=id=>click(125+state.items.indexOf(id)*145+68,580);
target('odile');assert.equal(state.key,false);assert.match(state.dialogue.text,/No key/);
target('bench');assert.equal(state.items.length,1);
target('shelf');assert.equal(state.items.length,2);
item('crank');target('winch');assert.equal(state.ending,false);
item('flask');target('lamp');assert(state.lamp);assert.match(state.dialogue.text,/twelve/);
target('odile');assert(state.key);assert(state.items.includes('key'));
item('key');target('cage');assert.equal(state.items.length,4);
item('crank');target('winch');assert.equal(state.ending,false);assert.match(state.dialogue.text,/Rope first/);
item('rope');target('cable');assert(state.spliced);
item('crank');target('winch');assert(state.ending);
key('Enter');assert(!state.ending);assert.equal(state.items.length,0);
key('Tab');assert.equal(state.hover,'bench');key('Enter');assert.equal(state.items.length,0);walk();assert(state.items.includes('crank'));
key('I');assert.equal(state.selected,'crank');key('Escape');assert.equal(state.selected,null);
key('1');assert.equal(state.verb,'Look');key('2');assert.equal(state.verb,'Talk');key('3');assert.equal(state.verb,'Use');
console.log('PASS mouse + keyboard: locked key, pickups, wrong uses, walk-then-act, full chain, ending, restart');
for(const file of readdirSync(new URL('../game/src/',import.meta.url))) {
  const source=readFileSync(new URL(`../game/src/${file}`,import.meta.url),'utf8');
  assert(!/\bfetch\s*\(|https?:\/\//.test(source),`${file}: unexpected network use`);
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
  assert.equal(snapshot.ending,preset==='ending');
  console.log(`PASS entry boot and complete frame: ${preset || 'fresh game'}`);
}
