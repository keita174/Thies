/* =========================================================
   REBT — Navigation cinématique & défilement fluide
   Partagé par index.html, galerie.html et bureau-publier.html
   Aucune dépendance externe.
   ========================================================= */
(function () {
  "use strict";

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var header = document.querySelector(".site-header");
  var root = document.documentElement;
  var anim = null;

  /* ---------- Éléments d'interface créés à la volée ---------- */
  function ensureUI() {
    var progress = document.createElement("div");
    progress.className = "scroll-progress";
    progress.id = "scrollProgress";
    progress.setAttribute("aria-hidden", "true");
    progress.innerHTML = "<span></span>";
    document.body.appendChild(progress);

    var badge = document.createElement("div");
    badge.className = "scroll-badge";
    badge.id = "scrollBadge";
    badge.setAttribute("aria-hidden", "true");
    badge.innerHTML = '<span class="sb-arrow" aria-hidden="true">↓</span><span class="sb-label"></span><span class="sb-bar"><i></i></span>';
    document.body.appendChild(badge);

    var top = document.createElement("button");
    top.className = "back-to-top";
    top.id = "backToTop";
    top.type = "button";
    top.setAttribute("aria-label", "Revenir en haut de la page");
    top.innerHTML = '<span class="btt-ring" aria-hidden="true"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 15 6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    document.body.appendChild(top);

    return { progress: progress, badge: badge, top: top };
  }

  /* ---------- Utilitaires ---------- */
  function headerOffset() {
    return (header ? header.offsetHeight : 68) + 12;
  }
  function easeInOutQuint(t) {
    return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
  }
  function maxScroll() {
    return Math.max(0, root.scrollHeight - window.innerHeight);
  }
  function currentY() {
    return window.pageYOffset || root.scrollTop || 0;
  }
  function labelOf(link, section) {
    var lab = link.querySelector && link.querySelector(".quick-label");
    if (lab && lab.textContent.trim()) return lab.textContent.trim();
    var txt = (link.textContent || "").replace(/\s+/g, " ").trim();
    if (txt && txt.length <= 42) return txt;
    var h = section && section.querySelector("h1, h2");
    return h ? h.textContent.trim() : "Navigation";
  }
  function cancelAnim() {
    if (anim) {
      window.cancelAnimationFrame(anim.raf);
      anim = null;
      var ui = window.REBT_navUI;
      if (ui) ui.badge.classList.remove("show");
      if (window.REBT_navUpdate) window.REBT_navUpdate();
    }
  }

  /* ---------- Défilement cinématique ---------- */
  function scrollToY(targetY, label, durationOverride) {
    cancelAnim();
    var startY = currentY();
    var endY = Math.max(0, Math.min(targetY, maxScroll()));
    var dist = Math.abs(endY - startY);
    if (reduced || dist < 4) {
      window.scrollTo(0, endY);
      return;
    }
    var dur = durationOverride || Math.max(520, Math.min(1180, 340 + dist * 0.42));
    var t0 = null;
    var ui = window.REBT_navUI;

    if (label && ui) {
      ui.badge.querySelector(".sb-label").textContent = label;
      ui.badge.classList.add("show");
    }
    root.style.scrollBehavior = "auto";

    function frame(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var y = startY + (endY - startY) * easeInOutQuint(p);
      window.scrollTo(0, y);
      if (ui) {
        ui.badge.querySelector(".sb-bar i").style.transform = "scaleX(" + p.toFixed(3) + ")";
        var ratio = maxScroll() > 0 ? Math.min(1, y / maxScroll()) : 0;
        ui.progress.firstElementChild.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
        ui.top.style.setProperty("--p", (ratio * 360).toFixed(1) + "deg");
        ui.top.classList.toggle("show", y > 520);
      }
      if (p < 1) {
        anim = { raf: window.requestAnimationFrame(frame) };
      } else {
        anim = null;
        if (window.REBT_navUpdate) window.REBT_navUpdate();
        window.setTimeout(function () { if (ui) ui.badge.classList.remove("show"); }, 220);
      }
    }
    anim = { raf: window.requestAnimationFrame(frame) };
  }

  function scrollToSection(section, link) {
    var y = section.getBoundingClientRect().top + currentY() - headerOffset();
    var label = labelOf(link, section);
    if (link.getAttribute("href") !== "#top" && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", "#" + section.id);
    }
    scrollToY(y, label);

    /* Micro-interaction sur les cartes d'accès rapide */
    if (link.classList.contains("quick-card")) {
      link.classList.remove("is-launching");
      void link.offsetWidth;
      link.classList.add("is-launching");
      window.setTimeout(function () { link.classList.remove("is-launching"); }, 760);
      var r = link.getBoundingClientRect();
      var ripple = document.createElement("span");
      ripple.className = "quick-ripple";
      ripple.style.left = ((link.dataset.rx || (r.width / 2))) + "px";
      ripple.style.top = ((link.dataset.ry || (r.height / 2))) + "px";
      link.appendChild(ripple);
      window.setTimeout(function () { if (ripple.parentNode) ripple.parentNode.removeChild(ripple); }, 700);
    }

    /* Mise en valeur de la section à l'arrivée + focus accessibilité */
    var settle = reduced ? 40 : Math.max(520, Math.min(1180, 340 + Math.abs(y - currentY()) * 0.42));
    window.setTimeout(function () {
      section.classList.remove("section-arrived");
      void section.offsetWidth;
      section.classList.add("section-arrived");
      window.setTimeout(function () { section.classList.remove("section-arrived"); }, 1400);
      var heading = section.querySelector("h1, h2");
      if (heading) {
        if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    }, settle);
  }

  /* ---------- Menu mobile ---------- */
  function initMobileMenu() {
    var pairs = [
      ["menuToggle", "nav"],
      ["menuToggleGallery", "navGallery"]
    ];
    pairs.forEach(function (p) {
      var btn = document.getElementById(p[0]);
      var nav = document.getElementById(p[1]);
      if (!btn || !nav) return;
      function setOpen(open) {
        nav.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", String(open));
        btn.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      }
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        setOpen(!nav.classList.contains("open"));
      });
      nav.addEventListener("click", function (ev) {
        if (ev.target.closest && ev.target.closest("a")) setOpen(false);
      });
      document.addEventListener("click", function (ev) {
        if (nav.classList.contains("open") && !nav.contains(ev.target) && !btn.contains(ev.target)) setOpen(false);
      });
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") setOpen(false);
      });
    });
  }

  /* ---------- Scroll-spy & état de la page ---------- */
  function initScrollState(ui) {
    var navLinks = document.querySelectorAll('#nav a[href^="#"], #navGallery a[href^="#"]');
    var sections = [];
    var seen = {};
    for (var i = 0; i < navLinks.length; i++) {
      var id = navLinks[i].getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (sec && !seen[id]) { seen[id] = true; sections.push(sec); }
    }
    sections.sort(function (a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top; });

    var ticking = false;
    function update() {
      ticking = false;
      var y = currentY();
      var p = maxScroll() > 0 ? Math.min(1, y / maxScroll()) : 0;
      ui.progress.firstElementChild.style.transform = "scaleX(" + p.toFixed(4) + ")";
      ui.top.style.setProperty("--p", (p * 360).toFixed(1) + "deg");
      ui.top.classList.toggle("show", y > 520);
      if (header) header.classList.toggle("scrolled", y > 24);

      var threshold = headerOffset() + window.innerHeight * 0.28;
      var active = null;
      for (var j = 0; j < sections.length; j++) {
        if (sections[j].getBoundingClientRect().top <= threshold) active = sections[j].id;
      }
      if (y + window.innerHeight >= root.scrollHeight - 24 && sections.length) {
        active = sections[sections.length - 1].id;
      }
      for (var k = 0; k < navLinks.length; k++) {
        var on = navLinks[k].getAttribute("href") === "#" + active;
        navLinks[k].classList.toggle("is-current", on);
        if (on) navLinks[k].setAttribute("aria-current", "location");
        else navLinks[k].removeAttribute("aria-current");
      }
    }
    function onScroll() {
      if (anim) return;
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("load", onScroll);
    window.REBT_navUpdate = update;
    update();
    return update;
  }

  /* ---------- Initialisation ---------- */
  function init() {
    var ui = ensureUI();
    window.REBT_navUI = ui;
    root.style.scrollBehavior = "auto";
    initMobileMenu();

    ui.top.addEventListener("click", function () {
      if (window.history && window.history.replaceState) window.history.replaceState(null, "", window.location.pathname + window.location.search);
      scrollToY(0, "Retour en haut", 900);
    });

    /* Interception de tous les liens internes (menu, icônes d'accès rapide, boutons, pied de page) */
    document.addEventListener("click", function (ev) {
      if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      var link = ev.target.closest && ev.target.closest('a[href^="#"]');
      if (!link) return;
      var hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      var id = hash.slice(1);
      var section = document.getElementById(id);
      if (!section) return;
      if (link.hasAttribute("data-wa-chooser-toggle")) return;
      ev.preventDefault();
      if (link.classList.contains("quick-card")) {
        var r = link.getBoundingClientRect();
        link.dataset.rx = (ev.clientX - r.left).toFixed(0);
        link.dataset.ry = (ev.clientY - r.top).toFixed(0);
      }
      cancelAnim();
      if (id === "top") {
        if (window.history && window.history.replaceState) window.history.replaceState(null, "", window.location.pathname + window.location.search);
        scrollToY(0, "Retour en haut", 800);
      } else {
        scrollToSection(section, link);
      }
    });

    /* Interruption propre si l'utilisateur reprend la main */
    ["wheel", "touchstart", "keydown"].forEach(function (type) {
      window.addEventListener(type, function (ev) {
        if (!anim) return;
        if (type === "keydown" && ev.key === "Escape") { cancelAnim(); return; }
        if (type === "keydown" && ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].indexOf(ev.key) === -1) return;
        cancelAnim();
      }, { passive: true });
    });

    var update = initScrollState(ui);

    /* Lien profond au chargement (ex. partagé avec #avis) */
    if (window.location.hash && window.location.hash.length > 1) {
      var deep = document.getElementById(window.location.hash.slice(1));
      if (deep) {
        window.setTimeout(function () {
          scrollToY(deep.getBoundingClientRect().top + currentY() - headerOffset(), null, 650);
          deep.classList.add("section-arrived");
          window.setTimeout(function () { deep.classList.remove("section-arrived"); }, 1400);
          update();
        }, 180);
      }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
