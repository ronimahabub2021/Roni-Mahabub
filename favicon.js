/* RM. animated favicon (browser tab-e) */
(function(){
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var S=64,c=document.createElement('canvas');c.width=c.height=S;var x=c.getContext('2d');
 var link=document.querySelector('link[rel~="icon"]');
 if(!link){link=document.createElement('link');link.rel='icon';document.head.appendChild(link)}
 link.type='image/png';
 var pv=document.getElementById('rm-fav-preview'),pvx=pv&&pv.getContext('2d');
 var FA="Anton,Impact,'Arial Narrow',sans-serif",t0=performance.now();
 function rr(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
 function frame(){
  var t=(performance.now()-t0)/1000;
  x.clearRect(0,0,S,S);
  rr(0,0,S,S,14);x.fillStyle='#050505';x.fill();
  var g=x.createRadialGradient(32,38,2,32,38,34);
  g.addColorStop(0,'rgba(255,90,26,'+(.35+.2*Math.sin(t*3))+')');g.addColorStop(1,'rgba(255,90,26,0)');
  rr(0,0,S,S,14);x.fillStyle=g;x.fill();
  x.lineWidth=3;x.lineCap='round';
  x.strokeStyle='rgba(255,106,31,.25)';x.beginPath();x.arc(32,32,28,0,6.283);x.stroke();
  x.strokeStyle='#ff6a1f';x.beginPath();x.arc(32,32,28,t*4,t*4+1.6);x.stroke();
  x.font='400 34px '+FA;x.textBaseline='alphabetic';x.textAlign='left';
  var w1=x.measureText('RM').width,w2=x.measureText('.').width,x0=32-(w1+w2)/2,y0=46;
  var sx=((t*.9)%1.6-.3)*(w1+w2)+x0,tg=x.createLinearGradient(sx-14,0,sx+14,0);
  tg.addColorStop(0,'#fff');tg.addColorStop(.5,'#ffb27a');tg.addColorStop(1,'#fff');
  x.fillStyle=tg;x.fillText('RM',x0,y0);
  x.fillStyle='#ff5a1a';x.fillText('.',x0+w1,y0);
  try{link.href=c.toDataURL('image/png')}catch(e){}
  if(pvx){pvx.clearRect(0,0,128,128);pvx.drawImage(c,0,0,128,128)}
 }
 function start(){frame();setInterval(frame,120)}
 Promise.race([document.fonts.load('400 34px Anton'),new Promise(function(r){setTimeout(r,1500)})]).then(start,start);
})();
