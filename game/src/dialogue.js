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
export function talk(state) {
  if (!state.lamp) return say(state, 'ODILE', 'No key while my lamp is dark, Fen. Oil first; brave promises after.');
  if (!state.key) {
    state.key = true;
    state.items.push('key');
    return say(state, 'ODILE', lines.key, ['Tell me about the storm.', 'I will bring the mail home.']);
  }
  if (state.spliced) return say(state, 'ODILE', "Your father tied that same splice. Yours is neater. Now turn the crank, keeper — the mountain is waiting.", ['Tell me about the storm.', 'Back to the winch.']);
  say(state, 'ODILE', lines.memory, ['What happened to Father?', 'I will finish his round.']);
}
export function choose(state, index) {
  const current = state.dialogue.choices[index];
  if (!current) return;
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
  ctx.fillStyle = '#102932'; ctx.fillRect(18, 461, 988, 81);
  ctx.strokeStyle = '#b49160'; ctx.lineWidth = 1; ctx.strokeRect(18.5, 461.5, 987, 80);
  ctx.fillStyle = '#e4b87d'; ctx.font = 'bold 12px sans-serif'; ctx.fillText(state.dialogue.speaker, 36, 482);
  ctx.fillStyle = '#f8ead4'; ctx.font = '17px Georgia, serif';
  wrapText(ctx, state.dialogue.text, 111, 483, 866, 22);
  state.dialogue.choices.forEach((choice, index) => {
    const x = 111 + index * 425;
    ctx.fillStyle = '#284751'; ctx.fillRect(x, 515, 410, 22);
    ctx.fillStyle = '#f1d6a6'; ctx.font = '12px sans-serif'; ctx.fillText(`${index + 4}  ${choice}`, x + 10, 530);
  });
}
