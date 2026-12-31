/* Pure recommendation and export functions, shared by the UI and functional tests. */
(() => {
  const library = window.YEEYLO_IDEAS;
  const options = {
    content: [
      {id:'pdf',label:'📄 Ich habe schon ein E-Book / PDF-Guide',short:'E-Book / PDF-Guide'},
      {id:'audio',label:'🎧 Ich habe schon Podcasts / Audios / Sprachnachrichten',short:'Podcasts / Audios'},
      {id:'video',label:'🎥 Ich habe schon ein Webinar / Video-Kurs',short:'Webinar / Video-Kurs'},
      {id:'social',label:'📱 Ich mache bisher nur Social Media / 1:1 DMs / Website',short:'Social Media / DMs / Website'}
    ],
    goal: [
      {id:'leads',label:'🧲 Kalte Leads in kaufbereite Erstgespräche verwandeln',short:'Neue Erstgespräche'},
      {id:'qualify',label:'🎯 Leads vor dem Sales-Call vorqualifizieren',description:'Budget, Ausgangslage und Anliegen vor dem Gespräch kennen.',short:'Leads vorqualifizieren'},
      {id:'clients',label:'📱 Bestehende High-Ticket-Klienten begleiten',description:'Inhalte zugänglich machen und wiederkehrende Supportfragen auffangen.',short:'Klienten begleiten'},
      {id:'share',label:'🎮 Ein Game oder Erlebnis schaffen, das gerne geteilt wird',short:'Teilbares Erlebnis'}
    ],
    format: [
      {id:'quiz',label:'📊 Interaktiver Rechner / Potenzial- & Schmerz-Check',description:'Quiz- & Potenzial-Funnels ab 890 €',short:'Quiz-Funnel'},
      {id:'game',label:'🎲 Gamifiziertes Reflexions- oder Paar-/Team-Game',description:'Brand- & Paar-Games ab 1.190 €',short:'Reflexions-Game'},
      {id:'app',label:'🎧 Eigene Klienten-Web-App',description:'Audio, Lese-Hub oder Tracker ab 1.390 €',short:'Eigene Web-App'},
      {id:'auto',label:'🤖 Lass das Ideen-Labor entscheiden',description:'Eine passende Mischung für deine Branche.',short:'Passende Mischung'}
    ],
    channel: [
      {id:'social',label:'📲 Instagram / TikTok Bio & Story-Links',description:'Direkt am Smartphone ausprobieren.',short:'Instagram / TikTok'},
      {id:'website',label:'🌐 Direkt auf meiner Website / Funnel-Seite',short:'Website / Funnel'},
      {id:'members',label:'🤝 Exklusiv im Mitgliederbereich für Klienten',short:'Mitgliederbereich'},
      {id:'newsletter',label:'📧 Im Newsletter & als Follow-up vor dem Call',short:'Newsletter / Follow-up'}
    ],
    price: [
      {id:'5000',label:'ab 5.000 €',value:5000},
      {id:'8000',label:'8.000 € bis 12.000 €',value:8000},
      {id:'12000',label:'12.000 € bis 20.000 €',value:12000},
      {id:'25000',label:'Über 25.000 €',value:25000}
    ],
    mode: [
      {id:'reading',label:'Zum interaktiven Lesen & Durchklicken'},
      {id:'audio',label:'Zum Unterwegs-Zuhören (Audio-App)'},
      {id:'app',label:'Zum täglichen Umsetzen & Tracken'}
    ]
  };
  const euro = value => new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(value);
  const label = (field,id) => options[field]?.find(option=>option.id===id)?.short || options[field]?.find(option=>option.id===id)?.label || '';
  const clean = (value,length=60) => String(value||'').replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,length);
  const words = value => clean(value).toLocaleLowerCase('de').split(/[^\p{L}\p{N}]+/u).filter(word=>word.length>2);
  function validate(answers,step) {
    if(step===0) return library.industries.some(branch=>branch.id===answers.industry) ? '' : 'Wähle zuerst deine Coaching-Branche.';
    const field = ['industry','content','goal','format','channel','price','brand'][step];
    if(step===6) return String(answers.brand||'').length<=60 ? '' : 'Verwende bitte höchstens 60 Zeichen für deine Marke.';
    if(!options[field]?.some(option=>option.id===answers[field])) return 'Wähle eine Option, damit wir deine Ideen passend zusammenstellen können.';
    if(step===1 && answers.content!=='social') {
      const count=clean(answers.topic).split(/\s+/).filter(Boolean).length;
      if(count<1||count>3) return 'Beschreibe dein Thema bitte mit 1 bis 3 Schlagworten.';
    }
    return '';
  }
  function scoreIdea(idea,answers) {
    const format=library.formats[idea.format];
    let score=0;
    if(format.package===answers.format) score+=80;
    if(format.goals.includes(answers.goal)) score+=24;
    if(format.content.includes(answers.content)) score+=18;
    if(format.channels.includes(answers.channel)) score+=9;
    if(answers.content!=='social'&&answers.mode===idea.format) score+=20;
    const searchable=(idea.title+' '+idea.interaction+' '+idea.benefit).toLocaleLowerCase('de');
    const terms=answers.content==='social'?[]:words(answers.topic);
    score+=Math.min(18,terms.filter(word=>searchable.includes(word)).length*6);
    return score;
  }
  function recommend(answers) {
    for(let step=0;step<7;step++){const error=validate(answers,step);if(error)throw new Error(error);}
    const branch=library.industries.find(item=>item.id===answers.industry);
    const ranked=branch.ideas.map((idea,index)=>({...idea,score:scoreIdea(idea,answers),index}));
    const selected=[],counts={};
    while(selected.length<7){
      const candidates=ranked.filter(idea=>!selected.some(item=>item.id===idea.id));
      candidates.sort((a,b)=>{
        const penalty=idea=>answers.format==='auto'?(counts[idea.format]||0)*14:0;
        return (b.score-penalty(b))-(a.score-penalty(a))||a.index-b.index;
      });
      const next=candidates[0];selected.push(next);counts[next.format]=(counts[next.format]||0)+1;
    }
    return selected;
  }
  function personalize(idea,answers) {
    const brand=clean(answers.brand);
    const topic=answers.content==='social'?'':clean(answers.topic);
    let context='';
    if(answers.content==='pdf') context=`Dein E-Book${topic?' zu „'+topic+'“':''} liefert die Inhalte. Passende Kapitel und Reflexionsfragen lassen sich in diesen Ablauf integrieren.`;
    if(answers.content==='audio') context=`Deine Audioinhalte${topic?' zu „'+topic+'“':''} können diesen Ablauf mit ausgewählten Hörimpulsen ergänzen.`;
    if(answers.content==='video') context=`Dein Video-Kurs${topic?' zu „'+topic+'“':''} wird durch passende Ausschnitte und eigene Umsetzungsaufgaben in diesem Tool nutzbar.`;
    if(idea.format==='reading'&&answers.content==='pdf') context=`Aus deinem E-Book${topic?' zu „'+topic+'“':''} wird ein interaktiver Lese- und Übungsablauf mit Fortschrittsanzeige.`;
    if(idea.format==='audio'&&answers.content==='audio') context=`Deine ${topic?'„'+topic+'“-':''}Audioinhalte werden als kuratierte Hörbibliothek mit eigenen Themenpfaden zugänglich.`;
    if(answers.content==='social') context='Deine bestehenden Posts und wiederkehrenden Fragen aus DMs liefern die ersten Inhalte. Im Ideen-Check legen wir den genauen Ablauf fest.';
    return {...idea,title:`${brand?brand+' · ':''}${idea.title}${topic?' für „'+topic+'“':''}`,context};
  }
  function roi(answers,idea) {
    const price=library.formats[idea.format].price;
    const offer=options.price.find(item=>item.id===answers.price);
    return {price,offer:offer.value,offerLabel:offer.label,percent:Math.round(price/offer.value*1000)/10};
  }
  function bookingSummary(answers,ideas,favorites) {
    const branch=library.industries.find(item=>item.id===answers.industry);
    const selected=ideas.filter(idea=>favorites.includes(idea.id));
    const lines=['yeeylo Ideen-Labor',`Branche: ${branch.label}`,`Status quo: ${label('content',answers.content)}`];
    if(answers.content!=='social')lines.push(`Content-Thema: ${clean(answers.topic)}`,`Nutzung: ${label('mode',answers.mode)||'Noch offen'}`);
    lines.push(`Ziel: ${label('goal',answers.goal)}`,`Format: ${label('format',answers.format)}`,`Einsatzort: ${label('channel',answers.channel)}`,`Coaching-Angebot: ${label('price',answers.price)}`,`Marke: ${clean(answers.brand)||'Noch offen'}`,'Favoriten:');
    lines.push(...(selected.length?selected:[ideas[0]]).map(idea=>`${idea.title} (ab ${euro(library.formats[idea.format].price)})`));
    if(!selected.length) lines.push('Noch keine persönliche Auswahl. Die erste Empfehlung dient als Gesprächseinstieg.');
    return lines.join('\n');
  }
  function bookingUrl(answers,ideas,favorites) {
    const url=new URL('https://cal.com/jonas-yeeylo-studio/15min');
    url.searchParams.set('notes',bookingSummary(answers,ideas,favorites));
    url.searchParams.set('utm_source','yeeylo-studio');url.searchParams.set('utm_medium','ideen-labor');url.searchParams.set('utm_campaign','konzept-check');
    return url.href;
  }
  function exportText(answers,ideas,favorites) {
    return [bookingSummary(answers,ideas,favorites),'','DEINE 7 KONZEPTIDEEN','',...ideas.flatMap((raw,index)=>{
      const idea=personalize(raw,answers),format=library.formats[idea.format];
      return [`${index+1}. ${idea.title}`,`${format.label} · ab ${euro(format.price)} einmalig`,idea.interaction,`Wofür es hilfreich ist: ${idea.benefit}`,idea.context,`Demo: https://www.yeeylo-studio.website/${format.demo}`,''];
    }),'Preise sind Einstiegspreise. Den konkreten Umfang stimmen wir vor dem verbindlichen Angebot ab.','24h Delivery ab vollständigem Briefing, Inhalten und 50 % Anzahlung.','Der Vergleich zum Coaching-Preis ist ein Umsatzvergleich, keine Gewinn- oder Erfolgsgarantie.','Deine Idee besprechen: '+bookingUrl(answers,ideas,favorites),'Kontakt: jonas@yeeylo-studio.website'].join('\n');
  }
  window.YEEYLO_LAB=Object.freeze({options,euro,label,clean,validate,scoreIdea,recommend,personalize,roi,bookingSummary,bookingUrl,exportText});
})();
