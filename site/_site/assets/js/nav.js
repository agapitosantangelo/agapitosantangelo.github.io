// Menu a scomparsa sotto 860px: il pulsante apre e chiude le voci,
// Esc chiude e riporta il focus sul pulsante. Senza JS il menu resta aperto.
(function () {
  var nav = document.querySelector(".top-nav");
  var btn = nav && nav.querySelector(".nav-toggle");
  if (!btn) return;
  document.documentElement.classList.add("js-nav");
  function set(open) {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  btn.addEventListener("click", function () { set(!nav.classList.contains("open")); });
  nav.querySelectorAll(".nav-links a").forEach(function (a) {
    a.addEventListener("click", function () { set(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { set(false); btn.focus(); }
  });
})();

// Link che aprono una nuova scheda (Quarto aggiunge target="_blank" al caricamento):
// la freccia diventa ↗ e lo screen reader sente l'avviso.
window.addEventListener("load", function () {
  var lang = (document.documentElement.lang || "en").slice(0, 2);
  var testo = { it: " (si apre in una nuova scheda)", en: " (opens in a new tab)", es: " (se abre en una pestaña nueva)" }[lang] || " (opens in a new tab)";
  document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
    if (a.querySelector(".sr-only")) return;
    if (a.hasAttribute("aria-label")) {  // link a sola icona: l'avviso va nel nome
      if (a.getAttribute("aria-label").indexOf(testo.trim()) < 0) a.setAttribute("aria-label", a.getAttribute("aria-label") + testo);
      return;
    }
    var ultimo = a.lastChild;
    if (ultimo && ultimo.nodeType === 3 && /→\s*$/.test(ultimo.nodeValue)) {
      ultimo.nodeValue = ultimo.nodeValue.replace(/→\s*$/, "");
    }
    var freccia = document.createElement("span");
    freccia.className = "ext"; freccia.setAttribute("aria-hidden", "true"); freccia.textContent = "↗";
    var sr = document.createElement("span");
    sr.className = "sr-only"; sr.textContent = testo;
    a.appendChild(freccia); a.appendChild(sr);
  });
});
