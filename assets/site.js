/* Raven Advance — shared scripts (rebuild 2026-12-07) */
(function(){
  'use strict';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header shadow on scroll */
  var h = document.querySelector('header.site');
  if (h) {
    var onScroll = function(){ h.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }

  /* mobile nav */
  var toggle = document.querySelector('.navtoggle');
  var nav = document.querySelector('header.site nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function(e){ if (e.target.tagName === 'A') nav.classList.remove('open'); });
  }

  /* reveal on scroll */
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold:.12});
    els.forEach(function(e){ io.observe(e); });
  } else {
    els.forEach(function(e){ e.classList.add('in'); });
  }

  /* spirit-animal quiz (nothing stored or sent) */
  var Q = [
    {q:'Your sales usually look like…', a:[['Steady every single day','h'],['Big bursts, then quiet','p'],['Busy season, slow season','s'],['Carefully planned months ahead','r']]},
    {q:'When an unexpected expense shows up, you…', a:[['Handle it and keep moving','h'],['Wait for the next big job to land','p'],['Dip into what you stashed last season','s'],['Already had a plan B (and C)','r']]},
    {q:'Your dream use of extra working capital?', a:[['Smoother day-to-day cash flow','h'],['Taking on a bigger project','p'],['Stocking up before the rush','s'],['A smart, well-timed expansion','r']]}
  ];
  var R = {
    h:['🐦','The Hummingbird','Always moving, always busy. Your deposits come in steady and your schedule never stops. Let’s talk about options that may help keep the daily rhythm smooth.'],
    p:['🦩','The Pelican','You go big when the opportunity is there, then glide until the next one. We can look at options that may help bridge the gap between big jobs.'],
    s:['🐿️','The Squirrel','You know the seasons, and you plan for them. Let’s review options that may help you stock up before your busy stretch.'],
    r:['🐦‍⬛','The Raven','Clever, strategic and always a step ahead. (We may be a little biased.) Let’s talk through options that may fit your next move.']
  };
  document.querySelectorAll('[data-quiz]').forEach(function(box){
    var area = box.querySelector('.qarea'), res = box.querySelector('.result'), bar = box.querySelector('.qprog i'), i = 0, t = {};
    function show(){
      bar.style.width = (i / Q.length * 100) + '%';
      if (i >= Q.length) return done();
      var q = Q[i];
      area.innerHTML = '<div class="q"><h3>' + (i + 1) + '. ' + q.q + '</h3><div class="opts">' +
        q.a.map(function(o){ return '<button type="button" data-k="' + o[1] + '">' + o[0] + '</button>'; }).join('') + '</div></div>';
      area.querySelectorAll('button').forEach(function(b){
        b.onclick = function(){ t[b.dataset.k] = (t[b.dataset.k] || 0) + 1; i++; show(); };
      });
    }
    function done(){
      var k = Object.keys(t).sort(function(a,b){ return t[b] - t[a]; })[0], r = R[k];
      area.style.display = 'none'; res.style.display = 'block';
      res.querySelector('.big').textContent = r[0];
      res.querySelector('h3').textContent = 'You’re ' + r[1] + '!';
      res.querySelector('p').textContent = r[2];
    }
    var again = box.querySelector('.again');
    if (again) again.onclick = function(){ i = 0; t = {}; res.style.display = 'none'; area.style.display = 'block'; show(); };
    show();
  });

  /* Contact/application form — the site's real submission path:
     the form opens the visitor's own email app with the message filled in,
     addressed to sales@ravenadv.org. Nothing is stored on this site. */
  window.ravenMailtoUrl = function(to, name, business, message){
    return 'mailto:' + to +
      '?subject=' + encodeURIComponent('Website inquiry from ' + business) +
      '&body=' + encodeURIComponent('Name: ' + name + '\nBusiness: ' + business + '\n\n' + message);
  };
  document.querySelectorAll('form[data-mailto]').forEach(function(f){
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var n = f.name.value.trim(), b = f.business.value.trim(), m = f.message.value.trim();
      if (!n || !b || !m) { f.reportValidity(); return; }
      window.location.href = window.ravenMailtoUrl(f.dataset.mailto, n, b, m);
    });
  });

  /* Seasonal greeting window: the snow and the holiday music below share
     one 20 second window. */
  var GREETING_MS = 20000;

  /* Seasonal snow over the hero — first 20 seconds after load only.
     Lightweight canvas, non-interactive, no layout impact, then it fades
     out and removes itself. Skipped entirely for reduced motion. */
  var snowCanvas = document.getElementById('snow');
  if (snowCanvas && !reduceMotion && snowCanvas.getContext) {
    var ctx = snowCanvas.getContext('2d');
    var hero = snowCanvas.parentElement;
    var W = 0, H = 0, flakes = [], raf = null, start = null, stopped = false;
    function size(){
      W = snowCanvas.width = hero.offsetWidth;
      H = snowCanvas.height = hero.offsetHeight;
    }
    function make(){
      flakes = [];
      var count = Math.min(110, Math.floor(W / 12));
      for (var i = 0; i < count; i++) {
        flakes.push({
          x: Math.random() * W, y: Math.random() * H,
          r: 1 + Math.random() * 2.6,
          s: .35 + Math.random() * .9,
          drift: Math.random() * Math.PI * 2,
          o: .35 + Math.random() * .55
        });
      }
    }
    function tick(ts){
      if (stopped) return;
      if (!start) start = ts;
      var elapsed = ts - start;
      if (elapsed > GREETING_MS) return stop();
      if (elapsed > GREETING_MS - 2200) snowCanvas.style.opacity = '0';
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#ffffff';
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.s;
        f.drift += .008;
        f.x += Math.sin(f.drift) * .45;
        if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
        if (f.x > W + 4) f.x = -4; else if (f.x < -4) f.x = W + 4;
        ctx.globalAlpha = f.o;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    }
    function stop(){
      stopped = true;
      if (raf) cancelAnimationFrame(raf);
      if (snowCanvas.parentNode) snowCanvas.parentNode.removeChild(snowCanvas);
      window.removeEventListener('resize', size);
    }
    size(); make();
    window.addEventListener('resize', size);
    document.addEventListener('visibilitychange', function(){
      if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = null; }
      else if (!stopped && !raf) { raf = requestAnimationFrame(tick); }
    });
    raf = requestAnimationFrame(tick);
    setTimeout(stop, GREETING_MS + 2500); /* hard stop, covers throttled tabs */

    /* Holiday music: "Deck the Halls" instrumental, public domain.
       Source: Wikimedia Commons, "McCaskey - Deck the hall with holly.ogg"
       by Pracchia-78, released into the public domain (PD-self). The
       J.P. McCaskey setting, instrumental guitar version, trimmed to
       22 seconds with a fade out. Plays softly for the same greeting
       window, timed from when playback actually starts. Browsers may
       block autoplay with sound, so the first visitor interaction
       (tap, click, key press or scroll) also starts it. If it never
       starts, nothing plays. */
    var music = new Audio('assets/deck-the-halls.mp3');
    music.preload = 'auto';
    music.load();
    /* iOS Safari ignores audio preload, so warm the file with a fetch
       the moment the page opens and swap in the downloaded copy: the
       first tap then plays instantly instead of waiting on buffering.
       Any failure silently leaves the normal URL in place. */
    try {
      fetch('assets/deck-the-halls.mp3').then(function(r){
        if (!r.ok) return null;
        return r.blob();
      }).then(function(blob){
        if (!blob || musicStarted || musicDone) return;
        music.src = URL.createObjectURL(blob);
        music.load();
      }).catch(function(){});
    } catch (e) {}
    music.volume = 0;
    var MUSIC_VOL = 0.18;
    var musicStarted = false, musicDone = false;
    var musicFade = null, musicStopTimer = null;

    var soundBtn = document.createElement('button');
    soundBtn.type = 'button';
    soundBtn.id = 'greeting-sound-toggle';
    soundBtn.textContent = 'Sound on';
    soundBtn.setAttribute('aria-label', 'Turn the holiday music off');
    document.body.appendChild(soundBtn);

    function musicFadeTo(target, ms, thenPause){
      if (musicFade) clearInterval(musicFade);
      var from = music.volume, steps = Math.max(1, Math.round(ms / 50)), i = 0;
      musicFade = setInterval(function(){
        i++;
        music.volume = Math.min(1, Math.max(0, from + (target - from) * (i / steps)));
        if (i >= steps) {
          clearInterval(musicFade); musicFade = null;
          if (thenPause) music.pause();
        }
      }, 50);
    }
    function dismissBtn(){
      soundBtn.style.opacity = '0';
      setTimeout(function(){
        if (soundBtn.parentNode) soundBtn.parentNode.removeChild(soundBtn);
      }, 700);
    }
    function finishMusic(){
      musicDone = true;
      soundBtn.textContent = 'Sound off';
      soundBtn.setAttribute('aria-label', 'Holiday music is off');
      setTimeout(dismissBtn, 2500);
    }
    function endMusic(){
      if (musicDone) return;
      if (musicStopTimer) { clearTimeout(musicStopTimer); musicStopTimer = null; }
      disarmMusic();
      musicFadeTo(0, 600, true);
      finishMusic();
    }
    function startMusic(){
      if (musicStarted || musicDone) return;
      var p = music.play();
      if (!p || !p.then) return;
      p.then(function(){
        if (musicDone) { music.pause(); return; }
        musicStarted = true;
        disarmMusic();
        musicFadeTo(MUSIC_VOL, 1000, false);
        musicStopTimer = setTimeout(function(){
          musicFadeTo(0, 2000, true);
          finishMusic();
        }, GREETING_MS - 2000);
      }, function(){ /* autoplay blocked: stay armed for first interaction */ });
    }
    function armMusic(){
      document.addEventListener('pointerdown', startMusic);
      document.addEventListener('keydown', startMusic);
      document.addEventListener('scroll', startMusic, { passive: true });
    }
    function disarmMusic(){
      document.removeEventListener('pointerdown', startMusic);
      document.removeEventListener('keydown', startMusic);
      document.removeEventListener('scroll', startMusic);
    }
    soundBtn.addEventListener('pointerdown', function(e){ e.stopPropagation(); });
    soundBtn.addEventListener('click', function(){
      if (musicDone) return;
      if (musicStarted) { endMusic(); return; }
      /* Not started yet (autoplay was blocked): turn the greeting off
         so a later tap or scroll does not start it either. */
      if (musicStopTimer) { clearTimeout(musicStopTimer); musicStopTimer = null; }
      disarmMusic();
      finishMusic();
    });
    armMusic();
    startMusic();
  }
})();
