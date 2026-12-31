/* =====================================================================
   ESPACE BUREAU REBT — Publications protégées par mot de passe
   Comptes et hashs : voir contenu.js (comptesBureau)
   ===================================================================== */
(function () {
  "use strict";
  var C = window.REBT || {};
  var LS_PUBS = "rebt_publications_v1";
  var LS_SESSION = "rebt_session_v1";
  var comptes = C.comptesBureau || [];
  var current = null;
  var pubs = [];
  var pendingImage = "";

  /* ---------- SHA-256 (pur JS, fonctionne aussi en file://) ---------- */
  var SHA_H = [], SHA_K = [];
  (function () {
    function isPrime(n) { for (var d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }
    var p = 2, i;
    for (i = 0; i < 8; i++) { while (!isPrime(p)) p++; SHA_H.push((Math.sqrt(p) * 0x100000000) >>> 0); p++; }
    p = 2;
    for (i = 0; i < 64; i++) { while (!isPrime(p)) p++; SHA_K.push((Math.cbrt(p) * 0x100000000) >>> 0); p++; }
  })();
  function sha256Utf8(str) {
    var bytes = [], i;
    for (i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
        var c2 = str.charCodeAt(++i);
        var cp = 0x10000 + (((c - 0xd800) & 0x3ff) << 10) + (c2 & 0x3ff);
        bytes.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
      } else bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    var hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
    bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255,
               (lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
    var H = SHA_H.slice(), w = new Array(64);
    for (var off = 0; off < bytes.length; off += 64) {
      for (i = 0; i < 16; i++) w[i] = (bytes[off + 4 * i] << 24) | (bytes[off + 4 * i + 1] << 16) | (bytes[off + 4 * i + 2] << 8) | bytes[off + 4 * i + 3];
      for (i = 16; i < 64; i++) {
        var s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        var s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (i = 0; i < 64; i++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + SHA_K[i] + w[i]) >>> 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    return H.map(function (x) { return ("00000000" + x.toString(16)).slice(-8); }).join("");
  }

  /* ---------- Stockage ---------- */
  function readPubs() {
    try {
      var raw = localStorage.getItem(LS_PUBS);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
        if (parsed && Array.isArray(parsed.publications)) return parsed.publications;
      }
    } catch (e) {}
    return (C.publications || []).map(function (p, i) { return Object.assign({ id: "base-" + i }, p); });
  }
  function savePubs(list) {
    pubs = list;
    try { localStorage.setItem(LS_PUBS, JSON.stringify(pubs)); } catch (e) { alert("Espace de stockage plein : essaie une photo plus petite."); }
    renderList();
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Connexion ---------- */
  function initLogin() {
    var sel = document.getElementById("compteSelect");
    if (sel) {
      sel.innerHTML = comptes.map(function (c) {
        return '<option value="' + esc(c.cle) + '">' + esc(c.role) + ' — ' + esc(c.nom) + "</option>";
      }).join("");
      if (comptes.length) sel.value = comptes[0].cle;
    }
    var form = document.getElementById("loginForm");
    var err = document.getElementById("loginError");
    var pwd = document.getElementById("pwdInput");
    var toggle = document.getElementById("pwdToggle");
    if (toggle) toggle.addEventListener("click", function () {
      pwd.type = pwd.type === "password" ? "text" : "password";
      toggle.textContent = pwd.type === "password" ? "👁" : "🙈";
    });
    if (!form) return;
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      err.textContent = "";
      var compte = comptes.filter(function (c) { return c.cle === sel.value; })[0];
      if (!compte) { err.textContent = "Choisis d’abord ton rôle."; return; }
      var hash = sha256Utf8(compte.sel + pwd.value.trim().toLowerCase());
      if (hash !== compte.hash) { err.textContent = "Mot de passe incorrect pour ce rôle."; pwd.focus(); return; }
      current = compte;
      try { sessionStorage.setItem(LS_SESSION, compte.cle); } catch (e) {}
      enterDash();
    });
  }
  function enterDash() {
    var login = document.getElementById("loginView"), dash = document.getElementById("dashView");
    login.hidden = true; login.setAttribute("hidden", "");
    dash.hidden = false; dash.removeAttribute("hidden");
    document.getElementById("dashHello").textContent = "Bonjour " + current.nom;
    document.getElementById("dashRole").textContent = current.role + " · Bureau REBT";
    document.getElementById("authorLabel").textContent = current.nom + " (" + current.role + ")";
    pubs = readPubs();
    renderList();
  }
  function logout() {
    current = null;
    try { sessionStorage.removeItem(LS_SESSION); } catch (e) {}
    var dash = document.getElementById("dashView"), login = document.getElementById("loginView");
    dash.hidden = true; dash.setAttribute("hidden", "");
    login.hidden = false; login.removeAttribute("hidden");
    document.getElementById("pwdInput").value = "";
    document.getElementById("loginError").textContent = "";
  }

  /* ---------- Liste & formulaire ---------- */
  function renderList() {
    var box = document.getElementById("pubList");
    if (!box) return;
    document.getElementById("pubCount").textContent = String(pubs.length);
    if (!pubs.length) { box.innerHTML = '<p class="dash-hint">Aucune publication pour le moment.</p>'; return; }
    box.innerHTML = pubs.map(function (p, i) {
      return '<div class="dash-item">' +
        (p.image ? '<img src="' + esc(p.image) + '" alt="">' : "") +
        '<div class="dash-item-body"><span class="pub-cat">' + esc(p.categorie || "Publication") + '</span>' +
        (p.date ? ' <span class="pub-date">' + esc(p.date) + '</span>' : "") +
        (p.auteur ? ' <span class="pub-date">· ' + esc(p.auteur) + "</span>" : "") +
        '<strong>' + esc(p.titre) + '</strong><p>' + esc(p.extrait || "") + '</p>' +
        '<div class="dash-item-actions">' +
          '<button type="button" class="btn btn-small btn-outline" data-edit="' + i + '">Modifier</button>' +
          '<button type="button" class="btn btn-small btn-danger" data-del="' + i + '">Supprimer</button>' +
        '</div></div></div>';
    }).join("");
  }
  function setPreview(src) {
    pendingImage = src || "";
    var box = document.getElementById("imgPreview");
    var img = document.getElementById("imgPreviewEl");
    if (src) { box.hidden = false; img.src = src; }
    else { box.hidden = true; img.removeAttribute("src"); document.getElementById("fImage").value = ""; document.getElementById("fImageUrl").value = ""; }
  }
  function resetForm() {
    document.getElementById("pubForm").reset();
    document.getElementById("editId").value = "";
    document.getElementById("formTitle").textContent = "Nouvelle publication";
    document.getElementById("saveBtn").textContent = "Publier";
    document.getElementById("cancelBtn").hidden = true;
    document.getElementById("formMsg").textContent = "";
    setPreview("");
  }
  function initForm() {
    document.getElementById("pubForm").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var editId = document.getElementById("editId").value;
      var item = {
        titre: document.getElementById("fTitre").value.trim(),
        categorie: document.getElementById("fCat").value,
        date: document.getElementById("fDate").value.trim(),
        extrait: document.getElementById("fExtrait").value.trim(),
        texte: document.getElementById("fTexte").value.trim(),
        image: pendingImage || document.getElementById("fImageUrl").value.trim(),
        lien: document.getElementById("fLien").value.trim(),
        lienTexte: document.getElementById("fLienTexte").value.trim(),
        auteur: current ? current.nom : ""
      };
      if (!item.titre || !item.extrait || !item.texte) return;
      var list = pubs.slice();
      if (editId) {
        for (var i = 0; i < list.length; i++) if (String(list[i].id) === editId) { item.id = editId; list[i] = item; break; }
      } else {
        item.id = "p-" + Date.now();
        list.unshift(item);
      }
      savePubs(list);
      resetForm();
      document.getElementById("formMsg").textContent = "Enregistré ✔ Visible sur cet appareil. Pense à exporter pour le mettre en ligne.";
    });
    document.getElementById("cancelBtn").addEventListener("click", resetForm);
    document.getElementById("imgClear").addEventListener("click", function () { setPreview(""); });
    document.getElementById("fImageUrl").addEventListener("input", function () {
      var v = this.value.trim();
      if (v) setPreview(v);
    });
    document.getElementById("fImage").addEventListener("change", function () {
      var file = this.files && this.files[0];
      if (!file) return;
      if (file.size > 8 * 1024 * 1024) { alert("Photo trop grosse (max 8 Mo)."); return; }
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          var max = 1000, w = img.width, h = img.height;
          if (w > max || h > max) { var r = Math.min(max / w, max / h); w = Math.round(w * r); h = Math.round(h * r); }
          var cv = document.createElement("canvas");
          cv.width = w; cv.height = h;
          cv.getContext("2d").drawImage(img, 0, 0, w, h);
          setPreview(cv.toDataURL("image/jpeg", 0.75));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
    document.getElementById("pubList").addEventListener("click", function (ev) {
      var edit = ev.target.closest && ev.target.closest("[data-edit]");
      var del = ev.target.closest && ev.target.closest("[data-del]");
      if (edit) {
        var p = pubs[Number(edit.getAttribute("data-edit"))];
        if (!p) return;
        document.getElementById("editId").value = p.id;
        document.getElementById("fTitre").value = p.titre || "";
        document.getElementById("fCat").value = p.categorie || "Annonce";
        document.getElementById("fDate").value = p.date || "";
        document.getElementById("fExtrait").value = p.extrait || "";
        document.getElementById("fTexte").value = p.texte || "";
        document.getElementById("fLien").value = p.lien || "";
        document.getElementById("fLienTexte").value = p.lienTexte || "";
        setPreview(p.image || "");
        document.getElementById("formTitle").textContent = "Modifier la publication";
        document.getElementById("saveBtn").textContent = "Enregistrer";
        document.getElementById("cancelBtn").hidden = false;
        document.getElementById("formMsg").textContent = "";
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (del) {
        var idx = Number(del.getAttribute("data-del"));
        if (confirm("Supprimer cette publication ?")) {
          var list2 = pubs.slice(); list2.splice(idx, 1); savePubs(list2);
        }
      }
    });
    document.getElementById("exportBtn").addEventListener("click", function () {
      var clean = pubs.map(function (p) {
        var o = {};
        ["titre", "categorie", "date", "extrait", "texte", "image", "lien", "lienTexte", "auteur"].forEach(function (k) {
          if (p[k]) o[k] = p[k];
        });
        return o;
      });
      var code = "  publications: " + JSON.stringify(clean, null, 2) + ",\n";
      var blob = new Blob(["/* Colle ce bloc à la place de publications: [...] dans contenu.js */\n", code], { type: "text/plain;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "publications_REBT.js";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
    document.getElementById("resetBtn").addEventListener("click", function () {
      if (!confirm("Revenir aux publications d’origine du site ?")) return;
      try { localStorage.removeItem(LS_PUBS); } catch (e) {}
      pubs = (C.publications || []).map(function (p, i) { return Object.assign({ id: "base-" + i }, p); });
      renderList();
      resetForm();
    });
    document.getElementById("logoutBtn").addEventListener("click", logout);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLogin();
    initForm();
    var saved = null;
    try { saved = sessionStorage.getItem(LS_SESSION); } catch (e) {}
    if (saved) {
      var c = comptes.filter(function (x) { return x.cle === saved; })[0];
      if (c) { current = c; enterDash(); }
    }
  });
})();
