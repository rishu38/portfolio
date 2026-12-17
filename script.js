(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
var small=window.innerWidth<768;

$('#yr').textContent=new Date().getFullYear();

/* Loader */
function hideLoader(){var l=$('#loader');if(l)l.classList.add('done');intro()}
window.addEventListener('load',function(){setTimeout(hideLoader,reduce?0:900)});
setTimeout(hideLoader,4000);

/* Hero intro */
var introDone=false;
function intro(){
  if(introDone)return;introDone=true;
  if(reduce||!window.gsap)return;
  gsap.from('.hello',{y:20,opacity:0,duration:.7});
  gsap.from('#title span',{y:80,rotationX:-70,opacity:0,duration:1.1,stagger:.18,ease:'power4.out',delay:.15});
  gsap.from('.role,.loc',{y:20,opacity:0,duration:.8,stagger:.15,delay:.7});
  gsap.from('.btns .btn',{scale:.8,opacity:0,duration:.6,stagger:.12,delay:1.1,ease:'back.out(2)'});
}

/* Nav */
var burger=$('#burger'),menu=$('#menu');
burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')});
$$('#menu a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');burger.setAttribute('aria-expanded','false')})});
var links=$$('#menu a');
var secObs=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
['home','about','skills','education','projects','contact'].forEach(function(id){var el=document.getElementById(id);if(el)secObs.observe(el)});

/* Reveal on scroll */
var rev=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rev.unobserve(e.target)}})},{threshold:.12});
$$('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%4)*80+'ms';rev.observe(el)});

/* Back to top */
var top=$('#top');
window.addEventListener('scroll',function(){top.classList.toggle('show',window.scrollY>600)},{passive:true});
top.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});

/* Copy email */
$('#copy').addEventListener('click',function(){
  var mail='rishukumar387412@gmail.com',msg=$('#copied');
  function ok(){msg.textContent='Email copied';setTimeout(function(){msg.textContent=''},2000)}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(mail).then(ok,fb)}else fb();
  function fb(){var t=document.createElement('textarea');t.value=mail;document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(e){msg.textContent='Press and hold the email to copy'}t.remove()}
});

/* Custom cursor */
if(fine&&!reduce){
  var cur=$('#cursor');document.body.classList.add('cur');
  window.addEventListener('mousemove',function(e){cur.style.transform='translate('+(e.clientX-11)+'px,'+(e.clientY-11)+'px)'});
  document.addEventListener('mouseover',function(e){cur.classList.toggle('big',!!e.target.closest('a,button'))});
}

/* Card tilt */
if(fine&&!reduce){
  $$('.tilt').forEach(function(el){
    el.addEventListener('mousemove',function(e){
      var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.transition='opacity .8s';
      el.style.transform='perspective(800px) rotateY('+x*14+'deg) rotateX('+(-y*14)+'deg) scale(1.03)';
    });
    el.addEventListener('mouseleave',function(){el.style.transition='transform .5s,opacity .8s';el.style.transform=''});
  });
  /* 3D title follows mouse */
  var t=$('#title');
  window.addEventListener('mousemove',function(e){
    var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
    t.style.transform='rotateY('+x*16+'deg) rotateX('+(-y*12)+'deg)';
  });
}

/* GitHub repositories */
(function(){
  var box=$('#repos'),empty=$('#empty');
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function safeUrl(u){return /^https?:\/\//i.test(u)?u:''}
  fetch('https://api.github.com/users/rishu38/repos?per_page=100&sort=updated')
    .then(function(r){if(!r.ok)throw 0;return r.json()})
    .then(function(list){
      list=(list||[]).filter(function(r){return !r.fork});
      if(!list.length)return;
      empty.hidden=true;
      box.innerHTML=list.map(function(r){
        var demo=safeUrl(r.homepage||'');
        return '<article class="glass repo reveal in"><h3>'+esc(r.name)+'</h3>'+
          (r.description?'<p>'+esc(r.description)+'</p>':'')+
          '<div class="meta">'+(r.language?'<span>'+esc(r.language)+'</span>':'')+'<span>★ '+(+r.stargazers_count||0)+'</span></div>'+
          '<div class="links"><a class="btn ghost small" href="'+esc(r.html_url)+'" target="_blank" rel="noopener">GitHub</a>'+
          (demo?'<a class="btn primary small" href="'+esc(demo)+'" target="_blank" rel="noopener">Live Demo</a>':'')+'</div></article>';
      }).join('');
    })
    .catch(function(){/* keep the empty state */});
})();

/* Three.js background */
(function(){
  var canvas=$('#bg'),ok=false,renderer;
  try{
    var test=document.createElement('canvas');
    ok=!!(window.THREE&&(test.getContext('webgl')||test.getContext('experimental-webgl')));
    if(ok)renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:!small,alpha:true,powerPreference:'low-power'});
  }catch(e){ok=false}
  if(!ok){document.body.classList.add('no-webgl');return}

  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,small?1.25:1.75));
  var scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,1,.1,100);cam.position.z=9;

  var N=small?450:1100,pos=new Float32Array(N*3),col=new Float32Array(N*3),pal=[new THREE.Color('#00e5ff'),new THREE.Color('#a23bff'),new THREE.Color('#2f6bff')];
  for(var i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*34;pos[i*3+1]=(Math.random()-.5)*22;pos[i*3+2]=(Math.random()-.5)*26-4;var c=pal[i%3];col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
  var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
  var pts=new THREE.Points(g,new THREE.PointsMaterial({size:.06,vertexColors:true,transparent:true,opacity:.85,depthWrite:false}));scene.add(pts);

  scene.add(new THREE.AmbientLight(0x6688ff,.6));
  var l1=new THREE.PointLight(0x00e5ff,2,40);l1.position.set(6,5,6);scene.add(l1);
  var l2=new THREE.PointLight(0xa23bff,2,40);l2.position.set(-6,-4,5);scene.add(l2);

  var objs=[];
  function add(geo,color,x,y,z,s,wire){
    var m=new THREE.Mesh(geo,wire?new THREE.MeshBasicMaterial({color:color,wireframe:true,transparent:true,opacity:.55}):new THREE.MeshStandardMaterial({color:color,metalness:.8,roughness:.25,emissive:color,emissiveIntensity:.25}));
    m.position.set(x,y,z);m.scale.setScalar(s);m.userData={r:(Math.random()*.4+.15),p:Math.random()*6};scene.add(m);objs.push(m);return m
  }
  add(new THREE.IcosahedronGeometry(1,1),0x00e5ff,-5.5,1.8,-1,1.5,true);
  add(new THREE.TorusKnotGeometry(.7,.22,small?64:110,12),0xa23bff,5.5,-1.2,-1,1.3,false);
  add(new THREE.OctahedronGeometry(1),0x2f6bff,4.5,3,-3,.9,false);
  add(new THREE.TorusGeometry(1,.06,10,48),0x00e5ff,-4.5,-2.6,-2,1.8,false);
  add(new THREE.BoxGeometry(1,1,1),0xa23bff,-7,-.3,-4,1,true);
  if(!small)add(new THREE.TetrahedronGeometry(1),0x2f6bff,1,-3.6,-3,1.1,true);

  var mx=0,my=0,sy=0,w=0,h=0;
  function size(){var r=canvas.parentElement.getBoundingClientRect();w=r.width;h=r.height;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  size();window.addEventListener('resize',size);
  window.addEventListener('mousemove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  window.addEventListener('deviceorientation',function(e){if(e.gamma!=null){mx=Math.max(-.5,Math.min(.5,e.gamma/60));my=Math.max(-.5,Math.min(.5,(e.beta-45)/90))}});
  window.addEventListener('scroll',function(){sy=window.scrollY},{passive:true});

  var visible=true,clock=new THREE.Clock(),raf;
  new IntersectionObserver(function(e){visible=e[0].isIntersecting;if(visible&&!raf)loop()}).observe(canvas.parentElement);
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&visible&&!raf)loop()});

  function frame(){
    var t=clock.getElapsedTime();
    objs.forEach(function(o){o.rotation.x=t*o.userData.r;o.rotation.y=t*o.userData.r*1.3;o.position.y+=Math.sin(t+o.userData.p)*.0025});
    pts.rotation.y=t*.02;
    cam.position.x+=(mx*2.4-cam.position.x)*.04;
    cam.position.y+=(-my*1.6-sy*.004-cam.position.y)*.04;
    cam.position.z=9+Math.min(sy,800)*.004;
    cam.lookAt(0,0,0);
    renderer.render(scene,cam);
  }
  function loop(){
    if(!visible||document.hidden){raf=0;return}
    frame();raf=requestAnimationFrame(loop);
  }
  if(reduce){frame()}else loop();
})();
})();
