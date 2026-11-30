const scene=document.getElementById('scene');
const name=document.getElementById('scene-name');
const index=document.getElementById('scene-index');
const state=document.getElementById('scene-state');
const destinations={bedroom:['01 / 04','The quiet room'],neon:['02 / 04','After-hours arcade'],temple:['03 / 04','The mountain shrine'],palace:['04 / 04','The winter salon']};
document.querySelectorAll('[data-world]').forEach(button=>button.addEventListener('click',()=>{
  const world=button.dataset.world;
  scene.dataset.world=world;
  document.querySelectorAll('[data-world]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  index.textContent=destinations[world][0]; name.textContent=destinations[world][1]; state.textContent='World selected';
}));
document.getElementById('jump').addEventListener('click',()=>{
  scene.classList.remove('warping'); void scene.offsetWidth; scene.classList.add('warping'); state.textContent='Crossing the threshold';
  window.setTimeout(()=>{scene.classList.remove('warping');state.textContent='Stable'},900);
});
document.getElementById('scene-reset').addEventListener('click',()=>{
  document.querySelector('[data-world="bedroom"]').click(); state.textContent='Scene reset';
});
