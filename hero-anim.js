/* =========================================================
   REBT — Animations de l'écran d'accueil
   Particules dorées, parallaxe fluide, illumination subtile.
   Respecte prefers-reduced-motion et se met en pause hors écran.
   ========================================================= */
(function () {
  "use strict";

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hero = document.querySelector(".hero-lebou");
  if (!hero) return;
  var canvas = document.getElementById("heroParticles");
  var photoBox = hero.querySelector(".hero-photo");
  var card = hero.querySelector(".hero-card");
  var copy = hero.querySelector(".hero-copy");
  var C = window.REBT || {};

  /* ---------- Particules lumineuses (Bargny → Thiès) ---------- */
  function initParticles() {
    if (!canvas || !canvas.getContext || reduced) return;
    var ctx = canvas.getContext("2d");
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var motes = [];
    var mouse = { x: -9999, y: -9999 };
    var visible = true;
    var running = false;
    var raf = 0;

    function resize() {
      var r = hero.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(42, Math.max(16, Math.round(w / 34)));
      motes = [];
      for (var i = 0; i < count; i++) {
        motes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.8 + Math.random() * 2.1,
          vy: -(0.10 + Math.random() * 0.28),
          vx: (Math.random() - 0.5) * 0.16,
          a: 0.18 + Math.random() * 0.45,
          ph: Math.random() * Math.PI * 2,
          gold: Math.random() > 0.32
        });
      }
    }

    function frame(ts) {
      if (!visible) { running = false; return; }
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < motes.length; i++) {
        var m = motes[i];
        m.y += m.vy;
        m.x += m.vx + Math.sin(ts * 0.0004 + m.ph) * 0.12;
        if (m.y < -12) { m.y = h + 10; m.x = Math.random() * w; }
        if (m.x < -12) m.x = w + 10;
        if (m.x > w + 12) m.x = -10;
        var dx = m.x - mouse.x, dy = m.y - mouse.y;
        var d2 = dx * dx + dy * dy;
        if (d2 < 18000 && d2 > 1) {
          var f = (1 - d2 / 18000) * 0.5;
          m.x += dx * f * 0.012;
          m.y += dy * f * 0.012;
        }
        var twinkle = 0.72 + Math.sin(ts * 0.0016 + m.ph) * 0.28;
        var alpha = m.a * twinkle;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.gold ? "rgba(255,226,138," + alpha.toFixed(3) + ")" : "rgba(95,211,192," + (alpha * 0.8).toFixed(3) + ")";
        ctx.fill();
        if (m.r > 2) {
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = m.gold ? "rgba(246,185,59," + (alpha * 0.07).toFixed(3) + ")" : "rgba(95,211,192," + (alpha * 0.06).toFixed(3) + ")";
          ctx.fill();
        }
      }
      raf = window.requestAnimationFrame(frame);
    }
    function start() {
      if (running || !visible) return;
      running = true;
      raf = window.requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      window.cancelAnimationFrame(raf);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    hero.addEventListener("mousemove", function (ev) {
      var r = hero.getBoundingClientRect();
      mouse.x = ev.clientX - r.left;
      mouse.y = ev.clientY - r.top;
    }, { passive: true });
    hero.addEventListener("mouseleave", function () { mouse.x = -9999; mouse.y = -9999; });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0.02 }).observe(hero);
    } else start();
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });
  }

  /* ---------- Parallaxe souris lissée + léger tilt de la carte ---------- */
  function initParallax() {
    if (reduced || !window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;
    var target = { x: 0, y: 0 }, cur = { x: 0, y: 0 }, ticking = false;

    function loop() {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      if (photoBox) photoBox.style.setProperty("--px", (cur.x * -16).toFixed(2) + "px");
      if (photoBox) photoBox.style.setProperty("--py", (cur.y * -12).toFixed(2) + "px");
      if (card) {
        card.style.transform = "perspective(900px) rotateY(" + (cur.x * 3.2).toFixed(2) + "deg) rotateX(" + (cur.y * -2.6).toFixed(2) + "deg) translate3d(" + (cur.x * -5).toFixed(1) + "px," + (cur.y * -4).toFixed(1) + "px,0)";
      }
      if (copy) copy.style.setProperty("--cx", (cur.x * 6).toFixed(1) + "px");
      if (Math.abs(target.x - cur.x) > 0.001 || Math.abs(target.y - cur.y) > 0.001) {
        window.requestAnimationFrame(loop);
      } else ticking = false;
    }
    function kick() { if (!ticking) { ticking = true; window.requestAnimationFrame(loop); } }

    hero.addEventListener("mousemove", function (ev) {
      var r = hero.getBoundingClientRect();
      target.x = (ev.clientX - r.left) / r.width - 0.5;
      target.y = (ev.clientY - r.top) / r.height - 0.5;
      kick();
    }, { passive: true });
    hero.addEventListener("mouseleave", function () {
      target.x = 0; target.y = 0; kick();
    });
  }

  /* ---------- Parallaxe au défilement ---------- */
  function initScrollDepth() {
    if (reduced || !photoBox) return;
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        var y = window.pageYOffset || document.documentElement.scrollTop || 0;
        if (y > hero.offsetHeight + 200) return;
        photoBox.style.setProperty("--sy", (y * 0.16).toFixed(1) + "px");
        hero.style.setProperty("--fade", Math.max(0, 1 - y / (hero.offsetHeight * 0.9)).toFixed(3));
      });
    }, { passive: true });
  }

  /* ---------- Diaporama des photos de danse / événement ---------- */
  function initSlideshow() {
    if (!photoBox) return;
    var imgs = photoBox.querySelectorAll(".hero-slide");
    if (imgs.length < 2) return;

    var HERO_FIRST = "images/evenement/IMG-20250422-WA0155.jpg";
    var list = (C.heroDiaporama && C.heroDiaporama.length)
      ? C.heroDiaporama.slice()
      : (((C.galerieEvenement && C.galerieEvenement.images) || []).filter(function (p) {
          return /IMG-20250422-WA/.test(p);
        }));
    if (!list.length) {
      var first = imgs[0].getAttribute("src");
      if (first) list = [first];
    }
    if (!C.heroDiaporama || !C.heroDiaporama.length) {
      var fi = list.indexOf(HERO_FIRST);
      if (fi > 0) { list.splice(fi, 1); list.unshift(HERO_FIRST); }
    }

    var countEl = document.getElementById("hsCount");
    var barEl = document.getElementById("hsBar");
    var prevBtn = document.getElementById("hsPrev");
    var nextBtn = document.getElementById("hsNext");
    var pauseBtn = document.getElementById("hsPause");
    var ui = document.getElementById("heroSlideshowUI");
    var delay = Math.max(2200, Number(C.heroDiaporamaDelai) || 4200);
    var idx = 0, front = 0, timer = null, paused = reduced, inView = true, hovering = false;

    function updateUI() {
      if (countEl) countEl.textContent = (idx + 1) + " / " + list.length;
      if (barEl) barEl.style.width = (((idx + 1) / list.length) * 100).toFixed(1) + "%";
    }
    function schedule() {
      clearTimeout(timer);
      if (paused || inView === false || document.hidden || hovering || list.length < 2) return;
      timer = setTimeout(function () { go(idx + 1); }, delay);
    }
    function setPaused(v) {
      paused = !!v;
      if (pauseBtn) {
        pauseBtn.textContent = paused ? "▶" : "❚❚";
        pauseBtn.setAttribute("aria-pressed", String(paused));
        pauseBtn.setAttribute("aria-label", paused ? "Reprendre le diaporama" : "Mettre le diaporama en pause");
      }
      if (paused) clearTimeout(timer); else schedule();
    }
    function go(i) {
      if (list.length < 2) return;
      idx = (i + list.length) % list.length;
      var next = 1 - front;
      var src = list[idx];
      var img = imgs[next];
      var done = false;
      function finish() {
        if (done) return;
        done = true;
        img.onload = null;
        imgs[front].classList.remove("is-active");
        img.classList.add("is-active");
        front = next;
        updateUI();
        schedule();
      }
      img.onload = finish;
      img.onerror = function () { done = true; schedule(); };
      img.src = src;
      if (img.complete && img.naturalWidth) finish();
    }

    imgs[0].src = list[0];
    imgs[0].classList.add("is-active");
    imgs[1].classList.remove("is-active");
    updateUI();
    setPaused(paused);

    if (prevBtn) prevBtn.addEventListener("click", function () { go(idx - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { go(idx + 1); });
    if (pauseBtn) pauseBtn.addEventListener("click", function () { setPaused(!paused); });
    if (ui) {
      ui.addEventListener("mouseenter", function () { hovering = true; clearTimeout(timer); });
      ui.addEventListener("mouseleave", function () { hovering = false; schedule(); });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        inView = e[0].isIntersecting;
        if (inView) schedule(); else clearTimeout(timer);
      }, { threshold: 0.05 }).observe(hero);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) clearTimeout(timer); else schedule();
    });
  }

  function init() {
    hero.classList.add("hero-ready");
    initSlideshow();
    initParticles();
    initParallax();
    initScrollDepth();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
