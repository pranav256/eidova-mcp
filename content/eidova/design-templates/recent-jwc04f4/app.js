const stage=document.getElementById('motion-stage');
const slider=document.getElementById('tempo');
const label=document.getElementById('tempo-label');
const toggle=document.getElementById('motion-toggle');
const values=['Very gentle','Gentle','Balanced','Quick','Very quick'];
const speeds=['1.4s','1.1s','0.8s','0.6s','0.4s'];
slider.addEventListener('input',()=>{
  const n=Number(slider.value);label.textContent=values[n-1];document.documentElement.style.setProperty('--fast',speeds[n-1]);
});
toggle.addEventListener('click',()=>{
  const active=stage.dataset.active==='true';stage.dataset.active=String(!active);
  stage.querySelectorAll('.cursor-cloud i,.hand').forEach(item=>item.style.animationPlayState=active?'paused':'running');
  toggle.setAttribute('aria-pressed',String(!active));toggle.textContent=active?'Resume motion':'Pause motion';
});
stage.addEventListener('pointermove',event=>{
  const rect=stage.getBoundingClientRect();const x=(event.clientX-rect.left)/rect.width-.5;const y=(event.clientY-rect.top)/rect.height-.5;
  stage.querySelectorAll('.cursor-cloud i').forEach((item,index)=>{const weight=(index%4+1)*3;item.style.translate=(x*weight)+'px '+(y*weight)+'px'});
});
