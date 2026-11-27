(function(){
var nav=document.querySelector('.hs-nav');if(!nav)return;
var wrap=nav.querySelector('.hs-wrap'),links=nav.querySelector('.hs-links');if(!links)return;
var btn=document.createElement('button');btn.type='button';btn.className='hs-burger';btn.setAttribute('aria-label','Menu');btn.setAttribute('aria-expanded','false');btn.innerHTML='<span></span><span></span><span></span>';
var right=document.createElement('div');right.className='hs-navr';links.parentNode.insertBefore(right,links);right.appendChild(links);right.appendChild(btn);
var menu=document.createElement('div');menu.className='hs-menu';menu.hidden=true;
var inner='';links.querySelectorAll('a:not(.hs-cta)').forEach(function(a){inner+='<a href="'+a.getAttribute('href')+'">'+a.textContent+'</a>'});
var util=document.querySelectorAll('.hs-util a');if(util.length){inner+='<div class="hs-menu-sub">';util.forEach(function(a){inner+='<a href="'+a.getAttribute('href')+'">'+a.textContent+'</a>'});inner+='</div>'}
menu.innerHTML='<div class="hs-wrap">'+inner+'</div>';nav.appendChild(menu);
function set(o){menu.hidden=!o;nav.classList.toggle('hs-open',o);btn.classList.toggle('on',o);btn.setAttribute('aria-expanded',o?'true':'false')}
btn.addEventListener('click',function(){set(menu.hidden)});
menu.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
window.addEventListener('resize',function(){if(window.innerWidth>960)set(false)});
})();
