const infoDialog=document.querySelector('#site-dialog');
for(const link of document.querySelectorAll('[data-dialog]'))link.addEventListener('click',event=>{event.preventDefault();infoDialog.querySelector('h2').textContent=link.dataset.dialog;infoDialog.showModal()});
infoDialog.querySelector('.close').addEventListener('click',()=>infoDialog.close());
const newsletter=document.querySelector('#newsletter');
document.querySelector('.newsletter-open').addEventListener('click',()=>newsletter.showModal());
newsletter.querySelector('.close').addEventListener('click',()=>newsletter.close());
document.querySelector('#signup-form').addEventListener('submit',event=>{event.preventDefault();const email=new FormData(event.currentTarget).get('email');newsletter.querySelector('.form-note').textContent=`You’re on the list, ${email}. See you out there.`;event.currentTarget.reset()});
