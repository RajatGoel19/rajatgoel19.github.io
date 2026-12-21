// Theme toggle (remembers choice)
(function(){
  var root=document.documentElement, btn=document.getElementById('theme');
  var saved=null; try{saved=localStorage.getItem('theme')}catch(e){}
  if(saved){root.setAttribute('data-theme',saved)}
  else if(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches){root.setAttribute('data-theme','dark')}
  function icon(){btn.textContent=root.getAttribute('data-theme')==='dark'?'☀':'☾'}
  icon();
  btn.addEventListener('click',function(){
    var t=root.getAttribute('data-theme')==='dark'?'light':'dark';
    root.setAttribute('data-theme',t); try{localStorage.setItem('theme',t)}catch(e){} icon();
  });
})();

// Mobile menu
document.getElementById('menu').addEventListener('click',function(){
  document.getElementById('links').classList.toggle('open');
});
document.querySelectorAll('#links a').forEach(function(a){
  a.addEventListener('click',function(){document.getElementById('links').classList.remove('open')});
});

// Typing roles
(function(){
  var el=document.getElementById('typed-text');
  var roles=['Healthcare Data Scientist','Health Services Researcher','AI Safety & Readability Auditor','Interpretable ML on Public CMS Data'];
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=roles[0];return}
  var i=0,j=0,del=false;
  function tick(){
    var w=roles[i];
    el.textContent=w.slice(0,j);
    if(!del&&j<w.length){j++;setTimeout(tick,70)}
    else if(!del){del=true;setTimeout(tick,1800)}
    else if(j>0){j--;setTimeout(tick,35)}
    else{del=false;i=(i+1)%roles.length;setTimeout(tick,300)}
  }
  tick();
})();

// Reveal on scroll + active nav link
(function(){
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    els.forEach(function(e){io.observe(e)});
    var links=document.querySelectorAll('#links a');
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
      links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
    document.querySelectorAll('section[id]').forEach(function(s){so.observe(s)});
  } else { els.forEach(function(e){e.classList.add('in')}) }
})();

document.getElementById('year').textContent=new Date().getFullYear();
