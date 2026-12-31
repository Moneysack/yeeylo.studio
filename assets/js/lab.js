(() => {
  const labRoot=document.querySelector('#ideen-labor')||document.body;
  const embedded=labRoot.classList.contains('lab-embedded');
  labRoot.classList.remove('lab-no-js');
  const engine=window.YEEYLO_LAB,library=window.YEEYLO_IDEAS;
  const $=selector=>document.querySelector(selector);
  const state={step:0,answers:{industry:'',content:'',topic:'',mode:'',goal:'',format:'',channel:'',price:'',brand:''},ideas:[],favorites:[]};
  const steps=[
    {field:'industry',title:'In welcher Branche coachst du?',note:'Wähle den Bereich, der deinem Angebot am nächsten kommt.'},
    {field:'content',title:'Was nutzt du aktuell schon?',note:'Dein vorhandenes Wissen ist der beste Ausgangspunkt. Wir bauen darauf auf.'},
    {field:'goal',title:'Was soll dein Tool für dich tun?',note:'Wähle die Aufgabe, die für dein Coaching gerade am wichtigsten ist.'},
    {field:'format',title:'Welches Format passt zu dir?',note:'Du kannst selbst wählen oder dir eine Mischung vorschlagen lassen.'},
    {field:'channel',title:'Wo wird dein Tool genutzt?',note:'Der Einsatzort fließt in die Auswahl deiner Ideen ein.'},
    {field:'price',title:'Wo liegt dein Haupt-Coaching preislich?',note:'Damit ordnen wir den einmaligen Tool-Preis im Verhältnis zu deinem Angebot ein.'},
    {field:'brand',title:'Unter welchem Namen trittst du auf?',note:'Optional. Dein Name oder deine Coaching-Marke erscheint direkt in deinen Ideen.'}
  ];
  const companion=[
    'Was macht dein Coaching besonders? Beginnen wir mit deiner Branche.',
    'Ein gutes PDF, ein Podcast oder ein Video muss nicht neu entstehen. Wir geben deinen Inhalten eine neue Form.',
    'Ein klares Ziel hilft uns, ein Tool vorzuschlagen, das in deinem Alltag eine konkrete Aufgabe übernimmt.',
    'Lieber ein kurzer Check, ein gemeinsames Game oder ein täglicher Begleiter? Du entscheidest.',
    'Ein Link in deiner Bio wird anders genutzt als ein Begleiter im Mitgliederbereich. Das berücksichtigen wir.',
    'Wir vergleichen den Einstiegspreis mit deinem Angebotspreis. Das ist eine Einordnung, keine Umsatzprognose.',
    'Fast fertig. Gleich bekommst du sieben konkrete Ideen, die du vergleichen und favorisieren kannst.'
  ];
  const create=(tag,className,text)=>{const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;};
  const focusHeading=()=>{const h=$('#lab-step h2');h?.focus({preventScroll:true});};
  function renderChoices(field,items,parent,grid=false){
    const group=create('div','lab-options'+(grid?' lab-industry-grid':''));group.setAttribute('role','radiogroup');group.setAttribute('aria-labelledby','lab-step-title');
    for(const option of items){
      const wrapper=create('label','lab-choice');
      if(grid) wrapper.dataset.search=(option.label+' '+option.description).toLocaleLowerCase('de');
      const input=create('input');input.type='radio';input.name=field;input.value=option.id;input.checked=state.answers[field]===option.id;
      const copy=create('span');copy.append(create('strong','',grid?option.icon+' '+option.label:option.label));
      if(option.description)copy.append(create('small','',option.description));
      wrapper.append(input,copy);group.append(wrapper);
    }
    parent.append(group);return group;
  }
  function personalizer(){
    const existing=$('#lab-personalizer');existing?.remove();
    if(!state.answers.content||state.answers.content==='social')return;
    const box=create('div','lab-personalizer');box.id='lab-personalizer';
    box.append(create('h3','','Turbo-Personalizer ⚡'),create('p','','Wir machen aus deinem bestehenden Content eine interaktive Web-App. Gib uns 1 bis 3 Schlagworte, worum es darin geht.'));
    const label=create('label','','Dein Thema');label.htmlFor='lab-topic';
    const input=create('input','lab-input');input.id='lab-topic';input.name='topic';input.type='text';input.maxLength=60;input.placeholder='z. B. Schlaf, Umsatz, Kommunikation';input.value=state.answers.topic;input.autocomplete='off';input.setAttribute('aria-describedby','lab-topic-help');
    const note=create('p','lab-topic-note','Bitte keine sensiblen Gesundheits-, Finanz- oder Klientendaten eingeben.');note.id='lab-topic-help';
    const chips=create('div','lab-chips');chips.setAttribute('role','group');chips.setAttribute('aria-label','Gewünschte Nutzung deiner Inhalte');
    for(const mode of engine.options.mode){const button=create('button','lab-chip',mode.label);button.type='button';button.dataset.mode=mode.id;button.setAttribute('aria-pressed',String(state.answers.mode===mode.id));chips.append(button);}
    box.append(label,input,note,chips);$('#lab-step .lab-step-content').append(box);
  }
  function renderStep(focus=false){
    const config=steps[state.step],root=$('#lab-step');root.replaceChildren();$('#lab-error').textContent='';
    const section=create('div','lab-step-content'),heading=create('h2','',config.title);heading.id='lab-step-title';heading.tabIndex=-1;
    section.append(heading,create('p','',config.note));
    if(config.field==='industry'){
      const label=create('label','lab-search-label','Branche suchen');label.htmlFor='lab-search';
      const search=create('input','lab-search');search.type='search';search.id='lab-search';search.placeholder='z. B. Fitness, Vertrieb oder Paar';search.autocomplete='off';
      section.append(label,search);renderChoices('industry',library.industries,section,true);
      const empty=create('p','lab-empty','Keine passende Branche gefunden. Versuche einen anderen Begriff.');empty.id='lab-empty';empty.hidden=true;empty.setAttribute('role','status');section.append(empty);
      search.addEventListener('input',()=>{const query=search.value.toLocaleLowerCase('de').trim();let visible=0;section.querySelectorAll('.lab-choice').forEach(item=>{item.hidden=!item.dataset.search.includes(query);if(!item.hidden)visible++;});empty.hidden=visible!==0;});
    }else if(config.field==='brand'){
      const label=create('label','lab-search-label','Dein Name / Coaching-Brand');label.htmlFor='lab-brand';
      const input=create('input','lab-input');input.type='text';input.id='lab-brand';input.name='brand';input.maxLength=60;input.placeholder='Dein Name / Coaching-Brand';input.value=state.answers.brand;input.autocomplete='organization';
      const preview=create('div','lab-brand-preview');preview.append(create('span','','💡'));const text=create('div');text.append(create('small','','Dein persönliches Ideen-Board'));const brand=create('strong','',engine.clean(state.answers.brand)||'Deine Coaching-Marke');brand.id='brand-live-preview';text.append(brand);preview.append(text);section.append(label,input,preview);
    }else renderChoices(config.field,engine.options[config.field],section);
    root.append(section);if(config.field==='content')personalizer();
    $('#step-counter').textContent=`Schritt ${state.step+1} von 7`;$('#step-percent').textContent=Math.round((state.step+1)/7*100)+' %';$('#lab-progress-fill').style.width=((state.step+1)/7*100)+'%';$('.lab-progress').setAttribute('aria-valuenow',String(state.step+1));
    $('#companion-text').textContent=companion[state.step];$('#lab-back').disabled=state.step===0;
    $('#lab-next').textContent=state.step===6?'Meine 7 maßgeschneiderten Ideen generieren 💡':'Weiter →';
    document.querySelectorAll('[data-step-marker]').forEach(item=>{const step=Number(item.dataset.stepMarker);item.classList.toggle('is-current',step===state.step);item.classList.toggle('is-done',step<state.step);if(step===state.step)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current');});
    if(focus)focusHeading();
  }
  $('#lab-form').addEventListener('change',event=>{
    const input=event.target;if(input.type!=='radio')return;
    state.answers[input.name]=input.value;$('#lab-error').textContent='';
    if(input.name==='content')personalizer();
  });
  $('#lab-form').addEventListener('input',event=>{
    const input=event.target;if(input.name==='topic'||input.name==='brand'){state.answers[input.name]=input.value;$('#lab-error').textContent='';}
    if(input.name==='brand')$('#brand-live-preview').textContent=engine.clean(input.value)||'Deine Coaching-Marke';
  });
  $('#lab-form').addEventListener('click',event=>{
    const chip=event.target.closest('[data-mode]');if(!chip)return;
    state.answers.mode=state.answers.mode===chip.dataset.mode?'':chip.dataset.mode;
    document.querySelectorAll('[data-mode]').forEach(button=>button.setAttribute('aria-pressed',String(state.answers.mode===button.dataset.mode)));
  });
  $('#lab-back').addEventListener('click',()=>{if(state.step>0){state.step--;renderStep(true);}});
  $('#lab-form').addEventListener('submit',event=>{
    event.preventDefault();const error=engine.validate(state.answers,state.step);
    if(error){$('#lab-error').textContent=error;const first=$('#lab-step input');first?.focus({preventScroll:true});return;}
    if(state.step<6){state.step++;renderStep(true);$('.lab-wizard').scrollIntoView?.({block:'start',behavior:'smooth'});return;}
    generate();
  });
  function generate(){
    try {state.ideas=engine.recommend(state.answers);}catch(error){$('#lab-error').textContent=error.message;return;}
    state.favorites=[];$('#lab-workbench').hidden=true;$('#lab-intro').hidden=true;$('#lab-analysis').hidden=false;
    const branch=library.industries.find(item=>item.id===state.answers.industry);
    $('#analysis-text').textContent=`Analysiere ${branch.ideas.length} Konzepte für ${branch.label}. Personalisiere für ${engine.clean(state.answers.brand)||'dein Coaching'}.`;
    $('#lab-analysis').scrollIntoView?.({block:'center',behavior:'smooth'});
    window.setTimeout(()=>{$('#lab-analysis').hidden=true;renderResults();},1500);
  }
  function renderResults(){
    $('#lab-results').hidden=false;labRoot.classList.add('has-results');updateSticky();
    const brand=engine.clean(state.answers.brand),branch=library.industries.find(item=>item.id===state.answers.industry);
    $('#results-title').textContent=brand?`Sieben Ideen für ${brand}.`:'Sieben Ideen für dein Coaching.';
    $('#results-summary').textContent=`${branch.label} · ${engine.label('goal',state.answers.goal)} · ${engine.label('channel',state.answers.channel)}`;
    const roi=engine.roi(state.answers,state.ideas[0]),banner=$('#lab-roi');banner.replaceChildren();
    const text=create('div');text.append(create('h2','','Einmaliger Tool-Preis. In Relation zu deinem Angebot.'));
    const description=create('p');description.append('Die erste Empfehlung startet bei ',create('strong','',engine.euro(roi.price)),'. Dein gewähltes Coaching-Angebot liegt bei ',create('strong','',roi.offerLabel),'. Die Umsetzung erfolgt mit 24h Delivery ab vollständigem Briefing, Inhalten und Anzahlung.');text.append(description);
    const figure=create('div');figure.append(create('div','roi-number',new Intl.NumberFormat('de-DE',{maximumFractionDigits:1}).format(roi.percent)+' %'),create('span','roi-caption','des Vergleichswerts für einen Abschluss'));
    const disclaimer=create('p','roi-disclaimer',`Rechenbeispiel mit ${engine.euro(roi.offer)} als unterem Vergleichswert deiner Auswahl. Tool-Preis geteilt durch Angebotspreis. Das vergleicht Umsatzbeträge, nicht Gewinn. Kosten, Steuern, tatsächliche Abschlüsse und dein konkreter Projektumfang sind nicht berücksichtigt.`);banner.append(text,figure,disclaimer);
    const grid=$('#lab-results-grid');grid.replaceChildren();
    state.ideas.forEach((raw,index)=>{
      const idea=engine.personalize(raw,state.answers),format=library.formats[idea.format],card=create('article','idea-card');card.dataset.idea=idea.id;
      const top=create('div','idea-card-top');top.append(create('span','idea-format',format.icon+' '+format.label),create('span','idea-price','ab '+engine.euro(format.price)));
      card.append(top);if(index===0)card.append(create('span','idea-top-match','✦ Erste Empfehlung aus deinen Angaben'));
      const title=create('h2','',idea.title);title.id='idea-title-'+idea.id;card.setAttribute('aria-labelledby',title.id);card.append(title,create('h3','','Der Einstieg in 60 Sekunden'),create('p','',idea.interaction),create('h3','','Wofür es hilfreich ist'),create('p','',idea.benefit),create('p','idea-context',idea.context));
      const actions=create('div','idea-actions'),favorite=create('button','idea-favorite','Diese Idee favorisieren ⭐');favorite.type='button';favorite.dataset.favorite=idea.id;favorite.setAttribute('aria-pressed','false');favorite.setAttribute('aria-label',`Idee ${index+1} favorisieren`);
      const demo=create('a','idea-demo',`${format.package==='quiz'?'Quiz':format.package==='game'?'Game':'App'}-Beispiel ausprobieren ↗`);demo.href=format.demo;
      actions.append(favorite,demo);card.append(actions);grid.append(card);
    });
    updateFavorites();$('#results-title').focus({preventScroll:true});$('#lab-results').scrollIntoView?.({block:'start',behavior:'smooth'});
  }
  function updateFavorites(){
    const count=state.favorites.length;$('#favorite-status').textContent=`${count} von 3 favorisiert`;
    $('#sticky-status').textContent=count?`${count} ${count===1?'Idee':'Ideen'} für dein Gespräch ausgewählt.`:'Deine sieben Ideen sind bereit.';
    document.querySelectorAll('[data-favorite]').forEach(button=>{
      const selected=state.favorites.includes(button.dataset.favorite);button.setAttribute('aria-pressed',String(selected));button.setAttribute('aria-disabled',String(count===3&&!selected));button.textContent=selected?'Favorisiert ⭐ · Entfernen':'Diese Idee favorisieren ⭐';button.closest('.idea-card').classList.toggle('is-favorite',selected);
    });
    const href=engine.bookingUrl(state.answers,state.ideas,state.favorites);document.querySelectorAll('.lab-booking').forEach(link=>{link.href=href;});
  }
  $('#lab-results-grid').addEventListener('click',event=>{
    const button=event.target.closest('[data-favorite]');if(!button)return;const id=button.dataset.favorite;
    if(state.favorites.includes(id))state.favorites=state.favorites.filter(item=>item!==id);
    else if(state.favorites.length<3)state.favorites.push(id);
    else {$('#favorite-status').textContent='Du kannst bis zu drei Ideen wählen. Entferne zuerst einen Favoriten.';return;}
    updateFavorites();
  });
  $('#lab-edit').addEventListener('click',()=>{
    $('#lab-results').hidden=true;$('#lab-sticky').hidden=true;$('#lab-workbench').hidden=false;$('#lab-intro').hidden=false;labRoot.classList.remove('has-results');state.step=0;renderStep(true);$('.lab-wizard').scrollIntoView?.({block:'start',behavior:'smooth'});
  });
  const dialog=$('#lab-mail-dialog');
  document.querySelectorAll('.lab-mail-open').forEach(button=>button.addEventListener('click',()=>{if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');}));
  const closeDialog=()=>{if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');};
  $('.lab-dialog-close').addEventListener('click',closeDialog);
  dialog.addEventListener('click',event=>{if(event.target===dialog){const bounds=dialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)closeDialog();}});
  $('#lab-mail-form').addEventListener('submit',event=>{
    event.preventDefault();const email=$('#lab-email');if(!email.checkValidity()){email.reportValidity();return;}
    const body=engine.exportText(state.answers,state.ideas,state.favorites),href='mailto:'+encodeURIComponent(email.value.trim())+'?subject='+encodeURIComponent('Deine 7 Ideen aus dem yeeylo Ideen-Labor')+'&body='+encodeURIComponent(body)+($('#lab-mail-copy').checked?'&cc=jonas%40yeeylo-studio.website':'');
    const fallback=$('#lab-mail-fallback');fallback.href=href;fallback.hidden=false;fallback.click();
    $('#mail-feedback').textContent='Dein Mailprogramm wurde angefragt. Falls es nicht öffnet oder der Entwurf gekürzt wird, lade die vollständige Übersicht als Text herunter. Es wurde keine E-Mail automatisch versendet.';
  });
  $('#lab-download').addEventListener('click',()=>{
    const content=engine.exportText(state.answers,state.ideas,state.favorites),blob=new Blob(['\ufeff'+content],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),link=create('a');link.href=url;link.download='yeeylo-ideen-konzept.txt';document.body.append(link);link.click();link.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
    $('#mail-feedback').textContent='Deine vollständige Konzept-Übersicht wurde als Textdatei zum Download bereitgestellt.';
  });
  function updateSticky(){
    const bounds=labRoot.getBoundingClientRect();
    $('#lab-sticky').hidden=$('#lab-results').hidden||(embedded&&(bounds.bottom<=100||bounds.top>=window.innerHeight));
  }
  if(embedded){
    if('IntersectionObserver' in window)new IntersectionObserver(updateSticky,{threshold:0}).observe(labRoot);
    window.addEventListener('scroll',updateSticky,{passive:true});
    window.addEventListener('resize',updateSticky);
  }
  renderStep();
})();
