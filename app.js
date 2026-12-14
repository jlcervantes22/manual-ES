
const S=[...document.querySelectorAll('.slide')],bar=document.getElementById('bar'),cnt=document.getElementById('cnt'),ttl=document.getElementById('ttl'),Z=document.getElementById('zoom'),P=document.getElementById('pop');let i=0;
function go(n,u=1){n=Math.max(0,Math.min(S.length-1,n));S.forEach((s,k)=>{s.classList.toggle('on',k==n);s.classList.toggle('prev',k<n)});i=n;document.querySelectorAll('.fl.on').forEach(c=>c.classList.remove('on'));{const s=S[n].dataset.sec||'',m=S[n].dataset.title||'';ttl.textContent=(s&&s!==m?s+' · ':'')+m}
bar.style.width=(n+1)/S.length*100+'%';cnt.textContent=String(n+1).padStart(2,'0')+' / '+String(S.length).padStart(2,'0');
document.querySelectorAll('#ixl .it').forEach((b,k)=>b.classList.toggle('on',k==n));
if(u)try{history.replaceState(null,'','#s'+(n+1))}catch(e){}
S[n].querySelectorAll('[data-count]').forEach(e=>{const t=+e.dataset.count,f=e.dataset.suffix||'',pf=e.dataset.prefix||'',d=+e.dataset.dec||0;let a=null;const q=ts=>{a=a||ts;const p=Math.min(1,(ts-a)/1400);e.textContent=pf+(t*(1-Math.pow(1-p,3))).toFixed(d)+f;if(p<1)requestAnimationFrame(q)};requestAnimationFrame(q)})}
let h='',lg='';S.forEach((s,k)=>{const g=s.dataset.sec||'';if(g&&g!==lg){h+='<h4>'+g+'</h4>';lg=g}h+='<button class="it" data-k="'+k+'">'+String(k+1).padStart(2,'0')+' · '+(s.dataset.title||'Lámina')+'</button>'});ixl.innerHTML=h;
ixb.onclick=()=>idx.hidden=!idx.hidden;ixc.onclick=()=>idx.hidden=true;ixl.onclick=e=>{const b=e.target.closest('.it');if(b){go(+b.dataset.k);idx.hidden=true}};
const hs=()=>go((parseInt((location.hash.match(/\d+/)||[1])[0])||1)-1,0);hs();addEventListener('hashchange',hs);
pv.onclick=()=>go(i-1);nx.onclick=()=>go(i+1);
document.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>go(i+1));
addEventListener('keydown',e=>{if(Z.classList.contains('on')){if(e.key=='ArrowRight'||e.key=='ArrowLeft')zstep(e.key=='ArrowRight'?1:-1);else if(e.key=='Escape')Z.classList.remove('on');e.preventDefault();return}if(e.key=='Escape'){Z.classList.remove('on');P.classList.remove('on');idx.hidden=true}else if(e.key=='Enter'&&e.target.closest&&e.target.closest('.fl,.pp')){e.target.closest('.fl,.pp').click()}else if(['ArrowRight','PageDown',' '].includes(e.key))go(i+1);else if(['ArrowLeft','PageUp'].includes(e.key))go(i-1);else if(e.key=='Home')go(0);else if(e.key=='End')go(S.length-1);else if(e.key=='f'&&document.fullscreenEnabled)document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()});
let x0=null;addEventListener('touchstart',e=>x0=(e.target.closest('.car')||Z.classList.contains('on'))?null:e.touches[0].clientX,{passive:true});addEventListener('touchend',e=>{if(x0!=null){const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>60)go(i+(d<0?1:-1));x0=null}});
document.addEventListener('click',e=>{const t=e.target.closest('.shot'),f=e.target.closest('.fl'),pp=e.target.closest('.pp');
if(t){openZoom(t)}else if(e.target.closest('#zoom'))Z.classList.remove('on');
else if(f)f.classList.toggle('on');
else if(pp){const bx=P.querySelector('.box');bx.style.setProperty('--ac',getComputedStyle(pp).getPropertyValue('--ac'));bx.querySelector('.pc').innerHTML=pp.querySelector('.popc').innerHTML;P.classList.add('on')}
else if(e.target.closest('#pop .x')||e.target===P)P.classList.remove('on')});

// Carrusel de capturas: flechas, puntos y deslizar
document.querySelectorAll('.car').forEach(c=>{const im=[...c.querySelectorAll('img.shot')];if(!im.length)return;let k=0;
 const nav=document.createElement('div');nav.className='cnav';
 im.forEach((_,j)=>{const b=document.createElement('button');b.setAttribute('aria-label','Captura '+(j+1));b.onclick=e=>{e.stopPropagation();set(j)};nav.appendChild(b)});
 const set=j=>{k=(j+im.length)%im.length;im.forEach((m,q)=>m.classList.toggle('on',q==k));[...nav.children].forEach((b,q)=>b.classList.toggle('on',q==k))};
 if(im.length>1){c.appendChild(nav);[['p','‹',-1],['n','›',1]].forEach(([cl,tx,d])=>{const b=document.createElement('button');b.className='carr '+cl;b.textContent=tx;b.setAttribute('aria-label',d<0?'Captura anterior':'Captura siguiente');b.onclick=e=>{e.stopPropagation();set(k+d)};c.appendChild(b)})}
 let sx=null;c.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});c.addEventListener('touchend',e=>{if(sx!=null){const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)set(k+(d<0?1:-1));sx=null}});
 c._set=set;set(0)});
// Al abrir una nota, se desplaza para que se lea completa
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)setTimeout(()=>d.scrollIntoView({behavior:'smooth',block:'nearest'}),60)}));

// Galería en zoom: recorre las capturas de la misma tarjeta
const ZI=Z.querySelector('img'),ZC=Z.querySelector('.zc');let zl=[],zk=0,zcar=null;
function zshow(){ZI.src=zl[zk].src;ZI.alt=zl[zk].alt;const m=zl.length>1;Z.querySelectorAll('.zb').forEach(b=>b.hidden=!m);ZC.hidden=!m;ZC.textContent=(zk+1)+' / '+zl.length;if(zcar&&zcar._set)zcar._set(zk)}
function zstep(d){if(zl.length<2)return;zk=(zk+d+zl.length)%zl.length;zshow()}
function openZoom(t){zcar=t.closest('.car');zl=zcar?[...zcar.querySelectorAll('img.shot')]:[t];zk=Math.max(0,zl.indexOf(t));zshow();Z.classList.add('on')}
Z.querySelector('.zb.p').onclick=e=>{e.stopPropagation();zstep(-1)};Z.querySelector('.zb.n').onclick=e=>{e.stopPropagation();zstep(1)};
let zx=null;Z.addEventListener('touchstart',e=>zx=e.touches[0].clientX,{passive:true});Z.addEventListener('touchend',e=>{if(zx!=null){const d=e.changedTouches[0].clientX-zx;if(Math.abs(d)>40){zstep(d<0?1:-1);e.preventDefault()}zx=null}});


mapb.onclick=()=>go(0);
document.querySelectorAll('.sub[data-sub]').forEach(x=>{const f=e=>{e.preventDefault();e.stopPropagation();go(+x.dataset.sub-1)};x.addEventListener('click',f);x.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')f(e)})});
let tt;document.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const n=+a.dataset.go;if(n<=S.length)go(n-1);else{toast.textContent='Pantalla '+n+': se construye al aprobar la muestra';toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),2200)}}));
(function(){const gi=t=>t.closest('.car,.trio,.worlds');
openZoom=function(t){zcar=t.closest('.car');const g=gi(t);zl=g?[...g.querySelectorAll('img.shot')]:[t];zk=Math.max(0,zl.indexOf(t));zshow();Z.classList.add('on')};
document.querySelectorAll('.car').forEach(c=>{const im=[...c.querySelectorAll('img.shot')];if(im.length<2)return;const s=document.createElement('span');s.className='ctr';c.appendChild(s);const u=()=>{s.textContent=(Math.max(0,im.findIndex(m=>m.classList.contains('on')))+1)+' / '+im.length};u();new MutationObserver(u).observe(c,{subtree:true,attributes:true,attributeFilter:['class']})})})();
document.querySelectorAll('.card').forEach(c=>{const tb=[...c.querySelectorAll('.tabs button')];if(!tb.length)return;const sy=[...c.querySelectorAll('.says')],sg=[...c.querySelector('.stage').children];tb.forEach((b,k)=>b.onclick=e=>{e.stopPropagation();[tb,sy,sg].forEach((l,i)=>l.forEach((x,j)=>x.classList.toggle(i?'v':'on',j==k)))})});
