/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE SMART & AUTOMATION — motion engine
   ---------------------------------------------------------------------
   One rule governs everything here: NOTHING MOVES UNTIL IT IS TRIGGERED.
   There is no ambient loop, no idle drift, no timer-driven animation.
   Every effect below is a response to an event:

     REVEAL    — content arrives when it enters the viewport, once.
     RAIL      — the status rail lights the node for the section you
                 are in, and runs a charge up the bus to reach it.
     PRESENCE  — the plan grid brightens around the pointer. The page
                 registers that someone is in the room.
     DIAGRAM   — the integration wiring energises in sequence the
                 first time it is seen, then rests.
     BARS      — the energy bars fill when they come into view.

   You should not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var observer = null;

  /* ===================================================================
     1. REVEAL
     =================================================================== */
  function initReveal() {
    if (!("IntersectionObserver" in window)) {
      showEverything();
      return;
    }

    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add("is-in");
        observer.unobserve(el);

        // Some elements do more than fade in when they arrive.
        if (el.id === "diagram") el.classList.add("is-on");
        if (el.classList.contains("bars__fill")) fillBar(el);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });

    scan();
  }

  function scan() {
    if (!observer) { showEverything(); return; }

    var items = document.querySelectorAll(".reveal:not(.is-in), .bars__fill:not(.is-in), .step:not(.is-in)");
    for (var i = 0; i < items.length; i++) observer.observe(items[i]);

    buildRail();
  }

  function showEverything() {
    var all = document.querySelectorAll(".reveal, .step");
    for (var i = 0; i < all.length; i++) all[i].classList.add("is-in");

    var d = document.getElementById("diagram");
    if (d) d.classList.add("is-on");

    var bars = document.querySelectorAll(".bars__fill");
    for (var j = 0; j < bars.length; j++) fillBar(bars[j]);
  }

  function fillBar(el) {
    var share = el.getAttribute("data-share");
    if (share) el.style.width = Math.max(0, Math.min(100, Number(share))) + "%";
  }

  /* ===================================================================
     2. STATUS RAIL + sticky header + active nav
     All three read the same scroll position, so they can never
     disagree about which section you are in.
     =================================================================== */
  var sections = [];
  var railItems = [];
  var navLinks = [];
  var charge = null;
  var topbar = null;
  var ticking = false;

  function buildRail() {
    var railList = document.getElementById("rail");
    charge = document.getElementById("railCharge");
    topbar = document.getElementById("topbar");
    if (!railList) return;

    railItems = Array.prototype.slice.call(railList.querySelectorAll(".rail__item"));
    navLinks = Array.prototype.slice.call(document.querySelectorAll(".navlink"));

    sections = railItems.map(function (item) {
      return document.getElementById(item.getAttribute("data-target"));
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      updateActive();
    });
  }

  function updateActive() {
    var y = window.pageYOffset;

    if (topbar) topbar.classList.toggle("is-stuck", y > 8);

    // The section whose top has most recently passed the reading line
    var line = y + window.innerHeight * 0.34;
    var active = 0;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i] && sections[i].offsetTop <= line) active = i;
    }

    // At the very bottom, the last section is the one you are reading
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      active = sections.length - 1;
    }

    for (var j = 0; j < railItems.length; j++) {
      railItems[j].classList.toggle("is-on", j === active);
    }

    if (charge && railItems.length > 1) {
      // The charge runs the bus from the top down to the live node
      var pct = (active / (railItems.length - 1)) * 100;
      charge.style.height = pct.toFixed(1) + "%";
    }

    var id = sections[active] ? sections[active].id : "";
    for (var k = 0; k < navLinks.length; k++) {
      navLinks[k].classList.toggle("is-on", navLinks[k].getAttribute("href") === "#" + id);
    }
  }

  /* ===================================================================
     3. PRESENCE
     Desktop pointers only. The grid brightens where the cursor is —
     the same behaviour as a presence sensor bringing a zone up.
     =================================================================== */
  function initPresence() {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    var el = document.getElementById("presence");
    if (!el) return;

    var tx = 0, ty = 0, cx = 0, cy = 0, live = false, running = false;

    window.addEventListener("mousemove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      if (!live) {
        live = true;
        cx = tx; cy = ty;
        el.classList.add("is-live");
      }
      if (!running) { running = true; requestAnimationFrame(follow); }
    }, { passive: true });

    document.addEventListener("mouseleave", function () {
      live = false;
      el.classList.remove("is-live");
    });

    function follow() {
      // A short lag, not a heavy one: a sensor responds, it doesn't drift
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      el.style.setProperty("--px", cx.toFixed(0) + "px");
      el.style.setProperty("--py", cy.toFixed(0) + "px");

      if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
        requestAnimationFrame(follow);
      } else {
        running = false;
      }
    }
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initReveal();
    initPresence();
  });

  // script.js builds most of the page, then calls this to register
  // the elements it just created.
  window.ZoneSystems = { scan: scan };
})();
