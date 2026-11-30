const cards=[...document.querySelectorAll('.release-card')];
const name=document.querySelector('#flight-name');
const count=document.querySelector('#flight-count');
const progress=document.querySelector('#progress');
let active=0;
const names=['The launchpad','The platform','Checkout','Discovery','What’s next'];
function selectRelease(index){active=(index+cards.length)%cards.length;cards.forEach((card,i)=>{card.classList.toggle('is-active',i===active);card.setAttribute('aria-pressed',String(i===active));card.style.setProperty('--depth',String((i-active+cards.length)%cards.length))});name.textContent=names[active];count.innerHTML=`0${active+1} <i>/ 05</i>`;progress.style.width=`${(active+1)/cards.length*100}%`}
document.querySelector('#previous').addEventListener('click',()=>selectRelease(active-1));
document.querySelector('#next').addEventListener('click',()=>selectRelease(active+1));
cards.forEach((card,index)=>{card.addEventListener('click',()=>selectRelease(index));card.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();selectRelease(index)}})});
document.addEventListener('keydown',event=>{if(event.key==='ArrowDown'||event.key==='ArrowRight'){event.preventDefault();selectRelease(active+1)}if(event.key==='ArrowUp'||event.key==='ArrowLeft'){event.preventDefault();selectRelease(active-1)}});
let wheelLock=false;document.querySelector('.runway').addEventListener('wheel',event=>{if(Math.abs(event.deltaY)<12||wheelLock)return;wheelLock=true;selectRelease(active+(event.deltaY>0?1:-1));setTimeout(()=>wheelLock=false,500)},{passive:true});
document.querySelector('#begin').addEventListener('click',()=>{document.querySelector('.tunnel').scrollIntoView({behavior:'smooth',block:'center'});selectRelease(1)});
document.querySelector('#return').addEventListener('click',()=>{window.scrollTo({top:0,behavior:'smooth'});selectRelease(0)});
const guide=document.querySelector('#guide');document.querySelector('#help').addEventListener('click',()=>guide.showModal());guide.querySelector('.close').addEventListener('click',()=>guide.close());
selectRelease(0);
