// Small synthesized foley; one audio context, unlocked by a real input.
let context;
export function sound(kind = 'click') {
  if (globalThis.navigator?.userActivation && !navigator.userActivation.isActive) return;
  try {
    context ||= new (window.AudioContext || window.webkitAudioContext)();
    context.resume();
    const now = context.currentTime;
    const notes = kind === 'lamp' ? [523, 659, 784] : kind === 'winch' ? [93, 72, 116] : [330];
    notes.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = kind === 'winch' ? 'triangle' : 'sine';
      oscillator.frequency.setValueAtTime(frequency, now + index * .1);
      gain.gain.setValueAtTime(0, now + index * .1);
      gain.gain.linearRampToValueAtTime(.045, now + index * .1 + .012);
      gain.gain.exponentialRampToValueAtTime(.001, now + index * .1 + .24);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(now + index * .1);
      oscillator.stop(now + index * .1 + .25);
    });
  } catch { /* A device without audio still plays the whole adventure. */ }
}
