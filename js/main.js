/* The Oven House — shared scripts */
(function(){
  // Branded fallback for any photo that fails to load
  var FALLBACK = 'images/logo.png';
  function fix(img){ if(img.dataset.fb) return; img.dataset.fb=1; img.src=FALLBACK; img.classList.add('img-fallback'); }
  document.querySelectorAll('img').forEach(function(img){
    img.addEventListener('error',function(){fix(img);});
    if(img.complete && img.naturalWidth===0 && img.getAttribute('src')) fix(img);
  });

  // Preloader
  window.addEventListener('load',function(){
    var p=document.getElementById('preloader'); if(p) setTimeout(function(){p.classList.add('hide');},300);
  });
  setTimeout(function(){var p=document.getElementById('preloader'); if(p) p.classList.add('hide');},3500);

  // Sticky navbar + back to top
  var nav=document.querySelector('.navbar-oven'), top=document.querySelector('.back-top');
  function onScroll(){
    var y=window.scrollY;
    if(nav) nav.classList.toggle('sticky', y>160);
    if(top) top.classList.toggle('show', y>500);
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // Close mobile menu on link click
  document.querySelectorAll('.navbar-oven .nav-link').forEach(function(a){
    a.addEventListener('click',function(){
      var c=document.querySelector('.navbar-oven .navbar-collapse.show');
      if(c && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(c).hide();
    });
  });

  // Reveal on scroll
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{threshold:.15});
    els.forEach(function(el){io.observe(el);});
  } else els.forEach(function(el){el.classList.add('in');});

  // Counters: <span class="num" data-count="1200" data-suffix="+">0</span>
  var counters=document.querySelectorAll('[data-count]');
  if(counters.length && 'IntersectionObserver' in window){
    var co=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(!e.isIntersecting) return; co.unobserve(e.target);
        var el=e.target, end=+el.dataset.count, suf=el.dataset.suffix||'', t0=null;
        function step(t){ if(!t0) t0=t; var k=Math.min((t-t0)/1800,1); el.textContent=Math.floor(end*(1-Math.pow(1-k,3))).toLocaleString()+suf; if(k<1) requestAnimationFrame(step); }
        requestAnimationFrame(step);
      });
    },{threshold:.5});
    counters.forEach(function(c){co.observe(c);});
  }

  // Countdown: <div class="countdown" data-days="3"> with b.cd-d, b.cd-h, b.cd-m, b.cd-s
  document.querySelectorAll('.countdown').forEach(function(cd){
    var end=Date.now()+ (+(cd.dataset.days||3))*864e5;
    function tick(){
      var s=Math.max(0,Math.floor((end-Date.now())/1000));
      var set=function(c,v){var b=cd.querySelector(c); if(b) b.textContent=String(v).padStart(2,'0');};
      set('.cd-d',Math.floor(s/86400)); set('.cd-h',Math.floor(s%86400/3600)); set('.cd-m',Math.floor(s%3600/60)); set('.cd-s',s%60);
    }
    tick(); setInterval(tick,1000);
  });

  // Gallery filter: buttons[data-filter] + items [data-cat]
  document.querySelectorAll('.gallery-filter').forEach(function(f){
    f.addEventListener('click',function(e){
      var b=e.target.closest('button'); if(!b) return;
      f.querySelectorAll('button').forEach(function(x){x.classList.remove('active');}); b.classList.add('active');
      var cat=b.dataset.filter;
      document.querySelectorAll('[data-cat]').forEach(function(it){
        it.style.display=(cat==='all'||it.dataset.cat.split(' ').indexOf(cat)>-1)?'':'none';
      });
    });
  });

  // Lightbox for .gallery-item links
  var lb=document.createElement('div'); lb.className='lightbox';
  lb.innerHTML='<button class="lb-close" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(lb);
  document.addEventListener('click',function(e){
    var a=e.target.closest('.gallery-item'); if(!a) return;
    e.preventDefault(); var im=a.querySelector('img');
    lb.querySelector('img').src=im?im.src:a.href; lb.classList.add('open');
  });
  lb.addEventListener('click',function(e){ if(e.target.tagName!=='IMG') lb.classList.remove('open'); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') lb.classList.remove('open'); });

  // Forms: <form class="js-order"> → opens WhatsApp with the order details, shows success
  document.querySelectorAll('form.js-order').forEach(function(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(!form.checkValidity()){ form.classList.add('was-validated'); return; }
      var lines=['Hello The Oven House! I would like to place an order / enquiry:'];
      new FormData(form).forEach(function(v,k){ if(v) lines.push(k+': '+v); });
      var num=(document.body.dataset.whatsapp||'').replace(/\D/g,'');
      var ok=form.querySelector('.form-success'); if(ok) ok.style.display='block';
      if(num) window.open('https://wa.me/'+num+'?text='+encodeURIComponent(lines.join('\n')),'_blank');
      form.reset(); form.classList.remove('was-validated');
    });
  });

  // Newsletter
  document.querySelectorAll('.newsletter').forEach(function(n){
    n.addEventListener('submit',function(e){e.preventDefault(); n.innerHTML='<span style="padding:8px 16px;color:#E3A65C">Thank you! 💛</span>';});
  });

  // Year
  document.querySelectorAll('.js-year').forEach(function(y){y.textContent=new Date().getFullYear();});
})();
