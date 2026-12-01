document.documentElement.classList.add('css-ready');
const notice=document.createElement('div');notice.className='preview-toast';notice.setAttribute('role','status');notice.hidden=true;document.body.append(notice);let noticeTimer;
function showNotice(message){notice.textContent=message;notice.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>notice.hidden=true,3500);}
document.addEventListener('click',event=>{const link=event.target.closest('a[href]');if(!link)return;const href=link.getAttribute('href');if(href==='/'||href==='#top'){event.preventDefault();window.scrollTo({top:0,behavior:'smooth'});}else if(href.startsWith('/')||href.startsWith('mailto:')){event.preventDefault();showNotice('This is a local theme demo. Connect this action to your product.');}});
document.addEventListener('submit',event=>{event.preventDefault();showNotice('Demo only. Nothing was sent.');},true);
window.addEventListener('resize',()=>{document.dispatchEvent(new Event('pointerdown'));document.querySelectorAll('.t-gen').forEach(layer=>layer.remove());});

document.querySelectorAll('.faq-list .t-acc').forEach(acc=>{const head=acc.querySelector('.t-acc-head');if(!head)return;head.addEventListener('click',()=>{const open=acc.getAttribute('data-open')!=='true';acc.setAttribute('data-open',String(open));head.setAttribute('aria-expanded',String(open));});});
