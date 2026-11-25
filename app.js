(() => {
'use strict';
const $=(s,c=document)=>c.querySelector(s);
const $$=(s,c=document)=>[...c.querySelectorAll(s)];
const projects=window.PORTFOLIO_PROJECTS||[];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let paused=false;
const turbinePreview=$('.turbine-preview');
let previewVisible=false;
function updateTurbinePreview(){
 if(previewVisible && !paused && !reduced && !document.hidden && !document.querySelector('dialog[open]')){
  turbinePreview.playbackRate=2;
  turbinePreview.play().catch(()=>{});
 }else turbinePreview.pause();
}
new IntersectionObserver(([entry])=>{
 previewVisible=entry.isIntersecting;
 updateTurbinePreview();
}).observe(turbinePreview);
document.querySelectorAll('dialog').forEach(dialog=>new MutationObserver(updateTurbinePreview).observe(dialog,{attributes:true,attributeFilter:['open']}));
document.addEventListener('visibilitychange',updateTurbinePreview);
window.addEventListener('ambient-motion-change',updateTurbinePreview);
if('IntersectionObserver' in window&&!reduced){
 document.body.classList.add('motion-ready');
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.06,rootMargin:'0px 0px 25px 0px'});
 $$('.reveal').forEach(el=>observer.observe(el));
}
const hero=$('.hero'),nameBlock=$('.hero-name-block'),role=$('.hero-role'),photo=$('.hero-photo');
const clamp=v=>Math.max(0,Math.min(1,v));
let ticking=false;
function scrollFrame(){
 const span=hero.offsetHeight-innerHeight;
 const p=clamp(-hero.getBoundingClientRect().top/Math.max(1,span));
 if(!reduced){
  const nameExit=clamp((p-.09)/.31),roleEnter=clamp((p-.32)/.3);
  nameBlock.style.opacity=1-nameExit;
  nameBlock.style.transform='translateY(calc(-50% - '+(nameExit*140)+'px)) scale('+(1-nameExit*.12)+')';
  role.style.opacity=roleEnter;
  role.style.transform='translateY(calc(-50% + '+((1-roleEnter)*100)+'px))';
  role.style.pointerEvents=roleEnter>.8?'auto':'none';
  role.inert=roleEnter<.8;
  photo.style.transform='scale('+(1.07+p*.12)+') translateY('+(p*3)+'%)';
 }
 const total=document.documentElement.scrollHeight-innerHeight;
 $('.reading-progress').style.transform='scaleX('+(total>0?scrollY/total:0)+')';
 ticking=false;
}
addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(scrollFrame);ticking=true}},{passive:true});
addEventListener('resize',scrollFrame);
scrollFrame();
$$('.motion-toggle,[data-ambient-toggle]').forEach(button=>button.addEventListener('click',()=>{paused=!paused;$$('.motion-toggle,[data-ambient-toggle]').forEach(control=>{control.setAttribute('aria-pressed',String(paused));control.textContent=(paused?'Resume':'Pause')+(control.classList.contains('footer-motion')?' animation':' ambient animation')});document.body.classList.toggle('motion-paused',paused);drawGrid();dispatchEvent(new CustomEvent('ambient-motion-change',{detail:{paused}}))}));
// A quiet engineering grid, reacting only to the visitor's pointer.
const canvas=$('#hero-grid'),ctx=canvas.getContext('2d');
let gw=0,gh=0,pointer={x:-1000,y:-1000},gridQueued=false;
function sizeGrid(){const rect=canvas.getBoundingClientRect();gw=rect.width;gh=rect.height;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=gw*dpr;canvas.height=gh*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);drawGrid()}
function drawGrid(){
 gridQueued=false;if(!ctx)return;ctx.clearRect(0,0,gw,gh);ctx.strokeStyle='rgba(220,218,215,.18)';ctx.lineWidth=.7;
 const step=90;
 function point(x,y){if(reduced||paused)return[x,y];const dx=x-pointer.x,dy=y-pointer.y,d=Math.hypot(dx,dy);const force=Math.max(0,1-d/260)*12;return[x+dx/(d||1)*force,y+dy/(d||1)*force]}
 for(let x=0;x<gw+step;x+=step){ctx.beginPath();for(let y=0;y<=gh+20;y+=20){const q=point(x,y);y?ctx.lineTo(...q):ctx.moveTo(...q)}ctx.stroke()}
 for(let y=0;y<gh+step;y+=step){ctx.beginPath();for(let x=0;x<=gw+20;x+=20){const q=point(x,y);x?ctx.lineTo(...q):ctx.moveTo(...q)}ctx.stroke()}
}
hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||paused||reduced)return;const r=canvas.getBoundingClientRect();pointer={x:e.clientX-r.left,y:e.clientY-r.top};if(!gridQueued){gridQueued=true;requestAnimationFrame(drawGrid)}});
hero.addEventListener('pointerleave',()=>{pointer={x:-1000,y:-1000};drawGrid()});
addEventListener('resize',sizeGrid);sizeGrid();

const menu=$('#nav-dialog'),projectDialog=$('#project-dialog'),lightbox=$('#lightbox');
function syncLock(){document.body.classList.toggle('locked',!!document.querySelector('dialog[open]'))}
function closeMenu(){menu.close();$('.menu-toggle').setAttribute('aria-expanded','false');syncLock()}
$('.menu-toggle').addEventListener('click',()=>{menu.showModal();$('.menu-toggle').setAttribute('aria-expanded','true');syncLock()});
$$('[data-menu-close]').forEach(b=>b.addEventListener('click',closeMenu));
$$('.nav-body nav a').forEach(a=>a.addEventListener('click',closeMenu));
menu.addEventListener('cancel',e=>{e.preventDefault();closeMenu()});

let activeProject=null,previousFocus=null,returnHash='',historyOwned=false,imageIndex=0,galleryFocus=null;
const stages={
 cad:{src:'assets/rc-cad.webp',alt:'The version two RC car chassis and steering model in Inventor',text:'My chassis and mechanism layout in CAD, developed around bought-in motors and radio-control components.'},
 first:{src:'assets/rc-v1.webp',alt:'The first physical RC car build with exposed chassis and electronics',text:'The first physical build showed me where fit, steering guidance and assembly needed more care.'},
 second:{src:'assets/rc-v2.webp',alt:'The second physical RC car build with its adapted body and illuminated headlights',text:'Version two brought fit and guidance refinements, headlights, rear lights and a horn. I scaled and modified a downloaded body model to fit my own chassis.'}
};
function comparison(){return '<section class="stage-comparison"><h3>From model to second build.</h3><div class="stage-tabs" role="tablist" aria-label="RC car build stages"><button id="tab-cad" role="tab" aria-selected="true" aria-controls="stage-panel" data-stage="cad">The model</button><button id="tab-first" role="tab" aria-selected="false" aria-controls="stage-panel" tabindex="-1" data-stage="first">First build</button><button id="tab-second" role="tab" aria-selected="false" aria-controls="stage-panel" tabindex="-1" data-stage="second">Version two</button></div><div class="stage-panel" id="stage-panel" role="tabpanel" aria-labelledby="tab-cad" tabindex="0"><img id="stage-image" src="'+stages.cad.src+'" alt="'+stages.cad.alt+'"><p id="stage-text">'+stages.cad.text+'</p></div></section>'}
function changeStage(key,focus=false){
 const stage=stages[key];if(!stage)return;
 $$('.stage-tabs button').forEach(tab=>{const selected=tab.dataset.stage===key;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;if(selected&&focus)tab.focus()});
 $('#stage-image').src=stage.src;$('#stage-image').alt=stage.alt;$('#stage-text').textContent=stage.text;$('#stage-panel').setAttribute('aria-labelledby','tab-'+key)
}
const steeringPages = [[10,'Project overview'],[16,'Concept development'],[17,'Frame design'],[18,'Wheel assembly'],[19,'Accelerator design'],[20,'Engineering drawings']];
const portfolios = {
 steering: {title: 'Steering wheel', pages: steeringPages},
 turbine: {title: 'Wind turbine', pages: [[8,'Project overview'],[9,'Technical drawing set'],[21,'Assembly presentation'],[22,'Mast and platform'],[23,'Component drawings'],[24,'Blade and assembly'],[25,'Connection details']]}
};
function portfolioPresentation(key){
 const {title,pages}=portfolios[key], [page,label]=pages[0];
 const options=pages.map(([number,name])=>'<option value="'+number+'">'+number+' &middot; '+name+'</option>').join('');
 return '<section class="steering-presentation"><h3>'+title+' portfolio</h3><label>Select a portfolio page <select data-portfolio="'+key+'">'+options+'</select></label><img src="assets/'+key+'-page-'+page+'.webp" loading="lazy" alt="'+title+', '+label+', portfolio page '+page+'"><a class="underlined" href="assets/Dylan-Khader-Portfolio.pdf#page='+page+'" target="_blank" rel="noopener">Open this page in the portfolio (PDF)</a></section>';
}
document.addEventListener('change', event => {
 const select=event.target;
 if(!select.matches('select[data-portfolio]')) return;
 const key=select.dataset.portfolio, page=Number(select.value);
 const {title,pages}=portfolios[key], label=pages.find(entry=>entry[0]===page)[1];
 const section=select.closest('section'), slide=section.querySelector('img');
 slide.src='assets/'+key+'-page-'+page+'.webp';
 slide.alt=title+', '+label+', portfolio page '+page;
 section.querySelector('a').href='assets/Dylan-Khader-Portfolio.pdf#page='+page;
});
function renderProject(p){
 activeProject=p;
 const order = $$('main [data-project]').map(card => card.dataset.project);
 const next = projects.find(project => project.id === order[(order.indexOf(p.id) + 1) % order.length]);
 $('#project-content').innerHTML=
 '<div class="project-intro"><p class="small-label">'+esc(p.category)+'</p><h2 id="project-title" tabindex="-1">'+esc(p.title)+'</h2><p class="project-summary">'+esc(p.summary)+'</p><span class="project-status">'+esc(p.status)+'</span></div>'+
 (p.id === 'wind-turbine' ? '<div class="project-cover"><video controls playsinline preload="metadata" poster="assets/turbine-render.webp" aria-label="Wind turbine CAD presentation" src="assets/turbine-presentation.mp4"></video></div>' :
 '<div class="project-cover"><img src="'+esc(p.cover)+'" alt="'+esc(p.coverAlt||p.gallery.find(i=>i.src===p.cover)?.alt||p.title)+'"></div>')+
 '<div class="project-overview"><div><p class="small-label">My contribution</p><p>'+esc(p.role)+'</p></div><div><p class="small-label">Tools & processes</p><ul>'+p.tools.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div>'+(p.facts.length ? '<div class="project-facts">'+p.facts.map(f=>'<div class="project-fact"><strong>'+esc(f.value)+'</strong><span>'+esc(f.label)+'</span></div>').join('')+'</div>' : '')+'</div>'+
 '<div class="project-story">'+p.sections.map(s=>'<section><h3>'+esc(s.heading)+'</h3><p>'+esc(s.body)+'</p>'+(s.link ? '<a class="underlined" href="'+esc(s.link.href)+'" target="_blank" rel="noopener">'+esc(s.link.label)+'</a>' : '')+'</section>').join('')+'</div>'+
 (p.id==='rc-car'?comparison():'')+
 '<div class="project-gallery"><h3>A closer look.</h3>'+p.gallery.map((item,index)=>'<figure class="gallery-item"><button data-gallery-index="'+index+'" aria-label="Enlarge image: '+esc(item.alt)+'"><img src="'+esc(item.src)+'" alt="'+esc(item.alt)+'" loading="lazy"></button>'+(item.caption ? '<figcaption>'+esc(item.caption)+'</figcaption>' : '')+'</figure>').join('')+'</div>'+
 (p.id === 'greenpower' ? portfolioPresentation('steering') : p.id === 'wind-turbine' ? portfolioPresentation('turbine') : '')+
 '<button class="project-next" data-project="'+esc(next.id)+'"><span><small>Explore the next project</small><strong>'+esc(next.title)+'</strong></span><span aria-hidden="true">+</span></button>';
 projectDialog.scrollTop=0;
}
function openProject(id,historyUpdate=true){
 const p=projects.find(p=>p.id===id);if(!p)return;
 const fresh=!projectDialog.open;
 if(fresh){previousFocus=document.activeElement;returnHash=location.hash.startsWith('#project/')?'#work':location.hash}
 renderProject(p);
 if(menu.open)closeMenu();
 if(fresh){projectDialog.showModal();syncLock()}
 if(historyUpdate){if(fresh){history.pushState({portfolioProject:true},'','#project/'+id);historyOwned=true}else history.replaceState({portfolioProject:true},'','#project/'+id)}
 requestAnimationFrame(()=>$('#project-title').focus({preventScroll:true}))
}
function closeProject(historyUpdate=true){
 if(lightbox.open)lightbox.close();
 projectDialog.querySelector('video')?.pause();
 projectDialog.close();syncLock();
 if(historyUpdate&&location.hash.startsWith('#project/')){
  if(historyOwned){history.back()}else history.replaceState(null,'',location.pathname+location.search+(returnHash||'#work'))
 }
 historyOwned=false;
 if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-project]');if(trigger){e.preventDefault();openProject(trigger.dataset.project)}
 const galleryTrigger=e.target.closest('[data-gallery-index]');if(galleryTrigger&&activeProject){galleryFocus=galleryTrigger;imageIndex=Number(galleryTrigger.dataset.galleryIndex);showImage();lightbox.showModal()}
 const tab=e.target.closest('[data-stage]');if(tab)changeStage(tab.dataset.stage)
});
document.addEventListener('keydown',e=>{
 const tab=e.target.closest('[data-stage]');if(!tab)return;
 const keys=Object.keys(stages),i=keys.indexOf(tab.dataset.stage);let next=i;
 if(e.key==='ArrowRight')next=(i+1)%keys.length;else if(e.key==='ArrowLeft')next=(i+keys.length-1)%keys.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=keys.length-1;else return;
 e.preventDefault();changeStage(keys[next],true)
});
$('.close-project').addEventListener('click',()=>closeProject());
projectDialog.addEventListener('cancel',e=>{e.preventDefault();closeProject()});
function applyHash(){const h=location.hash;if(h.startsWith('#project/')){const id=h.slice(9);if(projects.some(p=>p.id===id))openProject(id,false);else if(projectDialog.open)closeProject(false)}else if(projectDialog.open)closeProject(false)}
addEventListener('popstate',applyHash);addEventListener('hashchange',applyHash);applyHash();
function showImage(){
 const g=activeProject.gallery;imageIndex=(imageIndex+g.length)%g.length;const item=g[imageIndex];
 $('#lightbox-image').src=item.src;$('#lightbox-image').alt=item.alt;$('#lightbox-caption').textContent=item.caption || '';$('#lightbox-count').textContent=(imageIndex+1)+' / '+g.length
}
function closeLightbox(){lightbox.close();if(galleryFocus?.isConnected)galleryFocus.focus({preventScroll:true})}
$('#lightbox-close').addEventListener('click',closeLightbox);
$('#lightbox-prev').addEventListener('click',()=>{imageIndex--;showImage()});
$('#lightbox-next').addEventListener('click',()=>{imageIndex++;showImage()});
lightbox.addEventListener('cancel',e=>{e.preventDefault();closeLightbox()});
lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();imageIndex+=e.key==='ArrowRight'?1:-1;showImage()}});
let toastTimer;
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),3500)}
$('.copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('dkhader39@gmail.com');toast('Email address copied')}catch{toast('Email: dkhader39@gmail.com')}});
// Loaded fonts can change the height of the sections above a direct contact link.
if(location.hash==='#contact'){
 let interacted=false;
 const markInteraction=()=>{interacted=true};
 ['wheel','touchstart','keydown'].forEach(type=>addEventListener(type,markInteraction,{once:true,passive:true}));
 const pageReady=document.readyState==='complete'?Promise.resolve():new Promise(resolve=>addEventListener('load',resolve,{once:true}));
 Promise.all([pageReady,document.fonts?.ready]).then(()=>{
  if(!interacted&&location.hash==='#contact')$('#contact').scrollIntoView({behavior:'instant',block:'start'});
  ['wheel','touchstart','keydown'].forEach(type=>removeEventListener(type,markInteraction));
 });
}
})();
