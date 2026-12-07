import { sceneHotspots, hitTest } from './hotspots.js';
import { act } from './puzzles.js';
import { choose, say } from './dialogue.js';
import { items } from './inventory.js';
import { sound } from './audio.js';

export function bindInput(canvas,state,restart) {
  let focusIndex=-1, inventoryIndex=-1;
  const selectItem=index=>{
    const item=state.items[index];
    if(!item)return;
    if(state.selected==='seal' && item==='pouch'){state.pending=null;act(state,'pouch','seal','Use');return;}
    state.selected=state.selected===item?null:item;state.verb='Use';sound();
    state.hover=null;
    say(state,'FEN',items[item].description);
  };
  const useTarget=h=>{
    if(!h)return;
    sound();state.targetX=h.walk;state.hover=h.id;
    state.pending={id:h.id,selected:state.selected,verb:state.verb};
  };
  const point=event=>{const r=canvas.getBoundingClientRect();return{x:(event.clientX-r.left)*1024/r.width,y:(event.clientY-r.top)*640/r.height};};
  canvas.addEventListener('pointermove',event=>{
    const p=point(event);
    state.choiceHover=state.dialogue.choices.length===3 && p.y>=494 && p.y<=538 && p.x>=26 && p.x<988?Math.floor((p.x-26)/324):null;
    if(p.y>=558 && p.y<=622 && p.x>=125 && state.selected==='seal'){
      state.hover=state.items[Math.floor((p.x-125)/145)]==='pouch'?'pouch':null;return;
    }
    state.hover=state.journal && p.x>=280 && p.y>=82 && p.y<450?null:hitTest(p.x,p.y,state)?.id||null;
  });
  canvas.addEventListener('pointerleave',()=>state.hover=null);
  canvas.addEventListener('pointerdown',event=>{
    canvas.focus();const {x,y}=point(event);
    if(state.ending){if(!state.epilogue){state.epilogue=true;sound();}else if(y>563)restart();return;}
    if(x>=471 && x<=619 && y<49){state.journal=!state.journal;sound();return;}
    if(state.journal && x>=280 && y>=82 && y<450)return;
    if(y>=558 && x>=125){selectItem(Math.floor((x-125)/145));return;}
    if(x>=20 && x<=111 && y>=559){state.verb=['Look','Talk','Use'][Math.floor((y-559)/24)]||state.verb;state.selected=null;return;}
    if(state.dialogue.choices.length===3 && y>=494 && y<=538 && x>=26 && x<988){choose(state,Math.floor((x-26)/324));return;}
    if(y>=511 && y<=539 && state.dialogue.choices.length===2){choose(state,Math.floor((x-111)/425));return;}
    if(y>=379 && state.dialogue.choices.length===3)return;
    const h=hitTest(x,y,state);if(h)useTarget(h);
    else if(y>400 && y<453){state.targetX=Math.max(150,Math.min(780,x));state.pending=null;}
  });
  window.addEventListener('keydown',event=>{
    if(['Tab','Enter',' ','Escape','1','2','3','4','5','6','i','I','j','J'].includes(event.key))event.preventDefault();
    if(state.ending){if(event.key==='Enter' || event.key===' '){if(!state.epilogue)state.epilogue=true;else restart();}return;}
    const hotspots=sceneHotspots(state);
    if(event.key.toLowerCase()==='j'){state.journal=!state.journal;return;}
    if(event.key==='Tab'){focusIndex=(focusIndex+(event.shiftKey?hotspots.length-1:1))%hotspots.length;state.hover=hotspots[focusIndex].id;}
    if(event.key==='Enter'){
      if(state.selected==='seal' && (!state.hover || state.hover==='pouch')){act(state,'pouch','seal','Use');return;}
      useTarget(hotspots.find(h=>h.id===state.hover));
    }
    if(['1','2','3'].includes(event.key)){state.verb=['Look','Talk','Use'][+event.key-1];state.selected=null;}
    if(['4','5','6'].includes(event.key))choose(state,+event.key-4);
    if(event.key.toLowerCase()==='i'){inventoryIndex=(inventoryIndex+1)%Math.max(1,state.items.length);selectItem(inventoryIndex);}
    if(event.key==='Escape'){state.selected=null;state.journal=false;state.pending=null;state.targetX=state.fenX;state.dialogue.choices=[];}
  });
}
export function updateWalking(state,dt) {
  const distance=state.targetX-state.fenX;
  if(Math.abs(distance)>1)state.fenX+=Math.sign(distance)*Math.min(Math.abs(distance),dt*285);
  else if(state.pending){const action=state.pending;state.pending=null;act(state,action.id,action.selected,action.verb);}
}
