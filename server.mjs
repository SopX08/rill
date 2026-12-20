import http from 'node:http';import {readFile} from 'node:fs/promises';
const files={'/':'index.html','/index.html':'index.html','/style.css':'style.css','/app.mjs':'app.mjs','/game.mjs':'game.mjs','/anna-bridge.mjs':'anna-bridge.mjs'};
const mime={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',mjs:'text/javascript; charset=utf-8'};
const port=Number(process.env.PORT)||4174;
http.createServer(async(req,res)=>{try{const path=new URL(req.url,'http://localhost').pathname;const file=files[path];if(!file){res.writeHead(404);res.end('Not found');return;}const content=await readFile(new URL(file,import.meta.url));res.writeHead(200,{'Content-Type':mime[file.split('.').pop()],'X-Content-Type-Options':'nosniff'});res.end(content);}catch{res.writeHead(500);res.end('Unable to load game');}}).listen(port,'0.0.0.0',()=>console.log(`Rill listening on ${port}`));
