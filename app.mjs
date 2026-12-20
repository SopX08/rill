import {makeLevel,inspect,alignHint,LEVEL_COUNT,ports} from './game.mjs';
import './anna-bridge.mjs';
const $=s=>document.querySelector(s);let level,moves=0,hints=0,history=[];
let best=Array(LEVEL_COUNT).fill(0);
try{const x=JSON.parse(localStorage.getItem('rill-progress-v1'));if(Array.isArray(x))best=best.map((_,i)=>Number.isInteger(x[i])&&x[i]>=0&&x[i]<=3?x[i]:0);}catch{}
function save(){try{localStorage.setItem('rill-progress-v1',JSON.stringify(best));}catch{}}
const endpoints=[[50,0],[100,50],[50,100],[0,50]];
function drawTile(t,wet){const points=ports(t).map(d=>endpoints[d]);const shape=points.length===1?`M50 50L${points[0].join(' ')}`:`M${points[0].join(' ')}L50 50L${points[1].join(' ')}`;return `<svg viewBox="0 0 100 100" aria-hidden="true"><path class="channel" d="${shape}"/><path class="channel-inner" d="${shape}"/>${wet?`<path class="flow-mark" d="${shape}"/>`:''}</svg>${t.garden?'<span class="flower" aria-hidden="true">✿</span>':''}${t.fixed?`<span class="anchor" aria-hidden="true">${t.kind==='spring'?'IN':'OUT'}</span>`:''}`;}
function stash(){history.push({rotations:level.tiles.map(t=>t.rotation),moves,hints});}
function load(index){level=makeLevel(index);moves=0;hints=0;history=[];render();}
function turn(i,delta=1){if(level.tiles[i].fixed)return;stash();level.tiles[i].rotation=(level.tiles[i].rotation+delta+4)%4;moves++;render(i);}
function render(focusIndex){
 const state=inspect(level.tiles);
 if(state.won){const leaves=hints===0?3:hints<=2?2:1;best[level.index]=Math.max(best[level.index],leaves);save();}
 $('#levels').replaceChildren(...Array.from({length:LEVEL_COUNT},(_,i)=>{const b=document.createElement('button');b.className='level-button'+(i===level.index?' active':'');b.setAttribute('aria-current',i===level.index?'step':'false');b.innerHTML=`<span class="number">${String(i+1).padStart(2,'0')}</span><span>${makeLevel(i).name}</span><span class="leaves" aria-label="${best[i]} leaves">${'◆'.repeat(best[i])}</span>`;b.addEventListener('click',()=>load(i));return b;}));
 $('#level-kicker').textContent=`GARDEN ${String(level.index+1).padStart(2,'0')} OF 06`;
 $('#level-name').textContent=level.name;$('#best').textContent=best[level.index]?`${'◆'.repeat(best[level.index])} best bloom`:'A fresh start';
 $('#flowers').textContent=`${state.watered} / ${state.totalGardens}`;$('#moves').textContent=moves;$('#flow').textContent=`${state.wet.size} / ${level.tiles.length}`;
 const cells=[];
 for(let row=0;row<5;row++)for(let col=0;col<5;col++){
  const i=level.tiles.findIndex(t=>t.row===row&&t.col===col),t=level.tiles[i];
  if(!t){const s=document.createElement('span');s.className='stone';s.setAttribute('aria-hidden','true');cells.push(s);continue;}
  const b=document.createElement('button');b.className='tile'+(state.wet.has(i)?' wet':'');b.disabled=t.fixed;b.dataset.tile=i;b.innerHTML=drawTile(t,state.wet.has(i));
  b.setAttribute('aria-label',`${t.kind}, row ${row+1} column ${col+1}${t.garden?', flower':''}, ${state.wet.has(i)?'flowing':'dry'}, openings ${ports(t).map(d=>['north','east','south','west'][d]).join(' and ')}${t.fixed?', fixed':', rotate'}`);
  b.addEventListener('click',()=>turn(i));b.addEventListener('keydown',e=>{
   if(e.key===' '&&e.shiftKey){e.preventDefault();turn(i,-1);return;}
   const dir={ArrowUp:[-1,0],ArrowRight:[0,1],ArrowDown:[1,0],ArrowLeft:[0,-1]}[e.key];
   if(dir){e.preventDefault();let r=row+dir[0],c=col+dir[1];while(r>=0&&r<5&&c>=0&&c<5){const j=level.tiles.findIndex(x=>x.row===r&&x.col===c&&!x.fixed);if(j>=0){$(`[data-tile="${j}"]`).focus();break;}r+=dir[0];c+=dir[1];}}
  });cells.push(b);
 }
 $('#board').replaceChildren(...cells);
 $('#status').className='status'+(state.won?' win':'');
 $('#status').textContent=state.won?(level.index===LEVEL_COUNT-1?'Every garden is blooming. You found your flow. Replay any garden to use fewer hints.':`A little garden, fully alive. ${hints===0?'Three leaves — all your own turns.':`Finished with ${hints} hint${hints===1?'':'s'}.`}`):`${state.watered===0?'The flowers are waiting.':`${state.watered} flower${state.watered===1?' is':'s are'} drinking.`} ${state.leaks.length} open end${state.leaks.length===1?'':'s'} along the flowing route. Connect every canal to finish.`;
 $('#undo').disabled=!history.length;$('#hint').disabled=state.won;$('#next').hidden=!state.won||level.index===LEVEL_COUNT-1;
 if(focusIndex!==undefined)$(`[data-tile="${focusIndex}"]`)?.focus();
}
$('#undo').addEventListener('click',()=>{const prev=history.pop();if(!prev)return;level.tiles.forEach((t,i)=>t.rotation=prev.rotations[i]);moves=prev.moves;hints=prev.hints;render();});
$('#reset').addEventListener('click',()=>load(level.index));
$('#hint').addEventListener('click',()=>{stash();const i=alignHint(level.tiles);if(i<0){history.pop();return;}hints++;moves++;render(i);});
$('#next').addEventListener('click',()=>{if(level.index<LEVEL_COUNT-1)load(level.index+1);});
load(0);
