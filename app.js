/* =========================================================
   REBT — Logique du site (lecture de contenu.js)
   Aucune modification nécessaire pour mettre à jour le site.
   ========================================================= */
(function () {
  "use strict";
  var C = window.REBT || {};
  var A = C.association || {};

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function waNumber(n) { return String(n == null ? A.whatsapp : n).replace(/[^\d]/g, ""); }
  function waUrl(message, n) {
    var num = waNumber(n == null ? A.whatsapp : n);
    return "https://wa.me/" + num + (message ? "?text=" + encodeURIComponent(message) : "");
  }
  function waAccueil(message) {
    return waUrl(message, A.whatsappAccueil || A.whatsapp);
  }
  function formatPhone(n) {
    var d = String(n || "").replace(/[^\d]/g, "");
    if (d.indexOf("221") === 0 && d.length === 12) {
      var r = d.slice(3);
      return "+221 " + r.slice(0, 2) + " " + r.slice(2, 5) + " " + r.slice(5, 7) + " " + r.slice(7, 9);
    }
    return "+" + d;
  }
  function setWaLinks() {
    var msg = "Bonjour le bureau du REBT, je souhaite avoir des informations / être accompagné.";
    var els = document.querySelectorAll("[data-whatsapp]");
    for (var i = 0; i < els.length; i++) {
      var text = els[i].getAttribute("data-whatsapp") || msg;
      if (els[i].classList.contains("nav-cta")) {
        els[i].setAttribute("href", "#");
        els[i].setAttribute("data-wa-chooser-toggle", "");
      } else {
        els[i].setAttribute("href", waUrl(text));
      }
    }
    ["heroWa", "joinWa"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.setAttribute("href", "#");
      el.setAttribute("data-wa-chooser-toggle", "");
    });
    var floatWa = document.getElementById("waFloat");
    if (floatWa) floatWa.setAttribute("data-wa-chooser-toggle", "");

    function setOpen(open) {
      var modal = document.getElementById("waModal");
      if (!modal) return;
      modal.classList.toggle("open", open);
      if (floatWa) floatWa.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    function hasToggle(el) {
      while (el && el.getAttribute) {
        if (el.getAttribute("data-wa-chooser-toggle") !== null) return true;
        el = el.parentNode;
      }
      return false;
    }
    function isInside(el, target) {
      while (el) {
        if (el === target) return true;
        el = el.parentNode;
      }
      return false;
    }
    function resetWaChooser() {
      var chooser = document.getElementById("waChooserNumbers");
      if (!chooser) return;
      var def = "Bonjour le bureau du REBT, je souhaite avoir des informations / être accompagné.";
      var links = chooser.querySelectorAll("a");
      for (var i = 0; i < links.length; i++) {
        var m = (links[i].getAttribute("href") || "").match(/wa\.me\/(\d+)/);
        if (m) links[i].setAttribute("href", waUrl(def, m[1]));
      }
    }
    document.addEventListener("click", function (ev) {
      var modal = document.getElementById("waModal");
      if (hasToggle(ev.target)) {
        ev.preventDefault();
        ev.stopPropagation();
        var willOpen = modal ? !modal.classList.contains("open") : true;
        if (willOpen) resetWaChooser();
        setOpen(willOpen);
        return;
      }
      if (!modal) return;
      var closeBtn = document.getElementById("waModalClose");
      if (closeBtn && isInside(ev.target, closeBtn)) { setOpen(false); return; }
      if (modal.classList.contains("open")) {
        var card = modal.querySelector(".wa-modal-card");
        if (ev.target === modal || (card && !isInside(ev.target, card))) setOpen(false);
      }
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") setOpen(false);
    });
  }

  /* ---------- Textes d'identité ---------- */
  function initText() {
    document.title = A.acronyme + " — " + A.nom;
    document.getElementById("heroEyebrow").textContent =
      (A.villeOrigine || "Bargny") + " → " + (A.villeAccueil || "Thiès") +
      " · Promotion " + (A.promotion || "");
    document.getElementById("heroLead").textContent = A.devise + " " + (A.presentation || "");
    document.getElementById("heroTrust").innerHTML = (C.heroConfiance || []).map(function (t) {
      return "<span>" + esc(t) + "</span>";
    }).join("");
    document.getElementById("statsGrid").innerHTML = (C.chiffres || []).map(function (s) {
      return '<div class="stat"><strong>' + esc(s.valeur) + '</strong><span>' + esc(s.label) + "</span></div>";
    }).join("");
    var miniSteps = document.getElementById("heroMiniSteps");
    if (miniSteps) {
      miniSteps.innerHTML = (C.heroEtapes || []).map(function (t) {
        return "<li>" + esc(t) + "</li>";
      }).join("");
    }
    if (A.logo) {
      var mark = document.getElementById("brandMark");
      if (mark) mark.innerHTML = '<img src="' + esc(A.logo) + '" alt="Logo REBT">';
    }
    var fc = document.getElementById("footerContact");
    if (fc) {
      var bits = [];
      if (A.email) bits.push('<a href="mailto:' + esc(A.email) + '">✉ ' + esc(A.email) + "</a>");
      if (A.facebook) bits.push('<a href="' + esc(A.facebook) + '" target="_blank" rel="noopener">Facebook REBT ↗</a>');
      if (A.whatsapp) bits.push('<a href="' + waUrl("Bonjour le bureau du REBT.", A.whatsapp) + '" target="_blank" rel="noopener">WhatsApp : ' + esc(formatPhone(A.whatsapp)) + "</a>");
      if (A.whatsapp2 && A.whatsapp2 !== A.whatsapp) bits.push('<a href="' + waUrl("Bonjour le bureau du REBT.", A.whatsapp2) + '" target="_blank" rel="noopener">WhatsApp : ' + esc(formatPhone(A.whatsapp2)) + "</a>");
      fc.innerHTML = bits.join(" · ");
    }
    var waBureau = document.getElementById("waBureauNumbers");
    var waChooser = document.getElementById("waChooserNumbers");
    var nums = [];
    if (A.whatsapp) nums.push({n:A.whatsapp, label:"WhatsApp bureau 1"});
    if (A.whatsapp2 && A.whatsapp2 !== A.whatsapp) nums.push({n:A.whatsapp2, label:"WhatsApp bureau 2"});
    var numsHtml = nums.map(function(x){
      return '<a class="wa-bureau-btn" href="' + waUrl("Bonjour le bureau du REBT.", x.n) + '" target="_blank" rel="noopener">' +
        '<span class="wa-icon" aria-hidden="true">💬</span><span><strong>' + esc(x.label) + '</strong><small>' + esc(formatPhone(x.n)) + '</small></span></a>';
    }).join("");
    if (waBureau) waBureau.innerHTML = numsHtml;
    if (waChooser) waChooser.innerHTML = numsHtml;
    document.getElementById("joinText").textContent = C.joinText || "";
    document.getElementById("footerName").textContent = A.acronyme + " — " + A.nom;
    document.getElementById("footerDesc").textContent = C.footerDescription || A.presentation || "";
    document.getElementById("footerCopy").textContent =
      "© " + new Date().getFullYear() + " " + A.acronyme + " · " + (A.promotion || "") +
      " · Site réalisé pour l’accueil des étudiants de Bargny à Thiès.";
  }

  /* ---------- Parcours ---------- */
  function renderParcours() {
    document.getElementById("timeline").innerHTML = (C.etapes || []).map(function (e, i) {
      var points = (e.points || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");
      return '<article class="step">' +
        '<div class="step-num">' + (i + 1) + "</div><div>" +
        '<div class="step-meta">' + esc(e.meta) + "</div>" +
        "<h3>" + esc(e.titre) + "</h3><p>" + esc(e.description) + "</p>" +
        (points ? "<ul>" + points + "</ul>" : "") +
        (e.astuce ? '<div class="astuce"><strong>Conseil :</strong> ' + esc(e.astuce) + "</div>" : "") +
        "</div></article>";
    }).join("");
  }

  /* ---------- Carte ---------- */
  function renderMap() {
    var lat = A.latitude || 14.7910, lon = A.longitude || -16.9356;
    var d = 0.045;
    var bbox = (lon - d) + "%2C" + (lat - d * 0.7) + "%2C" + (lon + d) + "%2C" + (lat + d * 0.7);
    var src = "https://www.openstreetmap.org/export/embed.html?bbox=" + bbox +
      "&layer=mapnik&marker=" + lat + "%2C" + lon;
    document.getElementById("mapFrame").setAttribute("src", src);
    document.getElementById("mapCaption").textContent = A.carteLegende || "";
  }

  function infoCard(x) {
    var meta = [];
    if (x.adresse) meta.push(esc(x.adresse));
    if (x.horaire) meta.push(esc(x.horaire));
    if (x.repere) meta.push(esc(x.repere));
    if (x.loyer) meta.push("Loyer : " + esc(x.loyer));
    if (x.transport) meta.push("Transport : " + esc(x.transport));
    return '<div class="info-card"><h4>' + esc(x.nom) + "</h4>" +
      (x.description ? "<p>" + esc(x.description) + "</p>" : "") +
      (meta.length ? '<div class="meta">' + meta.map(function (m) { return "<span>" + m + "</span>"; }).join("") + "</div>" : "") +
      (x.maps ? '<a class="link" href="' + esc(x.maps) + '" target="_blank" rel="noopener">Ouvrir la carte / itinéraire ↗</a>' : "") +
      "</div>";
  }
  function renderLieux() {
    document.getElementById("rendezVous").innerHTML = (C.pointsRendezVous || []).map(infoCard).join("");
    document.getElementById("quartiers").innerHTML = (C.quartiers || []).map(infoCard).join("");
  }

  /* ---------- Checklist ---------- */
  function renderChecklist() {
    document.getElementById("checklist").innerHTML = (C.checklist || []).map(function (b) {
      return '<div class="check-box"><h4>☑ ' + esc(b.titre) + "</h4><ul>" +
        (b.items || []).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") +
        "</ul></div>";
    }).join("");
    var btn = document.getElementById("printChecklist");
    if (btn) btn.addEventListener("click", function () { window.print(); });
  }

  /* ---------- Créneaux ---------- */
  function renderCreneaux() {
    document.getElementById("creneaux").innerHTML = (C.creneaux || []).map(function (s) {
      return '<div class="slot"><span class="slot-date">' + esc(s.date) + "</span>" +
        "<strong>" + esc(s.horaire) + "</strong>" +
        "<span>" + esc(s.lieu) + "</span>" +
        "<span>Responsable : " + esc(s.responsable) + "</span>" +
        (s.statut ? '<span class="' + (/complet/i.test(s.statut) ? "slot-full" : "") + '">' + esc(s.statut) + "</span>" : "") +
        "</div>";
    }).join("");
  }

  /* ---------- Formulaire -> WhatsApp ---------- */
  function initForm() {
    var form = document.getElementById("demandeForm");
    if (!form) return;
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = new FormData(form);
      var besoins = f.getAll("besoins");
      var lignes = [
        "Bonjour le bureau du REBT 👋",
        "Je souhaite un accompagnement pour mon arrivée à Thiès :",
        "",
        "Nom : " + (f.get("nom") || "") + " " + (f.get("prenom") || ""),
        "Téléphone : " + (f.get("tel") || ""),
        "Date d’arrivée à Thiès : " + (f.get("date") || ""),
        "Départ : " + (f.get("depart") || "Bargny"),
        "Établissement / filière : " + (f.get("filiere") || "Non précisé"),
        "Besoin(s) : " + (besoins.length ? besoins.join(", ") : "Non précisé")
      ];
      if (f.get("details")) lignes.push("Précisions : " + f.get("details"));
      var url = waAccueil(lignes.join("\n"));
      window.open(url, "_blank", "noopener");
      document.getElementById("formNote").textContent =
        "Demande préparée ! Si WhatsApp ne s’est pas ouvert, clique sur le bouton WhatsApp en bas à droite du site.";
    });
  }

  /* ---------- Bureau ---------- */
  function renderBureau() {
    document.getElementById("bureauGrid").innerHTML = (C.bureau || []).map(function (m) {
      var initials = String(m.nom || "?").split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase();
      var photo = m.photo
        ? '<img src="' + esc(m.photo) + '" alt="' + esc(m.nom) + '">'
        : esc(initials === "ÀR" ? "REBT" : initials);
      var wa = String(m.telephone || "").replace(/[^\d]/g, "");
      var contact = wa
        ? '<a class="wa-btn" href="' + waUrl("Bonjour " + m.nom + " (" + m.poste + "), je vous contacte via le site du REBT.", m.telephone) +
          '" target="_blank" rel="noopener" aria-label="Écrire sur WhatsApp à ' + esc(m.poste) + ' : ' + esc(formatPhone(wa)) + '">' +
          '<span class="wa-icon" aria-hidden="true">💬</span><span><strong>WhatsApp</strong><small>' + esc(formatPhone(wa)) + "</small></span></a>"
        : '<span class="wa-pending">Numéro WhatsApp à confirmer</span>';
      return '<article class="member"><div class="member-photo">' + photo + "</div>" +
        '<div class="member-body"><div class="member-role">' + esc(m.poste) + "</div>" +
        "<h4>" + esc(m.nom) + "</h4><p>" + esc(m.role) + "</p>" +
        contact +
        "</div></article>";
    }).join("");
  }

  /* ---------- Activités + filtres + lightbox ---------- */
  function renderActivites() {
    var items = C.activites || [];
    var cats = ["Toutes"];
    items.forEach(function (a) { if (a.categorie && cats.indexOf(a.categorie) < 0) cats.push(a.categorie); });
    var filters = document.getElementById("activiteFilters");
    var grid = document.getElementById("activitesGrid");

    function draw(cat) {
      var list = cat === "Toutes" ? items : items.filter(function (a) { return a.categorie === cat; });
      grid.innerHTML = list.map(function (a) {
        var img = a.image
          ? '<img src="' + esc(a.image) + '" alt="' + esc(a.titre) + '" data-zoom="' + esc(a.image) + '">'
          : esc(a.categorie || "REBT");
        return '<article class="activity"><div class="activity-img">' + img + '</div>' +
          '<div class="activity-body"><span class="tag">' + esc(a.categorie) + "</span>" +
          '<span class="date">' + esc(a.date) + "</span><h4>" + esc(a.titre) + "</h4>" +
          "<p>" + esc(a.description) + "</p>" +
          (a.lieu ? '<span class="lieu">📍 ' + esc(a.lieu) + "</span>" : "") +
          "</div></article>";
      }).join("");
      bindLightbox();
    }
    filters.innerHTML = cats.map(function (c) {
      return '<button class="filter-btn" type="button" aria-pressed="' + (c === "Toutes") + '">' + esc(c) + "</button>";
    }).join("");
    filters.addEventListener("click", function (ev) {
      var b = ev.target.closest(".filter-btn");
      if (!b) return;
      var all = filters.querySelectorAll(".filter-btn");
      for (var i = 0; i < all.length; i++) all[i].setAttribute("aria-pressed", "false");
      b.setAttribute("aria-pressed", "true");
      draw(b.textContent);
    });
    draw("Toutes");
  }

  /* ---------- Agrandissement des photos d'activité (galerie.js) ---------- */
  function bindLightbox() {
    if (!window.REBT_openLightbox) return;
    var imgs = document.querySelectorAll("[data-zoom]");
    var list = [];
    for (var i = 0; i < imgs.length; i++) list.push(imgs[i].getAttribute("data-zoom"));
    for (var j = 0; j < imgs.length; j++) {
      imgs[j].addEventListener("click", function (e) {
        e.stopPropagation();
        var idx = Array.prototype.indexOf.call(imgs, this);
        window.REBT_openLightbox(list, idx);
      });
    }
  }

  /* ---------- Ressources, contacts, FAQ ---------- */
  function renderRessources() {
    document.getElementById("ressourcesList").innerHTML = (C.ressources || []).map(function (r) {
      var link = r.lien
        ? '<a class="link" href="' + esc(r.lien) + '" target="_blank" rel="noopener">Ouvrir ↗</a>'
        : "";
      return '<div class="info-card"><h4>' + esc(r.titre) + "</h4><p>" + esc(r.description) +
        "</p>" + link + "</div>";
    }).join("");
    document.getElementById("contactsList").innerHTML = (C.contactsUtiles || []).map(function (c) {
      return '<div class="info-card"><h4>' + esc(c.nom) + "</h4>" +
        '<div class="meta"><span>' + esc(c.categorie) + "</span>" +
        (c.adresse ? "<span>" + esc(c.adresse) + "</span>" : "") + "</div>" +
        (c.telephone ? '<a class="link" href="' +
          waUrl("Bonjour, je vous contacte via le site du REBT.", c.telephone) +
          '" target="_blank" rel="noopener">💬 WhatsApp : ' + esc(formatPhone(String(c.telephone).replace(/[^\d]/g, ""))) + " ↗</a>" : "") +
        "</div>";
    }).join("");
    document.getElementById("faqList").innerHTML = (C.faq || []).map(function (q, i) {
      return "<details" + (i === 0 ? " open" : "") + "><summary>" + esc(q.question) +
        "</summary><p>" + esc(q.reponse) + "</p></details>";
    }).join("");
  }

  /* ---------- Apparition fluide au défilement ---------- */
  function initReveal() {
    var targets = document.querySelectorAll(".section-head, .step, .info-card, .check-box, .slot, .form-card, .demande-copy, .member, .activity, .culture-card, .culture-figure, .culture-quote, .callout, .sub-block, .gallery-item, .stat, .pub-card, .avis-card, .avis-intro");
    var counters = {};
    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      var parent = el.closest ? (el.closest("section") || el.parentNode) : el.parentNode;
      var key = parent && parent.id ? parent.id : (parent ? parent.className : "root");
      var n = counters[key] || 0;
      counters[key] = n + 1;
      el.classList.add("reveal");
      el.style.transitionDelay = (Math.min(n, 6) * 0.065) + "s";
    }
    if (!("IntersectionObserver" in window)) {
      for (var j = 0; j < targets.length; j++) targets[j].classList.add("visible");
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    for (var k = 0; k < targets.length; k++) obs.observe(targets[k]);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initText();
    setWaLinks();
    renderParcours();
    renderMap();
    renderLieux();
    renderChecklist();
    renderCreneaux();
    initForm();
    renderBureau();
    renderActivites();
    renderRessources();
    renderPublications();
    initReveal();
    initVoyage();
    initStatsAnim();
    initAvis();
  });

  /* ---------- Boîte à avis anonymes ---------- */
  var LS_AVIS = "rebt_avis_v1";
  function initAvis() {
    var form = document.getElementById("avisForm");
    if (!form) return;
    var cats = document.getElementById("avisCats");
    var stars = document.getElementById("avisStars");
    var texte = document.getElementById("avisTexte");
    var count = document.getElementById("avisCharCount");
    var msg = document.getElementById("avisMsg");
    var cat = "Le REBT", note = 0;
    var endpoint = (C.avisEndpoint || A.avisEndpoint || "").trim();

    var mode = document.getElementById("avisModeNote");
    if (mode) mode.innerHTML = endpoint
      ? "🔒 Mode en ligne actif : ton avis est envoyé directement au formulaire anonyme du bureau, sans nom ni numéro."
      : "🔒 Mode local : ton avis est enregistré sur cet appareil et peut être exporté pour le bureau. Pour une collecte anonyme partagée en ligne, il suffit de renseigner <code>avisEndpoint</code> dans <code>contenu.js</code>.";

    cats.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest(".avis-cat");
      if (!b) return;
      var all = cats.querySelectorAll(".avis-cat");
      for (var i = 0; i < all.length; i++) { all[i].classList.remove("active"); all[i].setAttribute("aria-checked", "false"); }
      b.classList.add("active"); b.setAttribute("aria-checked", "true");
      cat = b.getAttribute("data-cat");
    });
    stars.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("[data-note]");
      if (!b) return;
      note = Number(b.getAttribute("data-note"));
      var all = stars.querySelectorAll("button");
      for (var i = 0; i < all.length; i++) all[i].classList.toggle("on", Number(all[i].getAttribute("data-note")) <= note);
    });
    texte.addEventListener("input", function () { if (count) count.textContent = String(texte.value.length); });

    function readAvis() {
      try { var raw = localStorage.getItem(LS_AVIS); var d = raw ? JSON.parse(raw) : []; return Array.isArray(d) ? d : []; } catch (e) { return []; }
    }
    function renderLocal() {
      var box = document.getElementById("avisLocalBox");
      var list = document.getElementById("avisLocalList");
      var items = readAvis();
      if (document.getElementById("avisLocalCount")) document.getElementById("avisLocalCount").textContent = String(items.length);
      var mini = document.getElementById("avisMiniStats");
      if (mini) {
        var avg = items.length && items.some(function (x) { return x.note; })
          ? (items.reduce(function (a, b) { return a + (b.note || 0); }, 0) / items.filter(function (x) { return x.note; }).length).toFixed(1)
          : null;
        mini.innerHTML = '<span class="avis-stat-pill">' + items.length + ' avis sur cet appareil</span>' +
          (avg ? '<span class="avis-stat-pill">★ ' + avg + ' / 5</span>' : "");
      }
      if (!box || !list) return;
      box.hidden = !items.length;
      list.innerHTML = items.map(function (x) {
        return '<div class="avis-local-item"><span class="pub-cat">' + esc(x.categorie) + '</span>' +
          (x.note ? '<span class="pub-date">★ ' + Number(x.note) + ' / 5</span>' : "") +
          '<span class="pub-date">· ' + esc(x.date || "") + '</span>' +
          '<p>' + esc(x.message) + '</p></div>';
      }).join("");
    }
    renderLocal();

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var val = texte.value.trim();
      msg.className = "avis-msg";
      if (val.length < 8) { msg.textContent = "Écris au moins quelques mots (8 caractères)."; msg.classList.add("err"); return; }
      var payload = { categorie: cat, note: note, message: val, anonyme: true, date: new Date().toLocaleDateString("fr-FR") };
      if (endpoint) {
        msg.textContent = "Envoi en cours…";
        fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload) })
          .then(function (r) { if (!r.ok) throw new Error("Erreur"); return r; })
          .then(function () { texte.value = ""; count.textContent = "0"; msg.textContent = "Merci ! Ton avis anonyme a été envoyé au bureau ✔"; msg.classList.add("ok"); })
          .catch(function () { msg.textContent = "Envoi impossible pour le moment. Tu peux utiliser le bouton WhatsApp ou réessayer plus tard."; msg.classList.add("err"); });
      } else {
        var list = readAvis(); list.unshift(payload);
        try { localStorage.setItem(LS_AVIS, JSON.stringify(list)); } catch (e) {}
        texte.value = ""; count.textContent = "0";
        renderLocal();
        msg.textContent = "Merci ! Ton avis anonyme est enregistré ✔ Pense à l’exporter pour le transmettre au bureau.";
        msg.classList.add("ok");
      }
    });

    document.getElementById("avisWhatsapp").addEventListener("click", function () {
      var val = texte.value.trim();
      var body = "Bonjour le bureau du REBT, voici un avis anonyme (catégorie : " + cat + (note ? ", note " + note + "/5" : "") + ") :\n\n" +
        (val || "[écris ton avis avant d'envoyer]");
      var links = document.querySelectorAll("#waChooserNumbers a");
      for (var i = 0; i < links.length; i++) {
        var n = (links[i].getAttribute("href") || "").match(/wa\.me\/(\d+)/);
        if (n) links[i].setAttribute("href", waUrl(body, n[1]));
      }
      var modal = document.getElementById("waModal"), btn = document.getElementById("waFloat");
      if (modal) { modal.classList.add("open"); if (btn) btn.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden"; }
    });
    document.getElementById("avisExport").addEventListener("click", function () {
      var items = readAvis();
      if (!items.length) return;
      var txt = "AVIS ANONYMES — REBT (Bargny → Thiès)\nGénéré le " + new Date().toLocaleString("fr-FR") + "\n\n" +
        items.map(function (x, i) {
          return "Avis #" + (i + 1) + " · " + x.categorie + (x.note ? " · ★ " + x.note + "/5" : "") + " · " + (x.date || "") + "\n" + x.message + "\n";
        }).join("\n" + "----------------------------------------\n" + "");
      var blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "avis_anonymes_REBT.txt"; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
    document.getElementById("avisClear").addEventListener("click", function () {
      if (!confirm("Effacer tous les avis enregistrés sur cet appareil ?")) return;
      try { localStorage.removeItem(LS_AVIS); } catch (e) {}
      renderLocal();
    });
  }

  /* ---------- Publications & annonces ---------- */
  var PUBS = [];
  function renderPublications() {
    var grid = document.getElementById("pubGrid");
    var filters = document.getElementById("pubFilters");
    if (!grid || !filters) return;
    var local = null;
    try {
      var raw = window.localStorage && localStorage.getItem("rebt_publications_v1");
      if (raw) {
        var parsed = JSON.parse(raw);
        local = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.publications) ? parsed.publications : null);
      }
    } catch (err) { local = null; }
    PUBS = local || C.publications || [];
    var cats = ["Tout"];
    PUBS.forEach(function (p) { if (p.categorie && cats.indexOf(p.categorie) === -1) cats.push(p.categorie); });
    filters.innerHTML = cats.map(function (c, i) {
      return '<button class="filter-btn' + (i === 0 ? ' active' : '') + '" type="button" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
    }).join("");
    function draw(cat) {
      var list = cat === "Tout" ? PUBS : PUBS.filter(function (p) { return p.categorie === cat; });
      grid.innerHTML = list.length ? list.map(function (p, idx) {
        var realIdx = PUBS.indexOf(p);
        var cover = p.image
          ? '<div class="pub-cover"><img src="' + esc(p.image) + '" alt="" loading="lazy"></div>'
          : '<div class="pub-cover pub-cover-none">REBT</div>';
        return '<article class="pub-card">' + cover +
          '<div class="pub-body">' +
            '<div class="pub-meta"><span class="pub-cat">' + esc(p.categorie || "Publication") + '</span>' +
            (p.date ? '<span class="pub-date">' + esc(p.date) + "</span>" : "") + '</div>' +
            '<h3 class="pub-title">' + esc(p.titre) + '</h3>' +
            '<p class="pub-extrait">' + esc(p.extrait || "") + '</p>' +
            '<button class="pub-more" type="button" data-pub="' + realIdx + '">Lire la publication →</button>' +
          '</div></article>';
      }).join("") : '<p class="pub-empty">Aucune publication dans cette catégorie pour le moment.</p>';
    }
    draw("Tout");
    filters.addEventListener("click", function (ev) {
      var btn = ev.target.closest && ev.target.closest(".filter-btn");
      if (!btn) return;
      var all = filters.querySelectorAll(".filter-btn");
      for (var i = 0; i < all.length; i++) all[i].classList.remove("active");
      btn.classList.add("active");
      draw(btn.getAttribute("data-cat"));
    });
    grid.addEventListener("click", function (ev) {
      var btn = ev.target.closest && ev.target.closest("[data-pub]");
      if (btn) openPublication(PUBS[Number(btn.getAttribute("data-pub"))]);
    });
    var modal = document.getElementById("pubModal");
    var closeBtn = document.getElementById("pubModalClose");
    if (closeBtn) closeBtn.addEventListener("click", closePublication);
    if (modal) modal.addEventListener("click", function (ev) {
      if (ev.target === modal || (ev.target.closest && ev.target.closest("#pubModalBody a"))) closePublication();
    });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closePublication(); });
  }
  function openPublication(p) {
    var modal = document.getElementById("pubModal");
    var body = document.getElementById("pubModalBody");
    if (!modal || !body || !p) return;
    var cover = p.image ? '<div class="pub-modal-cover"><img src="' + esc(p.image) + '" alt=""></div>' : "";
    var paras = (p.texte || p.extrait || "").split(/\n\n/).map(function (t) {
      return "<p>" + esc(t).replace(/\n/g, "<br>") + "</p>";
    }).join("");
    body.innerHTML = cover +
      '<div class="pub-modal-content">' +
        '<div class="pub-meta"><span class="pub-cat">' + esc(p.categorie || "Publication") + '</span>' +
        (p.date ? '<span class="pub-date">' + esc(p.date) + "</span>" : "") + '</div>' +
        '<h2 class="pub-title" id="pubModalTitle">' + esc(p.titre) + '</h2>' +
        '<div class="pub-modal-text">' + paras + '</div>' +
        (p.lien ? '<div class="pub-modal-actions"><a class="btn btn-primary" href="' + esc(p.lien) + '"' +
          (p.lien.charAt(0) === "#" ? "" : ' target="_blank" rel="noopener"') + '>' + esc(p.lienTexte || "En savoir plus") + '</a>' +
          '<a class="btn btn-outline" data-wa-chooser-toggle="" href="#">Écrire au bureau</a></div>' : "") +
      '</div>';
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closePublication() {
    var modal = document.getElementById("pubModal");
    if (modal) modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ---------- Parcours interactif (Bargny → Thiès) ---------- */
  function initVoyage() {
    var nodesEl = document.getElementById("voyageNodes");
    var panelEl = document.getElementById("voyagePanel");
    var fillEl = document.getElementById("voyageFill");
    var runnerEl = document.getElementById("voyageRunner");
    var counterEl = document.getElementById("voyageCounter");
    var playBtn = document.getElementById("voyagePlay");
    var prevBtn = document.getElementById("voyagePrev");
    var nextBtn = document.getElementById("voyageNext");
    if (!nodesEl || !panelEl) return;

    var steps = C.etapes || [];
    if (!steps.length) return;
    var idx = 0, timer = null;
    var shortLabels = ["Départ Bargny", "Gare de Thiès", "Accueil · 1er CAD", "Visite logement", "Installation"];

    nodesEl.innerHTML = steps.map(function (e, i) {
      return '<button class="voyage-node" type="button" role="tab" data-i="' + i + '" aria-selected="false">' +
        '<span class="voyage-dot">' + (i + 1) + '</span>' +
        '<span>' + esc(shortLabels[i] || e.meta || ("Étape " + (i + 1))) + '</span></button>';
    }).join("");
    var nodeBtns = nodesEl.querySelectorAll(".voyage-node");

    function clearTimer() {
      if (timer) { clearInterval(timer); timer = null; }
      if (playBtn) { playBtn.textContent = "▶ Lancer le parcours"; playBtn.setAttribute("aria-pressed", "false"); }
    }
    function show(i, animate) {
      idx = (i + steps.length) % steps.length;
      var e = steps[idx];
      var pct = steps.length > 1 ? (idx / (steps.length - 1)) * 84 : 0;
      if (fillEl) fillEl.style.width = pct + "%";
      if (runnerEl) runnerEl.style.left = (8 + pct) + "%";
      if (counterEl) counterEl.textContent = (idx + 1) + " / " + steps.length;
      if (prevBtn) prevBtn.disabled = idx === 0;
      if (nextBtn) nextBtn.disabled = idx === steps.length - 1;
      for (var k = 0; k < nodeBtns.length; k++) {
        nodeBtns[k].classList.toggle("active", k === idx);
        nodeBtns[k].classList.toggle("done", k < idx);
        nodeBtns[k].setAttribute("aria-selected", String(k === idx));
      }
      var pts = (e.points || []).map(function (pt) { return "<li>" + esc(pt) + "</li>"; }).join("");
      panelEl.classList.remove("swap");
      if (animate !== false && panelEl.offsetWidth) { void panelEl.offsetWidth; panelEl.classList.add("swap"); }
      panelEl.innerHTML =
        '<div class="voyage-main">' +
          '<span class="voyage-step-meta">' + esc(e.meta || ("Étape " + (idx + 1))) + '</span>' +
          '<h3 class="voyage-step-title">' + esc(e.titre) + '</h3>' +
          '<p class="voyage-step-desc">' + esc(e.description) + '</p>' +
          (pts ? '<ul class="voyage-step-list">' + pts + '</ul>' : "") +
        '</div>' +
        '<div class="voyage-aside">' +
          '<div><p class="voyage-tip-label">Conseil du bureau</p><p class="voyage-tip">' + esc(e.astuce || "Le bureau du REBT t’accompagne gratuitement à chaque étape.") + '</p></div>' +
          '<button class="btn btn-small btn-primary" type="button" data-wa-chooser-toggle>Demander un accompagnement</button>' +
        '</div>';
    }

    for (var i = 0; i < nodeBtns.length; i++) {
      nodeBtns[i].addEventListener("click", function () { clearTimer(); show(Number(this.getAttribute("data-i"))); });
    }
    if (prevBtn) prevBtn.addEventListener("click", function () { clearTimer(); show(idx - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { clearTimer(); show(idx + 1); });
    if (playBtn) playBtn.addEventListener("click", function () {
      if (timer) { clearTimer(); return; }
      if (idx >= steps.length - 1) show(0);
      playBtn.textContent = "⏸ Mettre en pause";
      playBtn.setAttribute("aria-pressed", "true");
      timer = setInterval(function () {
        if (idx >= steps.length - 1) { clearTimer(); return; }
        show(idx + 1);
      }, 3800);
    });
    document.getElementById("voyage").addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowRight") { clearTimer(); show(idx + 1); }
      if (ev.key === "ArrowLeft") { clearTimer(); show(idx - 1); }
    });
    show(0, false);
  }

  /* ---------- Compteurs animés ---------- */
  function initStatsAnim() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var grid = document.getElementById("statsGrid");
    if (!grid) return;
    var nums = grid.querySelectorAll("strong");
    if (!nums.length || !("IntersectionObserver" in window)) return;
    var done = false;
    var obs = new IntersectionObserver(function (entries) {
      if (done || !entries[0].isIntersecting) return;
      done = true;
      obs.disconnect();
      for (var i = 0; i < nums.length; i++) {
        var raw = nums[i].textContent || "";
        var m = raw.match(/^(\d+)(.*)$/);
        if (!m) continue;
        var el = nums[i], target = parseInt(m[1], 10), suffix = m[2], t0 = null, dur = 1100;
        (function () {
          function tick(ts) {
            if (!t0) t0 = ts;
            var p = Math.min(1, (ts - t0) / dur);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        })();
      }
    }, { threshold: 0.35 });
    obs.observe(grid);
  }

})();
