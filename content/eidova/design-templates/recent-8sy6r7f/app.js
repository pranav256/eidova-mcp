const orbit=document.getElementById('orbit'),orb=document.getElementById('cursor-orb'),toggle=document.getElementById('motion'),dialog=document.getElementById('project');
orbit.addEventListener('pointermove',event=>{const r=orbit.getBoundingClientRect();orb.style.left=(event.clientX-r.left)+'px';orb.style.top=(event.clientY-r.top)+'px'});
toggle.addEventListener('click',()=>{const paused=orbit.classList.toggle('paused');toggle.setAttribute('aria-pressed',String(!paused));toggle.textContent=paused?'Resume motion':'Pause motion'});
document.querySelectorAll('[data-title]').forEach(card=>card.addEventListener('click',()=>{document.getElementById('project-title').textContent=card.dataset.title;document.getElementById('project-copy').textContent=card.dataset.copy;dialog.showModal()}));
