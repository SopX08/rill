export const N=0,E=1,S=2,W=3;
const steps=[[-1,0],[0,1],[1,0],[0,-1]];
const paths=[
 [[2,0],[2,1],[1,1],[1,2],[1,3],[2,3],[2,4]],
 [[2,0],[2,1],[3,1],[4,1],[4,2],[4,3],[3,3],[2,3],[2,4]],
 [[2,0],[2,1],[1,1],[0,1],[0,2],[0,3],[0,4],[1,4],[1,3],[2,3],[2,4]],
 [[2,0],[2,1],[3,1],[3,0],[4,0],[4,1],[4,2],[4,3],[4,4],[3,4],[3,3],[2,3],[2,4]],
 [[2,0],[2,1],[1,1],[1,0],[0,0],[0,1],[0,2],[0,3],[1,3],[1,2],[2,2],[3,2],[3,3],[2,3],[2,4]],
 [[2,0],[2,1],[1,1],[0,1],[0,2],[0,3],[0,4],[1,4],[1,3],[1,2],[2,2],[3,2],[3,1],[3,0],[4,0],[4,1],[4,2],[4,3],[3,3],[2,3],[2,4]]
];
const names=['First rain','The long way home','Morning dew','Around the stones','A little meander','The whole garden'];
const direction=(a,b)=>steps.findIndex(([r,c])=>a[0]+r===b[0]&&a[1]+c===b[1]);
export const ports=tile=>tile.base.map(d=>(d+tile.rotation)%4).sort();
export const samePorts=(a,b)=>a.length===b.length&&a.every((d,i)=>d===b[i]);
export function makeLevel(index){
 if(index===paths.length)return makeFork(index);
 if(!Number.isInteger(index)||!paths[index]) throw new RangeError('Unknown garden');
 const path=paths[index];
 const gardens=new Set([Math.floor(path.length*.28),Math.floor(path.length*.52),Math.floor(path.length*.77)]);
 const tiles=path.map((pos,i)=>{
  const target=[i?direction(pos,path[i-1]):-1,i<path.length-1?direction(pos,path[i+1]):-1].filter(d=>d>=0).sort();
  const base=target.length===1?[E]:(target[1]-target[0]===2?[N,S]:[N,E]);
  const solved=[0,1,2,3].find(rotation=>samePorts(ports({base,rotation}),target));
  const fixed=i===0||i===path.length-1;
  return {row:pos[0],col:pos[1],base,solved,rotation:fixed?solved:(solved+(i*7+index*3)%3+1)%4,fixed,garden:gardens.has(i),kind:i===0?'spring':i===path.length-1?'pond':'canal'};
 });
 return {index,name:names[index],tiles};
}
function makeFork(index){
 const route=[[2,0],[2,1],[3,1],[3,0],[4,0],[4,1],[4,2],[3,2],[2,2],[1,2],[1,1],[0,1],[0,2],[0,3],[1,3],[2,3],[2,4]];
 const branch=[[3,2],[3,3],[4,3],[4,4]];
 const gardenKeys=new Set(['4,0','0,2','4,4']);
 const adjacency=new Map();
 for(const path of [route,branch])for(let i=0;i<path.length;i++){
  const pos=path[i], key=pos.join(','), entry=adjacency.get(key)??{pos,open:new Set()};
  for(const neighbor of [path[i-1],path[i+1]])if(neighbor)entry.open.add(direction(pos,neighbor));
  adjacency.set(key,entry);
 }
 const tiles=[...adjacency.values()].map(({pos:[row,col],open},i)=>{
  const key=[row,col].join(','),kind=key==='2,0'?'spring':key==='2,4'?'pond':'canal';
  const fixed=kind!=='canal', base=[...open].sort();
  return {row,col,base,solved:0,rotation:fixed?0:1+(7*i+3*index)%3,fixed,garden:gardenKeys.has(key),kind};
 });
 return {index,name:'Fork in the stream',tiles};
}
export const LEVEL_COUNT=paths.length+1;
export function inspect(tiles){
 const byPos=new Map(tiles.map((t,i)=>[`${t.row},${t.col}`,i]));
 const source=tiles.findIndex(t=>t.kind==='spring');
 const wet=new Set(source<0?[]:[source]); const queue=[...wet]; const leaks=[];
 for(let q=0;q<queue.length;q++){
  const i=queue[q],t=tiles[i];
  for(const d of ports(t)){
   const [dr,dc]=steps[d],j=byPos.get(`${t.row+dr},${t.col+dc}`);
   if(j===undefined||!ports(tiles[j]).includes((d+2)%4)){leaks.push({tile:i,direction:d});continue;}
   if(!wet.has(j)){wet.add(j);queue.push(j);}
  }
 }
 const watered=tiles.filter((t,i)=>t.garden&&wet.has(i)).length;
 const totalGardens=tiles.filter(t=>t.garden).length;
 const outlet=tiles.some((t,i)=>t.kind==='pond'&&wet.has(i));
 return {wet,leaks,watered,totalGardens,outlet,won:tiles.length>0&&wet.size===tiles.length&&leaks.length===0&&outlet&&watered===totalGardens};
}
export function alignHint(tiles){
 const i=tiles.findIndex(t=>!t.fixed&&!samePorts(ports(t),ports({...t,rotation:t.solved})));
 if(i>=0)tiles[i].rotation=tiles[i].solved;
 return i;
}
