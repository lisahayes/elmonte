(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.remove("no-js");
  var BREAK = 768;
  var openBtn = document.getElementById("mobOpen");
  var closeBtn = document.getElementById("mobClose");
  var overlay = document.getElementById("mobOverlay");
  var drawer = document.getElementById("mobDrawer");

  function setDrawer(open) {
    if (!drawer) return;
    root.classList.toggle("mob-open", open);
    root.style.overflow = open ? "hidden" : "";
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    if (openBtn) openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open && closeBtn) closeBtn.focus();
  }
  if (openBtn) openBtn.addEventListener("click", function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setDrawer(false); });
  if (overlay) overlay.addEventListener("click", function () { setDrawer(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setDrawer(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > BREAK) setDrawer(false);
  });

  // FAQ accordion (max-height toggle)
  var qs = document.querySelectorAll(".faq-q");
  Array.prototype.forEach.call(qs, function (btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      panel.style.maxHeight = open ? "0px" : panel.scrollHeight + "px";
    });
  });
})();
