/* 공통: BGM 끄기/켜기 버튼. 영상 재생 시 자동 정지 */
(function(){
  var btn=document.querySelector('.bgm');if(!btn)return;
  var a=new Audio('assets/bgm.mp3');a.loop=true;btn.bgmAudio=a;
  var vol=.55;try{var sv=parseFloat(localStorage.getItem('bgmVol'));if(sv>=0&&sv<=1)vol=sv}catch(e){}
  a.volume=vol;
  var wrap=document.createElement('span');wrap.className='bgmw';btn.parentNode.insertBefore(wrap,btn);
  var sl=document.createElement('input');sl.type='range';sl.className='bgmv';sl.min=0;sl.max=1;sl.step=.05;sl.value=vol;sl.setAttribute('aria-label','배경음악 음량');
  function paint(){sl.style.setProperty('--p',(sl.value*100)+'%');sl.title='음량 '+Math.round(sl.value*100)+'%'}
  sl.addEventListener('input',function(){a.volume=+sl.value;paint();try{localStorage.setItem('bgmVol',sl.value)}catch(e){}});
  paint();wrap.appendChild(sl);wrap.appendChild(btn);
  var on=false;
  try{on=sessionStorage.getItem('bgm')==='on'}catch(e){}
  function label(){var p=on&&!a.paused;btn.textContent=p?'BGM 끄기':'BGM 켜기';wrap.classList.toggle('playing',p);btn.setAttribute('aria-pressed',p)}
  function set(v){on=v;try{sessionStorage.setItem('bgm',v?'on':'off')}catch(e){}
    if(v){var p=a.play();if(p&&p.catch)p.catch(function(){})}else a.pause();label()}
  btn.addEventListener('click',function(){set(!(on&&!a.paused))});
  window.addEventListener('bgm:pause',function(){a.pause();label()});
  a.addEventListener('error',function(){btn.style.display='none'});
  a.addEventListener('play',label);a.addEventListener('pause',label);
  if(on){var p=a.play();if(p&&p.catch)p.catch(function(){document.addEventListener('click',function f(){document.removeEventListener('click',f);if(on)a.play().catch(function(){})},{once:true})})}
  label();
})();

/* 공통: 단계 설명 첫 구절 강조, 보고 있는 단계 표시 */
(function(){
  var re=/^(.{6,90}?(도록|려고|으므로|므로|때문에|위해)),\s+/;
  document.querySelectorAll('.st2 .sr li').forEach(function(li){
    if(li.children.length||li.querySelector('b'))return;
    var m=li.textContent.match(re);if(!m)return;
    var t=li.textContent,lead=m[1]+',';
    li.innerHTML='<span class="lead"></span>';li.firstChild.textContent=lead;
    li.appendChild(document.createTextNode(' '+t.slice(m[0].length)));
  });
  var steps=[].slice.call(document.querySelectorAll('.st2'));if(!steps.length)return;
  if(!('IntersectionObserver' in window)){steps.forEach(function(s){s.classList.add('act')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('act',e.isIntersecting)})},{rootMargin:'-30% 0px -40% 0px'});
  steps.forEach(function(s){io.observe(s)});
})();
