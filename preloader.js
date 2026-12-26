/* RM. preloader logic */
(function(){
 var el=document.getElementById('rm-loader');if(!el)return;
 var root=document.documentElement,fill=el.querySelector('.rm-fill'),pct=el.querySelector('.rm-pct');if(!fill||!pct){el.remove();return}
 var MIN=0,MAX=900,t0=Date.now(),loaded=document.readyState==='complete',p=0,done=false;
 root.classList.add('rm-lock');
 for(var i=0;i<6;i++){var e=document.createElement('i');e.className='rm-ember';var s=2+Math.random()*4;
  e.style.cssText='left:'+Math.random()*100+'%;width:'+s+'px;height:'+s+'px;animation-duration:'+(4+Math.random()*5)+'s;animation-delay:'+(-Math.random()*6)+'s;--dx:'+((Math.random()-.5)*160)+'px';el.appendChild(e)}
 window.addEventListener('load',function(){loaded=true});
 function finish(){if(done)return;done=true;el.classList.add('go');
  setTimeout(function(){el.classList.add('out')},40);
  setTimeout(function(){root.classList.remove('rm-lock');el.remove()},350)}
 setTimeout(function(){if(done)return;p=100;fill.style.transform='scaleX(1)';pct.textContent='100%';finish()},MAX+2100);(function tick(){
  var age=Date.now()-t0,ready=(loaded&&age>=MIN)||age>=MAX;
  var target=ready?100:Math.min(92,age/MAX*90);
  p+=(target-p)*.22;if(ready&&p>99.4)p=100;
  fill.style.transform='scaleX('+p/100+')';pct.textContent=Math.round(p)+'%';
  if(p>=100){finish();return}requestAnimationFrame(tick)})();
})();
