const dialog=document.getElementById('project-dialog');
document.querySelectorAll('.project').forEach(project=>project.addEventListener('click',()=>{
 document.getElementById('dialog-title').textContent=project.dataset.title;
 document.getElementById('dialog-detail').textContent=project.dataset.detail;
 dialog.showModal();
}));
document.getElementById('dialog-done').addEventListener('click',()=>dialog.close());
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 const filter=button.dataset.filter;
 document.querySelectorAll('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
 document.querySelectorAll('.project').forEach(project=>{project.hidden=filter!=='all'&&project.dataset.kind!==filter});
}));
