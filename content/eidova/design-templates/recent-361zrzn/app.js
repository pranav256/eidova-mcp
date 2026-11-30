const profiles={
 corporate:[['Benjamin Scott','SALES · FLOOR 8','Northstar / Corporate'],['Mina Carter','DESIGN · FLOOR 4','Northstar / Corporate']],
 multifamily:[['Jordan Lee','RESIDENT · SUITE 402','Juniper / Residents'],['Taylor James','RESIDENT · SUITE 118','Juniper / Residents']],
 hospitality:[['Avery Morgan','GUEST · ROOM 208','Northstar / Hospitality'],['Riley Chen','GUEST · ROOM 516','Northstar / Hospitality']]
};
let activeType='corporate',index=0;
const card=document.getElementById('id-card');
function render(){
 const [person,role,org]=profiles[activeType][index];
 document.getElementById('card-name').textContent=person;document.getElementById('card-role').textContent=role;
 document.getElementById('card-org').textContent=org;document.getElementById('portrait-letter').textContent=person.charAt(0);
 document.getElementById('panel-caption').textContent=person+' · '+(index+1)+' of '+profiles[activeType].length;
 card.classList.remove('is-flipped');card.setAttribute('aria-pressed','false');
}
document.querySelectorAll('[data-type]').forEach(tab=>tab.addEventListener('click',()=>{
 activeType=tab.dataset.type;index=0;
 document.querySelectorAll('[role=tab]').forEach(item=>{const selected=item===tab;item.setAttribute('aria-selected',String(selected));item.tabIndex=selected?0:-1});
 document.getElementById('credential-panel').setAttribute('aria-labelledby',tab.id);render();
}));
document.getElementById('previous').addEventListener('click',()=>{index=(index+profiles[activeType].length-1)%profiles[activeType].length;render()});
document.getElementById('next').addEventListener('click',()=>{index=(index+1)%profiles[activeType].length;render()});
function flipCard(){const flipped=card.classList.toggle('is-flipped');card.setAttribute('aria-pressed',String(flipped))}
card.addEventListener('click',flipCard);
card.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();flipCard()}});
document.querySelectorAll('[role=tab]').forEach(tab=>tab.addEventListener('keydown',event=>{
 const tabs=[...document.querySelectorAll('[role=tab]')];const step=event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0;
 if(step){event.preventDefault();tabs[(tabs.indexOf(tab)+step+tabs.length)%tabs.length].focus()}
}));
render();
