import { roomHotspots } from './lamp-room.js';
import { landingHotspots } from './landing.js';
import { items } from './inventory.js';
export const hotspots = [
  { id:'door', name:'Lamp Room Door', x:15, y:322, w:99, h:119, walk:143, labelX:71, labelY:333 },
  { id:'bench', name:'Workbench', x:151, y:373, w:139, h:71, walk:201, labelX:158, labelY:346 },
  { id:'shelf', name:'Lamp Shelf', x:83, y:249, w:114, h:73, walk:184, labelX:134, labelY:239 },
  { id:'lamp', name:'Signal Lamp', x:300, y:196, w:62, h:108, walk:358, labelX:330, labelY:182 },
  { id:'odile', name:'Odile', x:563, y:300, w:72, h:139, walk:537, labelX:600, labelY:273 },
  { id:'cage', name:'Mail Cage', x:661, y:339, w:98, h:99, walk:647, labelX:707, labelY:327 },
  { id:'cable', name:'Frayed Cable', x:491, y:164, w:112, h:63, walk:501, labelX:552, labelY:151 },
  { id:'winch', name:'Winch Wheel', x:315, y:355, w:83, h:87, walk:401, labelX:355, labelY:343 },
  { id:'tamm', name:'Tamm', x:754, y:300, w:70, h:142, walk:739, labelX:791, labelY:298 },
  { id:'steps', name:'Upper Steps', x:852, y:330, w:150, h:118, walk:905, labelX:925, labelY:318 },
];
export function sceneHotspots(state) { return state.scene==='landing' ? landingHotspots : state.scene==='lamp-room' ? roomHotspots.filter(h=>h.id!=='tamm'||state.spliced) : hotspots; }
export function hitTest(x, y, state) { return sceneHotspots(state).find(h => x >= h.x && x <= h.x+h.w && y >= h.y && y <= h.y+h.h); }
export function cursorLabel(state) {
  const target = state.hover==='pouch' && state.items.includes('pouch')?{name:items.pouch.name}:sceneHotspots(state).find(h => h.id === state.hover);
  if (!target) return state.selected ? 'Choose a destination for your item' : 'Wren Hollow • last collection, 19:40';
  return state.selected ? `Use ${items[state.selected].name} on ${target.name}` : `${state.verb} ${target.name}`;
}
export function drawHotspots(ctx, state) {
  for (const h of sceneHotspots(state)) {
    if(!['lamp','winch','door'].includes(h.id) && state.hover!==h.id)continue;
    const hover = state.hover === h.id;
    const done = (h.id==='lamp' && state.lamp) || (h.id==='cable' && state.spliced) || (h.id==='cage' && state.cage);
    ctx.font = `${hover ? 'bold ' : ''}13px sans-serif`;
    const width = ctx.measureText(h.name).width+30;
    ctx.fillStyle = hover ? '#efd193' : '#142f39ef';
    ctx.strokeStyle = hover ? '#fff1bd' : '#b08c5a';
    ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(h.labelX-width/2,h.labelY-14,width,23,4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = hover ? '#17323a' : '#f0d6aa'; ctx.fillText(done ? '✓' : '◇',h.labelX-width/2+7,h.labelY+1); ctx.fillText(h.name,h.labelX-width/2+22,h.labelY+1);
    if (hover) {
      ctx.strokeStyle = '#ffe0a1'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.ellipse(h.x+h.w/2,h.y+h.h/2,h.w/2+7,h.h/2+5,0,0,Math.PI*2);ctx.stroke();
    }
  }
}
