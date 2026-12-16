const home=new URL("./",document.currentScript.src).href;
const one=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function accessible(el,label,cb){
 el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',label);el.removeAttribute('aria-hidden');
 el.onclick=cb;el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();cb()}};
}
const drawer=document.createElement('dialog');
drawer.id='mobile';drawer.setAttribute('aria-label','Navegación');
drawer.innerHTML='<header><a href="./" aria-label="Inicio"><svg width="225" height="56" viewBox="0 0 225 56"><use width="225" height="56"/></svg></a><button aria-label="Cerrar menú">×</button></header><nav></nav><footer><a href="https://wa.me/18495031000">+1 849 503 1000</a><a href="mailto:hola@stanzia.do">HOLA@STANZIA.DO</a></footer>';
drawer.querySelector("header a").href=home;
document.body.append(drawer);
const logos=all('.framer-1e0zw5v');
const logo=logos.find(l=>l.closest('[data-framer-name^="Desktop"]'))||logos[0];
drawer.querySelector('use').setAttribute('href',logo.querySelector('use').getAttribute('href'));
if(one('video'))drawer.querySelector('svg').style.filter='brightness(0) saturate(100%) invert(12%) sepia(70%) saturate(3500%) hue-rotate(320deg)';
for(const l of logos)accessible(l,'Inicio',()=>location.href=home);
for(const a of all('.framer-c6f16h a[href]')){
 const link=document.createElement('a');link.href=a.href;link.textContent=a.textContent.trim();link.target=a.target;drawer.querySelector('nav').append(link)
}
drawer.onclick=e=>{if(e.target.closest('button,a'))drawer.close()};
accessible(one('.framer-1482axs'),'Abrir menú',()=>drawer.showModal());
function refresh(){
 for(const name of ['coffee','comida','postres','bebidas','cocteles','vinos']){
 for(const el of all('[id="'+name+'"],[data-anchor="'+name+'"]')){
 el.dataset.anchor=name;if(el.offsetWidth)el.id=name;else el.removeAttribute('id')
 }}
}
refresh();addEventListener('resize',refresh);
const video=one('video');
if(video){
 const header=()=>all('.framer-1n8y48l-container,.framer-r3nw8g-container').forEach(el=>el.classList.toggle('solid',scrollY>one('#hide-nav').offsetTop-100));
 addEventListener('scroll',header,{passive:true});header();
 if(reduce){video.autoplay=false;video.pause()}
 const group=one('ul[draggable]'),slides=[...group.children],step=()=>slides[6].firstElementChild.getBoundingClientRect().left-slides[0].firstElementChild.getBoundingClientRect().left;
 let index=6,start=null,busy=false;
 function move(delta){
  if(busy)return;
  index+=delta;busy=true;
  group.style.transition=reduce?'none':'transform .5s ease';
  group.style.transform='translateX('+(-index*step()/6)+'px)';
  setTimeout(()=>{index=6+(index%6);group.style.transition='none';group.style.transform='translateX('+(-index*step()/6)+'px)';busy=false},reduce?0:520)
 }
 move(0);addEventListener('resize',()=>move(0));
 for(const [label,dir] of [['Previous',-1],['Next',1]])one('button[aria-label="'+label+'"]').onclick=()=>move(dir);
 group.onpointerdown=e=>{start=e.clientX;group.setPointerCapture(e.pointerId)};
 group.onpointerup=e=>{if(start!==null&&Math.abs(start-e.clientX)>32)move(start>e.clientX?1:-1);start=null};
 group.onpointercancel=()=>start=null;
 if(!reduce)setInterval(()=>{if(!document.hidden&&start===null&&!group.closest('section').matches(':hover'))move(1)},3400);
 const band=one('#horarios ul'),items=[...band.children];
 items.forEach(i=>{const c=i.cloneNode(true);c.setAttribute('aria-hidden','true');band.append(c)});
 if(!reduce){const run=()=>{band.getAnimations().forEach(a=>a.cancel());const w=band.children[items.length].offsetLeft-items[0].offsetLeft;band.animate([{transform:'translateX(0)'},{transform:'translateX(-'+w+'px)'}],{duration:w*15,iterations:Infinity})};document.fonts.ready.then(run);addEventListener('resize',run)}
}
