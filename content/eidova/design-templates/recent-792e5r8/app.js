const menuButton=document.querySelector('.issue-button');
const issueMenu=document.querySelector('#issue-menu');
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));issueMenu.hidden=!open});
issueMenu.addEventListener('click',event=>{if(event.target.closest('a')){menuButton.setAttribute('aria-expanded','false');issueMenu.hidden=true}});
const dialog=document.querySelector('#story-dialog');
for(const button of document.querySelectorAll('[data-story]'))button.addEventListener('click',()=>{dialog.querySelector('h2').textContent=button.dataset.story;dialog.showModal()});
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
