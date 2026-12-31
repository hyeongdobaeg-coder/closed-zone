import * as esbuild from 'esbuild'; import fs from 'fs'; import crypto from 'crypto';
await esbuild.build({entryPoints:['src/main.js'],bundle:true,minify:!process.env.DEV,format:'iife',target:['es2020','safari15'],outfile:'site/game.js',logLevel:'warning'});
const js=fs.readFileSync('site/game.js'); const files=['./','index.html','game.js','manifest.json','CREDITS.txt','about/','contact/',...['icons','assets'].flatMap(d=>fs.readdirSync('site/'+d).map(f=>d+'/'+f))];
const h=crypto.createHash('md5').update(js).update(fs.readFileSync('src/index.html')).update(fs.readFileSync('src/sw.js')); for(const f of files.filter(f=>/^(icons|assets)\//.test(f))) h.update(fs.readFileSync('site/'+f)); for(const f of ['about/','contact/']) h.update(fs.readFileSync('site/'+f+'index.html')); const v=h.digest('hex').slice(0,8);
fs.writeFileSync('site/index.html',fs.readFileSync('src/index.html','utf8').replace('src="game.js"','src="game.js?v='+v+'"'));
fs.writeFileSync('site/manifest.json',JSON.stringify({name:'빅웨이브 라이더',short_name:'빅웨이브',start_url:'./',scope:'./',display:'fullscreen',orientation:'any',background_color:'#0a1c2a',theme_color:'#0b2a3c',lang:'ko',
 icons:[{src:'icons/icon-192.png',sizes:'192x192',type:'image/png',purpose:'any maskable'},{src:'icons/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any maskable'}]}));
fs.writeFileSync('site/CREDITS.txt',fs.readFileSync('CREDITS.txt'));
fs.writeFileSync('site/sw.js',fs.readFileSync('src/sw.js','utf8').replace('__V__',v).replace('__FILES__',JSON.stringify(files.map(f=>f==='game.js'?'game.js?v='+v:f))));
console.log('built',v,(js.length/1024|0)+'KB');