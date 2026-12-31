(function(){
var C=window.SITE;
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
/* ---------- Config theke content bosano ---------- */
document.title=C.pageTitle;
$('.brand').innerHTML=C.brand+'<i>.</i>';
$('#word').textContent=C.giantWord;
$('h1').innerHTML=C.headlineHTML;
$('.tl').innerHTML=C.timeline.map(function(t,i){return '<li><span class="n">0'+(i+1)+'</span>'+t+'</li>'}).join('');
$('.more').textContent=C.exploreLink.text;$('.more').href=C.exploreLink.href;
$('.nav .cta .t').textContent=C.navCta.text;$('.nav .cta').href=C.navCta.href;
$('.links').innerHTML=C.nav.map(function(n){return '<a href="'+n[1]+'">'+n[0]+'</a>'}).join('')+
  '<a class="m-cta" href="'+C.navCta.href+'">'+C.navCta.text+'</a>';
/* Mobile menu: burger button diye khola/bondho */
var menuBtn=$('.burger'),menuPanel=$('.links');
function setMenu(o){menuPanel.classList.toggle('open',o);menuBtn.setAttribute('aria-expanded',o);
  menuBtn.setAttribute('aria-label',o?'Close menu':'Open menu');menuBtn.textContent=o?'\u2715':'\u2630'}
menuBtn.addEventListener('click',function(){setMenu(!menuPanel.classList.contains('open'))});
menuPanel.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
addEventListener('resize',function(){if(innerWidth>900)setMenu(false)});
$('.follow').innerHTML='<span>FOLLOW ME</span>'+C.social.map(function(s){return '<a href="'+s.href+'" target="_blank" rel="noopener" aria-label="'+s.name+'">'+s.label+'</a>'}).join('');
[].forEach.call(document.querySelectorAll('.chip'),function(el,i){var c=C.chips[i];if(c)el.innerHTML=c.title+'<small>'+c.sub+'</small>';else el.remove()});
$('#photo').alt=C.alt;
var frame=$('#hero'),word=$('#word'),photo=$('#photo'),chips=[].slice.call(document.querySelectorAll('.chip')),
    ring=$('#ring'),ring3d=$('#ring3d'),spin=$('#spin'),lensLayer=$('#lensLayer'),lens=$('#lens'),
    apple=$('#apple'),robotImg=$('#robotImg'),robotSvg=$('#robotSvg'),vm=$('#vm');
var fine=matchMedia('(pointer:fine)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- Photo: cutout > photo > fallback ---------- */
if(C.images.cutout){var ct=new Image();
  ct.onload=function(){photo.src=C.images.cutout;photo.classList.add('cut')};
  ct.src=C.images.cutout}
else if(photo.getAttribute('srcset')){
  /* Responsive hero already loads exactly one variant via srcset/preload.
     Do NOT probe C.images.photo here: that downloaded the full-size file
     on top of the 800w variant on mobile. JPG fallback only on error. */
  photo.addEventListener('error',function h(){photo.removeEventListener('error',h);
    if(C.images.fallback){photo.removeAttribute('srcset');photo.src=C.images.fallback}})}
else{var srcs=[[C.images.photo,false],[C.images.fallback,false]];
  (function next(i){if(i>=srcs.length)return;if(!srcs[i][0]){next(i+1);return}var t=new Image();
    t.onload=function(){photo.src=srcs[i][0]};
    t.onerror=function(){next(i+1)};t.src=srcs[i][0]})(0)}
if(C.images.robot&&fine){var loadRobot=function(){var rt=new Image();rt.onload=function(){robotImg.src=C.images.robot;robotImg.hidden=false;robotSvg.style.display='none'};rt.src=C.images.robot};if('requestIdleCallback' in window)requestIdleCallback(loadRobot,{timeout:2500});else setTimeout(loadRobot,1200)}
/* ---------- Boro word frame-er bhitore fit ---------- */
function fit(){word.style.fontSize='100px';var w=word.offsetWidth||1;
  word.style.fontSize=Math.min(100*frame.clientWidth*.9/w,frame.clientHeight*(innerHeight<=720&&innerWidth>900?.42:.62))+'px'}
fit();addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
/* ---------- Timeline playhead ---------- */
var info=$('.info'),title=$('h1'),hint=$('.hint'),lis=[].slice.call(document.querySelectorAll('.tl li')),ph=document.createElement('span');
ph.className='ph';info.appendChild(ph);
function midY(el){var a=info.getBoundingClientRect(),b=el.getBoundingClientRect();return b.top-a.top+b.height/2}
function setAt(y,f){ph.classList.toggle('fast',!!f);ph.style.top=y+'px'}
function home(){lis.forEach(function(l){l.classList.remove('on')});setAt(midY(title),true)}
function intro(){ph.style.transition='none';ph.style.top=(calm?midY(title):midY(hint))+'px';ph.classList.add('go');
  void ph.offsetWidth;ph.style.transition='';if(!calm)setAt(midY(title),false)}
setTimeout(intro,calm?0:1200);
lis.forEach(function(l){
  l.addEventListener('mouseenter',function(){lis.forEach(function(x){x.classList.remove('on')});l.classList.add('on');setAt(midY(l),true)});
  l.addEventListener('mouseleave',home)});
addEventListener('resize',home);
/* ---------- Project video ring (Apple logo-te click) ---------- */
var P=C.projects||[],items=[];
for(var r=0;r<(C.ringRepeat||1);r++)P.forEach(function(p,i){items.push([p,i])});
spin.innerHTML=items.map(function(it,k){var p=it[0];
  return '<div class="card" data-i="'+it[1]+'" role="button" tabindex="0" aria-label="'+esc(p.title)+'" style="--a:'+(360/items.length*k)+'deg">'+
    '<div class="face front"><div class="bar"><span>'+esc(p.tag||'PROJECT')+'</span><span>&#9679;</span></div><div class="screen">'+
    (p.video?'<video muted loop playsinline preload="none"'+(p.poster?' poster="'+esc(p.poster)+'"':'')+' src="'+esc(p.video)+'"></video>':'')+
    '<span class="ttl">'+esc(p.title)+'</span><i class="play"></i></div><div class="wave"></div></div>'+
    '<div class="face back"><span>'+esc(p.title)+'</span></div></div>'}).join('');
[].forEach.call(spin.querySelectorAll('video'),function(v){
  v.addEventListener('loadeddata',function(){v.parentNode.classList.add('hasvid')});
  v.addEventListener('error',function(){v.remove()})});
var isOpen=false;
function playAll(on){[].forEach.call(spin.querySelectorAll('video'),function(v){if(on){var pr=v.play();if(pr&&pr.catch)pr.catch(function(){})}else v.pause()})}
function setOpen(o){isOpen=o;frame.classList.toggle('open',o);apple.setAttribute('aria-expanded',o);if(o)frame.classList.remove('on-lens');playAll(o)}
apple.addEventListener('click',function(e){e.stopPropagation();setOpen(!isOpen)});
frame.addEventListener('click',function(e){if(isOpen&&!e.target.closest('.card')&&!e.target.closest('.apple'))setOpen(false)});
addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen&&!vm.open)setOpen(false)});
/* ---------- Project modal ---------- */
function openModal(p){
  var yid=p.youtube?String(p.youtube).replace(/^.*(?:v=|youtu\.be\/|embed\/)/,'').split(/[?&]/)[0]:'';
  var h=p.image?'<img class="vm-img" src="'+esc(p.image)+'" alt="'+esc(p.title||'Project')+' thumbnail">':p.video?'<video controls autoplay muted loop playsinline preload="metadata" src="'+esc(p.video)+'"'+(p.poster?' poster="'+esc(p.poster)+'"':'')+'></video>':yid?'<iframe style="width:100%;aspect-ratio:16/9;border:0;border-radius:12px" src="https://www.youtube.com/embed/'+esc(yid)+'?autoplay=1&rel=0" allow="autoplay; encrypted-media" allowfullscreen></iframe>':p.poster?'<img class="vm-img" width="1280" height="720" decoding="async" src="'+esc(p.poster)+'" alt="'+esc(p.title||'Project')+' thumbnail">':'<div class="vm-empty">OPEN GITHUB / LIVE DEMO BELOW</div>';
  h+='<h3>'+esc(p.title)+'</h3><p>'+esc(p.desc||'Details coming soon.')+'</p><div class="vm-links">'+
    (p.github?'<a href="'+esc(p.github)+'" target="_blank" rel="noopener">GitHub</a>':'')+(p.demo?'<a href="'+esc(p.demo)+'" target="_blank" rel="noopener">Live demo</a>':'')+'</div>'+
    (p.demo?'<p class="vm-note">Live demo runs on a free server — first load may take ~30 seconds to wake up.</p>':'');
  $('#vmBody').innerHTML=h;if(vm.showModal)vm.showModal();else vm.setAttribute('open','')}
spin.addEventListener('click',function(e){var c=e.target.closest('.card');if(c&&P[+c.dataset.i])openModal(P[+c.dataset.i])});
spin.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var c=e.target.closest('.card');
  if(c&&P[+c.dataset.i]){e.preventDefault();openModal(P[+c.dataset.i])}});
$('#vmClose').addEventListener('click',function(){vm.close()});
vm.addEventListener('click',function(e){if(e.target===vm)vm.close()});
vm.addEventListener('close',function(){$('#vmBody').innerHTML=''});
/* ---------- Logo intro popup (Watch intro button) ---------- */
var introDlg=$('#introDlg'),introFrame=$('#introFrame');
[].forEach.call(document.querySelectorAll('[data-intro]'),function(b){b.addEventListener('click',function(){
  introFrame.src='intro.html?embed=1';if(introDlg.showModal)introDlg.showModal();else introDlg.setAttribute('open','')})});
$('#introClose').addEventListener('click',function(){introDlg.close()});
introDlg.addEventListener('click',function(e){if(e.target===introDlg)introDlg.close()});
introDlg.addEventListener('close',function(){introFrame.src='about:blank'});
/* ---------- Pointer: cursor ring, robot lens, parallax ---------- */
var headX=0,headY=0,pupX=0,pupY=0,tiltA=0,heroHead=$('#heroHead'),pups=[].slice.call(document.querySelectorAll('.pup'));
/* Robot-er chokh: mouse-er dike take, mathay mathay blink kore */
(function blink(){robotSvg.classList.add('blink');setTimeout(function(){robotSvg.classList.remove('blink')},130);
  setTimeout(blink,Math.random()<.25?380:2200+Math.random()*3300)})();
var tx=0,ty=0,x=0,y=0,rx=-999,ry=-999,cx=-999,cy=-999,lx=-999,ly=-999,lastU=0;
if(fine){
  addEventListener('mousemove',function(e){
    ring.classList.add('on');rx=e.clientX;ry=e.clientY;
    if(cx<-900){cx=rx;cy=ry;lx=rx;ly=ry}
    var r=frame.getBoundingClientRect();
    frame.style.setProperty('--mx',(e.clientX-r.left)+'px');frame.style.setProperty('--my',(e.clientY-r.top)+'px');
    tx=(e.clientX/innerWidth-.5);ty=(e.clientY/innerHeight-.5);
    var inside=e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom;
    frame.classList.toggle('on-lens',inside&&!isOpen);
  });
  document.addEventListener('mouseleave',function(){ring.classList.remove('on');frame.classList.remove('on-lens')});
  [].forEach.call(document.querySelectorAll('a,button,.card'),function(el){
    el.addEventListener('mouseenter',function(){ring.classList.add('big')});
    el.addEventListener('mouseleave',function(){ring.classList.remove('big')})});
}
/* ---------- Shared helpers ---------- */
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function pad(n){return String(n).padStart(2,'0')}
var reveals=[];
/* Boro title: okkhor gulo scroll-er sathe jole. "~" prefix = orange (line ba word) */
function addTitle(el,lines){
  el.innerHTML=lines.map(function(line,k){var lo=line.charAt(0)==='~';if(lo)line=line.slice(1);
    return '<span class="ln'+(lo?' o':'')+'">'+line.split(' ').map(function(w){var wo=w.charAt(0)==='~';if(wo)w=w.slice(1);
      return '<span class="w'+(wo?' o':'')+'">'+w.split('').map(function(ch){return '<i>'+esc(ch)+'</i>'}).join('')+'</span>'}).join(' ')+'</span>'}).join('');
  el.setAttribute('aria-label',lines.join(' ').replace(/~/g,''));
  reveals.push({el:el,l:[].slice.call(el.querySelectorAll('i'))});
}
/* Player-er pashe blink kora orange LED light */
function addLeds(box){var pos=[[-2.2,24,0],[-1.4,68,90],[101.2,18,0],[102,58,90],[30,-4,0],[74,104.5,0]];
  pos.forEach(function(p,i){var e=document.createElement('i');e.className='led';
    e.style.cssText='left:'+p[0]+'%;top:'+p[1]+'%;transform:rotate('+p[2]+'deg);--d:'+(2.4+i*.7)+'s;--dl:'+(i*.55)+'s';box.appendChild(e)})}
/* Cursor-er pichone ashe play button. Player-er upor pointer hide hoy */
var players=[];
function makePlayer(screen,btn,labelEl,cfg,label){
  var o={s:screen,b:btn,x:.5,y:.55,tx:.5,ty:.55,tt:0};players.push(o);
  screen.addEventListener('mousemove',function(e){var r=screen.getBoundingClientRect();o.tx=clamp((e.clientX-r.left)/r.width,.06,.94);o.ty=clamp((e.clientY-r.top)/r.height,.12,.84)});
  screen.addEventListener('mouseenter',function(){ring.classList.add('hide')});
  screen.addEventListener('mouseleave',function(){o.tx=.5;o.ty=.55;ring.classList.remove('hide')});
  screen.addEventListener('click',function(){
    if(screen.classList.contains('playing'))return;
    if(cfg.video)screen.insertAdjacentHTML('beforeend','<video controls autoplay playsinline preload="metadata" src="'+esc(cfg.video)+'"></video>');
    else if(cfg.youtube){var id=String(cfg.youtube).replace(/^.*(?:v=|youtu\.be\/|embed\/)/,'').split(/[?&]/)[0];
      screen.insertAdjacentHTML('beforeend','<iframe src="https://www.youtube.com/embed/'+esc(id)+'?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>')}
    else{labelEl.textContent='VIDEO UNAVAILABLE';clearTimeout(o.tt);o.tt=setTimeout(function(){labelEl.textContent=label},2200);return}
    screen.classList.add('playing');ring.classList.remove('hide')});
  addLeds(screen.parentNode);
}
/* ---------- Section 02: Showreel ---------- */
var R=C.showreel||{},reelTitle=$('#reelTitle'),statsEl=$('#stats');
$('#eyN').textContent=R.eyebrow[0];$('#eyT').textContent=R.eyebrow[1];$('#reelCopy').textContent=R.copy;$('#playLabel').textContent=R.playLabel;
addTitle(reelTitle,R.headline);
$('#poster').innerHTML=R.poster?'<img class="full" width="1280" height="720" loading="lazy" decoding="async" src="'+esc(R.poster)+'" alt="Showreel poster">':
  '<img class="p-photo" width="1600" height="893" loading="lazy" decoding="async" src="'+esc(C.images.photo)+'" alt="" onerror="this.remove()">'+
  '<div class="p-copy"><p class="p-tag">'+esc(R.posterTag)+'</p><div class="p-t1">'+esc(R.posterTitle[0])+'</div><div class="p-t2">'+esc(R.posterTitle[1])+'</div>'+
  '<div class="p-feat">'+R.features.map(function(f){return '<div><span>'+esc(f[0])+'</span>'+esc(f[1])+'</div>'}).join('')+'</div></div>';
statsEl.innerHTML=C.stats.map(function(s){
  return '<div class="stat"><div class="v"><span class="num">0</span><u>'+esc(s.suffix)+'</u></div><div class="lb">'+esc(s.label)+'</div><div class="ruler"><i class="f"></i><i class="k"></i></div></div>'}).join('');
var statEls=[].slice.call(statsEl.children);
makePlayer($('#pscreen'),$('#playbtn'),$('#playLabel'),R,R.playLabel);
/* ---------- Section 03: My Story ---------- */
var S=C.story||{};
$('#stN').textContent=S.eyebrow[0];$('#stT').textContent=S.eyebrow[1];$('#splayLabel').textContent=S.playLabel;
addTitle($('#storyTitle'),S.headline);
$('#sposter').innerHTML=S.poster?'<img class="full" width="1280" height="720" loading="lazy" decoding="async" src="'+esc(S.poster)+'" alt="My story poster">':
  '<div class="s-copy"><h4>'+esc(S.posterTitle)+'</h4>'+S.steps.map(function(st,i){return '<div class="s-step"><b>0'+(i+1)+'</b><strong>'+esc(st[0])+'</strong><span>'+esc(st[1])+'</span></div>'}).join('')+'</div>';
makePlayer($('#sscreen'),$('#splay'),$('#splayLabel'),S,S.playLabel);
/* ---------- Section 04: Work ---------- */
var K=C.work||{cats:[]},cats=K.categories||[],tabsEl=$('#tabs'),catsEl=$('#cats');
$('#wkN').textContent=K.eyebrow;addTitle($('#workTitle'),[K.title]);
tabsEl.style.setProperty('--n',cats.length);
tabsEl.innerHTML=cats.map(function(c,i){return '<a class="tab" href="#cat'+i+'" data-i="'+i+'"><small>V'+(i+1)+'</small><strong>'+esc(c.short||c.title)+'</strong><i class="tb"><i class="tf"></i></i></a>'}).join('');
catsEl.innerHTML=cats.map(function(c,i){
  var items=c.items&&c.items.length?c.items:[{title:'',ph:1},{title:'',ph:1}];
  return '<div class="cat" id="cat'+i+'"><div class="chead"><span class="cico">'+esc(c.icon||'\u25b6')+'</span><div><small>0'+(i+1)+'</small><h3>'+esc(c.title)+'</h3></div>'+
    '<span class="cnt">'+(c.items&&c.items.length?c.items.length+' DEMO VIDEO':'COMING SOON')+'</span></div>'+
    '<div class="cgrid '+(c.ratio==='port'?'port':'')+'">'+items.map(function(it,j){
      return '<div class="vwrap"><button class="vcard" type="button" data-c="'+i+'" data-k="'+j+'" aria-label="Play demo: '+esc(it.title||c.title)+'"><div class="vth">'+
        (it.poster?'<img width="1280" height="720" loading="lazy" decoding="async" src="'+esc(it.poster)+'" alt="'+esc(it.title||c.title)+' thumbnail">':'<div class="vph" style="width:100%;height:100%"><span>'+esc(it.title||c.title)+'</span><small>OPEN PROJECT</small></div>')+
        '</div><i class="vpl"></i><em>PLAY DEMO</em></button>'+
        '<div class="vmeta">'+(it.outcome?'<p class="vout">'+esc(it.outcome)+'</p>':'')+(it.tech?'<p class="vtech">'+esc(it.tech)+'</p>':'')+
        '<div class="vlinks">'+(it.demo?'<a href="'+esc(it.demo)+'" target="_blank" rel="noopener">Live Demo \u2197</a>':'')+(it.github?'<a href="'+esc(it.github)+'" target="_blank" rel="noopener">GitHub Code \u2197</a>':'')+'</div></div></div>'}).join('')+'</div></div>'}).join('');
catsEl.addEventListener('click',function(e){var b=e.target.closest('.vcard');if(!b)return;var c=cats[+b.dataset.c],it=(c.items||[])[+b.dataset.k]||{title:c.title};
  openModal({title:it.title||c.title,desc:it.desc||'',video:it.video,youtube:it.youtube,poster:it.poster,github:it.github,demo:it.demo})});
/* Play button card-er bhitore cursor-er sathe sathe chole (pointer hide hoy) */
var vstates=[].map.call(catsEl.querySelectorAll('.vcard'),function(card){var o={c:card,x:.5,y:.5,tx:.5,ty:.5};
  card.addEventListener('mousemove',function(e){var r=card.getBoundingClientRect();o.tx=.5;o.ty=.5});
  card.addEventListener('mouseenter',function(){ring.classList.add('hide')});
  card.addEventListener('mouseleave',function(){o.tx=.5;o.ty=.5;ring.classList.remove('hide')});
  return o});
function workOffset(){var o=Math.ceil(tabsEl.getBoundingClientRect().height)+(innerWidth<=640?72:76);document.documentElement.style.setProperty('--work-offset',o+'px');return o}workOffset();addEventListener('resize',workOffset);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(workOffset);tabsEl.addEventListener('click',function(e){var t=e.target.closest('.tab');if(!t)return;e.preventDefault();
  scrollTo({top:document.getElementById('cat'+t.dataset.i).getBoundingClientRect().top+scrollY-workOffset(),behavior:'smooth'})});
/* ---------- Section 05: Before & After (problem -> result, 5 demo projects) ---------- */
var B=C.beforeAfter||{items:[]};
$('#baN').textContent=B.eyebrow[0];$('#baT').textContent=B.eyebrow[1];addTitle($('#baTitle'),[B.title]);
var baCopyEl=$('#baCopy');if(baCopyEl)baCopyEl.textContent=B.copy||'';
var baTabsEl=$('#baTabs'),baPanelEl=$('#baPanel'),baCur=0;
function baRender(){
  var it=B.items[baCur]||{};
  [].forEach.call(baTabsEl.children,function(b,i){
    var on=i===baCur;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;
  });
  baPanelEl.setAttribute('aria-label',it.title||'Project');
  baPanelEl.innerHTML=
    '<figure class="ba-shot"><img loading="lazy" decoding="async" src="'+esc(it.poster)+'" alt="'+esc(it.title)+' demo poster" width="1280" height="720">'+
    '<span class="ba-demo">'+esc(B.label||'DEMO PROJECT')+'</span></figure>'+
    '<div class="ba-body"><h3>'+esc(it.title)+'</h3>'+
    '<div class="ba-cols">'+
      '<div class="ba-col prob"><h4><i aria-hidden="true">\u2715</i> PROBLEM</h4><p>'+esc(it.problem)+'</p></div>'+
      '<span class="ba-arrow" aria-hidden="true">\u2192</span>'+
      '<div class="ba-col res"><h4><i aria-hidden="true">\u2713</i> RESULT</h4><p>'+esc(it.result)+'</p></div>'+
    '</div>'+
    '<p class="ba-tech">'+esc(it.tech||'')+'</p>'+
    '<div class="ba-links">'+(it.demo?'<a href="'+esc(it.demo)+'" target="_blank" rel="noopener">Live Demo \u2197</a>':'')+
    (it.github?'<a href="'+esc(it.github)+'" target="_blank" rel="noopener">GitHub Code \u2197</a>':'')+'</div></div>';
}
baTabsEl.innerHTML=B.items.map(function(it,i){
  return '<button class="ba-tab" type="button" role="tab" data-i="'+i+'" aria-selected="'+(i===0)+'"><b>0'+(i+1)+'</b>'+esc(it.tab||it.title)+'</button>';
}).join('');
baTabsEl.addEventListener('click',function(e){var b=e.target.closest('.ba-tab');if(!b)return;baCur=+b.dataset.i;baRender()});
baTabsEl.addEventListener('keydown',function(e){
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault();
  baCur=(baCur+(e.key==='ArrowRight'?1:-1)+B.items.length)%B.items.length;baRender();
  baTabsEl.children[baCur].focus();
});
if(B.items.length)baRender();
/* ---------- Section 06: Services ---------- */
var V=C.services||{cards:[]};
$('#svN').textContent=V.eyebrow[0];$('#svT').textContent=V.eyebrow[1];addTitle($('#svTitle'),V.title);$('#svCopy').textContent=V.copy;
$('#svGrid').innerHTML=V.cards.map(function(c,i){return '<article class="scard"><div class="shead"><span class="sico">'+esc(c.icon)+'</span><small class="sn">'+esc(c.package||('#'+(i+1)))+'</small></div><h3>'+esc(c.title)+'</h3>'+
  (c.bestFor?'<p class="sbest">'+esc(c.bestFor)+'</p>':'')+
  (c.desc?'<p class="sdesc">'+esc(c.desc)+'</p>':'')+
  (c.deliverables?'<div class="sblock"><h4>Deliverables</h4><ul>'+c.deliverables.map(function(d){return '<li>'+esc(d)+'</li>'}).join('')+'</ul></div>':'')+
  (c.process?'<div class="sblock"><h4>Process</h4><p>'+esc(c.process)+'</p></div>':'')+
  (c.timeline?'<div class="sblock"><h4>Timeline</h4><p>'+esc(c.timeline)+'</p></div>':'')+
  (c.pricing?'<p class="sprice">'+esc(c.pricing)+' <a href="#contact">Ask on WhatsApp / Email \u2197</a></p>':'')+
  '<div class="schips">'+c.chips.map(function(ch){var ext=/^https?:/.test(ch[1]);return '<a href="'+esc(ch[1])+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+esc(ch[0])+' <u>\u2197</u></a>'}).join('')+'</div>'+
  '<a class="scard-cta" href="#contact" data-service="'+esc(c.title)+'" data-track="package_cta">'+esc(c.cta||'Start a project')+' \u2197</a></article>'}).join('');
var trustEl=$('#trustStrip');
if(trustEl&&V.trust)trustEl.innerHTML='<p class="trust-label">PROOF YOU CAN CHECK</p><div class="trust-row">'+V.trust.map(function(x){
  var ext=/^https?:/.test(x[2]);return '<a href="'+esc(x[2])+'"'+(ext?' target="_blank" rel="noopener"':'')+'><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></a>'}).join('')+'</div>';
var procEl=$('#processBox');
if(procEl&&V.process)procEl.innerHTML='<h3>'+esc(V.processTitle||'How we work together')+'</h3><ol class="process-row">'+V.process.map(function(s){
  return '<li><b>'+esc(s[0])+'</b><h4>'+esc(s[1])+'</h4><p>'+esc(s[2])+'</p></li>'}).join('')+'</ol>';
/* ---------- Section 07: Feedback (3D coverflow, drag kore ghorano jay) ---------- */
var F=C.feedback||{items:[]};
$('#fbN').textContent=F.eyebrow[0];$('#fbT').textContent=F.eyebrow[1];addTitle($('#fbTitle'),F.title);$('#fbCopy').textContent=F.copy;
var fitems=F.items&&F.items.length?F.items:[{ph:1},{ph:1},{ph:1}],flowEl=$('#flow'),fprev=$('#fPrev'),fnext=$('#fNext'),fdots=$('#fDots'),fcur=0;
flowEl.innerHTML=fitems.map(function(it,i){return '<article class="fc" data-i="'+i+'">'+(it.image?'<figure class="fshot"><img loading="lazy" decoding="async" src="'+esc(it.image)+'" alt="WhatsApp feedback screenshot from '+esc(it.name||'a student')+'" draggable="false"></figure>'+
  '<div class="fcap"><blockquote>&ldquo;'+esc(it.text||'')+'&rdquo;</blockquote>'+(it.en?'<p class="ftrans"><span>EN</span>'+esc(it.en)+'</p>':'')+'<h3>'+esc(it.name||'Student')+'</h3>'+(it.role?'<p>'+esc(it.role)+'</p>':'')+'</div>':
  '<div class="fph"><b>\u201c</b><p>'+esc(it.text||'')+'</p><small>'+esc(it.name||'Feedback')+'</small></div>')+
  '<button class="zoom" type="button" aria-label="Read feedback screenshot full size">+</button></article>'}).join('');
fdots.innerHTML=fitems.map(function(_,i){return '<button type="button" aria-label="Go to feedback '+(i+1)+' of '+fitems.length+'"></button>'}).join('');
var fcs=[].slice.call(flowEl.children),fds=[].slice.call(fdots.children);
function layoutFlow(){var w=fcs[0].offsetWidth;
  fcs.forEach(function(el,i){var o=i-fcur,a=Math.abs(o);
    el.style.transform='translateX('+(o*w*.6)+'px) translateZ('+(-a*140)+'px) rotateY('+(-o*34)+'deg)';
    el.style.opacity=a>2?0:(1-a*.3);el.style.zIndex=10-a;el.style.pointerEvents=a>2?'none':'auto';el.classList.toggle('on',o===0)});
  fds.forEach(function(d,i){d.classList.toggle('on',i===fcur)});fprev.disabled=fcur===0;fnext.disabled=fcur===fcs.length-1}
function goFlow(n){fcur=clamp(n,0,fcs.length-1);layoutFlow()}
fprev.addEventListener('click',function(){goFlow(fcur-1)});fnext.addEventListener('click',function(){goFlow(fcur+1)});
fds.forEach(function(d,i){d.addEventListener('click',function(){goFlow(i)})});
flowEl.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){e.preventDefault();goFlow(fcur-1)}else if(e.key==='ArrowRight'){e.preventDefault();goFlow(fcur+1)}});
var fx0=null,fmoved=false;
flowEl.addEventListener('pointerdown',function(e){fx0=e.clientX;fmoved=false});
flowEl.addEventListener('pointermove',function(e){if(fx0==null||fmoved)return;var dx=e.clientX-fx0;if(Math.abs(dx)>50){fmoved=true;goFlow(fcur+(dx<0?1:-1))}});
addEventListener('pointerup',function(){fx0=null});
flowEl.addEventListener('click',function(e){if(fmoved)return;var z=e.target.closest('.zoom'),c=e.target.closest('.fc');if(!c)return;var i=+c.dataset.i;
  if(z){var it=fitems[i];openModal({title:it.name||'Feedback',image:it.image,desc:it.text||''})}else if(i!==fcur)goFlow(i)});
addEventListener('resize',layoutFlow);layoutFlow();
/* ---------- Section 08: About ---------- */
var A=C.about||{};
function md(s){return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}
$('#abN').textContent=A.eyebrow[0];$('#abT').textContent=A.eyebrow[1];addTitle($('#abTitle'),A.title);$('#abLead').innerHTML=md(A.lead);
$('#abCard').innerHTML='<span class="aic">'+esc(A.card.icon)+'</span><div><h4>'+esc(A.card.title)+'</h4>'+A.card.lines.map(function(l){return '<p>'+esc(l)+'</p>'}).join('')+'</div>';
$('#abTools').innerHTML='<small>'+esc(A.toolsLabel)+'</small>'+A.tools.map(function(t,i){return '<span class="tool"><i style="--h:'+(210+i*28)+'">'+esc(t[0])+'</i>'+esc(t[1])+'</span>'}).join('');
var abWrap=$('#abWrap'),abStage=$('#abStage'),abFig=$('#abPhoto');
abFig.innerHTML='<img width="900" height="1205" loading="lazy" decoding="async" src="'+esc(A.photo||C.images.photo)+'" alt="'+esc(C.alt)+'"><div class="glare"></div><div class="shine"></div><figcaption><i></i>'+esc(A.caption)+'</figcaption>';
abStage.style.setProperty('--focus',A.focus||'50% 50%');
for(var ei=0;ei<16;ei++){var em=document.createElement('i');em.className='ember';
  em.style.cssText='left:'+(8+Math.random()*84).toFixed(1)+'%;--s:'+(2+Math.random()*3).toFixed(1)+'px;--d:'+(4+Math.random()*5).toFixed(1)+'s;--dl:'+(-Math.random()*8).toFixed(1)+'s;--dx:'+((Math.random()-.5)*60).toFixed(0)+'px';abFig.appendChild(em)}
(A.chips||[]).forEach(function(t,i){var c=document.createElement('span');c.className='a-chip ac'+(i+1);c.innerHTML='<i></i>'+esc(t);abWrap.appendChild(c)});
if(fine&&!calm){
  abWrap.addEventListener('mousemove',function(e){var r=abStage.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    abStage.style.setProperty('--rx',(-py*9).toFixed(2)+'deg');abStage.style.setProperty('--ry',(px*11).toFixed(2)+'deg');
    abWrap.style.setProperty('--ix',(px*-16).toFixed(1)+'px');abWrap.style.setProperty('--iy',(py*-12).toFixed(1)+'px');
    abStage.style.setProperty('--gx',((px+.5)*100).toFixed(1)+'%');abStage.style.setProperty('--gy',((py+.5)*100).toFixed(1)+'%')});
  abWrap.addEventListener('mouseleave',function(){abStage.style.setProperty('--rx','0deg');abStage.style.setProperty('--ry','0deg');abWrap.style.setProperty('--ix','0px');abWrap.style.setProperty('--iy','0px')})}
/* ---------- Experience timeline, education, recommendation ---------- */
var CR=C.career||{};
if(CR.experience){
  $('#exT').textContent=CR.experienceLabel||'EXPERIENCE';
  addTitle($('#exTitle'),[CR.experienceTitle||'Experience ~timeline']);
  $('#expList').innerHTML=CR.experience.map(function(e){
    return '<li class="exp-item"><span class="exp-dot" aria-hidden="true"></span><div class="exp-main"><h4>'+esc(e.role)+'</h4><p>'+esc(e.org)+'</p></div><span class="exp-period">'+esc(e.period)+'</span></li>';
  }).join('');
  var ED=CR.education||{};
  $('#eduCard').innerHTML='<small>'+esc(ED.label||'EDUCATION')+'</small><h4>'+esc(ED.degree)+'</h4><p>'+esc(ED.school)+'</p><span class="exp-period">'+esc(ED.period)+'</span>';
  var recs=CR.recommendations||(CR.recommendation?[CR.recommendation]:[]);
  var recGrid=$('#recGrid');
  if(recGrid)recGrid.innerHTML=recs.map(function(RC){
    return '<article class="rec-card"><small>LINKEDIN RECOMMENDATION</small>'+
      (RC.quote?'<blockquote>&ldquo;'+esc(RC.quote)+'&rdquo;</blockquote>':'<p class="rec-note">Recommended Md. Roni Mahabub on LinkedIn.</p>')+
      '<h4>'+esc(RC.name)+'</h4><p>'+esc(RC.role)+'</p>'+
      '<a class="rec-link" href="'+esc(RC.href||CR.recommendationHref||'https://www.linkedin.com/in/ronimahabub')+'" target="_blank" rel="noopener">View on LinkedIn \u2197</a></article>';
  }).join('');
}
/* ---------- Achievements & certifications (LinkedIn) ---------- */
var ACH=C.achievements||{},achWrap=$('#achWrap');
if(achWrap&&ACH.certifications){
  achWrap.innerHTML='<div class="career-head ach-head"><p class="eyebrow pill"><span>'+esc(ACH.label||'ACHIEVEMENTS')+'</span></p><h3 class="career-title" id="achTitle"></h3></div>'+
  '<div class="ach-stats">'+(ACH.stats||[]).map(function(s){return '<div class="ach-stat"><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></div>'}).join('')+'</div>'+
  '<div class="ach-grid">'+ACH.certifications.map(function(ct){return '<article class="ach-card"><small>CERTIFICATION</small><h4>'+esc(ct.name)+'</h4><p>'+esc(ct.issuer)+'</p><span class="exp-period">'+esc(ct.date)+'</span></article>'}).join('')+'</div>'+
  '<div class="ach-gallery">'+(ACH.photos||[]).map(function(ph){return '<figure class="ach-photo"><img src="'+esc(ph.src)+'" alt="'+esc(ph.alt||ph.caption)+'" loading="lazy" decoding="async"><figcaption><h4>'+esc(ph.caption)+'</h4><p>'+esc(ph.sub||'')+'</p>'+(ph.href?'<a class="rec-link" href="'+esc(ph.href)+'" target="_blank" rel="noopener">'+esc(ph.linkLabel||'View post \u2197')+'</a>':'')+'</figcaption></figure>'}).join('')+'</div>'+
  '<div class="ach-skills"><small>'+esc(ACH.skillsLabel||'TOP SKILLS')+'</small><div>'+(ACH.skills||[]).map(function(s){return '<span class="ach-chip">'+esc(s)+'</span>'}).join('')+'</div></div>'+
  '<a class="rec-link ach-link" href="'+esc(ACH.href||'https://www.linkedin.com/in/ronimahabub')+'" target="_blank" rel="noopener">View certifications on LinkedIn \u2197</a>';
  addTitle($('#achTitle'),[ACH.title||'Certifications & ~achievements']);
}
/* ---------- Section 09: Our Solution ---------- */
var O=C.solution||{};
$('#soN').textContent=O.eyebrow[0];$('#soT').textContent=O.eyebrow[1];addTitle($('#soTitle'),O.title);
$('#vs').innerHTML='<div class="vs-l"><h5>'+esc(O.problemLabel)+'</h5>'+O.problems.map(function(p){return '<p><i class="x">\u2715</i>'+esc(p)+'</p>'}).join('')+'</div>'+
  '<span class="vs-arrow">\u2192</span><div class="vs-r"><h5>'+esc(O.solutionLabel)+'</h5>'+O.solutions.map(function(p){return '<p><i class="ck">\u2713</i>'+esc(p)+'</p>'}).join('')+'</div>';
var vsEl=$('#vs'),vsRows=[].slice.call(vsEl.querySelectorAll('p'));
/* ---------- Section 10: FAQ (ekbar-e ekta khule) ---------- */
var Q=C.faq||{items:[]},faqList=$('#faqList');
$('#fqN').textContent=Q.eyebrow[0];$('#fqT').textContent=Q.eyebrow[1];addTitle($('#fqTitle'),Q.title);$('#fqCopy').textContent=Q.copy;
faqList.innerHTML=Q.items.map(function(it,i){return '<div class="fq'+(i===0?' open':'')+'"><button type="button" aria-expanded="'+(i===0)+'"><b>0'+(i+1)+'</b><span class="q">'+esc(it.q)+'</span><i class="pm"></i></button><div class="fa"><div><p>'+esc(it.a)+'</p></div></div></div>'}).join('');
faqList.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var item=b.parentNode,was=item.classList.contains('open');
  [].forEach.call(faqList.children,function(f){f.classList.remove('open');f.firstChild.setAttribute('aria-expanded','false')});
  if(!was){item.classList.add('open');b.setAttribute('aria-expanded','true')}});
/* ---------- Section 11: Contact + footer ---------- */
var T=C.contact||{};
$('#ctN').textContent=T.eyebrow[0];$('#ctT').textContent=T.eyebrow[1];addTitle($('#ctTitle'),T.title);
var mail='mailto:'+T.email;
function gmailUrl(subject){return 'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(T.email)+'&su='+encodeURIComponent(subject)+'&body='+encodeURIComponent('Hello Roni,\n\nI saw your portfolio and want to discuss a project.\n\nProject details:\n')}
var waNum=(T.whatsappNumber||'').replace(/[^0-9]/g,'');
var waHref=waNum?'https://wa.me/'+waNum+'?text='+encodeURIComponent('Hello Roni, I saw your portfolio and want to discuss a project.'):null;
$('#ctBook').href=T.bookUrl||gmailUrl('Project conversation');$('#ctBook').target='_blank';$('#ctBook').rel='noopener';
$('#ctBook span').textContent=T.bookLabel;
var ctW=$('#ctWhats');if(waHref)ctW.href=waHref;else ctW.style.display='none';
$('#ctMail').href=mail+'?subject='+encodeURIComponent('Project conversation');
var copyBtn=$('#ctCopy');copyBtn.querySelector('small').textContent=T.emailLabel;copyBtn.querySelector('b').textContent=T.email;
copyBtn.addEventListener('click',function(){
  var em=copyBtn.querySelector('em');
  function done(){em.textContent='Copied \u2713';copyBtn.classList.add('copied');setTimeout(function(){em.textContent='Copy';copyBtn.classList.remove('copied')},2200)}
  function fallback(){var ta=document.createElement('textarea');ta.value=T.email;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){em.textContent=T.email}ta.remove()}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(T.email).then(done,fallback);else fallback();
});
var mW=$('#mWhats');
if(mW){if(waHref)mW.href=waHref;else mW.style.display='none'}
$('#ctChips').innerHTML=T.topics.map(function(t){return '<a href="'+gmailUrl(t)+'" target="_blank" rel="noopener">'+esc(t)+'</a>'}).join('');
var GH='<svg viewBox="0 0 24 24" width="24" height="24" fill="#fff" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>';
var ICONS={GitHub:GH,LinkedIn:'in',Kaggle:'k'};
$('#ctSoc').innerHTML=C.social.map(function(s){return '<a href="'+esc(s.href)+'" target="_blank" rel="noopener" data-n="'+esc(s.name)+'" aria-label="'+esc(s.name)+'">'+(ICONS[s.name]||esc(s.label))+'</a>'}).join('');
$('#ftTag').textContent=T.tagline;$('#ftCopy').textContent=T.copyright;
/* ---------- Booking + lead form (WhatsApp / Gmail / mailto; nothing auto-sends) ---------- */
var callEl=$('#ctCall');
if(callEl){callEl.querySelector('span').textContent=T.bookCallLabel||'Book a short intro call';
  callEl.href=T.bookUrl||(waNum?'https://wa.me/'+waNum+'?text='+encodeURIComponent('Hello Roni, I want to book a short intro call about a project. Please share a time that works for you.'):gmailUrl('Book a short intro call'));}
var leadForm=$('#leadForm');
if(leadForm){
  var leadStatus=$('#leadStatus'),sendVia='whatsapp';
  leadForm.addEventListener('click',function(e){var b=e.target.closest('[data-send]');if(b)sendVia=b.dataset.send});
  document.addEventListener('click',function(e){var a=e.target.closest('[data-service]');if(!a)return;
    var sel=$('#leadService');if(sel)sel.value=a.dataset.service;});
  leadForm.addEventListener('submit',function(e){e.preventDefault();
    var fd=new FormData(leadForm),name=String(fd.get('name')||'').trim(),reply=String(fd.get('reply')||'').trim(),
        service=String(fd.get('service')||''),timeline=String(fd.get('timeline')||''),msg=String(fd.get('message')||'').trim();
    if(!name||!reply||!msg){leadStatus.textContent='Please add your name, a reply contact, and a short description — then send.';return}
    var body='Hello Roni,\n\nName: '+name+'\nReply to: '+reply+'\nI need: '+service+'\nTimeline: '+timeline+'\n\nProject details:\n'+msg;
    leadStatus.textContent='Opening '+(sendVia==='whatsapp'?'WhatsApp':sendVia==='gmail'?'Gmail':'your mail app')+' with your brief filled in — press send there to finish.';
    if(sendVia==='whatsapp'&&waNum)window.open('https://wa.me/'+waNum+'?text='+encodeURIComponent(body),'_blank','noopener');
    else if(sendVia==='gmail')window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(T.email)+'&su='+encodeURIComponent('Project brief: '+service)+'&body='+encodeURIComponent(body),'_blank','noopener');
    else location.href=mail+'?subject='+encodeURIComponent('Project brief: '+service)+'&body='+encodeURIComponent(body);
  });
}
/* Sticky mobile CTA: contact section-e gele hide (overlap na) */
var stickyCta=$('.mobile-cta'),contactSec=$('#contact');
if(stickyCta&&contactSec&&'IntersectionObserver' in window)
  new IntersectionObserver(function(en){stickyCta.classList.toggle('hide',en[0].isIntersecting)},{threshold:.12}).observe(contactSec);
/* ---------- Analytics placeholder: config-e ID na dile kichui load hoy na ---------- */
var AN=C.analytics||{};
if(AN.gaMeasurementId){var gs=document.createElement('script');gs.async=true;
  gs.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(AN.gaMeasurementId);document.head.appendChild(gs);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  gtag('js',new Date());gtag('config',AN.gaMeasurementId);}
if(AN.plausibleDomain){var ps=document.createElement('script');ps.defer=true;ps.dataset.domain=AN.plausibleDomain;
  ps.src='https://plausible.io/js/script.js';document.head.appendChild(ps);}
document.addEventListener('click',function(e){var a=e.target.closest('[data-track]');if(!a)return;
  if(window.gtag)gtag('event','cta_click',{cta:a.dataset.track});
  if(window.plausible)plausible('CTA Click',{props:{cta:a.dataset.track}});});
$('.foot .brand').addEventListener('click',function(e){e.preventDefault();scrollTo({top:0,behavior:'smooth'})});
/* ---------- Scroll: nav timecode, progress ring, title reveals, counters, work tabs, scrollspy ---------- */
var sbtn=$('#scrollBtn'),sbar=$('#sbar'),secs=[].slice.call(document.querySelectorAll('[data-sec]')),
    navLinks=[].slice.call(document.querySelectorAll('.links a')),tabEls=[].slice.call(tabsEl.children),TOTAL=240,tabTimes=false;
function onScroll(){
  var vh=innerHeight,max=Math.max(1,document.documentElement.scrollHeight-vh),p=clamp(scrollY/max,0,1);
  sbar.style.strokeDashoffset=289*(1-p);sbtn.classList.toggle('up',p>.97);
  reveals.forEach(function(r){var hp=clamp((vh*.9-r.el.getBoundingClientRect().top)/(vh*.42),0,1),n=r.l.length;
    r.l.forEach(function(l,i){l.style.setProperty('--q',clamp(hp*(n+6)-i,0,1).toFixed(3))})});
  var vp=clamp((vh*.92-vsEl.getBoundingClientRect().top)/(vh*.45),0,1);
  vsRows.forEach(function(r,i){var q=clamp(vp*1.6-(i%5)*.12,0,1);r.style.opacity=(.15+.85*q).toFixed(3);r.style.transform='translateY('+((1-q)*10).toFixed(1)+'px)'});
  document.querySelector('.nav').style.setProperty('--sp',p.toFixed(4));
  abStage.style.setProperty('--rp',clamp((vh*.95-abStage.getBoundingClientRect().top)/(vh*.55),0,1).toFixed(3));
  var sp=clamp((vh*.96-statsEl.getBoundingClientRect().top)/(vh*.5),0,1);
  statEls.forEach(function(el,i){var q=clamp(sp*1.2-i*.1,0,1),e=1-Math.pow(1-q,3);
    el.querySelector('.num').textContent=Math.round(C.stats[i].value*e);el.style.setProperty('--p',e.toFixed(3))});
  var act=-1;cats.forEach(function(c,i){var r=document.getElementById('cat'+i).getBoundingClientRect();
    var f=clamp((vh*.45-r.top)/Math.max(1,r.height),0,1);tabEls[i].querySelector('.tb').style.setProperty('--f',f.toFixed(3));
    tabEls[i].querySelector('.tf').style.setProperty('--f',f.toFixed(3));if(r.top<vh*.45&&r.bottom>vh*.2)act=i});
  tabEls.forEach(function(t,i){t.classList.toggle('on',i===act)});
  var cur='';secs.forEach(function(s){if(s.getBoundingClientRect().top<vh*.35)cur=s.id});
  navLinks.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)});
}
var scrollQueued=false;addEventListener('scroll',function(){if(scrollQueued)return;scrollQueued=true;requestAnimationFrame(function(){scrollQueued=false;onScroll()})},{passive:true});addEventListener('resize',function(){tabTimes=false;onScroll()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){tabTimes=false;onScroll()});onScroll();
sbtn.addEventListener('click',function(e){e.preventDefault();
  var max=document.documentElement.scrollHeight-innerHeight;
  if(scrollY>=max-40){scrollTo({top:0,behavior:'smooth'});return}
  var next=null;secs.forEach(function(s){var t=s.getBoundingClientRect().top+scrollY;if(!next&&t>scrollY+20)next=t});
  scrollTo({top:next!=null?Math.min(next,max):Math.min(scrollY+innerHeight*.85,max),behavior:'smooth'})});
/* Photo-r jaygar sathe ring, lens, apple hotspot mele rakha */
function place(){
  if(!photo.getAttribute('src'))return;
  var f=frame.getBoundingClientRect(),r=photo.getBoundingClientRect();if(!r.width)return;
  if(Math.abs(r.width-lastU)>1){lastU=r.width;frame.style.setProperty('--u',r.width+'px')}
  headX=r.left+r.width*(564/1101);headY=r.top+r.height*(104/614);
  var ox=r.left-f.left,oy=r.top-f.top;
  ring3d.style.left=(ox+r.width*.53)+'px';ring3d.style.top=(oy+r.height*.43)+'px';
  lensLayer.style.left=ox+'px';lensLayer.style.top=oy+'px';lensLayer.style.width=r.width+'px';lensLayer.style.height=r.height+'px';
  lensLayer.style.setProperty('--lx',(lx-r.left)+'px');lensLayer.style.setProperty('--ly',(ly-r.top)+'px');
  apple.style.left=(ox+r.width*C.apple.x)+'px';apple.style.top=(oy+r.height*C.apple.y)+'px';
}
var heroVisible=true;
if('IntersectionObserver' in window)new IntersectionObserver(function(en){heroVisible=en[0].isIntersecting}).observe(frame);
(function loop(){
  if(document.hidden){requestAnimationFrame(loop);return}
  if(fine&&heroVisible){
    x+=(tx-x)*.07;y+=(ty-y)*.07;cx+=(rx-cx)*.2;cy+=(ry-cy)*.2;lx+=(rx-lx)*.12;ly+=(ry-ly)*.12;
    ring.style.transform='translate('+cx+'px,'+cy+'px)';lens.style.transform='translate('+lx+'px,'+ly+'px)';
    if(!calm){
      word.style.transform='translateX(calc(-50% + '+(x*-22)+'px)) translateY('+(y*-12)+'px)';
      photo.style.transform='translateX(calc(-50% + '+(x*16)+'px)) translateY('+(y*8)+'px)';
      chips.forEach(function(c){var d=+c.dataset.d;c.style.transform='translate('+(x*d*1.6)+'px,'+(y*d)+'px)'});
    }
  }
  if(fine)vstates.forEach(function(o){var dx=o.tx-o.x,dy=o.ty-o.y;if(Math.abs(dx)+Math.abs(dy)>.0005){o.x+=dx*.14;o.y+=dy*.14;o.c.style.setProperty('--px',(o.x*100).toFixed(2)+'%');o.c.style.setProperty('--py',(o.y*100).toFixed(2)+'%')}});
  if(fine)players.forEach(function(o){o.x+=(o.tx-o.x)*.12;o.y+=(o.ty-o.y)*.12;o.b.style.left=(o.x*100)+'%';o.b.style.top=(o.y*100)+'%'});
  if(heroVisible){place();
  var tn=performance.now(),vx=lx>-900?lx-headX:Math.sin(tn*.0007)*90,vy=lx>-900?ly-headY:Math.sin(tn*.0011)*40;
  pupX+=(clamp(vx/140,-1,1)*5.5-pupX)*.15;pupY+=(clamp(vy/140,-1,1)*3.2-pupY)*.15;
  pups.forEach(function(p){p.style.transform='translate('+pupX.toFixed(2)+'px,'+pupY.toFixed(2)+'px)'});
  tiltA+=(clamp(vx/260,-1,1)*6-tiltA)*.08;heroHead.style.transform='rotate('+tiltA.toFixed(2)+'deg) translate('+(pupX*.5).toFixed(2)+'px,'+(pupY*.4).toFixed(2)+'px)';}
  requestAnimationFrame(loop);
})();
/* Subtle section reveal: cards fade up once when scrolled into view */
if(!calm&&'IntersectionObserver' in window){
  document.documentElement.classList.add('js-reveal');
  var rvIO=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('rv-in');rvIO.unobserve(e.target);setTimeout(function(){e.target.style.transitionDelay='0ms'},900)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  [].forEach.call(document.querySelectorAll('.cat,.scard,.fq,.phone,.stat,.vs-l,.vs-r,.a-card,.player'),function(el,i){
    el.classList.add('rv');el.style.transitionDelay=((i%3)*70)+'ms';rvIO.observe(el)});
}
/* WhatsApp: number config-e bosale floating button + contact link dekhabe, khali thakle hidden */
(function(){var num=((C.contact||{}).whatsappNumber||'').replace(/[^0-9]/g,'');if(!num)return;
var href='https://wa.me/'+num+'?text='+encodeURIComponent('Hello Roni, I saw your portfolio and want to discuss a project.');
var a=document.createElement('a');a.className='wa-float';a.href=href;a.target='_blank';a.rel='noopener';
a.setAttribute('aria-label','Chat on WhatsApp');a.title='Chat on WhatsApp';
a.innerHTML='<svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4 29l7.6-2c1.3.7 2.8 1.1 4.4 1.1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3.1.8.8-3-.2-.3a9.6 9.6 0 0 1-1.5-5.1C7.5 10.6 11.3 6.8 16 6.8s8.5 3.8 8.5 8.5-3.8 9.4-8.5 9.4zm4.7-6.6c-.3-.1-1.5-.8-1.8-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a10.4 10.4 0 0 1-5.1-4.4c-.4-.7.4-.6 1-2.1.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 4.1a15.6 15.6 0 0 0 6 5.3c2.2 1.1 2.6.9 3.5.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.5-.3z"/></svg>';
document.body.appendChild(a);
/* contact WhatsApp button is wired in Section 11 */
})();
})();
