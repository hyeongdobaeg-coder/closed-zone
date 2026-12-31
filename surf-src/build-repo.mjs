// Builds the game from surf-src/src into ../surf (keeps icons/assets/about/contact/manifest from ../surf).
import fs from 'fs'; import {execSync} from 'child_process';
const here=new URL('.',import.meta.url).pathname; process.chdir(here);
fs.rmSync('site',{recursive:true,force:true}); fs.mkdirSync('site');
for(const d of ['icons','assets','about','contact']) fs.cpSync('../surf/'+d,'site/'+d,{recursive:true});
fs.copyFileSync('../surf/manifest.json','site/manifest.json');
execSync('node build.mjs',{stdio:'inherit'});
for(const f of ['game.js','index.html','sw.js','CREDITS.txt']) fs.copyFileSync('site/'+f,'../surf/'+f);
const v=(fs.readFileSync('site/sw.js','utf8').match(/surf-v[\d.]+-([0-9a-f]{8})/)||[])[1];
console.log('built into ../surf, hash',v,'- update ../surf/build.txt');
