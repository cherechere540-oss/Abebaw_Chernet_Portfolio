(()=>{
const ROOT=document.documentElement.dataset.root||'/';const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* nav */
const bg=$('.burger'),nav=$('#nav');
bg.addEventListener('click',()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu')});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded',false);bg.focus()}});
/* reveal */
const rv=$$('.reveal');
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});rv.forEach(el=>io.observe(el));
 setTimeout(()=>rv.forEach(el=>el.classList.add('in')),4000);
}else rv.forEach(el=>el.classList.add('in'));
/* portfolio filter */
const fb=$$('.filters button');
if(fb.length){const apply=f=>{fb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));$$('[data-group]').forEach(g=>g.hidden=f!=='all'&&g.dataset.group!==f)};
 fb.forEach(b=>b.addEventListener('click',()=>apply(b.dataset.f)));
 const h=location.hash.slice(1);if(h==='branding'||h==='social')apply(h)}
/* lightbox */
const items=window.SOCIAL||[];let cur=0,lb,last;
function build(){lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Image viewer');
 lb.innerHTML='<button class="lb-b lb-x" aria-label="Close">✕</button><button class="lb-b lb-p" aria-label="Previous image">‹</button><figure class="lb-fig"><img alt=""><figcaption><span class="lb-t"></span><span class="lb-n"></span><a class="lb-l">Project page</a></figcaption></figure><button class="lb-b lb-nx" aria-label="Next image">›</button>';
 document.body.appendChild(lb);
 $('.lb-x',lb).onclick=close;$('.lb-p',lb).onclick=()=>go(-1);$('.lb-nx',lb).onclick=()=>go(1);
 lb.addEventListener('click',e=>{if(e.target===lb||e.target.classList.contains('lb-fig'))close()});
 let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)go(d<0?1:-1)});
 lb.addEventListener('keydown',e=>{if(e.key==='Tab'){const f=$$('button,a[href]',lb).filter(x=>x.offsetParent);const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}})}
function show(){const it=items[cur];const im=$('img',lb);im.src=ROOT+it.src.slice(1);im.alt=it.alt;$('.lb-t',lb).textContent=it.t;$('.lb-n',lb).textContent=(cur+1)+' / '+items.length;const l=$('.lb-l',lb);l.href=ROOT+it.url.slice(1)+'index.html';
 new Image().src=ROOT+items[(cur+1)%items.length].src.slice(1)}
function open(i){if(!lb)build();last=document.activeElement;cur=i;show();lb.classList.add('open');document.body.style.overflow='hidden';$('.lb-x',lb).focus()}
function close(){lb.classList.remove('open');document.body.style.overflow='';last&&last.focus()}
function go(d){cur=(cur+d+items.length)%items.length;show()}
document.addEventListener('click',e=>{const t=e.target.closest('[data-lb]');if(t&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();open(+t.dataset.lb)}});
addEventListener('keydown',e=>{if(!lb||!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
/* PDF / page viewer */
$$('[data-pv]').forEach(v=>{
 const slug=v.dataset.slug,N=+v.dataset.pages,title=v.dataset.title,st=$('.pv-stage',v),img=$('img',st),cnt=$('[data-cur]',v),zl=$('[data-zoom]',v);
 let p=1,z=1,ar=16/9;const Z=[.5,.75,1,1.5,2,3,4];
 const prev=$('[data-a=prev]',v),next=$('[data-a=next]',v);
 if(N===1){$('.pv-count',v).hidden=true;prev.hidden=next.hidden=true}
 const size=()=>{const cw=st.clientWidth-(parseFloat(getComputedStyle(st).paddingLeft)*2),ch=st.clientHeight-(parseFloat(getComputedStyle(st).paddingTop)*2);const base=Math.min(cw,ch*ar);img.style.width=Math.round(base*z)+'px';zl.textContent=z===1?'Fit':Math.round(z*100)+'%'};
 const load=()=>{st.classList.add('load');img.alt=title+', page '+p+' of '+N;img.src=ROOT+'assets/pages/'+slug+'-'+p+'.webp';cnt.textContent=p;prev.disabled=p===1;next.disabled=p===N;
  $$('.pv-thumbs button',v).forEach(b=>{const on=+b.dataset.p===p;b.setAttribute('aria-selected',on);if(on)b.scrollIntoView({block:'nearest',inline:'center'})});st.scrollTo(0,0)};
 img.addEventListener('load',()=>{ar=img.naturalWidth/img.naturalHeight;st.classList.remove('load');size()});
 const goto=n=>{if(n<1||n>N||n===p)return;p=n;load()};
 const zoom=d=>{let i=Z.indexOf(z);i=Math.max(0,Math.min(Z.length-1,i+d));z=Z[i];size()};
 v.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p)return goto(+b.dataset.p);
  ({prev:()=>goto(p-1),next:()=>goto(p+1),in:()=>zoom(1),out:()=>zoom(-1),fit:()=>{z=1;size()},fs:toggleFs})[b.dataset.a]?.()});
 function toggleFs(){const on=document.fullscreenElement===v||v.classList.contains('pfs');
  if(on){document.fullscreenElement?document.exitFullscreen():v.classList.remove('pfs')}else if(v.requestFullscreen){v.requestFullscreen().catch(()=>v.classList.add('pfs'))}else v.classList.add('pfs');setTimeout(size,150)}
 document.addEventListener('fullscreenchange',()=>setTimeout(size,100));
 addEventListener('keydown',e=>{if(e.key==='Escape'&&v.classList.contains('pfs')){v.classList.remove('pfs');size()}});
 st.addEventListener('keydown',e=>{const k=e.key;if(k==='ArrowRight'&&z===1){goto(p+1);e.preventDefault()}else if(k==='ArrowLeft'&&z===1){goto(p-1);e.preventDefault()}else if(k==='+'||k==='='){zoom(1)}else if(k==='-'){zoom(-1)}else if(k==='0'){z=1;size()}else if(k==='f'||k==='F')toggleFs()});
 let d=null;st.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;d={x:e.clientX,y:e.clientY,l:st.scrollLeft,t:st.scrollTop};st.classList.add('drag');st.setPointerCapture(e.pointerId)});
 st.addEventListener('pointermove',e=>{if(d){st.scrollLeft=d.l-(e.clientX-d.x);st.scrollTop=d.t-(e.clientY-d.y)}});
 const end=()=>{d=null;st.classList.remove('drag')};st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
 st.addEventListener('dblclick',()=>{z=z===1?2:1;size()});
 addEventListener('resize',size);load();
});
/* contact form (Netlify Forms) */
const form=$('form[name=inquiry]');
if(form){const box=$('.msg',form),btn=$('button[type=submit]',form),bt=$('.bt',btn);
 const show=(c,h)=>{box.className='msg '+c;box.innerHTML=h;box.hidden=false};
 form.addEventListener('submit',async e=>{e.preventDefault();box.hidden=true;let ok=true;
  $$('.err',form).forEach(x=>x.remove());$$('.bad',form).forEach(x=>x.classList.remove('bad'));
  [['name','Please enter your name.'],['email','Please enter a valid email address.'],['service','Please choose a service.'],['message','Please tell me a little about your project.']].forEach(([n,m])=>{const f=form.elements[n];const bad=!f.value.trim()||(n==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value));
   if(bad){ok=false;f.classList.add('bad');f.setAttribute('aria-invalid','true');const s=document.createElement('div');s.className='err';s.textContent=m;f.parentNode.appendChild(s)}else f.removeAttribute('aria-invalid')});
  if(!ok){const b=$('.bad',form);b&&b.focus();return}
  btn.disabled=true;bt.textContent='Sending…';
  try{const r=await fetch(location.protocol.startsWith('http')?'/':'about:blank',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});
   if(!r.ok)throw 0;form.reset();show('ok','<strong>Thank you, your inquiry has been sent.</strong> I’ll reply by email as soon as I can.')}
  catch{show('no','<strong>Sorry, your message could not be sent.</strong> Please try again, or email <a href="mailto:abebawchere@gmail.com">abebawchere@gmail.com</a> or message me on <a href="https://t.me/yebinat" target="_blank" rel="noopener">Telegram</a>.')}
  finally{btn.disabled=false;bt.textContent='Send inquiry'}})}
})();
