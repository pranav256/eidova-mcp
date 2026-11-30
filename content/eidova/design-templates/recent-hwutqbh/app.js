const stage=document.querySelector('.stage');
stage.onpointermove=event=>{
  const bounds=stage.getBoundingClientRect();
  const x=event.clientX-bounds.left,y=event.clientY-bounds.top;
  const centerX=bounds.width/2,centerY=bounds.height/2;
  stage.querySelectorAll('.beam').forEach((beam,index)=>{
    const startX=centerX+(index?30:-30),startY=centerY+25;
    const dx=x-startX,dy=y-startY;
    beam.style.width=Math.hypot(dx,dy)+'px';
    beam.style.transform='rotate('+Math.atan2(dy,dx)+'rad)';
  });
};
document.querySelector('#switch').onclick=event=>{
  const enabled=event.currentTarget.getAttribute('aria-pressed')!=='true';
  event.currentTarget.setAttribute('aria-pressed',String(enabled));
  event.currentTarget.textContent=enabled?'Lasers on':'Lasers off';
  stage.classList.toggle('off',!enabled);
  stage.querySelectorAll('.beam').forEach(beam=>beam.style.opacity=enabled?'.9':'0');
  document.querySelector('.sr').textContent=enabled?'Lasers enabled':'Lasers disabled';
};
document.querySelector('#back').onclick=event=>{
  event.preventDefault();
  if(history.length>1)history.back();
  else document.querySelector('.sr').textContent='No previous page in this preview.';
};
