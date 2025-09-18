document.addEventListener("DOMContentLoaded", () => {

  // Smooth scroll
  document.querySelectorAll("nav a").forEach(a=>{
    a.addEventListener("click", e=>{
      e.preventDefault();
      const target=document.querySelector(a.getAttribute("href"));
      target.scrollIntoView({behavior:"smooth"});
    });
  });

  // Canvas floating meditation symbols
  const canvas = document.getElementById("bgCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const symbols = ["\u0950", "☸", "✦", "✺", "✧"];
  let floating = [];
  function initFloating() {
    floating = [];
    for(let i=0;i<25;i++){
      floating.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        size:Math.random()*50+25,
        dx:(Math.random()-0.5)*0.3,
        dy:(Math.random()-0.5)*0.3,
        angle:Math.random()*Math.PI*2,
        dAngle:(Math.random()-0.5)*0.002,
        symbol:symbols[Math.floor(Math.random()*symbols.length)],
        opacity:Math.random()*0.5+0.6
      });
    }
  }
  function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    floating.forEach(obj=>{
      ctx.save();
      ctx.translate(obj.x,obj.y);
      ctx.rotate(obj.angle);
      ctx.font = `${obj.size}px 'Josefin Sans', sans-serif`;
      ctx.fillStyle = `rgba(255,255,255,${obj.opacity})`;
      ctx.shadowColor="rgba(255,255,255,0.9)";
      ctx.shadowBlur=25;
      ctx.textAlign="center";
      ctx.fillText(obj.symbol,0,0);
      ctx.restore();
      obj.x+=obj.dx; obj.y+=obj.dy; obj.angle+=obj.dAngle;
      if(obj.x>canvas.width+50)obj.x=-50;
      if(obj.x<-50)obj.x=canvas.width+50;
      if(obj.y>canvas.height+50)obj.y=-50;
      if(obj.y<-50)obj.y=canvas.height+50;
    });
    requestAnimationFrame(animate);
  }
  initFloating(); animate();
  window.addEventListener("resize",()=>{canvas.width=window.innerWidth; canvas.height=window.innerHeight; initFloating();});

  // Accordion
  document.querySelectorAll(".accordion-header").forEach(header=>{
    header.addEventListener("click",()=>{
      const content=header.nextElementSibling;
      const isOpen=content.style.maxHeight && content.style.maxHeight!=="0px";
      document.querySelectorAll(".accordion-content").forEach(c=>{c.style.maxHeight=null;c.style.opacity=0;});
      if(!isOpen){content.style.maxHeight=content.scrollHeight+"px"; setTimeout(()=>content.style.opacity=1,100);}
    });
  });

  // Fade-in on scroll
  const fadeElems=document.querySelectorAll(".fade-section, .fade-card");
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.style.opacity=1;
        entry.target.style.transform="translateY(0)";
      }
    });
  }, {threshold:0.2});
  fadeElems.forEach(el=>observer.observe(el));

  // Ripple + drop sound
  const dropSound = document.getElementById("dropSound");
  document.body.addEventListener("click", e=>{
    const ripple = document.createElement("div");
    ripple.className="ripple";
    ripple.style.left=e.clientX+"px";
    ripple.style.top=e.clientY+"px";
    document.body.appendChild(ripple);
    setTimeout(()=>ripple.remove(),600);
    dropSound.currentTime=0; dropSound.play();
  });

  // Custom cursor
  const cursor = document.createElement("div");
  cursor.classList.add("cursor");
  document.body.appendChild(cursor);
  document.addEventListener("mousemove", e=>{
    cursor.style.top = e.clientY + "px";
    cursor.style.left = e.clientX + "px";
  });

  // Hero floating dots
  const hero = document.querySelector(".hero");
  for(let i=0;i<30;i++){
    const dot = document.createElement("div");
    dot.className = "hero-dot";
    dot.style.top = Math.random()*hero.offsetHeight + "px";
    dot.style.left = Math.random()*hero.offsetWidth + "px";
    dot.style.width = dot.style.height = (Math.random()*6+4)+"px";
    dot.style.animationDuration = (Math.random()*3+2)+"s";
    dot.style.animationDelay = (Math.random()*3)+"s";
    hero.appendChild(dot);
  }

});
