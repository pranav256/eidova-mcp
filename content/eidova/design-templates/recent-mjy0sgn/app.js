const line=document.getElementById('typed-line');
const input=document.getElementById('copy');
const toggle=document.getElementById('type-toggle');
const status=document.getElementById('type-status');
let timer=null,position=0,playing=true;
function stop(){if(timer)window.clearInterval(timer);timer=null;playing=false;toggle.textContent='Type this line';status.textContent='Typing paused'}
function start(){
  if(timer)window.clearInterval(timer);
  const words=input.value.trim()||'A sentence can take its time.';
  line.textContent='';position=0;playing=true;toggle.textContent='Pause typing';status.textContent='Typing on paper';
  timer=window.setInterval(()=>{line.textContent=words.slice(0,++position);if(position>=words.length){window.clearInterval(timer);timer=null;playing=false;toggle.textContent='Type again';status.textContent='Line complete'}},80);
}
toggle.addEventListener('click',()=>playing?stop():start());
input.addEventListener('input',()=>{if(timer)stop();line.textContent='';status.textContent='Ready to type your line'});
document.querySelectorAll('#demo-open,#demo-open-hero').forEach(button=>button.addEventListener('click',()=>document.getElementById('demo-dialog').showModal()));
document.getElementById('demo-form').addEventListener('submit',event=>{
  event.preventDefault();document.getElementById('demo-status').textContent='Your request is saved in this preview.';event.currentTarget.reset();
});
start();
