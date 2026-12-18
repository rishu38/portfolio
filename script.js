(function(){
'use strict';
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
$('#yr').textContent=new Date().getFullYear();
var b=$('#burger'),m=$('#menu');
b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
$$('#menu a').forEach(function(a){a.addEventListener('click',function(){m.classList.remove('open');b.setAttribute('aria-expanded','false')})});
var links=$$('#menu a');
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
['home','about','skills','education','projects','contact'].forEach(function(i){var el=document.getElementById(i);if(el)so.observe(el)});
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.1});
$$('.rv').forEach(function(e){ro.observe(e)});
var bar=$('#bar'),top=$('#top');
window.addEventListener('scroll',function(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%';top.classList.toggle('show',scrollY>600)},{passive:true});
top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
$('#copy').addEventListener('click',function(){
  var t='rishukumar387412@gmail.com',s=$('#ok');
  function ok(){s.textContent='Email copied';setTimeout(function(){s.textContent=''},2000)}
  function fb(){var x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();try{document.execCommand('copy');ok()}catch(e){}x.remove()}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,fb)}else fb();
});
var box=$('#repos'),empty=$('#empty');
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
fetch('https://api.github.com/users/rishu38/repos?per_page=100&sort=updated').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(l){
  l=(l||[]).filter(function(r){return !r.fork});if(!l.length)return;
  empty.hidden=true;
  box.innerHTML=l.map(function(r){var d=/^https?:\/\//i.test(r.homepage||'')?r.homepage:'';
    return '<article class="card repo"><h3>'+esc(r.name)+'</h3>'+(r.description?'<p>'+esc(r.description)+'</p>':'')+'<div class="meta">'+(r.language?'<span>'+esc(r.language)+'</span>':'')+'<span>★ '+(+r.stargazers_count||0)+'</span></div><div class="links"><a class="btn sm" href="'+esc(r.html_url)+'" target="_blank" rel="noopener">GitHub</a>'+(d?'<a class="btn sm fill" href="'+esc(d)+'" target="_blank" rel="noopener">Live Demo</a>':'')+'</div></article>'}).join('');
}).catch(function(){});
})();

/* ===== Upgrade: theme + typing ===== */
(function(){
var root=document.documentElement,tb=document.getElementById('theme'),k='rk-theme';
function set(t){if(t==='dark')root.setAttribute('data-theme','dark');else root.removeAttribute('data-theme');tb.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode')}
try{set(localStorage.getItem(k)||'light')}catch(e){}
tb.addEventListener('click',function(){var d=root.getAttribute('data-theme')==='dark'?'light':'dark';set(d);try{localStorage.setItem(k,d)}catch(e){}});
var w=['HTML','CSS','JavaScript','SQL','C','Java','Python'],el=document.getElementById('tw'),i=0,j=0,del=false;
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
function tick(){
  var s=w[i];
  el.textContent=s.slice(0,j);
  if(!del&&j===s.length){del=true;return setTimeout(tick,1300)}
  if(del&&j===0){del=false;i=(i+1)%w.length}
  j+=del?-1:1;setTimeout(tick,del?60:110);
}
tick();
})();
