// TRACED Declaration Builder. Runs only in the browser. Nothing is stored or sent.
(function () {
  var form = document.getElementById("decl-form");
  if (!form) return;
  var $ = function (id) { return document.getElementById(id); };
  var NAMES = { T: "Think First", R: "Rigorous Dialogue", A: "Analyze the Gap", C: "Choose with Judgment", E: "Evidence Your Reasoning" };
  var boxes = form.querySelectorAll('input[name="stages"]');
  var result = $("result"), output = $("output"), err = $("form-error"), status = $("copy-status");

  // Instructors can preselect stages with ?stages=TCE
  try {
    var param = new URLSearchParams(window.location.search).get("stages");
    if (param) {
      var want = param.toUpperCase();
      boxes.forEach(function (b) { b.checked = want.indexOf(b.value) !== -1; });
    }
  } catch (e) {}

  function used() { return form.querySelector('input[name="used"]:checked').value === "yes"; }
  function selected() { var out = []; boxes.forEach(function (b) { if (b.checked) out.push(b.value); }); return out; }
  function sentence(s) {
    s = s.trim();
    if (!s) return "";
    if (!/[.!?]$/.test(s)) s += ".";
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function sync() {
    $("no-ai").hidden = used();
    $("yes-ai").hidden = !used();
    var sel = selected();
    form.querySelectorAll(".q").forEach(function (q) { q.hidden = sel.indexOf(q.getAttribute("data-stage")) === -1; });
  }
  form.addEventListener("change", sync);
  sync();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    err.textContent = "";
    var lines = ["AI declaration (TRACED)"];
    if (!used()) {
      var why = sentence($("why-not").value);
      if (!why) { err.textContent = "Tell your instructor why you chose not to use AI."; $("why-not").focus(); return; }
      lines.push("I did not use AI for this assignment. " + why);
    } else {
      var tools = sentence($("tools").value);
      if (!tools) { err.textContent = "Name the AI tool or tools you used, and for what."; $("tools").focus(); return; }
      lines.push("Tools and purpose: " + tools);
      var sel = selected();
      for (var i = 0; i < sel.length; i++) {
        var k = sel[i], box = $("q-" + k.toLowerCase()), v = sentence(box.value);
        if (!v) { err.textContent = "Answer the " + NAMES[k] + " question, or uncheck that stage if your instructor did not ask for it."; box.focus(); return; }
        lines.push(NAMES[k] + ": " + v);
      }
    }
    if (!$("own").checked) { err.textContent = "Check the ownership statement before you build your declaration."; $("own").focus(); return; }
    lines.push("Declare and Own: I take full ownership of this work. I can explain and defend every part of it.");
    output.value = lines.join("\n");
    result.hidden = false;
    status.textContent = "";
    $("result-h").setAttribute("tabindex", "-1");
    $("result-h").focus();
  });

  $("copy").addEventListener("click", function () {
    var done = function () { status.textContent = "Copied. Paste it into your submission."; };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(output.value).then(done, function () { output.select(); document.execCommand("copy"); done(); });
    } else { output.select(); document.execCommand("copy"); done(); }
  });
})();
