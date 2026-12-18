// Discipline switch for stage examples. Without JavaScript, all examples show.
document.addEventListener("DOMContentLoaded", function () {
  var group = document.querySelector(".field-switch");
  if (!group) return;
  var buttons = group.querySelectorAll(".field-btn");
  var sets = document.querySelectorAll(".example-set");
  var saved = "study";
  try { saved = localStorage.getItem("traced-field") || "study"; } catch (e) {}
  if (!group.querySelector('[data-field="' + saved + '"]')) saved = "study";
  function show(key) {
    sets.forEach(function (el) { el.hidden = el.getAttribute("data-field") !== key; });
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-field") === key)); });
    try { localStorage.setItem("traced-field", key); } catch (e) {}
  }
  buttons.forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-field")); }); });
  group.hidden = false;
  document.querySelectorAll(".field-label").forEach(function (h) { h.classList.add("sr-only"); });
  show(saved);
});
