import { act } from './puzzles.js';
import { say, choose } from './dialogue.js';

// Presets advance the real puzzle machine; no separate screenshot renderer.
export function applyShot(state, name) {
  if (!['cover','talk','splice','ending'].includes(name)) return;
  act(state,'bench',null,'Use'); act(state,'shelf',null,'Use');
  state.fenX = state.targetX = 461;
  act(state,'door',null,'Use');act(state,'board',null,'Look');act(state,'drawer',null,'Use');act(state,'exit',null,'Use');
  act(state,'lamp','wick');act(state,'lamp','flask');state.fenX=state.targetX=461;
  if (name === 'talk') {
    act(state,'odile',null,'Talk');
    state.hover='odile'; return;
  }
  act(state,'odile',null,'Talk');choose(state,0); act(state,'cage','key'); act(state,'cable','rope');act(state,'tamm',null,'Talk');
  act(state,'steps',null,'Use');act(state,'mirror',null,'Use');act(state,'down',null,'Use');
  if (name === 'cover') {
    state.fenX=state.targetX=461;
    state.selected='crank';state.hover='winch';
    say(state,'ODILE','There she glows. Your father kept that lamp lit through the storm year. The valley watched it. So will they tonight.');return;
  }
  state.hover='cable';
  if (name === 'splice') {act(state,'door',null,'Use');state.fenX=state.targetX=360;state.journal=true;state.hover=null;say(state,'TAMM','A steady splice, keeper. Take my seal — a pouch that flies unsealed flies gossiping.');}
  if (name === 'ending') {act(state,'pouch','seal'); act(state,'winch','crank');act(state,'steps',null,'Use');state.fenX=state.targetX=520; state.departure=.8; state.hover=null; }
}
