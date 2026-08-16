/* CoverCalc shared calculator helpers. No tracking. Local math only. */

(function () {
  "use strict";

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function num(el, fallback) {
    if (!el) return fallback;
    var v = parseFloat(el.value);
    return isFinite(v) ? v : fallback;
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function round(n, d) {
    var p = Math.pow(10, d == null ? 2 : d);
    return Math.round(n * p) / p;
  }

  function fmt(n, d) {
    if (!isFinite(n)) return "—";
    return round(n, d).toLocaleString("en-US", {
      minimumFractionDigits: d == null ? 0 : d,
      maximumFractionDigits: d == null ? 2 : d,
    });
  }

  function ceil(n) {
    return Math.ceil(n - 1e-9);
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    var ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } finally {
      document.body.removeChild(ta);
    }
    return Promise.resolve();
  }

  function bindLive(form, fn) {
    if (!form) return;
    form.addEventListener("input", fn);
    form.addEventListener("change", fn);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      fn();
    });
    fn();
  }

  /* ---- Paint ---- */
  function paint() {
    var form = $("#paint-form");
    if (!form) return;

    function run() {
      var L = Math.max(0, num($("#length"), 0));
      var W = Math.max(0, num($("#width"), 0));
      var H = Math.max(0, num($("#height"), 0));
      var doors = Math.max(0, num($("#doors"), 0));
      var windows = Math.max(0, num($("#windows"), 0));
      var coats = Math.max(1, num($("#coats"), 2));
      var coverage = Math.max(1, num($("#coverage"), 350));
      var wastePct = clamp(num($("#waste"), 10), 0, 50);
      var doorArea = Math.max(0, num($("#door-area"), 21));
      var windowArea = Math.max(0, num($("#window-area"), 15));
      var includeCeiling = $("#include-ceiling") && $("#include-ceiling").checked;

      var wallGross = 2 * (L + W) * H;
      var openings = doors * doorArea + windows * windowArea;
      var wallNet = Math.max(0, wallGross - openings);
      var ceiling = includeCeiling ? L * W : 0;
      var oneCoat = wallNet + ceiling;
      var painted = oneCoat * coats;
      var withWaste = painted * (1 + wastePct / 100);
      var gallonsExact = withWaste / coverage;
      var gallonsBuy = ceil(gallonsExact);

      setText("r-wall-gross", fmt(wallGross, 1) + " sq ft");
      setText("r-openings", fmt(openings, 1) + " sq ft");
      setText("r-wall-net", fmt(wallNet, 1) + " sq ft");
      setText("r-ceiling", includeCeiling ? fmt(ceiling, 1) + " sq ft" : "not included");
      setText("r-one-coat", fmt(oneCoat, 1) + " sq ft");
      setText("r-painted", fmt(painted, 1) + " sq ft");
      setText("r-waste", fmt(withWaste - painted, 1) + " sq ft (" + wastePct + "%)");
      setText("r-total-area", fmt(withWaste, 1) + " sq ft");
      setText("r-gallons-exact", fmt(gallonsExact, 2));
      setText("r-primary", fmt(gallonsBuy, 0));
      setText("r-no-waste", fmt(ceil(painted / coverage), 0) + " gal if you skip waste");

      window.__covercalcCopy = [
        "CoverCalc paint estimate",
        "Room: " + L + " × " + W + " × " + H + " ft",
        "Doors: " + doors + " @ " + doorArea + " sq ft, windows: " + windows + " @ " + windowArea + " sq ft",
        "Coats: " + coats + ", coverage: " + coverage + " sq ft/gal, waste: " + wastePct + "%",
        "Net wall" + (includeCeiling ? " + ceiling" : "") + " (one coat): " + fmt(oneCoat, 1) + " sq ft",
        "After coats + waste: " + fmt(withWaste, 1) + " sq ft",
        "Buy: " + gallonsBuy + " gallon(s) (exact " + fmt(gallonsExact, 2) + ")",
      ].join("\n");
    }

    bindLive(form, run);
  }

  /* ---- Flooring ---- */
  function flooring() {
    var form = $("#flooring-form");
    if (!form) return;

    var wasteDefaults = {
      laminate: 10,
      vinyl: 8,
      hardwood: 10,
      tile: 12,
      carpet: 8,
    };

    var typeEl = $("#product-type");
    var wasteEl = $("#waste");
    var userTouchedWaste = false;

    wasteEl.addEventListener("input", function () {
      userTouchedWaste = true;
    });

    typeEl.addEventListener("change", function () {
      if (!userTouchedWaste) {
        wasteEl.value = wasteDefaults[typeEl.value] || 10;
      }
    });

    function run() {
      var L = Math.max(0, num($("#length"), 0));
      var W = Math.max(0, num($("#width"), 0));
      var type = typeEl.value;
      var wastePct = clamp(num(wasteEl, 10), 0, 40);
      var diagonal = $("#diagonal") && $("#diagonal").checked;
      var extra = diagonal ? 5 : 0;
      var totalWaste = wastePct + extra;
      var area = L * W;
      var withWaste = area * (1 + totalWaste / 100);
      var boxesHint = $("#box-coverage");
      var boxCov = Math.max(0, num(boxesHint, 0));

      setText("r-primary", fmt(withWaste, 1));
      setText("r-net", fmt(area, 1) + " sq ft");
      setText("r-waste-amt", fmt(withWaste - area, 1) + " sq ft");
      setText("r-waste-pct", totalWaste + "% total (" + wastePct + "% product" + (diagonal ? " + 5% diagonal" : "") + ")");
      setText("r-type", type);
      if (boxCov > 0) {
        setText("r-boxes", ceil(withWaste / boxCov) + " boxes at " + fmt(boxCov, 1) + " sq ft each");
      } else {
        setText("r-boxes", "enter box coverage to estimate cartons");
      }

      window.__covercalcCopy = [
        "CoverCalc flooring estimate",
        "Room: " + L + " × " + W + " ft = " + fmt(area, 1) + " sq ft",
        "Product: " + type + (diagonal ? ", diagonal/pattern layout" : ""),
        "Waste: " + totalWaste + "%",
        "Buy: " + fmt(withWaste, 1) + " sq ft",
        boxCov > 0 ? "Boxes: " + ceil(withWaste / boxCov) : "",
      ]
        .filter(Boolean)
        .join("\n");
    }

    bindLive(form, run);
  }

  /* ---- Concrete ---- */
  function concrete() {
    var form = $("#concrete-form");
    if (!form) return;

    function run() {
      var L = Math.max(0, num($("#length"), 0));
      var W = Math.max(0, num($("#width"), 0));
      var thickIn = Math.max(0, num($("#thickness"), 0));
      var wastePct = clamp(num($("#waste"), 10), 0, 30);
      var bagYield = Math.max(0.1, num($("#bag-yield"), 0.6));

      var cuFt = L * W * (thickIn / 12);
      var cuYd = cuFt / 27;
      var cuFtW = cuFt * (1 + wastePct / 100);
      var cuYdW = cuFtW / 27;
      var bags = cuFtW / bagYield;
      var bagsBuy = ceil(bags);

      setText("r-primary", fmt(cuYdW, 2));
      setText("r-cuft", fmt(cuFt, 2) + " cu ft");
      setText("r-cuyd", fmt(cuYd, 3) + " cu yd");
      setText("r-waste", fmt(cuYdW - cuYd, 3) + " cu yd (" + wastePct + "%)");
      setText("r-cuft-w", fmt(cuFtW, 2) + " cu ft");
      setText("r-bags-exact", fmt(bags, 1));
      setText("r-bags", String(bagsBuy));
      setText(
        "r-truck-note",
        cuYdW >= 1
          ? "Around 1 cu yd or more: price a short-load ready-mix truck before you bag it."
          : "Under about 1 cu yd, bags are often the simpler buy."
      );

      window.__covercalcCopy = [
        "CoverCalc slab estimate (not engineering)",
        "Pad: " + L + " × " + W + " ft × " + thickIn + " in",
        "Net: " + fmt(cuYd, 3) + " cu yd (" + fmt(cuFt, 2) + " cu ft)",
        "With " + wastePct + "% waste: " + fmt(cuYdW, 2) + " cu yd",
        "80-lb bags @ " + bagYield + " cu ft: buy " + bagsBuy,
      ].join("\n");
    }

    bindLive(form, run);
  }

  /* ---- Fence ---- */
  function fence() {
    var form = $("#fence-form");
    if (!form) return;

    function run() {
      var runFt = Math.max(0, num($("#run-length"), 0));
      var panelW = Math.max(0.5, num($("#panel-width"), 8));
      var spacing = Math.max(0.5, num($("#post-spacing"), 8));
      var gates = Math.max(0, Math.round(num($("#gates"), 0)));
      var gateW = Math.max(0, num($("#gate-width"), 4));
      var extraPosts = Math.max(0, Math.round(num($("#extra-posts"), 1)));
      var extraPanels = Math.max(0, Math.round(num($("#extra-panels"), 0)));

      var gateTotal = Math.min(runFt, gates * gateW);
      var fenceRun = Math.max(0, runFt - gateTotal);

      var panelsExact = fenceRun / panelW;
      var panels = ceil(panelsExact) + extraPanels;

      /* Line posts along the run, plus one end. Gates replace a stretch of
         fence with two dedicated posts (latch + hinge), which we count as
         +1 extra post per gate on top of the regular spacing. */
      var linePosts = runFt <= 0 ? 0 : ceil(runFt / spacing) + 1;
      var posts = linePosts + gates + extraPosts;

      var railsHint = panels * 3;
      setText("r-primary", String(panels));
      setText("r-posts", String(posts));
      setText("r-fence-run", fmt(fenceRun, 1) + " ft of panel (gates take " + fmt(gateTotal, 1) + " ft)");
      setText("r-panels-exact", fmt(panelsExact, 2) + " before rounding");
      setText("r-line-posts", String(linePosts) + " on " + spacing + " ft centers, plus ends");
      setText("r-gate-posts", gates ? gates + " extra post(s) for gate hinge/latch" : "no gates");
      setText("r-extras", extraPosts + " spare post(s), " + extraPanels + " spare panel(s)");
      setText("r-rails", railsHint ? "If you build from parts: about " + railsHint + " rails at 3 per panel" : "—");

      window.__covercalcCopy = [
        "CoverCalc fence estimate",
        "Run: " + runFt + " ft, panel " + panelW + " ft, posts every " + spacing + " ft",
        "Gates: " + gates + " × " + gateW + " ft",
        "Buy panels: " + panels,
        "Buy posts: " + posts + " (includes " + extraPosts + " spare)",
      ].join("\n");
    }

    bindLive(form, run);
  }

  function copyBtn() {
    $all("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var text = window.__covercalcCopy || "";
        if (!text) return;
        copyText(text).then(function () {
          var old = btn.textContent;
          btn.textContent = "Copied";
          setTimeout(function () {
            btn.textContent = old;
          }, 1400);
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    paint();
    flooring();
    concrete();
    fence();
    copyBtn();
  });
})();
