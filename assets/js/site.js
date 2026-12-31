const menu=document.querySelector('.menu-toggle');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));document.querySelector('.nav-links').classList.toggle('open',open);});
document.querySelectorAll('.nav-links a').forEach(link=>link.addEventListener('click',()=>{menu?.setAttribute('aria-expanded','false');document.querySelector('.nav-links').classList.remove('open');}));
document.querySelectorAll('.preview-answer').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.preview-answer').forEach(b=>b.classList.remove('selected'));button.classList.add('selected');document.querySelector('#preview-feedback').textContent='Gute Wahl. Im Live-Check wird daraus dein persönliches Ergebnis.';}));
document.querySelector('[data-booking]')?.addEventListener('click',()=>{document.querySelector('#booking-status').hidden=false;document.querySelector('#booking-status').focus();});
