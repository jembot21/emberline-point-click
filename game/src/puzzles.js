import { say, talk, lines } from './dialogue.js';
import { items } from './inventory.js';
import { sound } from './audio.js';

export function createState() {
  return { items:[], selected:null, verb:'Use', lamp:false, key:false, cage:false, spliced:false, brake:false, ending:false, departure:0, hover:null, fenX:456, targetX:456, pending:null, time:0, moves:0, dialogue:{ speaker:'ODILE', text:lines.cover, choices:[] } };
}
export function objective(state) {
  if (state.spliced) return 'Objective: cable spliced, mail aboard — free the winch brake with the brass crank';
  if (state.cage) return 'Objective: splice the frayed cable with rope, then free the winch';
  if (state.key) return 'Objective: unlock the mail cage — bring the rope and the night mail';
  if (state.lamp) return 'Objective: ask Odile for the cage key — she remembers the storm';
  return 'Objective: light the signal lamp, splice the cable, free the winch — before moonrise';
}
export function act(state, id, selected = state.selected, verb = state.verb) {
  state.moves++;
  const finish = (speaker, text) => say(state, speaker, text);
  if (verb === 'Look' && !selected) {
    const descriptions = {
      bench:'Father’s old workbench. A brass crank, polished by three generations of anxious hands.',
      shelf:'Ember oil on the shelf. “For the longest nights,” the label says.',
      lamp:state.lamp ? 'A small sun. She will see us from the observatory now.' : 'The signal lamp is cold. It needs ember oil, not another match.',
      odile:'Odile has kept this station for forty winters. The mountain has learned to wait for her.',
      cage:state.cage ? 'The cage is open. Seventeen letters, and a whole village waiting for replies.' : 'A locked mail cage. Through the bars: rope and tonight’s sealed mail pouch.',
      cable:state.spliced ? 'A keeper’s splice: six turns, tucked twice. That will hold.' : 'The haul cable has frayed at the join. A coil of waxed rope could bind it.',
      winch:'The brake is seized. Its square spindle is missing a crank.',
    };
    return finish('FEN', descriptions[id]);
  }
  if (id === 'odile' && !selected) return talk(state);
  if (verb === 'Talk' && !selected) return finish('FEN', 'I could ask the machinery politely. Odile will be more helpful.');
  if (!selected && id === 'bench') {
    if (!state.items.includes('crank')) { state.items.push('crank'); sound(); return finish('FEN', 'The brass crank. Still warm where the afternoon sun found it.'); }
    return finish('FEN', 'Only the outline of the crank in the dust. I have it already.');
  }
  if (!selected && id === 'shelf') {
    if (!state.items.includes('flask')) { state.items.push('flask'); sound(); return finish('FEN', 'Ember oil. One flask, one chance to make a little sun.'); }
    return finish('FEN', 'The shelf is empty. The oil is in my keeping now.');
  }
  if (id === 'lamp' && selected === 'flask') {
    if (state.lamp) return finish('FEN','Enough oil for the night. No need to drown a good flame.');
    state.lamp = true; state.selected = null; sound('lamp'); return finish('ODILE', lines.memory);
  }
  if (id === 'cage' && selected === 'key') {
    if (state.cage) return finish('FEN', 'Already open. Odile’s trust is harder to unlock than that padlock.');
    state.cage = true; state.items = state.items.filter(i => i !== 'key'); state.items.push('rope','pouch'); state.selected = null; sound();
    return finish('FEN', 'Rope and the night mail. A letter for the observatory — and one in Father’s hand.');
  }
  if (id === 'cable' && selected === 'rope') {
    if (state.spliced) return finish('FEN', 'Six turns, tucked twice. A good splice needs no seventh turn.');
    state.spliced = true; state.selected = null; sound('winch'); return finish('ODILE', 'Six turns, tucked twice. You did listen. Your father would have pretended not to be proud.');
  }
  if (id === 'winch' && selected === 'crank') {
    if (!state.lamp) return finish('ODILE','Light the signal first. No car climbs blind on my watch.');
    if (!state.spliced) return finish('FEN', 'Turn this now and the cable parts. Rope first, heroics later.');
    if (!state.items.includes('pouch')) return finish('ODILE', 'Not without the night mail. That is the point of the journey.');
    state.brake = state.ending = true; state.selected = null; state.departure = 0; sound('winch'); return finish('FEN', lines.ending);
  }
  if (selected) {
    const refusal = { crank:'A crank turns a spindle, not a miracle. The winch has the right socket.', flask:'A little oil is precious. The signal lamp is the one thing asking for it.', key:'A key is a promise to a particular lock. The mail cage is waiting.', rope:'Strong rope, wrong knot. The frayed cable needs this more.', pouch:'The letters have a destination: up the mountain. I will keep the seal whole.' };
    return finish('FEN', refusal[selected] || items[selected].description);
  }
  finish('FEN', { lamp:'An empty lamp. There is ember oil on the shelf.', cage:'Locked. Odile wears the key; perhaps I should talk to her.', cable:'Those strands need binding. There is rope inside the mail cage.', winch:'A square spindle. The brass crank from the workbench should fit.' }[id] || 'The mountain can wait for one careful look.');
}
