import test from 'node:test';import assert from 'node:assert/strict';import{makeLevel,inspect,alignHint,ports,LEVEL_COUNT}from'./game.mjs';
test('Every garden is a valid, connected, leak-free puzzle in its solution',()=>{for(let i=0;i<LEVEL_COUNT;i++){const l=makeLevel(i);l.tiles.forEach(t=>t.rotation=t.solved);const s=inspect(l.tiles);assert.equal(s.won,true);assert.equal(s.watered,3);assert.equal(s.wet.size,l.tiles.length);assert.equal(s.leaks.length,0);assert.equal(new Set(l.tiles.map(t=>`${t.row},${t.col}`)).size,l.tiles.length);}});
test('Every initial board is unsolved; hints terminate in a solution',()=>{for(let i=0;i<LEVEL_COUNT;i++){const l=makeLevel(i);assert.equal(inspect(l.tiles).won,false);let n=0;while(alignHint(l.tiles)>=0){n++;assert.ok(n<=l.tiles.length);}assert.equal(inspect(l.tiles).won,true);}});
test('Disconnecting the first canal stops flow without wetting a remote island',()=>{const l=makeLevel(0);l.tiles.forEach(t=>t.rotation=t.solved);l.tiles[1].rotation=(l.tiles[1].rotation+1)%4;const s=inspect(l.tiles);assert.equal(s.won,false);assert.equal(s.wet.size,1);assert.equal(s.leaks.length,1);assert.equal(s.watered,0);assert.equal(s.outlet,false);});
test('Four quarter-turns restore openings and source/outlet stay fixed',()=>{const l=makeLevel(4);for(const t of l.tiles){const p=ports(t);t.rotation+=4;assert.deepEqual(ports(t),p);}for(let n=0;n<50;n++)alignHint(l.tiles);assert.equal(l.tiles[0].rotation,l.tiles[0].solved+4);assert.equal(l.tiles.at(-1).rotation,l.tiles.at(-1).solved+4);});
test('Invalid levels and empty input do not produce a false win',()=>{for(const i of[-1,LEVEL_COUNT,NaN,0.5])assert.throws(()=>makeLevel(i),RangeError);assert.equal(inspect([]).won,false);});

test('Bonus garden splits at one junction and waters the capped branch',()=>{
 const {tiles}=makeLevel(6);
 tiles.forEach(t=>t.rotation=t.solved);
 const junction=tiles.find(t=>t.row===3&&t.col===2);
 const cap=tiles.find(t=>t.row===4&&t.col===4);
 assert.equal(ports(junction).length,3);
 assert.equal(ports(cap).length,1);
 assert.equal(cap.fixed,false);
 assert.equal(cap.garden,true);
 assert.equal(inspect(tiles).wet.size,20);
 junction.rotation=1;
 const broken=inspect(tiles);
 assert.equal(broken.wet.size,11);
 assert.equal(broken.watered,2);
 assert.equal(broken.outlet,false);
 assert.equal(broken.leaks.length,1);
});
