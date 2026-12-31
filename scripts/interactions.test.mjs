import {JSDOM} from 'jsdom';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve(import.meta.dirname,'..');let checks=0;
async function load(page,script,setup){const dom=new JSDOM(await readFile(resolve(root,page),'utf8'),{url:'https://demo.yeeylo.test/'+page,runScripts:'outside-only'});setup?.(dom.window);dom.window.eval(await readFile(resolve(root,'assets/js',script),'utf8'));return dom;}
function click(dom,selector){const element=dom.window.document.querySelector(selector);assert.ok(element,selector+' fehlt');element.click();}
function text(dom,selector){return dom.window.document.querySelector(selector).textContent;}
{
 const dom=await load('demos/quiz.html','quiz.js');const doc=dom.window.document;
 assert.equal(doc.querySelector('#quiz-next').disabled,true);
 const path=[0,1,2,0,2];for(let i=0;i<5;i++){click(dom,`[data-answer="${path[i]}"]`);if(i===2){click(dom,'#quiz-back');assert.equal(doc.querySelector('[data-answer="1"]').getAttribute('aria-pressed'),'true');click(dom,'#quiz-next');assert.equal(doc.querySelector('[data-answer="2"]').getAttribute('aria-pressed'),'true');}click(dom,'#quiz-next');}
 assert.ok(doc.querySelector('#lead-form'));click(dom,'#skip-lead');assert.match(text(dom,'.score-ring'),/540/);assert.match(text(dom,'.result-items'),/3 × 45 Min./);assert.match(text(dom,'#quiz-screen'),/Erholung/);click(dom,'#quiz-restart');assert.equal(doc.querySelector('#quiz-next').disabled,true);checks++;dom.window.close();
}
{
 const dom=await load('demos/quiz.html','quiz.js');for(let i=0;i<5;i++){click(dom,'[data-answer="0"]');click(dom,'#quiz-next');}
 const form=dom.window.document.querySelector('#lead-form');form.elements.name.value='<img src=x onerror=alert(1)>';form.elements.email.value='demo@example.com';form.dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true}));assert.match(text(dom,'.score-ring'),/120/);assert.equal(dom.window.document.querySelector('#quiz-screen img'),null);assert.equal(dom.window.localStorage.length,0);checks++;dom.window.close();
}
for(const matching of [true,false]){
 const dom=await load('demos/game.html','game.js');click(dom,'#start-game');for(let i=0;i<5;i++)click(dom,'[data-choice="er"]');assert.match(text(dom,'#game-screen'),/Handy weitergeben/);assert.equal(dom.window.document.querySelector('.answer-review'),null);click(dom,'#second-round');for(let i=0;i<5;i++)click(dom,`[data-choice="${matching?'er':'sie'}"]`);assert.match(text(dom,'.score-ring'),matching?/100 %/:/0 %/);assert.equal(dom.window.document.querySelectorAll('.answer-review>div').length,5);click(dom,'#restart-game');assert.ok(dom.window.document.querySelector('#start-game'));checks++;dom.window.close();
}
{
 const dom=await load('demos/app.html','app.js');const doc=dom.window.document;const habits=[...doc.querySelectorAll('[data-habit]')];for(const checkbox of habits)checkbox.click();assert.match(text(dom,'#streak'),/1 Tag Streak/);assert.equal(JSON.parse(dom.window.localStorage.getItem('yeeylo-mindspace-v1')).days[Object.keys(JSON.parse(dom.window.localStorage.getItem('yeeylo-mindspace-v1')).days)[0]].length,3);habits[0].click();assert.match(text(dom,'#streak'),/0 Tage/);habits[0].click();assert.match(text(dom,'#streak'),/1 Tag/);click(dom,'#reset-progress');assert.equal(dom.window.localStorage.getItem('yeeylo-mindspace-v1'),null);assert.match(text(dom,'#habit-count'),/0 \/ 3/);checks++;dom.window.close();
}
{
 let audioNode,level=0,interval,clock=0;
 const dom=await load('demos/app.html','app.js',w=>{
  w.AudioContext=class{sampleRate=100;currentTime=0;destination={};createBuffer(){return{getChannelData:()=>new Float32Array(800)}}createBufferSource(){audioNode={connect(){},start(){this.started=true}};return audioNode;}createBiquadFilter(){return{frequency:{value:0},connect(){}}}createGain(){return{gain:{value:0,setTargetAtTime(v){level=v}},connect(){}}}async resume(){}suspend(){}};
  w.setInterval=fn=>{interval=fn;return 1};w.clearInterval=()=>{};w.performance.now=()=>clock;
 });click(dom,'#play-button');await new Promise(r=>setTimeout(r,0));assert.equal(audioNode.started,true);assert.ok(level>0);assert.equal(dom.window.document.querySelector('#play-button').getAttribute('aria-pressed'),'true');clock=16000;interval();assert.equal(text(dom,'#elapsed'),'0:16');click(dom,'#play-button');assert.equal(level,0);assert.equal(text(dom,'#elapsed'),'0:16');click(dom,'#play-button');await new Promise(r=>setTimeout(r,0));clock=180000+16000;interval();assert.equal(text(dom,'#elapsed'),'3:00');assert.equal(dom.window.document.querySelector('[data-habit="focus"]').checked,true);assert.equal(dom.window.document.querySelector('#play-button').getAttribute('aria-pressed'),'false');checks++;dom.window.close();
}
{
 const dom=await load('demos/app.html','app.js',w=>{Object.defineProperty(w,'localStorage',{get(){throw new Error('Storage disabled')}})});click(dom,'[data-habit="water"]');assert.match(text(dom,'#habit-count'),/1 \/ 3/);assert.match(text(dom,'#habit-message'),/diesen Besuch/);checks++;dom.window.close();
}
{
 const dom=await load('index.html','site.js');click(dom,'.menu-toggle');assert.equal(dom.window.document.querySelector('.menu-toggle').getAttribute('aria-expanded'),'true');click(dom,'.nav-links a[href="#leistungen"]');assert.equal(dom.window.document.querySelector('.menu-toggle').getAttribute('aria-expanded'),'false');const doc=dom.window.document;assert.equal(doc.querySelector('#booking-status'),null);for(const section of ['.nav','.hero-actions','.booking-invitation']){const link=doc.querySelector(`${section} a[href="https://cal.com/jonas-yeeylo-studio/15min"]`);assert.ok(link,section+' Buchungslink fehlt');assert.equal(link.target,'_blank');assert.ok(link.rel.includes('noopener'));assert.equal(link.textContent,'Termin vereinbaren');}assert.equal(doc.querySelector('.booking-secondary'),null);assert.equal(doc.querySelector('a[href$="/30min"]'),null);dom.window.eval(await readFile(resolve(root,'assets/js/cal.js'),'utf8'));assert.equal(doc.querySelectorAll('script[src="https://app.cal.com/embed/embed.js"]').length,1);const queue=dom.window.Cal.ns.ideas.q;assert.equal(queue[1][0],'inline');assert.equal(queue[1][1].elementOrSelector,'#cal-inline-15min');assert.equal(queue[1][1].calLink,'jonas-yeeylo-studio/15min');assert.equal(queue[1][1].config.theme,'dark');click(dom,'.preview-answer');assert.match(text(dom,'#preview-feedback'),/auf Basis deiner Antworten/);checks++;dom.window.close();
}
{
 let observerCallback,observed,disconnected=false;
 const dom=await load('index.html','site.js',w=>{w.IntersectionObserver=class{constructor(callback,options){observerCallback=callback;assert.equal(options.rootMargin,'600px 0px');}observe(element){observed=element;}disconnect(){disconnected=true;}}});
 dom.window.eval(await readFile(resolve(root,'assets/js/cal.js'),'utf8'));
 assert.equal(observed.id,'cal-inline-15min');assert.equal(dom.window.Cal,undefined);
 observerCallback([{isIntersecting:false}]);assert.equal(dom.window.Cal,undefined);
 observerCallback([{isIntersecting:true}]);assert.equal(disconnected,true);assert.ok(dom.window.Cal.ns.ideas);
 click(dom,'.preview-answer');assert.equal(dom.window.document.querySelector('.preview-answer').getAttribute('aria-pressed'),'true');
 checks++;dom.window.close();
}
console.log(`OK: ${checks} Interaktionstests (Quiz, Zurück, Berechnung, Lead-Vorschau, Game 0/100 %, Neustart, Habits, Streak, Audio, Speicher-Fallback, Menü, Kontakt und Kalender-Ladeverhalten).`);
