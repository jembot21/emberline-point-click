import { say, talk, lines } from './dialogue.js';
import { items } from './inventory.js';
import { sound } from './audio.js';
import { remember } from './journal.js';

export function createState() {
  // Explicit presentation state resets with the puzzle on replay.
  const presentation={epilogue:false,choiceHover:null,mirror:false};
  return { ...presentation, scene:'platform', journal:false, rhyme:false, wick:false, wickTaken:false, riddleTrue:false, riddleMisses:0, sealEarned:false, sealed:false, rhymeBeforeLamp:false, memories:[], items:[], selected:null, verb:'Use', lamp:false, key:false, cage:false, spliced:false, brake:false, ending:false, departure:0, hover:null, fenX:456, targetX:456, pending:null, time:0, moves:0, dialogue:{ speaker:'ODILE', text:lines.cover, choices:[] } };
}
export function objective(state) {
  if (state.ending) return 'The last car climbs.';
  if (state.spliced && !state.mirror) return 'Turn the landing mirror to the observatory.';
  if (state.spliced) return 'Free the brake with the brass crank.';
  if (state.cage) return 'Bind the frayed cable with rope.';
  if (state.key) return 'Unlock the mail cage.';
  if (state.lamp) return 'Ask Odile for the cage key.';
  return 'Wake the signal lamp.';
}
export function act(state, id, selected = state.selected, verb = state.verb) {
  state.moves++;
  const finish = (speaker, text) => say(state, speaker, text);
  if(!selected && (id==='steps' || id==='down')) {
    state.scene=id==='steps'?'landing':'platform';state.hover=null;state.journal=false;
    state.fenX=state.targetX=id==='steps'?240:880;
    return finish('FEN',id==='steps'?'Above the roofs, the wind still knows Grandfather’s signals.':'Down to the platform. One more careful turn will bring them home.');
  }
  if(!selected && id==='mirror') {
    if(verb==='Look')return finish('FEN','Brass-backed. Grandfather flashed signals to the observatory with this mirror. Now it faces the cliff, catching nothing.');
    if(verb==='Use'){
      if(state.mirror)return finish('FEN','Already turned. The observatory window winks back.');
      if(!state.lamp)return finish('ODILE','Turning it now catches nothing but dusk, Fen! A mirror is only a promise until the lamp burns.');
      state.mirror=true;remember(state,'Turned the landing mirror to the observatory.');sound();
      return finish('ODILE','The observatory window just winked back! They see the light, Fen. They know the car is coming.');
    }
  }
  if(!selected && (id==='door' || id==='exit')) {
    state.scene=id==='door'?'lamp-room':'platform';state.hover=null;state.journal=false;state.fenX=state.targetX=id==='door'?185:143;
    return finish('FEN',id==='door'?(state.spliced?'Tamm follows me inside, his lantern warming the shelves.':'Warm brass, cotton braid, and time stopped at 19:40. The lamp room remembers every keeper.'):'Back to the platform. The last car is still waiting.');
  }
  if(id==='board' && !selected){state.rhyme=true;state.journal=true;return finish('FEN','The keeper’s rhyme. Wick, lamp, cable, brake — a verse for bringing people home. I’ve copied it into my journal.');}
  if(id==='clock' && !selected)return finish('FEN','Stopped at 19:40, the night Father left. We kept the clock; he kept the dawn.');
  if(id==='drawer' && !selected){
    if(verb==='Talk')return finish('FEN','A drawer keeps its own counsel.');
    if(verb==='Look')return finish('FEN','Cotton wicks, trimmed true. One fresh braid remains in the drawer.');
    if(state.wickTaken)return finish('FEN','I have the last spare wick.');
    state.wickTaken=true;state.items.push('wick');return finish('FEN','A spare wick. The signal’s old one is ash; oil alone will never wake it.');
  }
  if(id==='tamm' && !selected){
    if(verb==='Look')return finish('FEN','Tamm, the night-mail rider. A broad hat, a patient lantern, and the valley in his satchel.');
    if(!state.spliced)return finish('TAMM','I rode through sleet to bring those letters. Bind that cable, keeper; I will not send a village’s words into the dark.');
    if(!state.sealEarned){state.sealEarned=true;state.items.push('seal');remember(state,'Earned Tamm’s night-post seal.');return finish('TAMM','A steady splice, keeper. Take my seal — a pouch that flies unsealed flies gossiping.');}
    return finish('TAMM',state.sealed?'A sound splice and a sealed pouch. I’ll remember the keeper who guarded both words and lives.':'That splice would hold a winter. My seal is yours; the pouch still needs its promise.');
  }
  if(id==='pouch' && selected==='seal'){
    if(!state.items.includes('pouch'))return finish('FEN','First I need the mail pouch from the cage.');
    if(state.sealed)return finish('TAMM','One good seal is a promise. Two would only be vanity.');
    state.sealed=true;state.selected=null;remember(state,'Sealed the valley’s seventeen letters.');sound();return finish('TAMM','There. Seventeen letters, seventeen secrets. You kept every one.');
  }
  if (verb === 'Look' && !selected) {
    const descriptions = {
      bench:'Father’s old workbench. A brass crank, polished by three generations of anxious hands.',
      shelf:'Ember oil on the shelf. “For the longest nights,” the label says.',
      lamp:state.lamp ? 'A small sun. She will see us from the observatory now.' : 'The signal lamp is cold. Its wick is ash. A spare wick, then ember oil.',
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
  if(id==='lamp' && selected==='wick'){
    state.wick=true;state.items=state.items.filter(i=>i!=='wick');state.selected=null;
    return finish('ODILE','The old wick was ash. You saw it before you wasted the oil — your father taught you to look.');
  }
  if (id === 'lamp' && selected === 'flask') {
    if (state.lamp) return finish('FEN','Enough oil for the night. No need to drown a good flame.');
    if(!state.wick)return finish('ODILE','The old wick is ash, Fen. Fetch a spare from the Lamp Room drawer before you pour.');
    state.rhymeBeforeLamp=state.rhyme;remember(state,'Lit the signal against the night.');
    state.lamp = true; state.selected = null; sound('lamp'); return finish('ODILE', lines.memory);
  }
  if (id === 'cage' && selected === 'key') {
    if (state.cage) return finish('FEN', 'Already open. Odile’s trust is harder to unlock than that padlock.');
    state.cage = true; state.items = state.items.filter(i => i !== 'key'); state.items.push('rope','pouch'); state.selected = null; sound();
    return finish('FEN', 'Rope and the night mail. A letter for the observatory — and one in Father’s hand.');
  }
  if (id === 'cable' && selected === 'rope') {
    if (state.spliced) return finish('FEN', 'Six turns, tucked twice. A good splice needs no seventh turn.');
    state.spliced = true;remember(state,'Spliced the cable, six turns tucked twice.'); state.selected = null; sound('winch'); return finish('ODILE', 'Six turns, tucked twice. You did listen. Your father would have pretended not to be proud.');
  }
  if (id === 'winch' && selected === 'crank') {
    if (!state.lamp) return finish('ODILE','Light the signal first. No car climbs blind on my watch.');
    if (!state.spliced) return finish('FEN', 'Turn this now and the cable parts. Rope first, heroics later.');
    if (!state.mirror) return finish('ODILE','The lamp burns, but mist will swallow it before the observatory. Turn the landing mirror so they can see the light they climb toward.');
    if (!state.items.includes('pouch')) return finish('ODILE', 'Not without the night mail. That is the point of the journey.');
    state.brake = state.ending = true;remember(state,'Freed the brake and sent the mail home.');state.journal=false; state.selected = null; state.departure = 0; sound('winch'); return finish('FEN', lines.ending);
  }
  if (selected) {
    const refusal = { crank:'A crank turns a spindle, not a miracle. The winch has the right socket.', flask:'A little oil is precious. The signal lamp is the one thing asking for it.', key:'A key is a promise to a particular lock. The mail cage is waiting.', rope:'Strong rope, wrong knot. The frayed cable needs this more.', pouch:'The letters have a destination: up the mountain. I will keep the seal whole.' };
    return finish('FEN', refusal[selected] || items[selected].description);
  }
  finish('FEN', { lamp:'A fresh wick from the Lamp Room, then ember oil from the shelf.', cage:'Locked. Odile wears the key; perhaps I should talk to her.', cable:'Those strands need binding. There is rope inside the mail cage.', winch:'A square spindle. The brass crank from the workbench should fit.' }[id] || 'The mountain can wait for one careful look.');
}
