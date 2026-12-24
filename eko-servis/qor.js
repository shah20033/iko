// Yengil mavsumiy qor: saytni sekinlashtirmasdan faqat bosh sahifada.
const canvas = document.getElementById('qor');
if (canvas && document.documentElement.classList.contains('qish') &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
  const ctx = canvas.getContext('2d');
  if (ctx) {
    let w=0,h=0,flakes=[],raf=0,last=0;
    function resize() {
      w=innerWidth; h=innerHeight;
      const ratio=Math.min(1,Math.sqrt(300000/(w*h)));
      canvas.width=Math.max(1,Math.round(w*ratio)); canvas.height=Math.max(1,Math.round(h*ratio));
      ctx.setTransform(ratio,0,0,ratio,0,0);
      flakes=Array.from({length:Math.min(48,Math.max(18,Math.round(w/20)))},()=>({
        x:Math.random()*w,y:Math.random()*h,r:1.4+Math.random()*2.1,v:18+Math.random()*24,p:Math.random()*6
      }));
    }
    const active=()=>!document.hidden && !document.getElementById('v-bosh').hidden && scrollY<h*.8;
    function frame(now) {
      raf=0;
      if (!active()) { ctx.clearRect(0,0,w,h); last=0; return; }
      raf=requestAnimationFrame(frame);
      if(last && now-last<50)return;
      const dt=last?Math.min(.1,(now-last)/1000):0; last=now;
      ctx.clearRect(0,0,w,h);ctx.fillStyle='rgba(231,247,255,.92)';ctx.beginPath();
      for(const f of flakes){
        f.y+=f.v*dt; f.x+=Math.sin(f.p+now/900)*8*dt;
        if(f.y>h+5){f.y=-5;f.x=Math.random()*w;}
        ctx.moveTo(f.x+f.r,f.y);ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
      }
      ctx.fill();
    }
    function wake(){if(active()&&!raf)raf=requestAnimationFrame(frame);}
    resize();wake();
    addEventListener('resize',()=>{resize();wake();},{passive:true});
    addEventListener('scroll',wake,{passive:true});
    addEventListener('hashchange',()=>setTimeout(wake,0));
    document.addEventListener('visibilitychange',wake);
  }
} else if(canvas) canvas.hidden=true;
