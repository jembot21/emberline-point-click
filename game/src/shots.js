import { act } from './puzzles.js';
import { lines, say, choose } from './dialogue.js';

// Presets advance the real puzzle machine; no separate screenshot renderer.
export function applyShot(state, name) {
  if (!['cover','talk','splice','ending'].includes(name)) return;
  act(state,'bench',null,'Use'); act(state,'shelf',null,'Use');
  state.fenX = state.targetX = 461;
  if (name === 'cover') {
    state.selected='flask'; state.hover='lamp'; say(state,'ODILE',lines.cover); return;
  }
  act(state,'lamp','flask');
  if (name === 'talk') {
    act(state,'odile',null,'Talk'); choose(state,0);
    state.hover='odile'; return;
  }
  act(state,'odile',null,'Talk'); act(state,'cage','key'); act(state,'cable','rope');
  state.hover='cable';
  if (name === 'ending') { act(state,'winch','crank'); state.departure=1; state.hover=null; }
}
