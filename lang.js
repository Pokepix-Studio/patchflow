// Strictly default to English ('en') regardless of browser/OS locale.
// Only switch to Vietnamese if user explicitly clicks 'VI' or passes ?lang=vi.
(function () {
  var params = new URLSearchParams(window.location.search);
  var urlLang = params.get("lang");
  var currentLang = urlLang === "vi" ? "vi" : "en";

  function applyLang(lang) {
    currentLang = lang === "vi" ? "vi" : "en";
    var root = document.documentElement;
    root.setAttribute("lang", currentLang);
    if (currentLang === "vi") {
      root.classList.add("show-vi");
    } else {
      root.classList.remove("show-vi");
    }
    var btns = document.querySelectorAll(".lang-btn");
    btns.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-set-lang") === currentLang);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(currentLang);
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-set-lang") || "en";
        applyLang(next);
        var url = new URL(window.location.href);
        if (next === "vi") {
          url.searchParams.set("lang", "vi");
        } else {
          url.searchParams.delete("lang");
        }
        window.history.replaceState({}, "", url.toString());
      });
    });
  });
})();
