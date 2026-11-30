/* 상단 메뉴 표시줄: 마우스가 올라간 메뉴를 따라가고, 벗어나면 현재 페이지로 돌아옴 */
(function(){
  var nav=document.querySelector('header nav,.site-h nav');if(!nav)return;
  var links=[].slice.call(nav.querySelectorAll('a')),on=nav.querySelector('a.on')||links[0];
  var ind=document.createElement('i'),pill=document.createElement('i');ind.className='nv-ind';pill.className='nv-pill';
  nav.appendChild(pill);nav.appendChild(ind);
  function put(el,a,pad){el.style.left=(a.offsetLeft+pad)+'px';el.style.width=(a.offsetWidth-pad*2)+'px'}
  function rest(){put(ind,on,8);pill.style.opacity=0}
  function hov(a){put(ind,a,8);put(pill,a,2);pill.style.opacity=1}
  links.forEach(function(a){a.addEventListener('mouseenter',function(){hov(a)});a.addEventListener('focus',function(){hov(a)})});
  nav.addEventListener('mouseleave',rest);nav.addEventListener('focusout',rest);
  var t=ind.style.transition;ind.style.transition='none';rest();void ind.offsetWidth;ind.style.transition=t;
  addEventListener('resize',rest);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){var q=ind.style.transition;ind.style.transition='none';pill.style.transition='none';rest();void ind.offsetWidth;ind.style.transition=q;pill.style.transition=''});
})();
