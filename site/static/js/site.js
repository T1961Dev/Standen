/* Standen — interactions and motion. No dependencies. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement, win = window;
  win.__standen = true;
  var reduce = win.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // If this script arrived so late that the page already showed itself, leave the content alone.
  var plain = reduce || !root.classList.contains("js");
  var coarse = win.matchMedia("(pointer: coarse)").matches;
  var fine = win.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  /* ---- Headline word reveal: wraps each word so it can rise from a mask ---- */
  function split(el) {
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = doc.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(doc.createTextNode(" ")); return; }
            var w = doc.createElement("span"); w.className = "w";
            var i = doc.createElement("span"); i.textContent = part; i.style.setProperty("--i", n++);
            w.appendChild(i); frag.appendChild(w);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1 && c.tagName !== "BR") walk(c);
      });
    })(el);
    el.classList.add("is-split");
  }

  /* ---- Scroll reveals ---- */
  function reveals() {
    $$("[data-stagger]").forEach(function (c) {
      Array.prototype.slice.call(c.children).forEach(function (el, i) { el.style.setProperty("--i", i); });
    });
    var splits = $$("[data-split]");
    var items = $$("[data-reveal]").concat(splits, $$(".showcase"));
    if (plain || !("IntersectionObserver" in win)) {
      splits.forEach(function (el) { el.classList.add("is-split"); });
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    splits.forEach(split);
    // Each reveal plays once. When it ends its hooks come off, so no later style or layout change can run it again.
    function show(el) {
      el.classList.add("is-in");
      if (el.hasAttribute("data-reveal")) {
        el.addEventListener("animationend", function end(e) {
          if (e.target !== el) return;
          el.removeEventListener("animationend", end);
          el.removeAttribute("data-reveal"); el.classList.remove("is-in");
        });
      }
      if (el.hasAttribute("data-split")) {
        var words = $$(".w > span", el), lastWord = words[words.length - 1];
        if (lastWord) lastWord.addEventListener("animationend", function () { el.removeAttribute("data-split"); el.classList.remove("is-in"); }, { once: true });
      }
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target); show(e.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.04 });
    // A fully clipped element never counts as intersecting, so wipe reveals are checked by position instead.
    var clips = items.filter(function (el) { return el.getAttribute("data-reveal") === "clip"; });
    items.forEach(function (el) { if (clips.indexOf(el) < 0) io.observe(el); });
    if (clips.length) {
      var queued = false;
      var check = function () {
        queued = false;
        var vh = win.innerHeight;
        clips = clips.filter(function (el) {
          var r = el.getBoundingClientRect();
          if (r.top < vh * 0.93 && r.bottom > 0) { show(el); return false; }
          return true;
        });
        if (!clips.length) { win.removeEventListener("scroll", onScroll); win.removeEventListener("resize", onScroll); }
      };
      var onScroll = function () { if (!queued) { queued = true; requestAnimationFrame(check); } };
      win.addEventListener("scroll", onScroll, { passive: true });
      win.addEventListener("resize", onScroll, { passive: true });
      check();
    }
  }

  /* ---- Navigation: condenses, hides on the way down, returns on the way up ---- */
  function nav() {
    var el = $(".nav"); if (!el) return;
    var last = Math.max(0, win.scrollY), turn = last, dir = 0, ticking = false;
    function update() {
      var y = Math.max(0, win.scrollY), max = root.scrollHeight - win.innerHeight;
      // Two thresholds each, so resting near a boundary cannot make the bar flap.
      if (y > 24) el.classList.add("is-scrolled"); else if (y < 6) el.classList.remove("is-scrolled");
      if (y !== last) { var d = y > last ? 1 : -1; if (d !== dir) { dir = d; turn = last; } }
      if (!root.classList.contains("menu-open")) {
        if (y <= 520) el.classList.remove("is-hidden");
        else if (dir > 0 && y - turn > 12) el.classList.add("is-hidden");
        // Needs a deliberate move back up, and ignores the bounce at the very end of the page.
        else if (dir < 0 && turn - y > 36 && y < max - 8) el.classList.remove("is-hidden");
      }
      last = y; ticking = false;
    }
    win.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();

    var btn = $(".nav__burger"), menu = $("#menu");
    if (!btn || !menu) return;
    $$(".menu__links a", menu).forEach(function (a, i) { a.style.setProperty("--i", i); });
    function set(open) {
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.classList.toggle("is-open", open);
      root.classList.toggle("menu-open", open);
      if (open) el.classList.remove("is-hidden");
      if ("inert" in menu) menu.inert = !open;
    }
    set(false);
    btn.addEventListener("click", function () { set(btn.getAttribute("aria-expanded") !== "true"); });
    // A link to another page leaves the menu as it is: the page change takes it away in one move.
    // Closing it here as well would play two exits on top of each other.
    menu.addEventListener("click", function (e) {
      var a = e.target.closest("a"); if (!a) return;
      var same = a.pathname === location.pathname && a.hash;
      if (same || a.target === "_blank" || /^(mailto|tel):/.test(a.getAttribute("href") || "")) set(false);
    });
    // Coming back to this page from history: the menu must not still be open.
    win.addEventListener("pageshow", function (e) {
      if (!e.persisted || !menu.classList.contains("is-open")) return;
      menu.style.transition = "none"; set(false); void menu.offsetWidth; menu.style.transition = "";
    });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) { set(false); btn.focus(); } });
    win.matchMedia("(min-width: 1000px)").addEventListener("change", function (e) { if (e.matches) set(false); });
  }

  /* ---- FAQ accordion with animated height ---- */
  function faqs() {
    var ease = "cubic-bezier(0.22,1,0.36,1)";
    $$(".faq-list").forEach(function (list) {
      var all = $$("details.faq", list);
      all.forEach(function (d) {
        var sum = $("summary", d), body = $(".faq__body", d), anim = null, want = d.open;
        // Always animates from wherever the panel is right now, so a click mid-animation simply turns it around.
        function set(to) {
          want = to;
          var was = d.open, from = was ? body.getBoundingClientRect().height : 0, o = was ? parseFloat(getComputedStyle(body).opacity) : 0;
          if (anim) { anim.onfinish = null; anim.cancel(); anim = null; }
          if (to) d.open = true;
          d.classList.toggle("is-closing", !to);
          if (plain || !body.animate) { d.open = to; d.classList.remove("is-closing"); return; }
          if (!to && !was) { d.classList.remove("is-closing"); return; }
          anim = body.animate({ height: [from + "px", (to ? body.scrollHeight : 0) + "px"], opacity: [o, to ? 1 : 0] }, { duration: to ? 520 : 420, easing: ease });
          anim.onfinish = function () { anim = null; if (!to) { d.open = false; d.classList.remove("is-closing"); } };
        }
        d._faq = { set: set, wants: function () { return want; } };
        sum.addEventListener("click", function (e) {
          e.preventDefault();
          var to = !want;
          if (to) all.forEach(function (o) { if (o !== d && o._faq.wants()) o._faq.set(false); });
          set(to);
        });
        // Opened by the browser itself (find in page, a link to the answer): keep our state in step.
        d.addEventListener("toggle", function () { if (!anim) want = d.open; });
      });
    });
  }

  /* ---- Scroll-linked details: parallax, the closing panel and the footer wordmark ---- */
  function scrollFx() {
    if (reduce) return;
    var par = $$("[data-parallax]").map(function (el) { return { el: el, f: parseFloat(el.getAttribute("data-parallax")) || 0.06, off: 0 }; });
    var drift = $$("[data-parallax-scroll]").map(function (el) { return { el: el, f: parseFloat(el.getAttribute("data-parallax-scroll")) || 0 }; });
    var cta = $(".cta__panel"), mark = $(".wordmark .lockup"), bar = $(".progress"), art = $("[data-progress]");
    var ticking = false, vh = win.innerHeight, vw = win.innerWidth;
    function update() {
      par.forEach(function (p) {
        var r = p.el.getBoundingClientRect(), top = r.top - p.off; // where the image sits before its own offset
        if (top + r.height < -200 || top > vh + 200) return;
        p.off = (top + r.height / 2 - vh / 2) * p.f;
        p.el.style.translate = "0 " + p.off.toFixed(1) + "px";
      });
      if (drift.length && win.scrollY < vh * 2) {
        drift.forEach(function (p) { p.el.style.translate = "0 " + (-Math.max(0, win.scrollY) * p.f).toFixed(1) + "px"; });
      }
      if (cta) {
        // The panel grows from its bottom edge, so that edge gives its true position at any scale.
        var cb = cta.getBoundingClientRect().bottom, ct = cb - cta.offsetHeight;
        if (ct < vh + 100 && cb > -100) cta.style.scale = (0.9 + 0.1 * clamp((vh - ct) / (vh * 0.55), 0, 1)).toFixed(4);
      }
      if (mark) {
        var w = mark.parentNode.getBoundingClientRect(), range = Math.max(w.height * 0.85, 150);
        if (w.top < vh + range) {
          // Finishes as the footer comes to rest; on a phone it starts early so it never snaps.
          var q = clamp((vh - w.top + range - w.height * 0.85) / range, 0, 1);
          mark.style.translate = "0 " + ((1 - q) * 55).toFixed(2) + "%";
        }
      }
      if (bar && art) {
        var a = art.getBoundingClientRect();
        bar.style.transform = "scaleX(" + clamp((vh * 0.3 - a.top) / Math.max(1, a.height - vh * 0.4), 0, 1).toFixed(4) + ")";
      }
      ticking = false;
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    win.addEventListener("scroll", req, { passive: true });
    win.addEventListener("resize", function () {
      // A phone's address bar resizes the window mid-scroll; only a real change of size should move things.
      if (!coarse || win.innerWidth !== vw || Math.abs(win.innerHeight - vh) > 160) { vh = win.innerHeight; vw = win.innerWidth; }
      req();
    }, { passive: true });
    win.addEventListener("load", req);
    update();

    if (cta && fine) {
      cta.addEventListener("pointermove", function (e) {
        var r = cta.getBoundingClientRect(), s = r.width / cta.offsetWidth || 1;
        cta.style.setProperty("--mx", ((e.clientX - r.left) / s).toFixed(0) + "px");
        cta.style.setProperty("--my", ((e.clientY - r.top) / s).toFixed(0) + "px");
        cta.style.setProperty("--glow", "1");
      });
      cta.addEventListener("pointerleave", function () { cta.style.setProperty("--glow", "0"); });
    }
  }

  /* ---- Cursor label on project media ---- */
  function cursor() {
    if (!fine || reduce) return;
    var targets = $$("[data-cursor]"); if (!targets.length) return;
    var el = doc.createElement("div"); el.className = "cursor"; el.setAttribute("aria-hidden", "true"); doc.body.appendChild(el);
    var x = 0, y = 0, tx = 0, ty = 0, on = false, raf = null;
    function loop() {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2;
      el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) translate(-50%,-50%)";
      raf = on || Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : null;
    }
    function enter(t, e) {
      el.textContent = t.getAttribute("data-cursor") + " →";
      tx = x = e.clientX; ty = y = e.clientY; on = true; el.classList.add("is-on");
      if (!raf) raf = requestAnimationFrame(loop);
    }
    targets.forEach(function (t) {
      t.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") enter(t, e); });
      t.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch") return;
        if (!on) enter(t, e); else { tx = e.clientX; ty = e.clientY; }
      });
      t.addEventListener("pointerleave", function () { on = false; el.classList.remove("is-on"); });
    });
    win.addEventListener("scroll", function () { if (on) { on = false; el.classList.remove("is-on"); } }, { passive: true });
  }

  /* ---- Insights: filter and page the cards in place ---- */
  function insights() {
    var box = $("[data-insights]"); if (!box) return;
    var cards = $$("[data-type]", box), featured = $("[data-featured]"), pager = $("[data-pager]"), empty = $("[data-empty]");
    var filters = $$("[data-filter]"), size = 9, type = "all", page = 1, first = true;
    function show() {
      var list = cards.filter(function (c) { return type === "all" || c.getAttribute("data-type") === type; });
      var pages = Math.max(1, Math.ceil(list.length / size)); page = clamp(page, 1, pages);
      var slice = list.slice((page - 1) * size, page * size);
      cards.forEach(function (c) { c.hidden = slice.indexOf(c) < 0; });
      if (featured) featured.hidden = !(page === 1 && (type === "all" || featured.getAttribute("data-featured") === type));
      if (empty) empty.hidden = list.length > 0;
      if (!first) cards.forEach(function (c) { c.removeAttribute("data-reveal"); c.classList.remove("is-in"); });
      if (!first && !reduce) slice.forEach(function (c, i) {
        c.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: i * 45, easing: "cubic-bezier(0.22,1,0.36,1)", fill: "backwards" });
      });
      pager.innerHTML = "";
      if (pages > 1) {
        for (var p = 1; p <= pages; p++) (function (p) {
          var b = doc.createElement("button"); b.type = "button"; b.textContent = p; b.setAttribute("aria-label", "Page " + p);
          if (p === page) b.setAttribute("aria-current", "page");
          b.addEventListener("click", function () { go(p); }); pager.appendChild(b);
        })(p);
        var n = doc.createElement("button"); n.type = "button"; n.className = "pager__next"; n.textContent = "Next →";
        if (page === pages) n.disabled = true;
        n.addEventListener("click", function () { go(page + 1); }); pager.appendChild(n);
      }
      filters.forEach(function (f) { f.setAttribute("aria-pressed", String(f.getAttribute("data-filter") === type)); });
      first = false;
    }
    function go(p) { page = p; show(); var top = box.getBoundingClientRect().top + win.scrollY - 120; win.scrollTo({ top: top, behavior: reduce ? "auto" : "smooth" }); }
    filters.forEach(function (f) {
      f.addEventListener("click", function () {
        type = f.getAttribute("data-filter"); page = 1; show();
        try { history.replaceState(null, "", type === "all" ? location.pathname : "#" + type + "s"); } catch (e) {}
      });
    });
    function fromHash() {
      var h = location.hash.replace("#", "").replace(/s$/, "");
      if (["article", "guide", "comparison"].indexOf(h) < 0 || h === type) return false;
      type = h; page = 1; return true;
    }
    fromHash();
    show();
    win.addEventListener("hashchange", function () { if (fromHash()) show(); });
  }

  /* ---- Article: highlights the current section in "On this page" ---- */
  function toc() {
    var links = $$(".toc a[href^='#']"); if (!links.length) return;
    var heads = links.map(function (a) { return doc.getElementById(a.getAttribute("href").slice(1)); });
    var ticking = false;
    function update() {
      var idx = -1;
      heads.forEach(function (h, i) { if (h && h.getBoundingClientRect().top < 180) idx = i; });
      links.forEach(function (a, i) { a.classList.toggle("is-active", i === idx); });
      ticking = false;
    }
    win.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---- Contact form ---- */
  function form() {
    var f = $("form[data-contact]"); if (!f) return;
    var status = $(".form__status", f), btn = $("button[type=submit]", f);
    var live = /(^|\.)standen\.io$/.test(location.hostname);
    var mail = f.getAttribute("data-email");
    function check(field) {
      var input = $("input,textarea", field), v = input.value.trim(), ok = true;
      if (input.required && !v) ok = false;
      if (ok && input.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) ok = false;
      field.classList.toggle("is-invalid", !ok); input.setAttribute("aria-invalid", String(!ok));
      return ok;
    }
    $$(".field", f).forEach(function (field) {
      var input = $("input,textarea", field);
      input.addEventListener("blur", function () { if (input.value) check(field); });
      input.addEventListener("input", function () { if (field.classList.contains("is-invalid")) check(field); });
    });
    // POST JSON with a hard time limit, so a silent server can never leave the button spinning.
    function post(url, body, ms) {
      var ctl = win.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctl) ctl.abort(); }, ms);
      var stop = function () { clearTimeout(timer); };
      var req = fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
        .then(function (r) { return r.json().then(function (j) { return j; }, function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, body: j || {} }; }); });
      var limit = new Promise(function (_, no) { setTimeout(function () { no(new Error("timeout")); }, ms + 500); });
      return Promise.race([req, limit]).then(function (x) { stop(); return x; }, function (err) { stop(); throw err; });
    }
    function fail(data) {
      btn.classList.remove("is-busy");
      // Last resort: hand the visitor their own message in a ready-to-send email.
      var lines = [data.message, "", data.name + (data.company ? ", " + data.company : ""), data.email];
      var link = doc.createElement("a");
      link.className = "link link--on";
      link.href = "mailto:" + mail + "?subject=" + encodeURIComponent("Enquiry from " + data.name) + "&body=" + encodeURIComponent(lines.join("\n"));
      link.textContent = "send it as an email instead";
      status.textContent = "";
      status.appendChild(doc.createTextNode("Sorry, that did not send. Your message is still here: try again, or "));
      status.appendChild(link);
      status.appendChild(doc.createTextNode("."));
    }
    var sending = false;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sending) return;
      var ok = $$(".field", f).map(check).every(Boolean);
      if (!ok) { var bad = $(".is-invalid input, .is-invalid textarea", f); if (bad) bad.focus(); return; }
      if (f.elements._honey && f.elements._honey.value) return;
      var data = { name: f.elements.name.value.trim(), email: f.elements.email.value.trim(), company: f.elements.company.value.trim(), message: f.elements.message.value.trim() };
      var done = function () { location.href = f.getAttribute("data-success"); };
      var end = function () { sending = false; };
      sending = true; btn.classList.add("is-busy"); status.textContent = "";
      // Outside the live domain (local preview) nothing is sent: the form only shows the confirmation page.
      if (!live) { setTimeout(function () { end(); done(); }, 500); return; }
      // 1. Our own endpoint. 2. If it is down or not set up, the hosted form service. 3. Otherwise a ready-made email.
      post(f.getAttribute("data-endpoint"), { name: data.name, email: data.email, company: data.company, message: data.message, source_path: location.pathname }, 10000)
        .then(function (r) {
          if (r.ok && r.body.ok === true) return true;
          if (r.status === 400 && r.body.errors) {
            // The server disagreed with a field: show it where the visitor can fix it.
            Object.keys(r.body.errors).forEach(function (k) { var input = f.elements[k]; var field = input && input.closest ? input.closest(".field") : null; if (field) { field.classList.add("is-invalid"); input.setAttribute("aria-invalid", "true"); } });
            var first = $(".is-invalid input, .is-invalid textarea", f); if (first) first.focus();
            return "invalid";
          }
          throw new Error(String(r.status));
        })
        .catch(function () {
          return post(f.getAttribute("action"), { name: data.name, email: data.email, company: data.company, message: data.message, _replyto: data.email, _subject: "New enquiry from standen.io", _template: "table", _captcha: "false" }, 8000)
            .then(function (r) { return r.ok && String(r.body.success) === "true"; }, function () { return false; });
        })
        .then(function (sent) {
          end();
          if (sent === true) done();
          else if (sent === "invalid") btn.classList.remove("is-busy");
          else fail(data);
        });
    });
  }

  win.addEventListener("pageshow", function () { var b = $("form[data-contact] .is-busy"); if (b) b.classList.remove("is-busy"); });

  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var quiet = function (p) { return Promise.resolve(p).then(function () {}, function () {}); };
  nav(); faqs(); scrollFx(); cursor(); insights(); toc(); form();
  // The entrance starts once: after the typeface is in (so headlines cannot re-wrap mid-rise) and after any
  // page-to-page cross-fade has finished (so the two never overlap). Both waits are capped.
  if (plain) reveals();
  else {
    var font = doc.fonts && doc.fonts.load ? quiet(doc.fonts.load('600 1em "Hanken Grotesk"')) : Promise.resolve();
    var fade = new Promise(function (r) { requestAnimationFrame(function () { r(); }); }).then(function () { return win.__vt ? quiet(win.__vt) : null; });
    Promise.all([Promise.race([font, wait(1200)]), Promise.race([fade, wait(900)])]).then(reveals);
  }
})();
