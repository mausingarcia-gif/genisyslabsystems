(function () {
  var d = document.documentElement;
  try {
    var l = localStorage.getItem("genisyslab_lang");
    if (l !== "es" && l !== "en") {
      l = (navigator.language || "en").toLowerCase().indexOf("es") === 0 ? "es" : "en";
    }
    d.lang = l;
    d.setAttribute("data-lang", l);
  } catch (e) {}
  d.classList.add("js");
  try {
    if (window.top !== window.self) d.style.display = "none";
  } catch (e) {
    d.style.display = "none";
  }
})();
