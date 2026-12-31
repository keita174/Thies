/* =========================================================
   REBT — Galerie & Souvenirs (page dédiée + section accueil)
   Indépendant de WhatsApp : partageable par son propre lien.
   ========================================================= */
(function () {
  "use strict";
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- Lightbox avec navigation ---------- */
  function openLightbox(list, index) {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.innerHTML = '<button class="lb-close" type="button" aria-label="Fermer">✕</button>' +
      '<button class="lb-nav lb-prev" type="button" aria-label="Photo précédente">‹</button>' +
      '<img src="' + esc(list[index]) + '" alt="Photo REBT ' + (index + 1) + '">' +
      '<button class="lb-nav lb-next" type="button" aria-label="Photo suivante">›</button>' +
      '<div class="lb-count">' + (index + 1) + " / " + list.length + "</div>";
    document.body.appendChild(box);
    document.body.style.overflow = "hidden";
    function show(i) {
      var n = (i + list.length) % list.length;
      box.querySelector("img").setAttribute("src", list[n]);
      box.querySelector("img").alt = "Photo REBT " + (n + 1);
      box.querySelector(".lb-count").textContent = (n + 1) + " / " + list.length;
      index = n;
    }
    function close() {
      if (box.parentNode) document.body.removeChild(box);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    }
    function onKey(e) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(index - 1);
      else if (e.key === "ArrowRight") show(index + 1);
    }
    box.querySelector(".lb-close").addEventListener("click", close);
    box.querySelector(".lb-prev").addEventListener("click", function (e) { e.stopPropagation(); show(index - 1); });
    box.querySelector(".lb-next").addEventListener("click", function (e) { e.stopPropagation(); show(index + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", onKey);
  }
  window.REBT_openLightbox = openLightbox;

  /* ---------- Rendu de la galerie (commun aux 2 pages) ---------- */
  function renderGalerie() {
    var G = (window.REBT || {}).galerieEvenement;
    var grid = document.getElementById("galleryGrid");
    if (!G || !grid) return;
    var all = G.images || [];
    var featured = G.aLaUne || [];
    var desc = document.getElementById("galerieDesc");
    if (desc) desc.textContent = G.description || "";
    var zip = document.getElementById("galerieZip");
    if (zip) {
      if (G.zip) zip.setAttribute("href", G.zip);
      else zip.style.display = "none";
    }
    var filters = document.getElementById("galerieFilters");

    function draw(list) {
      grid.innerHTML = list.map(function (src, i) {
        return '<button class="gallery-item" type="button" data-index="' + i + '" aria-label="Agrandir la photo ' + (i + 1) + ' sur ' + list.length + '">' +
          '<img src="' + esc(src) + '" alt="Photo REBT ' + (i + 1) + '" loading="lazy">' +
          "</button>";
      }).join("");
      var btns = grid.querySelectorAll(".gallery-item");
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener("click", function () {
          openLightbox(list, Number(this.getAttribute("data-index")));
        });
      }
    }
    if (filters) {
      filters.innerHTML =
        (featured.length ? '<button class="filter-btn" type="button" aria-pressed="true">À la une (' + featured.length + ")</button>" : "") +
        '<button class="filter-btn" type="button" aria-pressed="' + (!featured.length) + '">Toutes les photos (' + all.length + ")</button>";
      filters.addEventListener("click", function (ev) {
        var b = ev.target.closest(".filter-btn");
        if (!b) return;
        var bs = filters.querySelectorAll(".filter-btn");
        for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", "false");
        b.setAttribute("aria-pressed", "true");
        draw(b.textContent.indexOf("À la une") === 0 ? featured : all);
      });
    }
    draw(featured.length ? featured : all);

    /* Bloc « Souvenirs » de la page dédiée (si présent) */
    var souv = document.getElementById("souvenirsGrid");
    if (souv) {
      souv.innerHTML = (featured.length ? featured : all.slice(0, 4)).map(function (src, i) {
        return '<button class="souvenir-card" type="button" data-index="' + i + '">' +
          '<img src="' + esc(src) + '" alt="Souvenir REBT ' + (i + 1) + '" loading="lazy"></button>';
      }).join("");
      var cards = souv.querySelectorAll(".souvenir-card");
      for (var j = 0; j < cards.length; j++) {
        cards[j].addEventListener("click", function () {
          openLightbox(featured.length ? featured : all.slice(0, 4), Number(this.getAttribute("data-index")));
        });
      }
    }
  }

  /* ---------- En-tête / pied de la page dédiée ---------- */
  /* Videos (loaded on demand) */
  function renderVideos() {
    var G = (window.REBT || {}).galerieEvenement;
    var grid = document.getElementById("videoGrid");
    if (!G || !grid) return;
    var list = G.videos || [];
    if (!list.length) { grid.closest("section").style.display = "none"; return; }
    grid.innerHTML = list.map(function (v, i) {
      return '<div class="video-card">' +
        '<div class="video-stage" data-video="' + esc(v.src) + '">' +
          '<img src="' + esc(v.affiche || "") + '" alt="" loading="lazy">' +
          '<button class="video-play" type="button" aria-label="Lire la vidéo : ' + esc(v.titre || ("Vidéo " + (i + 1))) + '">▶</button>' +
        '</div>' +
        '<div class="video-caption">' + esc(v.titre || ("Vidéo " + (i + 1))) + '</div>' +
      '</div>';
    }).join("");
    grid.addEventListener("click", function (ev) {
      var play = ev.target.closest(".video-play");
      if (!play) return;
      var stage = play.closest(".video-stage");
      if (!stage || stage.querySelector("video")) return;
      var video = document.createElement("video");
      video.src = stage.getAttribute("data-video");
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.setAttribute("preload", "metadata");
      stage.innerHTML = "";
      stage.appendChild(video);
      var pr = video.play();
      if (pr && pr.catch) pr.catch(function () {});
    });
  }

  function initPage() {
    var A = (window.REBT || {}).association || {};
    if (A.logo) {
      var mark = document.getElementById("brandMarkGallery");
      if (mark) mark.innerHTML = '<img src="' + esc(A.logo) + '" alt="Logo REBT">';
    }
    var fc = document.getElementById("footerContactGallery");
    if (fc) {
      var bits = [];
      if (A.email) bits.push('<a href="mailto:' + esc(A.email) + '">✉ ' + esc(A.email) + "</a>");
      if (A.facebook) bits.push('<a href="' + esc(A.facebook) + '" target="_blank" rel="noopener">Facebook REBT ↗</a>');
      fc.innerHTML = bits.join(" · ");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPage();
    renderGalerie();
    renderVideos();
  });
})();
