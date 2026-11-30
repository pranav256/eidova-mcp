const stars=document.getElementById('stars');
for(let i=0;i<48;i++){
 const star=document.createElement('i');star.style.left=(Math.random()*100)+'%';star.style.top=(Math.random()*100)+'%';
 star.style.opacity=(.25+Math.random()*.75).toFixed(2);star.style.transform='scale('+(0.5+Math.random()*1.8).toFixed(2)+')';stars.append(star);
}
document.getElementById('prompt-form').addEventListener('submit',event=>{
 event.preventDefault();const prompt=document.getElementById('prompt').value.trim();
 if(!prompt){document.getElementById('prompt').focus();document.getElementById('prompt-status').textContent='Add a prompt to see the local preview.';return}
 document.getElementById('result-title').textContent='A direction for your idea.';
 document.getElementById('result-copy').textContent='“'+prompt+'” — this is a local concept preview, not a generated image or AI response.';
 document.getElementById('result').hidden=false;document.getElementById('prompt-status').textContent='Local preview ready; no prompt was sent to a model.';
 document.getElementById('result').scrollIntoView({behavior:'smooth',block:'center'});
});
document.querySelectorAll('[data-prompt]').forEach(button=>button.addEventListener('click',()=>{document.getElementById('prompt').value=button.dataset.prompt;document.getElementById('prompt').focus();document.getElementById('prompt-status').textContent='Example loaded. Edit or preview it locally.'}));
document.getElementById('add-open').addEventListener('click',()=>document.getElementById('prompt-dialog').showModal());
document.querySelectorAll('[data-suggest]').forEach(button=>button.addEventListener('click',()=>{document.getElementById('prompt').value=button.dataset.suggest;document.getElementById('prompt-dialog').close();document.getElementById('prompt').focus()}));
document.getElementById('edit-prompt').addEventListener('click',()=>{document.getElementById('prompt').focus();window.scrollTo({top:0,behavior:'smooth'})});
document.getElementById('prompt').addEventListener('input',event=>{document.getElementById('prompt-status').textContent=event.target.value.length+' / 240 characters'});
