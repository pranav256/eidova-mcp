const badge=document.getElementById('badge');
let dragging=false,startX=0,startY=0,originX=0,originY=0,x=0,y=0;
function paint(){badge.style.setProperty('--x',x+'px');badge.style.setProperty('--y',y+'px');badge.style.setProperty('--r',Math.max(-13,Math.min(13,x*.035))+'deg')}
badge.addEventListener('pointerdown',event=>{
 if(event.button!==0)return;dragging=true;startX=event.clientX;startY=event.clientY;originX=x;originY=y;badge.setPointerCapture(event.pointerId);
});
badge.addEventListener('pointermove',event=>{
 if(!dragging)return;x=Math.max(-120,Math.min(120,originX+event.clientX-startX));y=Math.max(-70,Math.min(90,originY+event.clientY-startY));paint();
});
function release(){if(!dragging)return;dragging=false;badge.style.transition='transform 850ms cubic-bezier(.18,.8,.2,1),box-shadow .25s';window.setTimeout(()=>{x=0;y=0;paint();window.setTimeout(()=>badge.style.transition='',900)},80)}
badge.addEventListener('pointerup',release);badge.addEventListener('pointercancel',release);
badge.addEventListener('keydown',event=>{
 const step=event.shiftKey?28:12;
 if(event.key==='ArrowLeft')x=Math.max(-120,x-step);
 else if(event.key==='ArrowRight')x=Math.min(120,x+step);
 else if(event.key==='ArrowUp')y=Math.max(-70,y-step);
 else if(event.key==='ArrowDown')y=Math.min(90,y+step);
 else return;
 event.preventDefault();paint();
});
badge.addEventListener('click',()=>badge.setAttribute('aria-pressed',String(badge.getAttribute('aria-pressed')!=='true')));
document.getElementById('more').addEventListener('click',()=>document.getElementById('about-dialog').showModal());
