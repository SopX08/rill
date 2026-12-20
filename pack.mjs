import{mkdir,copyFile}from'node:fs/promises';
const files=['index.html','style.css','app.mjs','game.mjs','anna-bridge.mjs','icon.svg','privacy.html'];
await mkdir(new URL('./bundle/',import.meta.url),{recursive:true});
for(const file of files)await copyFile(new URL(file,import.meta.url),new URL('./bundle/'+file,import.meta.url));
console.log(`Prepared Anna static bundle: ${files.length} files, no Executas or model calls.`);
