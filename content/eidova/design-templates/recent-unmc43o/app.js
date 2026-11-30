const spray=document.getElementById('pixel-spray');
for(let i=0;i<96;i++){
 const tile=document.createElement('i');const size=6+Math.random()*15;
 tile.style.left=(22+Math.random()*56)+'%';tile.style.top=(18+Math.random()*72)+'%';
 tile.style.width=size+'px';tile.style.height=size+'px';tile.style.setProperty('--dx',((Math.random()-.5)*240)+'px');
 tile.style.setProperty('--dy',((Math.random()-.5)*180)+'px');tile.style.setProperty('--rot',((Math.random()-.5)*100)+'deg');spray.append(tile);
}
const dissolve=document.getElementById('dissolve');
dissolve.addEventListener('click',()=>{
 const active=spray.classList.toggle('active');dissolve.setAttribute('aria-pressed',String(active));
 dissolve.firstChild.textContent=active?'Reset the pixels ':'Watch the pixel dissolve ';
});
document.getElementById('contact-open').addEventListener('click',()=>document.getElementById('contact-dialog').showModal());
document.getElementById('contact-form').addEventListener('submit',event=>{
 event.preventDefault();document.getElementById('form-status').textContent='Your project note is saved in this preview.';event.currentTarget.reset();
});
