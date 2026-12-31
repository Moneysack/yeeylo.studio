import {readFile,access} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {spawnSync} from 'node:child_process';
const root=resolve(import.meta.dirname,'..');const pages=['index.html','impressum.html','datenschutz.html','demos/quiz.html','demos/game.html','demos/app.html'];let failures=0,links=0;
for(const page of pages){const file=resolve(root,page);const html=await readFile(file,'utf8');if(!html.includes('lang="de"')||!html.includes('name="viewport"')){console.error('Sprache/Viewport fehlt:',page);failures++;}for(const match of html.matchAll(/(?:src|href)="([^"#]+)(?:#[^"]*)?"/g)){const path=match[1].split('#')[0];if(/^(?:https?:|mailto:|tel:|data:)/.test(path))continue;links++;try{await access(resolve(dirname(file),decodeURIComponent(path)));}catch{console.error('Pfad fehlt:',page,path);failures++;}}for(const match of html.matchAll(/href="#([^"]+)"/g)){if(!html.includes(`id="${match[1]}"`)){console.error('Anker fehlt:',page,match[1]);failures++;}}}
for(const file of ['site.js','quiz.js','game.js','app.js']){const result=spawnSync(process.execPath,['--check',resolve(root,'assets/js',file)],{encoding:'utf8'});if(result.status!==0){console.error(result.stderr);failures++;}}
if(failures){console.error(`${failures} Fehler`);process.exit(1);}console.log(`OK: ${pages.length} HTML-Seiten, ${links} lokale Pfade und alle JavaScript-Dateien geprüft.`);
