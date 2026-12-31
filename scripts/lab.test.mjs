import {JSDOM} from 'jsdom';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const html=await readFile(new URL('../ideen-labor.html',import.meta.url),'utf8');
const dom=new JSDOM(html,{url:'https://www.yeeylo-studio.website/ideen-labor.html',runScripts:'outside-only'}),w=dom.window,d=w.document;
let analysis,download,mailDraft='',revoked=false;
w.HTMLElement.prototype.scrollIntoView=function(){};
w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};
w.HTMLDialogElement.prototype.close=function(){this.open=false;};
w.URL.createObjectURL=blob=>{download=blob;return 'blob:test';};w.URL.revokeObjectURL=()=>{revoked=true;};
w.HTMLAnchorElement.prototype.click=function(){if(this.href.startsWith('mailto:'))mailDraft=this.href;};
w.setTimeout=(fn,ms)=>{if(ms===1500)analysis=fn;else fn();return 1;};
for(const file of ['ideasData.js','ideasEngine.js','lab.js'])w.eval(await readFile(new URL('../assets/js/'+file,import.meta.url),'utf8'));
const lib=w.YEEYLO_IDEAS,e=w.YEEYLO_LAB;
assert.equal(lib.industries.length,15);assert.equal(lib.count,375);
const ids=new Set(),titles=new Set();
for(const branch of lib.industries){assert.equal(branch.ideas.length,25);assert.equal(new Set(branch.ideas.map(i=>i.format)).size,5);for(const idea of branch.ideas){assert(!ids.has(idea.id));ids.add(idea.id);assert(!titles.has(idea.title));titles.add(idea.title);assert(idea.interaction.length>50);assert(idea.benefit.length>45);assert(lib.formats[idea.format]);}}
let combinations=0;
for(const branch of lib.industries)for(const format of e.options.format)for(const goal of e.options.goal)for(const content of e.options.content){
 const a={industry:branch.id,content:content.id,topic:'Alltag',mode:'app',goal:goal.id,format:format.id,channel:'website',price:'8000',brand:'Test Coaching'};
 const result=e.recommend(a);assert.equal(result.length,7);assert.equal(new Set(result.map(i=>i.id)).size,7);assert(result.every(i=>i.industry===branch.id));
 if(format.id!=='auto')assert.equal(lib.formats[result[0].format].package,format.id);else assert(new Set(result.map(i=>i.format)).size>1);
 assert.deepEqual(result.map(i=>i.id),e.recommend(a).map(i=>i.id));combinations++;
}
const base={industry:'fitness',content:'pdf',topic:'Ernährung',mode:'reading',goal:'clients',format:'app',channel:'members',price:'5000',brand:'Lena Coaching'};
for(const price of e.options.price)for(const format of Object.keys(lib.formats)){const r=e.roi({...base,price:price.id},{format});assert.equal(r.percent,Math.round(lib.formats[format].price/price.value*1000)/10);}
const candidate=lib.industries[0].ideas[0];assert(e.scoreIdea(candidate,{...base,goal:'qualify'})>e.scoreIdea(candidate,{...base,goal:'share'}));
assert(e.scoreIdea(candidate,{...base,topic:'Skalierung'})>e.scoreIdea(candidate,{...base,topic:'Unbekannt'}));
assert(e.scoreIdea(candidate,{...base,channel:'website'})>e.scoreIdea(candidate,{...base,channel:'members'}));
const select=(field,value)=>{const input=d.querySelector(`input[name="${field}"][value="${value}"]`);assert(input,field+' '+value);input.checked=true;input.dispatchEvent(new w.Event('change',{bubbles:true}));};
const type=(selector,value)=>{const input=d.querySelector(selector);input.value=value;input.dispatchEvent(new w.Event('input',{bubbles:true}));};
const click=selector=>{const el=d.querySelector(selector);assert(el,selector);el.click();};
const next=()=>click('#lab-next');
next();assert.match(d.querySelector('#lab-error').textContent,/Branche/);assert.equal(d.querySelector('#step-counter').textContent,'Schritt 1 von 7');
type('#lab-search','Fitness');assert.equal([...d.querySelectorAll('.lab-choice')].filter(el=>!el.hidden).length,1);type('#lab-search','xyz-not-found');assert.equal(d.querySelector('#lab-empty').hidden,false);type('#lab-search','');
select('industry','fitness');next();select('content','pdf');assert(d.querySelector('#lab-personalizer'));next();assert.match(d.querySelector('#lab-error').textContent,/Schlagwort/);
type('#lab-topic','eins zwei drei vier');next();assert.match(d.querySelector('#lab-error').textContent,/Schlagwort/);type('#lab-topic','Ernährung');click('[data-mode="reading"]');next();
click('#lab-back');assert.equal(d.querySelector('#lab-topic').value,'Ernährung');assert.equal(d.querySelector('[data-mode="reading"]').getAttribute('aria-pressed'),'true');select('content','audio');assert(d.querySelector('#lab-personalizer'));select('content','video');assert(d.querySelector('#lab-personalizer'));select('content','social');assert.equal(d.querySelector('#lab-personalizer'),null);select('content','pdf');next();
select('goal','clients');next();select('format','app');next();select('channel','members');next();assert.deepEqual([...d.querySelectorAll('input[name="price"]')].map(i=>i.value),['5000','8000','12000','25000']);select('price','5000');next();
const attack='<img src=x onerror=alert(1)>';type('#lab-brand',attack);assert.equal(d.querySelector('#brand-live-preview').textContent,attack);assert.equal(d.querySelector('#brand-live-preview img'),null);next();assert.equal(d.querySelector('#lab-analysis').hidden,false);assert.equal(d.querySelector('#lab-results').hidden,true);analysis();
assert.equal(d.querySelectorAll('.idea-card').length,7);assert.equal(d.querySelector('#lab-results').hidden,false);assert.equal(d.querySelector('.idea-card h2 img'),null);assert(d.querySelector('.idea-card h2').textContent.includes(attack));assert(d.querySelector('.idea-card h2').textContent.includes('Ernährung'));assert.equal(d.querySelectorAll('.idea-price').length,7);
const favorites=[...d.querySelectorAll('[data-favorite]')];for(let i=0;i<4;i++)favorites[i].click();assert.equal(d.querySelectorAll('[data-favorite][aria-pressed="true"]').length,3);assert.match(d.querySelector('#favorite-status').textContent,/bis zu drei/);
favorites[0].click();favorites[3].click();assert.equal(favorites[3].getAttribute('aria-pressed'),'true');
const booking=new URL(d.querySelector('.lab-booking').href),notes=booking.searchParams.get('notes');assert.equal(booking.origin,'https://cal.com');assert.equal(booking.pathname,'/jonas-yeeylo-studio/15min');assert(notes.includes('Ernährung'));assert(notes.includes('ab 5.000 €'));assert(notes.includes(attack));assert(notes.includes('E-Book'));assert(notes.includes('Mitgliederbereich'));
click('.lab-mail-open');assert.equal(d.querySelector('#lab-mail-dialog').open,true);type('#lab-email','lena@example.com');click('#lab-mail-form button[type="submit"]');assert(mailDraft.startsWith('mailto:lena%40example.com'));assert(!mailDraft.includes('&cc='));assert(decodeURIComponent(mailDraft).includes('DEINE 7 KONZEPTIDEEN'));d.querySelector('#lab-mail-copy').checked=true;click('#lab-mail-form button[type="submit"]');assert(mailDraft.includes('&cc=jonas%40yeeylo-studio.website'));click('#lab-download');assert(download);assert(revoked);click('.lab-dialog-close');assert.equal(d.querySelector('#lab-mail-dialog').open,false);
assert.equal(w.localStorage.length,0);assert.equal(w.sessionStorage.length,0);
click('#lab-edit');assert.equal(d.querySelector('#lab-results').hidden,true);assert.equal(d.querySelector('#lab-sticky').hidden,true);assert.equal(d.querySelector('input[value="fitness"]').checked,true);next();assert.equal(d.querySelector('#lab-topic').value,'Ernährung');
console.log(`OK: 375 vollständige Konzepte, ${combinations} Auswahlkombinationen, Preisrechnung, 7-Schritte-Flow, Suche, Personalizer, Zurück, XSS-Schutz, Favoritenlimit, Cal-Übergabe, Mail und Download.`);
dom.window.close();
