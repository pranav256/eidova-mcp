const projects = [
  {
    "title": "Tidal Signal",
    "category": "Identity & Motion",
    "file": "object-study-01.svg",
    "kind": "monitor",
    "description": "A self-directed visual study in rhythm, shape and a clear point of view."
  },
  {
    "title": "Small Joy",
    "category": "Icon & Object",
    "file": "object-study-02.svg",
    "kind": "sticker",
    "description": "An original object illustration built from simple volumes and bright color."
  },
  {
    "title": "Ridge Club",
    "category": "Illustration",
    "file": "object-study-03.svg",
    "kind": "sticker",
    "description": "A playful graphic study made for this collection."
  },
  {
    "title": "Make Something",
    "category": "Lettering",
    "file": "object-study-04.svg",
    "kind": "sticker",
    "description": "A self-directed visual study in rhythm, shape and a clear point of view."
  },
  {
    "title": "Paper Stack",
    "category": "Identity & Motion",
    "file": "object-study-05.svg",
    "kind": "sticker",
    "description": "An original object illustration built from simple volumes and bright color."
  },
  {
    "title": "Contour Field",
    "category": "Icon & Object",
    "file": "object-study-06.svg",
    "kind": "poster",
    "description": "A playful graphic study made for this collection."
  },
  {
    "title": "Into the Blue",
    "category": "Illustration",
    "file": "object-study-07.svg",
    "kind": "poster",
    "description": "A self-directed visual study in rhythm, shape and a clear point of view."
  },
  {
    "title": "Object Garden",
    "category": "Lettering",
    "file": "object-study-08.svg",
    "kind": "poster",
    "description": "An original object illustration built from simple volumes and bright color."
  },
  {
    "title": "Inner Form",
    "category": "Identity & Motion",
    "file": "object-study-09.svg",
    "kind": "poster",
    "description": "A playful graphic study made for this collection."
  },
  {
    "title": "Pocket Signal",
    "category": "Icon & Object",
    "file": "object-study-10.svg",
    "kind": "monitor",
    "description": "A self-directed visual study in rhythm, shape and a clear point of view."
  },
  {
    "title": "Building Blocks",
    "category": "Illustration",
    "file": "object-study-11.svg",
    "kind": "monitor",
    "description": "An original object illustration built from simple volumes and bright color."
  },
  {
    "title": "After Hours",
    "category": "Lettering",
    "file": "object-study-12.svg",
    "kind": "sticker",
    "description": "A playful graphic study made for this collection."
  },
  {
    "title": "Signal Weave",
    "category": "Identity & Motion",
    "file": "object-study-13.svg",
    "kind": "poster",
    "description": "A self-directed visual study in rhythm, shape and a clear point of view."
  },
  {
    "title": "Wander Club",
    "category": "Icon & Object",
    "file": "object-study-14.svg",
    "kind": "sticker",
    "description": "An original object illustration built from simple volumes and bright color."
  },
  {
    "title": "Stay Curious",
    "category": "Illustration",
    "file": "object-study-15.svg",
    "kind": "sticker",
    "description": "A playful graphic study made for this collection."
  },
  {
    "title": "Next Chapter",
    "category": "Lettering",
    "file": "object-study-16.svg",
    "kind": "sticker",
    "description": "A self-directed visual study in rhythm, shape and a clear point of view."
  },
  {
    "title": "Pocket Arcade",
    "category": "Identity & Motion",
    "file": "object-study-17.svg",
    "kind": "icon-tile",
    "description": "An original object illustration built from simple volumes and bright color."
  },
  {
    "title": "Daybreak",
    "category": "Icon & Object",
    "file": "object-study-18.svg",
    "kind": "sticker",
    "description": "A playful graphic study made for this collection."
  },
  {
    "title": "Drawing Machine",
    "category": "Illustration",
    "file": "object-study-19.svg",
    "kind": "sticker",
    "description": "A self-directed visual study in rhythm, shape and a clear point of view."
  },
  {
    "title": "Ripple Study",
    "category": "Lettering",
    "file": "object-study-20.svg",
    "kind": "sticker",
    "description": "An original object illustration built from simple volumes and bright color."
  },
  {
    "title": "Bright Spark",
    "category": "Identity & Motion",
    "file": "object-study-21.svg",
    "kind": "sticker",
    "description": "A playful graphic study made for this collection."
  }
];
const roles = ['Motion designer','Icon crafter','Product designer','Procedural tinkerer','Illustrator','Brand architect','Merch maker','3D generalist'];
const layouts = [
  [[18,22,180,-10],[41,24,165,5],[73,22,178,8],[20,61,185,-8],[47,61,175,6],[75,62,170,-7],[48,92,150,2]],
  [[18,24,155,8],[42,27,172,-5],[75,24,172,7],[19,62,190,-6],[43,63,175,2],[68,61,172,-7],[83,91,142,3]],
  [[20,25,172,-8],[48,22,180,6],[78,27,180,-6],[18,66,170,7],[49,66,200,-5],[80,65,166,8],[47,95,130,-7]]
];
const mobileLayouts = [[28,18,110],[72,19,115],[71,46,110],[24,60,115],[72,76,112],[27,94,105],[76,100,100]];
const stage = document.querySelector('#stage');
const projectDialog = document.querySelector('#project-dialog');
let page = 0;
let roleIndex = 0;
let selected = 0;
let lastWheel = 0;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function render() {
  stage.replaceChildren();
  const entries = projects.slice(page * 7, page * 7 + 7);
  entries.forEach((project,index) => {
    const [x,y,size,rotation] = layouts[page][index];
    const mobile = innerWidth < 700;
    const position = mobile ? mobileLayouts[index] : [x,y,size];
    const button = document.createElement('button');
    button.type='button'; button.className=`object ${project.kind}`; button.setAttribute('aria-label',`View ${project.title}`);
    button.style.setProperty('--x',`${position[0]}%`); button.style.setProperty('--y',`${position[1]}%`); button.style.setProperty('--size',`${size}px`); button.style.setProperty('--mobile-size',`${mobileLayouts[index][2]}px`); button.style.setProperty('--rotate',`${rotation}deg`); button.style.setProperty('--duration',`${5 + index*.7}s`); button.style.setProperty('--delay',`${-index*.8}s`);
    const image=document.createElement('img');image.src=`assets/${project.file}`;image.alt='';button.append(image);
    if(project.kind==='monitor'){const scanlines=document.createElement('span');scanlines.className='scanlines';button.append(scanlines);}
    const caption=document.createElement('span');caption.className='object-caption';caption.textContent=project.title;button.append(caption);
    button.addEventListener('click',()=>openProject(page*7+index));stage.append(button);
  });
  document.querySelector('#page-label').textContent=`0${page+1} / 03`;
}

function changePage(direction) { page=(page+direction+3)%3; render(); }
function updateRole() { const text=document.querySelector('#role');text.classList.add('changing');setTimeout(()=>{roleIndex=(roleIndex+1)%roles.length;text.textContent=roles[roleIndex];text.classList.remove('changing');},reducedMotion?0:350); }
function openProject(index) {
  selected=(index+projects.length)%projects.length;
  const project=projects[selected];
  const image=document.createElement('img');image.src=`assets/${project.file}`;image.alt=project.title;document.querySelector('#project-image').replaceChildren(image);
  document.querySelector('#project-category').textContent=project.category;document.querySelector('#project-title').textContent=project.title;document.querySelector('#project-description').textContent=project.description;document.querySelector('#project-index').textContent=`${String(selected+1).padStart(2,'0')} / ${projects.length}`;
  if(!projectDialog.open)projectDialog.showModal();
}
document.querySelector('#previous').addEventListener('click',()=>changePage(-1));document.querySelector('#next').addEventListener('click',()=>changePage(1));
document.querySelector('#replay').addEventListener('click',()=>{page=0;roleIndex=-1;updateRole();render();});
document.querySelector('#project-prev').addEventListener('click',()=>openProject(selected-1));document.querySelector('#project-next').addEventListener('click',()=>openProject(selected+1));document.querySelector('#close-project').addEventListener('click',()=>projectDialog.close());
document.querySelector('#about-open').addEventListener('click',()=>document.querySelector('#about-dialog').showModal());document.querySelector('#close-about').addEventListener('click',()=>document.querySelector('#about-dialog').close());
addEventListener('keydown',event=>{if(event.key==='ArrowRight')projectDialog.open?openProject(selected+1):changePage(1);if(event.key==='ArrowLeft')projectDialog.open?openProject(selected-1):changePage(-1);});
addEventListener('wheel',event=>{if(projectDialog.open||document.querySelector('#about-dialog').open)return;if(Math.abs(event.deltaY)>12&&performance.now()-lastWheel>800){changePage(Math.sign(event.deltaY));lastWheel=performance.now();}}, {passive:true});
stage.addEventListener('pointermove',event=>{if(reducedMotion)return;stage.style.setProperty('--px',`${(event.clientX/innerWidth-.5)*-11}px`);stage.style.setProperty('--py',`${(event.clientY/innerHeight-.5)*-9}px`);});
addEventListener('resize',render);if(!reducedMotion)setInterval(updateRole,3600);render();
