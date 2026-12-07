/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE SMART & AUTOMATION — page builder
   ---------------------------------------------------------------------
   Builds every section from content.js and wires up the three
   interactive pieces: the hero control panel, the room, and the
   quote form.

   You should not need to edit this file. To change wording, phone
   numbers, services or scenarios, edit content.js.
   ===================================================================== */
(function () {
  "use strict";

  var C = window.ZONE_SMART || {};
  var T = C.TEXT || {};

  /* ===================================================================
     Icons — one stroke set, 24x24, inheriting currentColor so a single
     CSS rule can change any icon's colour with the rest of its card.
     =================================================================== */
  var ICONS = {
    home:      '<path d="M3.5 10.6 12 3.8l8.5 6.8V20a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M9.5 21v-6h5v6"/>',
    building:  '<path d="M4 21V4.5A1.5 1.5 0 0 1 5.5 3h9A1.5 1.5 0 0 1 16 4.5V21"/><path d="M16 10h3.5A1.5 1.5 0 0 1 21 11.5V21"/><path d="M3 21h18"/><path d="M7.5 7h5M7.5 11h5M7.5 15h5"/>',
    bms:       '<rect x="2.5" y="4" width="19" height="13" rx="1.6"/><path d="M9 21h6M12 17v4"/><path d="M6.5 13.5v-3M10 13.5v-6M13.5 13.5v-4M17 13.5v-7"/>',
    iot:       '<circle cx="12" cy="12" r="2.4"/><circle cx="4.6" cy="6" r="1.8"/><circle cx="19.4" cy="6" r="1.8"/><circle cx="12" cy="20" r="1.8"/><path d="M6 7.2 10.2 10.4M17.9 7.2 13.8 10.4M12 14.4V18.2"/>',
    auto:      '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3 1.8"/><path d="M19.4 4.6 17 7"/>',
    energy:    '<path d="M13.4 2.6 5.6 13.4h5.2L10 21.4l8-11h-5.2z"/>',
    light:     '<path d="M9 17.5a6 6 0 1 1 6 0v1.7a1.2 1.2 0 0 1-1.2 1.2h-3.6A1.2 1.2 0 0 1 9 19.2z"/><path d="M9.8 21.4h4.4"/><path d="M12 2.6v1.4M4.4 8.6l1.3.5M19.6 8.6l-1.3.5"/>',
    hvac:      '<circle cx="12" cy="12" r="2.2"/><path d="M12 9.8V4.2M12 14.2v5.6M9.8 12H4.2M14.2 12h5.6"/><path d="M8.6 8.6 6.2 6.2M15.4 8.6l2.4-2.4M8.6 15.4l-2.4 2.4M15.4 15.4l2.4 2.4"/>',
    integrate: '<path d="M4 5h5a3 3 0 0 1 3 3v8a3 3 0 0 0 3 3h5"/><path d="M4 19h5a3 3 0 0 0 3-3"/><circle cx="20" cy="12" r="1.6"/><path d="M12 12h6.4"/>',
    blind:     '<rect x="3.5" y="3.5" width="17" height="17" rx="1.6"/><path d="M3.5 8h17M3.5 12h17M3.5 16h17"/>',
    shield:    '<path d="M12 3.2 19 6v6c0 4.4-3.2 7.4-7 8.8-3.8-1.4-7-4.4-7-8.8V6z"/><path d="M9.4 12.2 11.3 14l3.4-3.6"/>',
    sensor:    '<circle cx="12" cy="16.5" r="2"/><path d="M8.4 13.3a5 5 0 0 1 7.2 0"/><path d="M5.6 10.2a9 9 0 0 1 12.8 0"/>',
    phone:     '<rect x="7" y="2.6" width="10" height="18.8" rx="2"/><path d="M10.8 18.4h2.4"/>',
    tablet:    '<rect x="4.2" y="3" width="15.6" height="18" rx="2"/><path d="M10.6 18h2.8"/>',
    panel:     '<rect x="2.8" y="5" width="18.4" height="14" rx="2"/><path d="M6.6 9.6h6M6.6 13h9"/><circle cx="17.6" cy="9.6" r="1.2"/>',
    thermo:    '<path d="M14 14.2V5.4a2 2 0 1 0-4 0v8.8a4 4 0 1 0 4 0z"/><path d="M12 8.6v6"/>'
  };

  function icon(name, size) {
    var d = ICONS[name] || ICONS.iot;
    return '<svg viewBox="0 0 24 24" width="' + (size || 22) + '" height="' + (size || 22) +
      '" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
  }

  /* --- small helpers ------------------------------------------------ */
  function $(id) { return document.getElementById(id); }

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function setText(id, value) {
    var el = $(id);
    if (el) el.textContent = value == null ? "" : value;
  }

  function setHTML(id, value) {
    var el = $(id);
    if (el) el.innerHTML = value;
  }

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* Interpolate between two hex colours. Both ends are always brand
     colours, so light temperature stays inside the palette. */
  function mixHex(a, b, t) {
    function part(h, i) { return parseInt(h.substr(1 + i * 2, 2), 16); }
    var out = "#";
    for (var i = 0; i < 3; i++) {
      var v = Math.round(part(a, i) + (part(b, i) - part(a, i)) * t);
      out += pad2Hex(v);
    }
    return out;
  }

  function pad2Hex(n) {
    var s = Math.max(0, Math.min(255, n)).toString(16);
    return s.length < 2 ? "0" + s : s;
  }

  /* ===================================================================
     Header, navigation, drawer
     =================================================================== */
  function buildNav() {
    var nav = C.NAV || [];
    var main = $("mainnav");
    var drawer = $("drawerNav");

    if (main) {
      main.innerHTML = nav.slice(1, nav.length - 1).map(function (item) {
        return '<a class="navlink" href="#' + esc(item.id) + '">' + esc(item.label) + "</a>";
      }).join("");
    }

    if (drawer) {
      drawer.innerHTML = nav.map(function (item, i) {
        return '<a class="drawerlink" href="#' + esc(item.id) + '" data-drawer-close>' +
          '<span class="drawerlink__no">' + pad2(i + 1) + "</span>" +
          "<span>" + esc(item.label) + "</span></a>";
      }).join("");
    }

    var rail = $("railList");
    if (rail) {
      rail.innerHTML = nav.map(function (item) {
        return '<li class="rail__item" data-target="' + esc(item.id) + '">' +
          '<a class="rail__dot" href="#' + esc(item.id) + '" aria-label="' + esc(item.label) + '"></a>' +
          '<span class="rail__tag" aria-hidden="true">' + esc(item.rail) + "</span></li>";
      }).join("");
    }
  }

  function initDrawer() {
    var burger = $("burger");
    var drawer = $("drawer");
    var label = $("burgerLabel");
    if (!burger || !drawer) return;

    function open() {
      drawer.hidden = false;
      // Next frame, so the entrance transition actually runs.
      requestAnimationFrame(function () { drawer.classList.add("is-open"); });
      burger.setAttribute("aria-expanded", "true");
      document.body.classList.add("is-locked");
      if (label) label.textContent = T.menuClose || "Mbyll menynë";
    }

    function close() {
      drawer.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
      if (label) label.textContent = T.menuOpen || "Hap menynë";
      setTimeout(function () { drawer.hidden = true; }, 260);
    }

    burger.addEventListener("click", function () {
      if (burger.getAttribute("aria-expanded") === "true") close(); else open();
    });

    drawer.addEventListener("click", function (e) {
      if (e.target.closest("[data-drawer-close]")) close();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") close();
    });

    if (label) label.textContent = T.menuOpen || "Hap menynë";
  }

  /* ===================================================================
     Hero
     =================================================================== */
  function buildHero() {
    var H = C.HERO || {};
    setText("brandTop", T.brandTop || "ZONE");
    setText("brandBottom", T.brandBottom || "SMART & AUTOMATION");
    setText("heroEyebrow", H.eyebrow);
    setText("heroTitleTop", H.titleTop);
    setText("heroTitleFlow", H.titleFlow);
    setText("heroTagline", H.tagline);

    var p = $("heroCtaPrimary"), s = $("heroCtaSecondary");
    if (p && H.ctaPrimary) { p.textContent = H.ctaPrimary.label; p.setAttribute("href", H.ctaPrimary.href); }
    if (s && H.ctaSecondary) { s.textContent = H.ctaSecondary.label; s.setAttribute("href", H.ctaSecondary.href); }

    setHTML("heroFacts", (H.facts || []).map(function (f) {
      return '<div class="fact"><dt>' + esc(f.label) + "</dt><dd>" + esc(f.value) + "</dd></div>";
    }).join(""));
  }

  /* ===================================================================
     Scenarios — shared by the hero panel and the room
     =================================================================== */
  var scenarios = C.SCENARIOS || [];
  var current = 0;

  /* Open on whichever scenario matches the actual time of day. The
     panel should already be showing the visitor's own moment. */
  function scenarioForNow() {
    var h = new Date().getHours();
    var want = h >= 5 && h < 10 ? "mengjes"
             : h >= 10 && h < 17 ? "dalje"
             : h >= 17 && h < 22 ? "mbremje" : "nate";
    for (var i = 0; i < scenarios.length; i++) {
      if (scenarios[i].key === want) return i;
    }
    return 0;
  }

  /* How much daylight is coming through the window at that hour. */
  function daylightFor(timeStr) {
    var h = parseInt(String(timeStr).split(":")[0], 10);
    if (isNaN(h)) return 0.6;
    if (h >= 8 && h < 17) return 1;
    if (h >= 6 && h < 8) return 0.7;
    if (h >= 17 && h < 19) return 0.5;
    if (h >= 19 && h < 21) return 0.22;
    return 0.04;
  }

  function applyScenario(index, announce) {
    var sc = scenarios[index];
    if (!sc) return;
    current = index;
    updatePanel(sc);
    updateRoom(sc, announce);
    syncScenarioButtons(index);
  }

  function syncScenarioButtons(index) {
    var chips = document.querySelectorAll(".pchip");
    for (var i = 0; i < chips.length; i++) {
      chips[i].classList.toggle("is-on", Number(chips[i].dataset.index) === index);
    }
    var tabs = document.querySelectorAll(".rtab");
    for (var j = 0; j < tabs.length; j++) {
      var on = Number(tabs[j].dataset.index) === index;
      tabs[j].classList.toggle("is-on", on);
      tabs[j].setAttribute("aria-selected", on ? "true" : "false");
    }
  }

  /* ===================================================================
     Hero control panel
     =================================================================== */
  function buildPanel() {
    setText("panelRoom", T.panelRoom || "Dhoma e ndenjes");
    setText("panelScenesLabel", T.panelScenarios || "Skenarët");

    var rows = $("panelRows");
    if (rows) {
      rows.innerHTML =
        row("light",  T.panelLight   || "Ndriçimi",  "lightVal",  "lightBar") +
        row("hvac",   T.panelClimate || "Klima",     "tempVal",   "tempBar") +
        row("blind",  T.panelBlinds  || "Perdet",    "blindVal",  "blindBar") +
        '<li class="prow" id="rowSecure">' +
          '<span class="prow__icon">' + icon("shield", 20) + "</span>" +
          '<span class="prow__main"><span class="prow__label">' +
            esc(T.panelSecurity || "Siguria") + "</span></span>" +
          '<span class="prow__state" id="secureVal">—</span>' +
        "</li>";
    }

    var chips = $("panelChips");
    if (chips) {
      chips.innerHTML = scenarios.map(function (s, i) {
        return '<button class="pchip" type="button" data-index="' + i + '"><span>' +
          esc(s.name) + "</span></button>";
      }).join("");
      chips.addEventListener("click", function (e) {
        var b = e.target.closest(".pchip");
        if (b) applyScenario(Number(b.dataset.index), true);
      });
    }

    startClock();
  }

  function row(iconName, label, valId, barId) {
    return '<li class="prow" data-row="' + iconName + '">' +
      '<span class="prow__icon">' + icon(iconName, 20) + "</span>" +
      '<span class="prow__main">' +
        '<span class="prow__label">' + esc(label) + "</span>" +
        '<span class="prow__track"><span class="prow__bar" id="' + barId + '"></span></span>' +
      "</span>" +
      '<span class="prow__value" id="' + valId + '">—</span>' +
    "</li>";
  }

  function startClock() {
    var el = $("panelClock");
    if (!el) return;
    function draw() {
      var d = new Date();
      el.textContent = pad2(d.getHours()) + ":" + pad2(d.getMinutes());
    }
    draw();
    setInterval(draw, 20000);
  }

  function updatePanel(sc) {
    setText("panelScene", sc.name);

    setBar("lightBar", sc.light);
    setText("lightVal", Math.round(sc.light) + "%");
    markRow("light", sc.light > 0);

    // Map 16–26 °C onto the bar so the difference is readable.
    var tempPct = Math.max(0, Math.min(100, ((sc.temp - 16) / 10) * 100));
    setBar("tempBar", tempPct);
    setText("tempVal", String(sc.temp).replace(".", ",") + "°C");
    markRow("hvac", true);

    setBar("blindBar", sc.blind);
    setText("blindVal", Math.round(sc.blind) + "%");
    markRow("blind", sc.blind > 0);

    var sec = $("secureVal");
    if (sec) {
      sec.textContent = sc.secure ? (T.panelOn || "Aktive") : (T.panelOff || "Joaktive");
      sec.classList.toggle("is-on", !!sc.secure);
    }
    var secRow = $("rowSecure");
    if (secRow) secRow.classList.toggle("is-active", !!sc.secure);
  }

  function setBar(id, pct) {
    var el = $(id);
    if (el) el.style.width = Math.max(0, Math.min(100, pct)) + "%";
  }

  function markRow(name, on) {
    var el = document.querySelector('.prow[data-row="' + name + '"]');
    if (el) el.classList.toggle("is-active", !!on);
  }

  /* ===================================================================
     Smart Home section + the room
     =================================================================== */
  function buildSmartHome() {
    var S = C.SMART_HOME || {};
    setText("shEyebrow", S.eyebrow);
    setText("shTitle", S.title);
    setText("shText", S.text);
    setHTML("shFeatures", (S.features || []).map(function (f) {
      return "<li>" + esc(f) + "</li>";
    }).join(""));

    var tabs = $("roomTabs");
    if (tabs) {
      tabs.innerHTML = scenarios.map(function (s, i) {
        return '<button class="rtab" type="button" role="tab" aria-selected="false" data-index="' + i +
          '">' + esc(s.name) + "</button>";
      }).join("");
      tabs.addEventListener("click", function (e) {
        var b = e.target.closest(".rtab");
        if (b) applyScenario(Number(b.dataset.index), true);
      });
    }
  }

  function updateRoom(sc, announce) {
    var day = daylightFor(sc.time);

    var blind = $("roomBlind");
    if (blind) {
      // blind:100 = fully open = the panel is fully retracted upward
      blind.style.transform = "scaleY(" + ((100 - sc.blind) / 100).toFixed(3) + ")";
    }

    var daylight = $("roomDaylight");
    if (daylight) daylight.style.opacity = (day * (sc.blind / 100)).toFixed(3);

    var svg = document.querySelector(".room__svg");
    if (svg) {
      // Cool cyan through to the palette's near-white: a temperature
      // shift that never leaves the brand colours.
      svg.style.setProperty("--lampcolor", mixHex("#48D4E8", "#F4F1FF", sc.warmth / 100));
    }

    var pool = $("roomPool");
    if (pool) pool.style.opacity = (sc.light / 100).toFixed(3);

    var temp = $("roomTemp");
    if (temp) temp.textContent = String(sc.temp).replace(".", ",") + "°";

    var led = $("roomPanelLed");
    if (led) led.style.fill = sc.light > 0 ? "var(--secondary)" : "var(--text-faint)";

    var shield = $("roomShield");
    if (shield) shield.classList.toggle("is-armed", !!sc.secure);

    setText("roomNote", sc.note);
    setHTML("roomSteps", (sc.steps || []).map(function (s) {
      return "<li>" + esc(s) + "</li>";
    }).join(""));

    // The presence sensor registers the change, once.
    if (announce) {
      var sensor = $("roomSensor");
      if (sensor) {
        sensor.classList.remove("is-ping");
        void sensor.offsetWidth;
        sensor.classList.add("is-ping");
      }
    }
  }

  /* ===================================================================
     Services
     =================================================================== */
  function buildServices() {
    var grid = $("servicesGrid");
    if (!grid) return;
    grid.innerHTML = (C.SERVICES || []).map(function (s, i) {
      return '<article class="card reveal" data-delay="' + (i % 3) + '">' +
        '<div class="card__top">' +
          '<span class="card__icon">' + icon(s.icon, 22) + "</span>" +
          '<span class="card__code">' + esc(s.code) + "</span>" +
        "</div>" +
        '<h3 class="card__title">' + esc(s.title) + "</h3>" +
        '<p class="card__text">' + esc(s.text) + "</p>" +
        '<div class="card__tags">' +
          (s.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") +
        "</div></article>";
    }).join("");
  }

  /* ===================================================================
     Integration diagram
     Nodes are laid out by CSS. The wires are measured and drawn here,
     so the drawing is correct at every screen width.
     =================================================================== */
  function buildDiagram() {
    var I = C.INTEGRATION || {};
    setText("intEyebrow", I.eyebrow);
    setText("intTitle", I.title);
    setText("intText", I.text);

    var src = $("diagramSources");
    if (src) {
      src.innerHTML = (I.sources || []).map(function (n) {
        return '<div class="node node--src">' +
          '<span class="node__icon">' + icon(n.icon, 20) + "</span>" +
          '<span class="node__label">' + esc(n.label) + "</span></div>";
      }).join("");
    }

    var hub = $("diagramHub");
    if (hub) {
      hub.innerHTML =
        '<span class="hub__title">' + esc(I.hubTitle) + "</span>" +
        '<span class="hub__note">' + esc(I.hubNote) + "</span>";
    }

    var out = $("diagramOutputs");
    if (out) {
      out.innerHTML = (I.outputs || []).map(function (n) {
        return '<div class="node node--out">' +
          '<span class="node__icon">' + icon(n.icon, 20) + "</span>" +
          '<span class="node__label">' + esc(n.label) + "</span></div>";
      }).join("");
    }

    drawWires();

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(drawWires, 160);
    });

    // Webfonts change node heights when they land, so redraw after.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(drawWires).catch(function () {});
    }
  }

  function drawWires() {
    var wrap = $("diagram");
    var svg = $("diagramWires");
    var hub = $("diagramHub");
    if (!wrap || !svg || !hub) return;

    var box = wrap.getBoundingClientRect();
    var hubBox = hub.getBoundingClientRect();
    var sources = wrap.querySelectorAll(".node--src");
    var outputs = wrap.querySelectorAll(".node--out");

    svg.setAttribute("viewBox", "0 0 " + box.width + " " + box.height);
    svg.innerHTML = "";

    function rel(r) {
      return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height };
    }

    var h = rel(hubBox);
    var paths = [];
    var i, n, p, ax, ay, bx, by;

    // Sources fan into the top edge of the hub, spread across its width
    for (i = 0; i < sources.length; i++) {
      n = rel(sources[i].getBoundingClientRect());
      ax = n.x + n.w / 2;
      ay = n.y + n.h;
      bx = h.x + (h.w * (i + 1)) / (sources.length + 1);
      by = h.y;
      paths.push({ d: curve(ax, ay, bx, by), cls: "wire wire--live", delay: i * 0.09 });
    }

    // Hub fans out to the interfaces
    var base = sources.length * 0.09 + 0.35;
    for (i = 0; i < outputs.length; i++) {
      n = rel(outputs[i].getBoundingClientRect());
      ax = h.x + (h.w * (i + 1)) / (outputs.length + 1);
      ay = h.y + h.h;
      bx = n.x + n.w / 2;
      by = n.y;
      paths.push({ d: curve(ax, ay, bx, by), cls: "wire wire--live wire--out", delay: base + i * 0.09 });
    }

    for (i = 0; i < paths.length; i++) {
      p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", paths[i].d);
      p.setAttribute("class", paths[i].cls);
      svg.appendChild(p);
      var len = 0;
      try { len = p.getTotalLength(); } catch (err) { len = 400; }
      p.style.setProperty("--len", len.toFixed(1));
      p.style.setProperty("--wire-delay", paths[i].delay.toFixed(2) + "s");
    }

    // Node lighting follows the wire that reaches it
    for (i = 0; i < sources.length; i++) {
      sources[i].style.setProperty("--node-delay", (i * 0.09).toFixed(2) + "s");
    }
    for (i = 0; i < outputs.length; i++) {
      outputs[i].style.setProperty("--node-delay", (base + i * 0.09).toFixed(2) + "s");
    }
  }

  /* A vertical S-curve: leaves the node downward, arrives flat. */
  function curve(x1, y1, x2, y2) {
    var dy = Math.max(24, (y2 - y1) * 0.55);
    return "M" + x1.toFixed(1) + " " + y1.toFixed(1) +
      " C" + x1.toFixed(1) + " " + (y1 + dy).toFixed(1) +
      " " + x2.toFixed(1) + " " + (y2 - dy).toFixed(1) +
      " " + x2.toFixed(1) + " " + y2.toFixed(1);
  }

  /* ===================================================================
     Building & BMS
     =================================================================== */
  function buildBuilding() {
    var B = C.BUILDING || {};
    setText("bldEyebrow", B.eyebrow);
    setText("bldTitle", B.title);
    setText("bldText", B.text);

    setHTML("bldBenefits", (B.benefits || []).map(function (b) {
      return "<li>" + esc(b) + "</li>";
    }).join(""));

    setHTML("bldObjects", (B.objects || []).map(function (o) {
      return "<span>" + esc(o) + "</span>";
    }).join(""));

    setHTML("bmsPoints", (B.points || []).map(function (p) {
      var cls = p.state === "watch" ? "points__dot points__dot--watch" : "points__dot";
      return "<li>" +
        '<span class="' + cls + '" aria-hidden="true"></span>' +
        '<span class="points__label">' + esc(p.label) + "</span>" +
        '<span class="points__value">' + esc(p.value) + "</span></li>";
    }).join(""));
  }

  /* ===================================================================
     Energy
     =================================================================== */
  function buildEnergy() {
    var E = C.ENERGY || {};
    setText("enEyebrow", E.eyebrow);
    setText("enTitle", E.title);
    setText("enText", E.text);
    setText("enDisclaimer", E.disclaimer);

    setHTML("enLevers", (E.levers || []).map(function (l) {
      return "<li>" + esc(l) + "</li>";
    }).join(""));

    setHTML("energyZones", (E.zones || []).map(function (z, i) {
      return '<li class="bars__row">' +
        '<span class="bars__top"><span class="bars__label">' + esc(z.label) + "</span>" +
        '<span class="bars__pct">' + esc(z.share) + "%</span></span>" +
        '<span class="bars__track"><span class="bars__fill" data-share="' + esc(z.share) +
        '" style="--bar-delay:' + (i * 0.08).toFixed(2) + 's"></span></span></li>';
    }).join(""));
  }

  /* ===================================================================
     Why / Process
     =================================================================== */
  function buildWhy() {
    var W = C.WHY || {};
    setText("whyEyebrow", W.eyebrow);
    setText("whyTitle", W.title);
    setText("whyText", W.text);
    setHTML("whyGrid", (W.items || []).map(function (it, i) {
      return '<div class="why__item">' +
        '<span class="why__no">' + pad2(i + 1) + "</span>" +
        '<h3 class="why__title">' + esc(it.title) + "</h3>" +
        '<p class="why__text">' + esc(it.text) + "</p></div>";
    }).join(""));
  }

  function buildProcess() {
    var P = C.PROCESS || {};
    setText("prEyebrow", P.eyebrow);
    setText("prTitle", P.title);
    setHTML("processSteps", (P.steps || []).map(function (s, i) {
      return '<li class="step">' +
        '<span class="step__no">' + pad2(i + 1) + "</span>" +
        '<div><h3 class="step__title">' + esc(s.title) + "</h3>" +
        '<p class="step__text">' + esc(s.text) + "</p></div></li>";
    }).join(""));
  }

  /* ===================================================================
     Quote form
     No server: the form assembles a message and hands it to WhatsApp
     or to the visitor's mail client. Nothing is stored by the page.
     =================================================================== */
  function buildForm() {
    var Q = C.QUOTE || {};
    setText("qEyebrow", Q.eyebrow);
    setText("qTitle", Q.title);
    setText("qText", Q.text);

    setText("lName", T.formName);
    setText("lPhone", T.formPhone);
    setText("lEmail", T.formEmail);
    setText("lLocation", T.formLocation);
    setText("lObject", T.formObject);
    setText("lStage", T.formStage);
    setText("lInterests", T.formInterests);
    setText("hInterests", T.formInterestsHint);
    setText("lMessage", T.formMessage);
    setText("orCall", T.formOrCall);
    setText("formPrivacy", T.formNote);
    setText("sendWhatsapp", T.formSendWhatsapp);
    setText("sendEmail", T.formSendEmail);

    ph("fName", T.formNamePh);
    ph("fPhone", T.formPhonePh);
    ph("fEmail", T.formEmailPh);
    ph("fLocation", T.formLocationPh);
    ph("fMessage", T.formMessagePh);

    fillSelect("fObject", Q.objectTypes, T.formObjectPh);
    fillSelect("fStage", Q.stages, T.formObjectPh);

    setHTML("interestPicks", (Q.interests || []).map(function (label, i) {
      return '<label class="pick"><input type="checkbox" name="interest" value="' + esc(label) +
        '" id="int' + i + '"><span>' + esc(label) + "</span></label>";
    }).join(""));

    var form = $("quoteForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      send("whatsapp");
    });

    var mail = $("sendEmail");
    if (mail) mail.addEventListener("click", function () { send("email"); });

    // Clear an error the moment the visitor starts fixing it
    form.addEventListener("input", function (e) {
      var t = e.target;
      if (t.id === "fName") clearErr("fName", "eName");
      if (t.id === "fPhone") clearErr("fPhone", "ePhone");
      if (t.id === "fEmail") clearErr("fEmail", "eEmail");
      if (t.name === "interest") hideErr("eInterest");
    });
  }

  function ph(id, text) {
    var el = $(id);
    if (el && text) el.setAttribute("placeholder", text);
  }

  function fillSelect(id, options, placeholder) {
    var el = $(id);
    if (!el) return;
    el.innerHTML = '<option value="">' + esc(placeholder || "—") + "</option>" +
      (options || []).map(function (o) {
        return '<option value="' + esc(o) + '">' + esc(o) + "</option>";
      }).join("");
  }

  function showErr(inputId, errId, message) {
    var input = $(inputId), err = $(errId);
    if (input) input.classList.add("is-bad");
    if (err) { err.textContent = message; err.classList.add("is-shown"); }
  }

  function clearErr(inputId, errId) {
    var input = $(inputId);
    if (input) input.classList.remove("is-bad");
    hideErr(errId);
  }

  function hideErr(errId) {
    var err = $(errId);
    if (err) { err.textContent = ""; err.classList.remove("is-shown"); }
  }

  function validate() {
    var ok = true, firstBad = null;

    clearErr("fName", "eName");
    clearErr("fPhone", "ePhone");
    clearErr("fEmail", "eEmail");
    hideErr("eInterest");

    var name = ($("fName") || {}).value || "";
    var phone = ($("fPhone") || {}).value || "";
    var email = ($("fEmail") || {}).value || "";
    var picked = document.querySelectorAll('input[name="interest"]:checked');

    if (!name.trim()) {
      showErr("fName", "eName", T.errName);
      ok = false; firstBad = firstBad || $("fName");
    }

    var digits = phone.replace(/\D/g, "");
    if (!digits) {
      showErr("fPhone", "ePhone", T.errPhone);
      ok = false; firstBad = firstBad || $("fPhone");
    } else if (digits.length < 7) {
      showErr("fPhone", "ePhone", T.errPhoneShort);
      ok = false; firstBad = firstBad || $("fPhone");
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      showErr("fEmail", "eEmail", T.errEmail);
      ok = false; firstBad = firstBad || $("fEmail");
    }

    if (!picked.length) {
      var err = $("eInterest");
      if (err) { err.textContent = T.errInterest; err.classList.add("is-shown"); }
      ok = false;
      firstBad = firstBad || document.querySelector('input[name="interest"]');
    }

    if (!ok && firstBad && firstBad.focus) {
      firstBad.focus();
      if (firstBad.scrollIntoView) firstBad.scrollIntoView({ block: "center", behavior: "smooth" });
    }

    return ok;
  }

  function compose() {
    function val(id) { var el = $(id); return el ? el.value.trim() : ""; }

    var picked = [];
    var boxes = document.querySelectorAll('input[name="interest"]:checked');
    for (var i = 0; i < boxes.length; i++) picked.push(boxes[i].value);

    var lines = [T.msgIntro, ""];
    lines.push(T.msgName + ": " + val("fName"));
    lines.push(T.msgPhone + ": " + val("fPhone"));
    if (val("fEmail")) lines.push(T.msgEmail + ": " + val("fEmail"));
    if (val("fLocation")) lines.push(T.msgLocation + ": " + val("fLocation"));
    if (val("fObject")) lines.push(T.msgObject + ": " + val("fObject"));
    if (val("fStage")) lines.push(T.msgStage + ": " + val("fStage"));
    lines.push(T.msgInterests + ": " + picked.join(", "));
    if (val("fMessage")) { lines.push(""); lines.push(T.msgMessage + ": " + val("fMessage")); }

    return lines.join("\n");
  }

  function send(via) {
    if (!validate()) return;
    var body = compose();

    if (via === "whatsapp") {
      window.open("https://wa.me/" + (C.WHATSAPP || "") + "?text=" + encodeURIComponent(body), "_blank", "noopener");
    } else {
      window.location.href = "mailto:" + (C.EMAIL || "") +
        "?subject=" + encodeURIComponent(T.msgIntro || "") +
        "&body=" + encodeURIComponent(body);
    }
  }

  /* ===================================================================
     Contact details and footer
     =================================================================== */
  function buildContact() {
    var tel = document.querySelectorAll('a[href="tel:CALL_PHONE_DIGITS"]');
    for (var i = 0; i < tel.length; i++) {
      tel[i].setAttribute("href", "tel:" + (C.CALL_PHONE || ""));
      if (!tel[i].textContent.trim() || tel[i].textContent.trim() === "—") {
        tel[i].textContent = C.DISPLAY_PHONE || "";
      }
    }

    setText("formPhone", C.DISPLAY_PHONE);
    setText("footerNote", T.footerNote);
    setText("footerRegion", (C.REGION || "") + " · " + (C.LAST_UPDATED || ""));
    setText("footerRights", "© " + new Date().getFullYear() + " Zone Group. " + (T.footerRights || ""));

    var mail = $("footerMail");
    if (mail) { mail.textContent = C.EMAIL || ""; mail.setAttribute("href", "mailto:" + (C.EMAIL || "")); }

    var sister = $("footerSister");
    if (sister) {
      sister.textContent = T.footerSister || "";
      sister.setAttribute("href", T.footerSisterUrl || "#");
    }
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    buildNav();
    initDrawer();
    buildHero();
    buildPanel();
    buildServices();
    buildDiagram();
    buildSmartHome();
    buildBuilding();
    buildEnergy();
    buildWhy();
    buildProcess();
    buildForm();
    buildContact();

    applyScenario(scenarioForNow(), false);

    // systems.js watches for .reveal elements, and some were only just
    // created above, so tell it to pick them up.
    if (window.ZoneSystems && window.ZoneSystems.scan) window.ZoneSystems.scan();
  });

  window.ZoneSmart = { redrawWires: drawWires };
})();
