export const lines = {
  cover: 'The moon is coming, Fen, and my lamp is dark, the cable frayed, the brake seized. Three faults — and one hour.',
  memory: "Lit. Just like the storm night, when you were twelve and held the ladder in the rain. Steadier hands than your father's, Fen.",
  key: 'Take the cage key, then. Rope and the mail pouch — and mind you splice that cable proper.',
  ending: 'Up she goes. Every letter in Wren Hollow, flying by moonrise.',
};
export function say(state, speaker, text, choices = []) {
  state.dialogue = { speaker, text, choices };
  const live = globalThis.document?.getElementById('announcement');
  if (live) live.textContent = `${speaker}: ${text}`;
}
export const riddleChoices=['The last car, on her cable','The moonrise wind','Old age and its cane'];
export function askRiddle(state, correction='') {
  say(state,'ODILE',`${correction || lines.memory} One question, like your father had it: what climbs the valley with no legs and knocks with no hands?`,riddleChoices);
}
export function epilogue(state) {
  return [
    state.riddleTrue ? (state.riddleMisses ? 'He found the true answer; a keeper knows to try again.' : 'He knew the last car’s knock. His father taught him well.') : 'He carried the mail, though my old question waits unanswered.',
    state.sealed ? 'Tamm’s seal guarded seventeen letters. Not one secret escaped.' : state.sealEarned ? 'He earned Tamm’s seal, but let the letters fly gossiping.' : 'He mended the cable; the rider’s trust still waits to be earned.',
    state.rhymeBeforeLamp ? 'He read our rhyme, then made its first small light come true.' : 'He found the light by hand, before he found the words.',
  ];
}
export function talk(state) {
  if (!state.lamp) return say(state, 'ODILE', 'No key while my lamp is dark, Fen. Oil first; brave promises after.');
  if (!state.key) {
    return askRiddle(state);
  }
  if (state.spliced) return say(state, 'ODILE', "Your father tied that same splice. Yours is neater. Now turn the crank, keeper — the mountain is waiting.", ['Tell me about the storm.', 'Back to the winch.']);
  say(state, 'ODILE', lines.memory, ['What happened to Father?', 'I will finish his round.']);
}
export function choose(state, index) {
  const current = state.dialogue.choices[index];
  if (!current) return;
  if(riddleChoices.includes(current)){
    if(index!==0){state.riddleMisses++;return askRiddle(state,index===1?'Wind can knock, but it carries no letters. Listen to the cable, Fen.':'Age climbs slowly, but I asked for something with no legs at all. Try again.');}
    state.riddleTrue=true;state.key=true;state.items.push('key');
    if(!state.memories.includes('Answered Odile’s riddle true.'))state.memories.push('Answered Odile’s riddle true.');
    return say(state,'ODILE',`True. You hear the valley as your father did. ${lines.key}`,['Tell me about the storm.','I will bring the mail home.']);
  }
  if (current.includes('storm')) say(state, 'ODILE', lines.memory, ['What happened to Father?', 'I will finish his round.']);
  else if (current.includes('Father')) say(state, 'ODILE', 'He took the dawn car east. But every winter he sends a letter, addressed to this very lamp. There is one in that pouch.');
  else say(state, 'FEN', 'Then we had better give the mountain something worth waiting for.');
}
export function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      y += lineHeight;
      line = word;
    } else line = next;
  }
  ctx.fillText(line, x, y);
  return y;
}
export function drawDialogue(ctx, state) {
  const isRiddle=state.dialogue.choices.length===3;
  const top=isRiddle?379:state.dialogue.choices.length?425:461;
  ctx.fillStyle = '#102932f5'; ctx.fillRect(18, top, 988, 542-top);
  ctx.strokeStyle = '#b49160'; ctx.lineWidth = 1; ctx.strokeRect(18.5, top+.5, 987, 541-top);
  ctx.fillStyle = '#e4b87d'; ctx.font = 'bold 12px sans-serif'; ctx.fillText(state.dialogue.speaker, 36, top+21);
  ctx.fillStyle = '#f8ead4'; ctx.font = state.dialogue.choices.length?'22px Georgia, serif':'24px Georgia, serif';
  if(isRiddle){
    const [memory,question]=state.dialogue.text.split(' One question, like your father had it: ');
    ctx.font='16px Georgia';wrapText(ctx,memory,111,top+21,866,19);
    ctx.font='bold 27px Georgia';wrapText(ctx,question,36,top+72,948,30);
  } else wrapText(ctx, state.dialogue.text, 111, top+26, 866, 27);
  state.dialogue.choices.forEach((choice, index) => {
    const width=isRiddle?324:425, x = (isRiddle?26:111) + index * width;
    const highlighted=state.choiceHover===index || (state.choiceHover==null && index===0);
    ctx.fillStyle = highlighted?'#efd193':'#36555c';ctx.beginPath();ctx.roundRect(x, isRiddle?494:511, width-10, isRiddle?44:27,13);ctx.fill();ctx.strokeStyle='#b99a68';ctx.stroke();
    ctx.fillStyle = highlighted?'#17323a':'#ffe1a5'; ctx.font = isRiddle?'bold 21px Georgia':'14px sans-serif'; ctx.fillText(`${index + 4}  ${choice}`, x + 10, isRiddle?523:530);
  });
}
