const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
/* Lenis: scroll suave + parallax del banner */
const bn=$('.banner img');
function parallax(){if(!bn||reduce)return;const r=bn.parentElement.getBoundingClientRect();bn.style.transform=`translateY(${(r.top-innerHeight/2)*-.15}px)`}
let lenis=null;
if(window.Lenis&&!reduce){lenis=new Lenis({autoRaf:true,duration:1.2});lenis.on('scroll',parallax)}else addEventListener('scroll',parallax,{passive:true});
parallax();
function goTo(id){const el=$(id);if(!el)return;lenis?lenis.scrollTo(el,{offset:-72}):el.scrollIntoView({behavior:reduce?'auto':'smooth'})}
/* Menú móvil */
const nav=$('#nav'),mb=$('.menu-btn');
function menu(open){nav.classList.toggle('open',open);mb.setAttribute('aria-expanded',open);mb.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');mb.firstElementChild.firstElementChild.setAttribute('href',open?'#i-close':'#i-menu')}
mb.addEventListener('click',()=>menu(!nav.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);mb.focus()}});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length<2)return;e.preventDefault();menu(false);goTo(id);history.replaceState(null,'',id)}));
/* Aparición escalonada */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.cards').forEach(g=>$$('.reveal',g).forEach((c,i)=>c.style.setProperty('--d',i*.1+'s')));
$$('.reveal').forEach(el=>io.observe(el));
/* Enlace activo según la sección visible */
const links=$$('nav a:not(.nav-cta)');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>spy.observe(s));
/* Botones "Consultar": llevan al formulario con el producto escrito */
const form=$('form'),msg=$('#mensaje');
$$('.ask').forEach(b=>b.addEventListener('click',()=>{msg.value=`Hola, quiero información sobre: ${b.dataset.p}.`;$('#estado').textContent='';goTo('#contacto');setTimeout(()=>msg.focus({preventScroll:true}),reduce?0:900)}));
/* Formulario con validación en línea (sin alert) */
const txt={nombre:'Escribe tu nombre completo.',correo:'Escribe un correo válido, por ejemplo nombre@correo.com.',mensaje:'Cuéntanos en qué podemos ayudarte.'};
function check(f){const ok=f.checkValidity();f.setAttribute('aria-invalid',!ok);const s=$('#e-'+f.name);s.textContent=ok?'':txt[f.name];if(ok)f.removeAttribute('aria-describedby');else f.setAttribute('aria-describedby',s.id);return ok}
$$('input,textarea',form).forEach(f=>f.addEventListener('blur',()=>f.value&&check(f)));
$$('input,textarea',form).forEach(f=>f.addEventListener('input',()=>f.getAttribute('aria-invalid')==='true'&&check(f)));
form.addEventListener('submit',e=>{e.preventDefault();const bad=$$('input,textarea',form).filter(f=>!check(f));
 if(bad.length){bad[0].focus();return}
 form.reset();$('#estado').textContent='¡Gracias por contactarnos! Te responderemos pronto.'});
/* Efecto 3D: inclinación con el mouse + brillo */
if(!reduce&&matchMedia('(hover:hover)').matches){
 $$('.card .im,.serv .big').forEach(el=>{
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   el.style.setProperty('--ry',(x-.5)*22+'deg');el.style.setProperty('--rx',(.5-y)*22+'deg');
   el.style.setProperty('--gx',x*100+'%');el.style.setProperty('--gy',y*100+'%');el.style.setProperty('--g',1)});
  el.addEventListener('pointerleave',()=>['--rx','--ry','--g'].forEach(v=>el.style.setProperty(v,v==='--g'?0:'0deg')));
 });
 const hero=$('.hero'),hi=$('.hero>img');
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  hi.style.setProperty('--hy',x*5+'deg');hi.style.setProperty('--hx',-y*4+'deg');hi.style.setProperty('--hmx',-x*30+'px');hi.style.setProperty('--hmy',-y*18+'px')});
 hero.addEventListener('pointerleave',()=>['--hx','--hy'].forEach(v=>hi.style.setProperty(v,'0deg'))||['--hmx','--hmy'].forEach(v=>hi.style.setProperty(v,'0px')));
}
