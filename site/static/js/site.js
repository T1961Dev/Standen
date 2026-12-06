/* Standen — interactions and motion. No dependencies. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement, win = window;
  var reduce = win.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    if (reduce || !("IntersectionObserver" in win)) {
      splits.forEach(function (el) { el.classList.add("is-split"); });
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    splits.forEach(split);
    function show(el) {
      el.classList.add("is-in");
      if (el.hasAttribute("data-reveal")) {
        var cs = getComputedStyle(el);
        var wait = (parseFloat(cs.getPropertyValue("--d")) || 0) + (parseFloat(cs.getPropertyValue("--i")) || 0) * 80 + 1300;
        setTimeout(function () { el.removeAttribute("data-reveal"); el.classList.remove("is-in"); }, wait);
      }
      if (el.classList.contains("showcase")) setTimeout(function () { el.classList.add("is-live"); }, 1700);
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
    var last = win.scrollY, ticking = false;
    function update() {
      var y = win.scrollY;
      el.classList.toggle("is-scrolled", y > 8);
      if (!root.classList.contains("menu-open")) {
        if (y > 520 && y > last + 4) el.classList.add("is-hidden");
        else if (y < last - 4 || y <= 520) el.classList.remove("is-hidden");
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
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) { set(false); btn.focus(); } });
    win.matchMedia("(min-width: 1000px)").addEventListener("change", function (e) { if (e.matches) set(false); });
  }

  /* ---- FAQ accordion with animated height ---- */
  function faqs() {
    $$(".faq-list").forEach(function (list) {
      var all = $$("details.faq", list);
      all.forEach(function (d) {
        var sum = $("summary", d), body = $(".faq__body", d), anim = null;
        function close() {
          if (!d.open) return;
          if (reduce) { d.open = false; return; }
          d.classList.add("is-closing");
          if (anim) anim.cancel();
          anim = body.animate({ height: [body.offsetHeight + "px", "0px"], opacity: [1, 0] }, { duration: 420, easing: "cubic-bezier(0.22,1,0.36,1)" });
          anim.onfinish = function () { d.open = false; d.classList.remove("is-closing"); anim = null; };
        }
        function open() {
          d.open = true;
          if (reduce) return;
          if (anim) anim.cancel();
          anim = body.animate({ height: ["0px", body.scrollHeight + "px"], opacity: [0, 1] }, { duration: 520, easing: "cubic-bezier(0.22,1,0.36,1)" });
          anim.onfinish = function () { anim = null; };
        }
        d._close = close;
        sum.addEventListener("click", function (e) {
          e.preventDefault();
          if (d.open && !d.classList.contains("is-closing")) close();
          else { all.forEach(function (o) { if (o !== d && o._close) o._close(); }); open(); }
        });
      });
    });
  }

  /* ---- Scroll-linked details: parallax, the closing panel and the footer wordmark ---- */
  function scrollFx() {
    if (reduce) return;
    var par = $$("[data-parallax]").map(function (el) { return { el: el, f: parseFloat(el.getAttribute("data-parallax")) || 0.06 }; });
    var drift = $$("[data-parallax-scroll]").map(function (el) { return { el: el, f: parseFloat(el.getAttribute("data-parallax-scroll")) || 0 }; });
    var cta = $(".cta__panel"), mark = $(".wordmark .lockup"), bar = $(".progress"), art = $("[data-progress]");
    var ticking = false;
    function update() {
      var vh = win.innerHeight;
      par.forEach(function (p) {
        var r = p.el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var off = (r.top + r.height / 2 - vh / 2) * p.f;
        p.el.style.translate = "0 " + off.toFixed(1) + "px";
      });
      if (drift.length && win.scrollY < vh * 2) {
        drift.forEach(function (p) { p.el.style.translate = "0 " + (-win.scrollY * p.f).toFixed(1) + "px"; });
      }
      if (cta) {
        var r = cta.getBoundingClientRect();
        if (r.top < vh + 100 && r.bottom > -100) {
          var p = clamp((vh - r.top) / (vh * 0.55), 0, 1);
          cta.style.scale = (0.9 + 0.1 * p).toFixed(4);
        }
      }
      if (mark) {
        var w = mark.parentNode.getBoundingClientRect();
        if (w.top < vh + 100) {
          var q = clamp((vh - w.top) / (w.height * 0.85), 0, 1);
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
    win.addEventListener("resize", req, { passive: true });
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
    targets.forEach(function (t) {
      t.addEventListener("pointerenter", function (e) {
        el.textContent = t.getAttribute("data-cursor") + " →";
        tx = x = e.clientX; ty = y = e.clientY; on = true; el.classList.add("is-on");
        if (!raf) raf = requestAnimationFrame(loop);
      });
      t.addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; });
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
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = $$(".field", f).map(check).every(Boolean);
      if (!ok) { var bad = $(".is-invalid input, .is-invalid textarea", f); if (bad) bad.focus(); return; }
      if (f.elements._honey && f.elements._honey.value) return;
      var data = { name: f.elements.name.value.trim(), email: f.elements.email.value.trim(), company: f.elements.company.value.trim(), message: f.elements.message.value.trim(), _subject: "New enquiry from standen.io", _template: "table", _captcha: "false" };
      var done = function () { location.href = f.getAttribute("data-success"); };
      btn.classList.add("is-busy"); status.textContent = "";
      // Outside the live domain (local preview) nothing is sent: the form only shows the confirmation page.
      if (!live) { setTimeout(done, 500); return; }
      fetch(f.getAttribute("action"), { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(String(r.status)); done(); })
        .catch(function () { btn.classList.remove("is-busy"); status.textContent = "Sorry, that did not send. Please email tomas@standen.io instead."; });
    });
  }

  function init() { reveals(); nav(); faqs(); scrollFx(); cursor(); insights(); toc(); form(); }
  var started = false;
  function start() { if (started) return; started = true; init(); }
  // Wait briefly for the typeface so headlines do not reflow mid-animation.
  if (doc.fonts && doc.fonts.ready) { doc.fonts.ready.then(start); setTimeout(start, 700); }
  else if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", start);
  else start();
})();
