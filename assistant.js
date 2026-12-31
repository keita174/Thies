/* =========================================================
   REBT — Assistant d’assistance conversationnel
   Fonctionne sans serveur ni clé API à partir de contenu.js.
   Si C.assistantIA.endpoint est renseigné (proxy sécurisé),
   les questions sont aussi envoyées au modèle génératif.
   ========================================================= */
(function () {
  "use strict";

  var C = window.REBT || {};
  var A = C.association || {};
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }
  function fmtPhone(n) {
    var d = String(n || "").replace(/[^\d]/g, "");
    if (d.indexOf("221") === 0 && d.length === 12) {
      var r = d.slice(3);
      return "+221 " + r.slice(0, 2) + " " + r.slice(2, 5) + " " + r.slice(5, 7) + " " + r.slice(7, 9);
    }
    return "+" + d;
  }
  function wa(num, msg) {
    return "https://wa.me/" + String(num || A.whatsapp || "").replace(/[^\d]/g, "") +
      (msg ? "?text=" + encodeURIComponent(msg) : "");
  }
  var STOP = ("le la les un une des de du d a au aux et ou en dans sur pour avec par vers que qui quoi " +
    "je tu il elle nous vous ils on est sont etre avoir j ai je suis mon ma mes ton ta tes son sa ses " +
    "notre vos leur leurs ce cet cette ces se ne pas plus très bien comment ou quand ou est il y a " +
    "me moi te toi lui them y en si mais alors donc avec sans chez depuis jusqu").split(" ");

  function tokens(s) {
    var out = [];
    var t = norm(s).split(" ");
    for (var i = 0; i < t.length; i++) {
      if (t[i].length > 1 && STOP.indexOf(t[i]) === -1) out.push(t[i]);
    }
    return out;
  }
  function stems(tok) {
    var base = tok.replace(/(ements|ement|ations|ation|eurs|eur|euses|euse)$/, "");
    if (base === tok && /s$/.test(tok) && !/[aeiou]es$/.test(tok)) base = tok.slice(0, -1);
    return base.length > 2 ? base : tok;
  }
  function near(a, b) {
    if (a === b) return 1;
    if (Math.abs(a.length - b.length) > 1) return 0;
    if (a.length < 4 || b.length < 4) return 0;
    var d = 0, i = 0, j = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      d++;
      if (d > 1) return 0;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return d <= 1 ? 0.65 : 0;
  }

  /* ---------- Base de connaissances construite depuis contenu.js ---------- */
  function knowledge() {
    var bureau = (C.bureau || []).filter(function (m) { return m.nom && m.nom.indexOf("À REMPLACER") === -1; });
    var bureauTxt = bureau.map(function (m) {
      return "• " + m.poste + " : " + m.nom + (m.telephone ? " (" + fmtPhone(m.telephone) + ")" : "");
    }).join("\n");
    var rdv = (C.pointsRendezVous || [])[0] || {};
    var faq = C.faq || [];
    var acts = (C.activites || []).slice(0, 4).map(function (a) { return "• " + a.titre; }).join("\n");
    var res = (C.ressources || []).filter(function (r) { return r.lien && r.lien.indexOf("À REMPLACER") === -1; })
      .slice(0, 5).map(function (r) { return "• " + r.titre; }).join("\n");
    var pubs = (C.publications || []).slice(0, 3).map(function (p) { return "• " + p.titre; }).join("\n");

    return [
      {
        id: "accueil",
        phrase: "premier cad",
        keys: "nouveau bachelier arrivee arriver premier jour premier cad accueil orientation rentee rentree etude thies maintenant debut",
        answer: "Bienvenue à Thiès ! Le « premier CAD », c’est notre accueil à ton arrivée : un membre du bureau te reçoit au point de rendez-vous, t’oriente vers ton établissement et tes démarches, puis t’accompagne pour ta première visite d’appartement.\n\nPour que tout soit prêt avant ton arrivée, envoie ta date et ton heure sur WhatsApp ou remplis le formulaire d’accompagnement.",
        actions: [
          { label: "Parcours d’accueil", href: "#parcours" },
          { label: "Demander un accompagnement", action: "wa" }
        ]
      },
      {
        id: "transport",
        phrase: "gare de thies",
        keys: "transport gare train car rapide taxi tarif prix cout trajet bargny venir rejoindre itineraire maps direction comment aller",
        answer: "Depuis Bargny, descends à la **gare de Thiès**, puis rejoins le point de rassemblement du REBT.\n\n• Car rapide : environ 500 à 700 F\n• Taxi : environ 1 000 à 1 500 F\n(tarifs indicatifs selon le point de départ)\n\nPréviens le bureau quand tu es en route et ne prends pas un logement proposé au hasard à la gare : rejoins d’abord le point REBT.",
        actions: [
          { label: "Itinéraire Google Maps", href: A.itineraire || "https://www.google.com/maps/dir/?api=1&origin=My+Location&destination=14.79704,-16.90859" },
          { label: "Voir le trajet étape par étape", href: "#parcours" }
        ]
      },
      {
        id: "logement",
        keys: "logement appartement chambre studio loyer caution bail contrat avance arnaque visite etiquet etat des lieux eau electricite securite quartier cite",
        answer: "Le bureau **ne loue pas d’appartement** et ne perçoit aucune commission. En revanche, un membre du REBT t’accompagne visiter le logement que tu trouves : état des lieux, eau/électricité, quartier, sécurité, bail et caution.\n\n⚠️ Ne verse jamais une avance avant d’avoir visité et vérifié l’appartement avec le bureau. Notre checklist reprend tous les points à contrôler.",
        actions: [
          { label: "Checklist & repères logement", href: "#logement" },
          { label: "Demander une visite accompagnée", action: "wa" }
        ]
      },
      {
        id: "rdv",
        keys: "rendez vous point rassemblement adresse coordonnees lieu ou se retrouver ou allez ou etes situé situe horaire samedi heure",
        answer: (rdv.nom || "Point de rassemblement du REBT — Thiès") + " — " + (rdv.adresse || "14.79704, -16.90859") + ".\n\n" +
          ((rdv.horaire && rdv.horaire.indexOf("À REMPLACER") === -1) ? "Horaire : " + rdv.horaire + "\n\n" : "") +
          "Le point et l’heure exacts de ton accueil sont confirmés par WhatsApp selon ta date d’arrivée : écris au bureau avant de partir.",
        actions: [
          { label: "Ouvrir l’itinéraire", href: rdv.maps || A.itineraire },
          { label: "Contacter le bureau", href: "#bureau" }
        ]
      },
      {
        id: "bureau",
        keys: "bureau president secretariat sg general tresorier responsable membre equipe qui dirige contact telephone numero joindre",
        answer: "Voici l’équipe du bureau REBT :\n" + (bureauTxt || "Contacte le secrétariat du REBT sur WhatsApp.") +
          "\n\nWhatsApp du bureau (2 numéros) :\n• " + fmtPhone(A.whatsapp) + " — Hawlatou Ba (SG)\n• " + fmtPhone(A.whatsapp2) + " — Ousmane Gueye (commission social)",
        actions: [
          { label: "Choisir un numéro WhatsApp", action: "wa" },
          { label: "Voir le bureau", href: "#bureau" }
        ]
      },
      {
        id: "accueil_contact",
        keys: "ousmane hawlatou alioune accompany accompagnement formulaire inscription demander demande venir me chercher creneau creneaux",
        answer: "Pour l’accueil et la visite d’appartement, le référent est **Ousmane Gueye**, Président de la commission social : " + fmtPhone(A.whatsappAccueil || A.whatsapp2) + ".\n\nTu peux aussi remplir le formulaire « Demander un accompagnement » : ta demande part directement sur son WhatsApp, avec ta date d’arrivée et tes besoins.",
        actions: [
          { label: "Écrire à Ousmane Gueye", href: wa(A.whatsappAccueil || A.whatsapp2, "Bonjour Ousmane, je souhaite être accompagné à mon arrivée à Thiès / pour une visite d’appartement.") }
        ]
      },
      {
        id: "gratuit",
        keys: "gratuit gratuitement prix combien cout commission payer benevole argent cotisation",
        answer: "L’accueil à l’arrivée, l’orientation et la première visite d’appartement sont **100 % gratuits**. Le REBT est une association d’étudiants bénévoles : aucun membre ne perçoit de commission sur un logement.\n\nSeuls les frais réels (transport, loyer, caution, charges) sont à ta charge directement auprès du propriétaire ou du transporteur.",
        actions: [{ label: "En savoir plus", href: "#parcours" }]
      },
      {
        id: "galerie",
        keys: "galerie photo photos image images souvenir souvenirs album zip telecharger archive evenement",
        answer: "La page « Galerie & Souvenirs » réunit les photos des événements du REBT et les vidéos des pas de danse. Tu peux les agrandir, regarder les vidéos à la demande, copier un lien de partage ou télécharger toute l’archive en ZIP.",
        actions: [
          { label: "Ouvrir la galerie", href: "galerie.html" },
          { label: "Télécharger le ZIP", href: (C.galerieEvenement && C.galerieEvenement.zip) || "images/photos_evenement.zip" }
        ]
      },
      {
        id: "activites",
        keys: "activite activites evenement evenements sortie sport football culturelle rencontre integration fete anniversaire",
        answer: "Le REBT organise des moments d’accueil, de rencontre entre promotions, des ateliers logement et des sorties culturelles ou sportives :\n" + (acts || "• Accueil des nouveaux bacheliers") +
          "\n\nLes dates et lieux précis sont annoncés sur le site et sur le groupe WhatsApp du bureau.",
        actions: [
          { label: "Voir les activités", href: "#activites" },
          { label: "Dernières publications", href: "#publications" }
        ]
      },
      {
        id: "publications",
        keys: "publication publications annonce annonces actualite actualites news information communique poster publier",
        answer: "Les annonces et actualités du bureau sont publiées dans la section « Publications » :\n" + (pubs || "• Accueil des bacheliers de Bargny à Thiès") +
          "\n\nLes responsables peuvent aussi ajouter une annonce depuis l’Espace Bureau protégé.",
        actions: [
          { label: "Lire les publications", href: "#publications" },
          { label: "Espace Bureau 🔒", href: "bureau-publier.html" }
        ]
      },
      {
        id: "avis",
        keys: "avis suggestion suggestions anonyme plainte probleme plaindre signaler remarque critique opinion",
        answer: "La boîte à avis te permet de donner ton avis **anonymement** sur le REBT, l’accueil, les appartements ou les activités : aucun nom ni numéro n’est demandé.\n\nTu peux aussi mettre une note de 1 à 5 et choisir une catégorie. Un bouton WhatsApp est proposé pour discuter directement, mais il n’est pas anonyme.",
        actions: [{ label: "Laisser un avis anonyme", href: "#avis" }]
      },
      {
        id: "ressources",
        keys: "ressource ressources guide pdf etude etudes filiere filieres universite ecole institut diplome document checklist imprimer",
        answer: "Les ressources utiles sont réunies dans la section dédiée :\n" + (res || "• Guide des opportunités d’études à Thiès (PDF)") +
          "\n\nTu y trouves aussi la checklist « Arriver à Thiès » à imprimer et le formulaire d’accompagnement.",
        actions: [
          { label: "Ouvrir les ressources", href: "#ressources" },
          { label: "Guide des études (PDF)", href: "docs/guide_etudes_thies_2025.pdf" }
        ]
      },
      {
        id: "culture",
        keys: "culture lebou le bou bargny tradition identite solidarite devise histoire communaute",
        answer: "« " + (A.devise || "De Bargny à Thiès, personne n’arrive seul.") + " »\n\nLe REBT porte la fierté léboue et la solidarité entre étudiants de Bargny installés à Thiès : entraide, accueil des nouveaux et transmission entre promotions.",
        actions: [{ label: "Découvrir la culture lébou", href: "#culture" }]
      },
      ].filter(function (t) { return t.keys; });
    }

  /* ---------- Moteur de réponses ---------- */
  function scoreTopic(q, topic) {
    var qt = tokens(q);
    var kw = tokens(topic.keys);
    var score = topic.phrase && norm(q).indexOf(topic.phrase) !== -1 ? 4 : 0;
    for (var i = 0; i < kw.length; i++) {
      var k = stems(kw[i]);
      for (var j = 0; j < qt.length; j++) {
        var t = stems(qt[j]);
        if (k === t) { score += 2.4; break; }
        if (near(k, t)) { score += 1.4; break; }
        if (k.length > 3 && t.length > 3 && t.indexOf(k) === 0) { score += 1.2; break; }
      }
    }
    return score;
  }

  function findLocalReply(q) {
    var nq = norm(q);
    if (/^(bonjour|bonsoir|salut|hello|salam|hey|hi)\b/.test(nq)) {
      return {
        text: "Bonjour et bienvenue au REBT ! ✨ Je suis l’assistant du Rassemblement des Étudiants de Bargny à Thiès.\n\nJe peux t’aider sur ton arrivée à Thiès, le transport, le logement, le bureau, les activités ou les avis anonymes. Que veux-tu savoir ?",
        actions: [{ label: "Je suis nouveau", href: "#parcours" }, { label: "Contacter le bureau", action: "wa" }]
      };
    }
    if (/^(merci|super|ok|d accord|parfait|genial)\b/.test(nq)) {
      return {
        text: "Avec plaisir ! Si tu as une autre question, je suis là. Et pour une réponse humaine, les membres du bureau sont joignables sur WhatsApp 🙂",
        actions: [{ label: "Choisir un numéro WhatsApp", action: "wa" }]
      };
    }

    var topics = knowledge();
    var best = null, bestScore = 0;
    for (var i = 0; i < topics.length; i++) {
      var s = scoreTopic(q, topics[i]);
      if (s > bestScore) { bestScore = s; best = topics[i]; }
    }

    /* Complément : questions fréquentes (FAQ du contenu) */
    var faqBest = null, faqScore = 0;
    (C.faq || []).forEach(function (f) {
      var s = scoreTopic(q, { keys: f.question + " " + f.reponse });
      if (s > faqScore) { faqScore = s; faqBest = f; }
    });

    if (bestScore >= 2.2) return { text: best.answer, actions: best.actions };
    if (faqScore >= 2.4 && faqBest) {
      return { text: faqBest.reponse, actions: [{ label: "Voir la FAQ complète", href: "#faq" }] };
    }

    return {
      text: "Je n’ai pas encore la réponse exacte à cette question, mais je peux t’orienter vers les bonnes informations :\n\n• Le **parcours d’accueil** et le trajet Bargny → Thiès\n• La **checklist logement** et les visites accompagnées\n• Les **contacts du bureau** et les **avis anonymes**\n\nPour une réponse personnalisée, écris directement à un membre du bureau sur WhatsApp.",
      actions: [
        { label: "Parcours d’accueil", href: "#parcours" },
        { label: "Logement", href: "#logement" },
        { label: "Choisir un numéro WhatsApp", action: "wa" }
      ]
    };
  }

  /* Option : proxy IA générative sécurisé (jamais de clé API côté client) */
  function askEndpoint(q, cb) {
    var cfg = C.assistantIA || {};
    if (!cfg.endpoint || typeof fetch !== "function") { cb(null); return; }
    var ctrl = new AbortController();
    var to = setTimeout(function () { ctrl.abort(); }, 7000);
    fetch(cfg.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: q, association: A.acronyme, langue: "fr" }),
      signal: ctrl.signal
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { clearTimeout(to); cb(d && d.reponse ? { text: String(d.reponse), actions: [{ label: "Choisir un numéro WhatsApp", action: "wa" }] } : null); })
      .catch(function () { clearTimeout(to); cb(null); });
  }

  /* ---------- Interface ---------- */
  function buildUI() {
    var wrap = document.createElement("div");
    wrap.className = "ai-wrap";
    wrap.innerHTML =
      '<div class="ai-panel" id="aiPanel" role="dialog" aria-modal="false" aria-labelledby="aiTitle" aria-hidden="true">' +
        '<div class="ai-head">' +
          '<div class="ai-avatar" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m12 2 1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2Z" fill="currentColor"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" fill="currentColor"/></svg></div>' +
          '<div class="ai-head-text"><strong id="aiTitle">' + esc((C.assistantIA && C.assistantIA.nom) || "Assistant REBT") + '</strong><span>En ligne · réponses instantanées</span></div>' +
          '<button class="ai-close" id="aiClose" type="button" aria-label="Fermer l’assistant">×</button>' +
        '</div>' +
        '<div class="ai-messages" id="aiMessages" aria-live="polite"></div>' +
        '<div class="ai-chips" id="aiChips"></div>' +
        '<form class="ai-form" id="aiForm">' +
          '<input id="aiInput" type="text" autocomplete="off" maxlength="240" placeholder="Pose ta question…" aria-label="Ta question pour l’assistant">' +
          '<button type="submit" id="aiSend" aria-label="Envoyer"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12 20 4l-5 16-3.2-6.2L4 12Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m20 4-8.2 9.8" stroke="currentColor" stroke-width="1.8"/></svg></button>' +
        '</form>' +
        '<p class="ai-foot">Infos issues du site REBT · Pour une réponse humaine : WhatsApp du bureau</p>' +
      '</div>' +
      '<button class="ai-float" id="aiFloat" type="button" aria-label="Ouvrir l’assistant REBT" aria-expanded="false" aria-controls="aiPanel">' +
        '<span class="ai-float-orb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m12 2 1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2Z" fill="currentColor"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" fill="currentColor"/></svg></span>' +
        '<span class="ai-float-label">Assistant REBT</span>' +
        '<span class="ai-float-dot" aria-hidden="true"></span>' +
      '</button>';
    document.body.appendChild(wrap);

    var panel = document.getElementById("aiPanel");
    var messages = document.getElementById("aiMessages");
    var chips = document.getElementById("aiChips");
    var form = document.getElementById("aiForm");
    var input = document.getElementById("aiInput");
    var floatBtn = document.getElementById("aiFloat");
    var closeBtn = document.getElementById("aiClose");
    var open = false;

    function actionsHtml(actions) {
      if (!actions || !actions.length) return "";
      return '<div class="ai-actions">' + actions.map(function (a) {
        if (a.action === "wa") {
          return '<button type="button" class="ai-action" data-wa-chooser-toggle>' + esc(a.label) + '</button>';
        }
        var href = String(a.href || "");
        var safe = /^(#|https:\/\/wa\.me\/|https:\/\/www\.google\.com\/maps\/|galerie\.html|bureau-publier\.html|docs\/)/.test(href);
        if (!safe) return "";
        return '<a class="ai-action" href="' + esc(href) + '"' +
          (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(a.label) + '</a>';
      }).join("") + '</div>';
    }

    function addMsg(text, who, actions) {
      var el = document.createElement("div");
      el.className = "ai-msg ai-msg-" + who;
      var bubble = document.createElement("div");
      bubble.className = "ai-bubble";
      var lines = String(text || "").split("\n");
      bubble.innerHTML = lines.map(function (line) {
        var s = esc(line)
          .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
          .replace(/⚠️/g, '<span class="ai-warn">⚠️</span>');
        return s ? "<p>" + s + "</p>" : "";
      }).join("") + actionsHtml(actions);
      el.appendChild(bubble);
      messages.appendChild(el);
      messages.scrollTop = messages.scrollHeight;
      return el;
    }

    var SUGGESTIONS = [
      "Je suis nouveau à Thiès",
      "Comment aller à la gare ?",
      "Visite d’appartement",
      "Contacts du bureau",
      "Où est le point de rendez-vous ?",
      "L’accompagnement est-il gratuit ?"
    ];
    function renderChips() {
      chips.innerHTML = SUGGESTIONS.slice(0, open ? 6 : 3).map(function (s) {
        return '<button type="button" class="ai-chip">' + esc(s) + '</button>';
      }).join("");
    }

    function setOpen(v) {
      open = !!v;
      panel.classList.toggle("open", open);
      panel.setAttribute("aria-hidden", String(!open));
      floatBtn.setAttribute("aria-expanded", String(open));
      wrap.classList.toggle("is-open", open);
      renderChips();
      if (open) {
        if (!messages.childElementCount) {
          addMsg("Bonjour ! 👋 Je suis l’assistant du REBT. Pose-moi une question sur l’arrivée à Thiès, le logement, le transport, le bureau ou les activités — je réponds tout de suite.", "bot",
            [{ label: "Je suis nouveau", href: "#parcours" }, { label: "Contacter le bureau", action: "wa" }]);
        }
        setTimeout(function () { input.focus(); }, reduced ? 0 : 160);
      }
    }

    function ask(q) {
      q = String(q || "").trim();
      if (!q) return;
      addMsg(q, "user");
      input.value = "";
      var typing = document.createElement("div");
      typing.className = "ai-msg ai-msg-bot ai-typing";
      typing.innerHTML = '<div class="ai-bubble"><span></span><span></span><span></span></div>';
      messages.appendChild(typing);
      messages.scrollTop = messages.scrollHeight;

      var local = findLocalReply(q);
      var done = false;
      function finish(reply) {
        if (done) return;
        done = true;
        if (typing.parentNode) typing.parentNode.removeChild(typing);
        addMsg(reply.text, "bot", reply.actions);
      }
      askEndpoint(q, function (remote) {
        if (remote) finish(remote);
        else setTimeout(function () { finish(local); }, reduced ? 0 : 380);
      });
    }

    floatBtn.addEventListener("click", function () { setOpen(!open); });
    closeBtn.addEventListener("click", function () { setOpen(false); });
    form.addEventListener("submit", function (ev) { ev.preventDefault(); ask(input.value); });
    chips.addEventListener("click", function (ev) {
      var b = ev.target.closest ? ev.target.closest(".ai-chip") : null;
      if (b) ask(b.textContent);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && open) setOpen(false);
    });
    document.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!open || !t || !t.closest) return;
      if (t.closest("#aiPanel")) return;
      if (t.closest("[data-ai-open]")) { ev.preventDefault(); setOpen(true); return; }
      if (t.closest("#aiFloat")) return;
      setOpen(false);
    });

    window.REBT_aiOpen = function () { setOpen(true); };
    renderChips();
  }

  function init() {
    buildUI();
    var openers = document.querySelectorAll("[data-ai-open]");
    for (var i = 0; i < openers.length; i++) {
      openers[i].addEventListener("click", function (ev) {
        ev.preventDefault();
        if (window.REBT_aiOpen) window.REBT_aiOpen();
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
