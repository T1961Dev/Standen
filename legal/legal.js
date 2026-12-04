(function () {
    "use strict";

    var doc = document;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var STOP = {};

    function $(id) { return doc.getElementById(id); }

    // Sticky nav hairline
    var nav = doc.querySelector(".nav");
    function onScroll() {
        if (nav) nav.classList.toggle("is-stuck", window.scrollY > 48);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Clean section URLs: /book opens the page at the booking section.
    // middleware.js serves this page for each of these paths on legal.standen.io.
    var ROUTES = { "/": "top", "/product": "product", "/trust": "checked", "/pilot": "pilot", "/questions": "questions", "/book": "book" };
    var loc = window.location;

    function pathFor(id) {
        for (var key in ROUTES) if (ROUTES[key] === id) return key;
        return null;
    }
    function normalise(pathname) {
        return pathname.replace(/\/+$/, "") || "/";
    }
    function show(path, behavior) {
        if (path === "/") { window.scrollTo({ top: 0, behavior: behavior }); return; }
        var target = $(ROUTES[path]);
        if (target) target.scrollIntoView({ behavior: behavior, block: "start" });
    }

    // An old /legal/index.html#book address on the legal host becomes /book.
    if (/^legal\./.test(loc.hostname) && loc.pathname === "/legal/index.html") {
        history.replaceState(null, "", pathFor(loc.hash.slice(1)) || "/");
    }
    // Opened as a file path (for example on www), fall back to #anchors.
    var cleanUrls = !/\.html$/.test(loc.pathname);

    if (cleanUrls) {
        var first = normalise(loc.pathname);
        if (first !== "/" && ROUTES[first]) {
            var userMoved = false;
            var markMoved = function () { userMoved = true; };
            ["wheel", "touchstart", "keydown"].forEach(function (type) {
                window.addEventListener(type, markMoved, { passive: true, once: true });
            });
            show(first, "instant");
            // Fonts and images can shift the layout after the first jump.
            window.addEventListener("load", function () { if (!userMoved) show(first, "instant"); });
        }
    }

    doc.addEventListener("click", function (event) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        var link = event.target.closest ? event.target.closest("a[href]") : null;
        if (!link || link.target === "_blank" || link.origin !== loc.origin || link.hash) return;
        var path = normalise(link.pathname);
        if (!Object.prototype.hasOwnProperty.call(ROUTES, path)) return;
        event.preventDefault();
        show(path, reduce ? "instant" : "smooth");
        var url = cleanUrls ? path : (path === "/" ? loc.pathname : "#" + ROUTES[path]);
        if (url !== (cleanUrls ? normalise(loc.pathname) : loc.hash || loc.pathname)) history.pushState(null, "", url);
    });

    // Scroll reveal
    var reveals = [].slice.call(doc.querySelectorAll(".rv"));
    if (reduce || !("IntersectionObserver" in window)) {
        reveals.forEach(function (el) { el.classList.add("in"); });
    } else {
        var revealer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("in");
                revealer.unobserve(entry.target);
            });
        }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
        reveals.forEach(function (el) { revealer.observe(el); });
    }

    // Runs an async loop only while the element is on screen.
    // `wait` rejects as soon as the element leaves, which ends the loop.
    function whileVisible(el, loop) {
        var token = 0;
        function start() {
            var id = ++token;
            function wait(ms) {
                return new Promise(function (resolve, reject) {
                    window.setTimeout(function () {
                        if (id === token) resolve(); else reject(STOP);
                    }, ms);
                });
            }
            loop(wait).catch(function (err) { if (err !== STOP) throw err; });
        }
        function stop() { token++; }
        if (!("IntersectionObserver" in window)) { start(); return; }
        new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) start(); else stop();
            });
        }, { threshold: 0.2 }).observe(el);
    }

    async function type(el, text, wait, speed) {
        for (var i = 1; i <= text.length; i++) {
            el.textContent = text.slice(0, i);
            await wait(speed + Math.random() * speed);
        }
    }

    function press(el) {
        el.classList.add("pressed");
        window.setTimeout(function () { el.classList.remove("pressed"); }, 220);
    }

    // Hero: simulated walkthrough of the product.
    var app = $("demo");
    if (app) {
        var q = $("demoQ");
        var send = $("demoSend");
        var step = $("demoStep");
        var mark = $("demoMark");
        var openBtn = $("demoOpen");
        var cur = $("demoCur");
        var answer = $("demoAnswer");
        var judgment = $("demoDoc");
        var cited = $("demoP19");
        var QUESTION = app.querySelector(".v-result .canvas__q").textContent;
        var STEPS = ["Understanding the legal issue", "Identifying the relevant jurisdiction", "Searching for relevant authorities", "Reviewing the sources"];

        var words = answer.textContent.split(" ");
        answer.textContent = "";
        words.forEach(function (word, i) {
            var span = doc.createElement("span");
            span.className = "w";
            span.style.setProperty("--i", i);
            span.textContent = word + (i < words.length - 1 ? " " : "");
            answer.appendChild(span);
        });
        app.style.setProperty("--n", words.length);

        var setPhase = function (phase) { app.setAttribute("data-phase", phase); };
        var moveTo = function (el, fx, fy) {
            var a = app.getBoundingClientRect();
            var r = el.getBoundingClientRect();
            cur.style.transform = "translate(" + (r.left - a.left + r.width * fx) + "px," + (r.top - a.top + r.height * fy) + "px)";
        };

        whileVisible(app, async function (wait) {
            if (reduce) {
                q.textContent = QUESTION;
                app.classList.add("has-q");
                setPhase("result");
                return;
            }
            for (;;) {
                setPhase("home");
                app.classList.remove("has-q");
                cur.classList.remove("on");
                mark.classList.remove("hot");
                openBtn.classList.remove("hover");
                judgment.style.transform = "";
                q.textContent = "";
                step.textContent = STEPS[0];
                await wait(1400);

                app.classList.add("has-q");
                await type(q, QUESTION, wait, 17);
                await wait(450);

                // Park the pointer low on the right without animating, then glide to Send.
                cur.style.transition = "none";
                cur.style.transform = "translate(" + app.clientWidth * 0.78 + "px," + app.clientHeight * 0.86 + "px)";
                void cur.offsetWidth;
                cur.style.transition = "";
                cur.classList.add("on");
                moveTo(send, 0.45, 0.5);
                await wait(900);
                press(send);
                await wait(260);

                setPhase("loading");
                for (var i = 1; i < STEPS.length; i++) {
                    await wait(850);
                    step.textContent = STEPS[i];
                }
                await wait(950);

                setPhase("result");
                await wait(3600);
                moveTo(mark, 0.4, 0.55);
                await wait(950);
                mark.classList.add("hot");
                press(mark);
                await wait(340);

                setPhase("source");
                await wait(3000);
                if (openBtn.offsetParent) {
                    moveTo(openBtn, 0.5, 0.5);
                    await wait(950);
                    openBtn.classList.add("hover");
                    await wait(650);
                    press(openBtn);
                    await wait(320);
                } else {
                    await wait(700);
                }
                cur.classList.remove("on");

                // The official judgment opens, scrolls to the cited paragraph and marks the sentence.
                setPhase("official");
                var view = judgment.parentNode;
                var top = judgment.offsetTop + cited.offsetTop - view.clientHeight * 0.24;
                judgment.style.transform = "translateY(" + -Math.max(0, top) + "px)";
                await wait(8800);

                setPhase("out");
                await wait(750);
            }
        });
    }

    // Product tile: questions typed, sent, and floated away in a loop.
    var ask = $("ask");
    if (ask && !reduce) {
        var askQ = $("askQ");
        var sent = ask.querySelector(".ask__sent");
        var askSend = ask.querySelector(".c-send");
        var QUESTIONS = [
            "What factors are relevant to an application for an interlocutory injunction in New South Wales?",
            "What principles guide the admissibility of business records in New South Wales?",
            "How is an originating process served in New South Wales?"
        ];
        var floatAway = function (text) {
            var bubble = doc.createElement("div");
            bubble.className = "ask__bubble";
            bubble.textContent = text;
            bubble.addEventListener("animationend", function () { bubble.remove(); });
            sent.appendChild(bubble);
        };

        whileVisible(ask, async function (wait) {
            var n = 0;
            sent.textContent = "";
            for (;;) {
                var text = QUESTIONS[n % QUESTIONS.length];
                askQ.textContent = "";
                await wait(700);
                await type(askQ, text, wait, 15);
                await wait(1000);
                press(askSend);
                await wait(200);
                floatAway(text);
                askQ.textContent = "";
                n++;
                await wait(2400);
            }
        });
    }

    // Product tile: endless list of sources passing under a reading lens.
    var read = $("read");
    if (read && !reduce) {
        var list = read.querySelector(".read__list");
        list.innerHTML += list.innerHTML;
        var clip = doc.createElement("div");
        clip.className = "read__clip";
        clip.appendChild(list.cloneNode(true));
        read.querySelector(".read__view").appendChild(clip);
        read.classList.add("ready");
    }

    // Questions: one open at a time, height animated in CSS.
    var qas = [].slice.call(doc.querySelectorAll(".qa"));
    qas.forEach(function (item) {
        var button = item.querySelector("button");
        button.addEventListener("click", function () {
            var open = !item.classList.contains("is-open");
            qas.forEach(function (other) {
                other.classList.remove("is-open");
                other.querySelector("button").setAttribute("aria-expanded", "false");
            });
            item.classList.toggle("is-open", open);
            button.setAttribute("aria-expanded", String(open));
        });
    });

    // Demo request form: posts to /api/demo, which emails the request.
    var form = $("demoForm");
    if (form) {
        var status = $("demoStatus");
        var done = $("demoDone");
        var submit = form.querySelector("button[type=submit]");
        var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        var setError = function (name, message) {
            var input = form.elements[name];
            if (!input || !input.closest) return;
            var field = input.closest(".field");
            var note = field.querySelector(".field__err");
            field.classList.toggle("is-bad", !!message);
            input.setAttribute("aria-invalid", String(!!message));
            if (message && !note) {
                note = doc.createElement("p");
                note.className = "field__err";
                note.id = input.id + "-err";
                field.appendChild(note);
                input.setAttribute("aria-describedby", note.id);
            }
            if (note) {
                if (message) note.textContent = message; else { note.remove(); input.removeAttribute("aria-describedby"); }
            }
        };
        var say = function (message, bad) {
            status.textContent = message;
            status.classList.toggle("is-bad", !!bad);
        };

        // If the request cannot be sent, offer the same details as a ready-made email,
        // so a failed send is never a dead end.
        var sayWithEmail = function (message, data) {
            var lines = [
                "Name: " + data.name,
                "Work email: " + data.email,
                "Firm: " + data.firm,
                "Role: " + (data.role || "Not given"),
                "Litigators in the team: " + (data.team_size || "Not given"),
                "Research tools today: " + (data.current_tools || "Not given"),
                "Would consider the pilot: " + (data.pilot || "Not given"),
                "",
                "What to cover on the demo:",
                data.question || "Not given"
            ];
            var link = doc.createElement("a");
            link.href = "mailto:tomas@standen.io?subject=" +
                encodeURIComponent("Demo request: " + data.name + ", " + data.firm) +
                "&body=" + encodeURIComponent(lines.join("\n"));
            link.textContent = "Send it by email instead";
            status.textContent = message + " ";
            status.appendChild(link);
            status.appendChild(doc.createTextNode("."));
            status.classList.add("is-bad");
        };

        // Dropdowns: each native select becomes a listbox in the page's own style.
        [].slice.call(form.querySelectorAll("select")).forEach(function (select) {
            var label = form.querySelector('label[for="' + select.id + '"]');
            var wrap = doc.createElement("div");
            var btn = doc.createElement("button");
            var val = doc.createElement("span");
            var list = doc.createElement("ul");
            var active = 0;
            var keyAt = 0;

            wrap.className = "dd";
            btn.type = "button";
            btn.className = "dd__btn";
            btn.id = select.id + "-btn";
            val.className = "dd__val";
            val.id = select.id + "-val";
            list.className = "dd__list";
            list.id = select.id + "-list";
            list.setAttribute("role", "listbox");
            label.id = select.id + "-label";
            label.removeAttribute("for");
            label.addEventListener("click", function () { btn.focus(); });
            btn.setAttribute("role", "combobox");
            btn.setAttribute("aria-haspopup", "listbox");
            btn.setAttribute("aria-expanded", "false");
            btn.setAttribute("aria-controls", list.id);
            btn.setAttribute("aria-labelledby", label.id + " " + val.id);
            list.setAttribute("aria-labelledby", label.id);
            btn.appendChild(val);
            btn.insertAdjacentHTML("beforeend", '<svg class="i" aria-hidden="true"><use href="#i-chev"/></svg>');

            [].slice.call(select.options).forEach(function (option, i) {
                if (!option.value) return;
                var item = doc.createElement("li");
                item.id = select.id + "-opt-" + i;
                item.setAttribute("role", "option");
                item.setAttribute("data-value", option.value);
                item.textContent = option.textContent;
                item.insertAdjacentHTML("beforeend", '<svg class="i" aria-hidden="true"><use href="#i-check"/></svg>');
                list.appendChild(item);
            });
            var items = [].slice.call(list.children);
            var isOpen = function () { return wrap.classList.contains("is-open"); };

            var render = function () {
                val.textContent = select.value || "Select";
                btn.classList.toggle("is-empty", !select.value);
                items.forEach(function (item) {
                    item.setAttribute("aria-selected", String(item.getAttribute("data-value") === select.value));
                });
            };
            var setActive = function (n) {
                active = Math.max(0, Math.min(items.length - 1, n));
                items.forEach(function (item, i) { item.classList.toggle("is-active", i === active); });
                btn.setAttribute("aria-activedescendant", items[active].id);
            };
            var open = function () {
                if (isOpen()) return;
                wrap.classList.add("is-open");
                btn.setAttribute("aria-expanded", "true");
                var chosen = -1;
                items.forEach(function (item, i) { if (item.getAttribute("data-value") === select.value) chosen = i; });
                setActive(chosen < 0 ? 0 : chosen);
            };
            var close = function () {
                wrap.classList.remove("is-open");
                btn.setAttribute("aria-expanded", "false");
                btn.removeAttribute("aria-activedescendant");
                items.forEach(function (item) { item.classList.remove("is-active"); });
            };
            var choose = function (n) {
                select.value = items[n].getAttribute("data-value");
                select.dispatchEvent(new Event("change", { bubbles: true }));
                render();
                close();
            };

            btn.addEventListener("click", function (event) {
                // Keyboard presses are handled in keydown; ignore the click they also fire.
                if (event.detail === 0 && Date.now() - keyAt < 600) return;
                if (isOpen()) close(); else open();
            });
            btn.addEventListener("blur", close);
            btn.addEventListener("keydown", function (event) {
                var key = event.key;
                if (key === "ArrowDown" || key === "ArrowUp") {
                    event.preventDefault();
                    if (!isOpen()) open(); else setActive(active + (key === "ArrowDown" ? 1 : -1));
                } else if (key === "Enter" || key === " ") {
                    event.preventDefault();
                    keyAt = Date.now();
                    if (isOpen()) choose(active); else open();
                } else if (key === "Home" || key === "End") {
                    if (!isOpen()) return;
                    event.preventDefault();
                    setActive(key === "Home" ? 0 : items.length - 1);
                } else if (key === "Escape") {
                    if (!isOpen()) return;
                    event.preventDefault();
                    close();
                } else if (key.length === 1 && /\S/.test(key) && !event.ctrlKey && !event.metaKey && !event.altKey) {
                    var letter = key.toLowerCase();
                    var match = -1;
                    items.forEach(function (item, i) {
                        if (match < 0 && item.textContent.trim().toLowerCase().indexOf(letter) === 0) match = i;
                    });
                    if (match < 0) return;
                    open();
                    setActive(match);
                }
            });
            // Keep focus on the button while the list is used with a pointer.
            list.addEventListener("mousedown", function (event) { event.preventDefault(); });
            list.addEventListener("mousemove", function (event) {
                var item = event.target.closest("li");
                if (item && items.indexOf(item) !== active) setActive(items.indexOf(item));
            });
            list.addEventListener("click", function (event) {
                var item = event.target.closest("li");
                if (item) choose(items.indexOf(item));
            });
            doc.addEventListener("click", function (event) {
                if (!wrap.contains(event.target)) close();
            });

            select.hidden = true;
            wrap.appendChild(btn);
            wrap.appendChild(list);
            select.parentNode.insertBefore(wrap, select.nextSibling);
            render();
        });
        form.addEventListener("input", function (event) {
            if (event.target.name) setError(event.target.name, "");
        });

        // Delivery 1: FormSubmit, called from the browser. It refuses requests that
        // come from our server's network, so this cannot move into /api/demo.
        var viaFormSubmit = async function (data) {
            var controller = new AbortController();
            var timer = setTimeout(function () { controller.abort(); }, 10000);
            try {
                var response = await fetch("https://formsubmit.co/ajax/tomas@standen.io", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", "Accept": "application/json" },
                    body: JSON.stringify({
                        "_subject": "Demo request: " + data.name + ", " + data.firm,
                        "_replyto": data.email,
                        "_template": "table",
                        "_captcha": "false",
                        "Name": data.name,
                        "Work email": data.email,
                        "Firm": data.firm,
                        "Role": data.role || "Not given",
                        "Litigators in the team": data.team_size || "Not given",
                        "Research tools today": data.current_tools || "Not given",
                        "Would consider the pilot": data.pilot || "Not given",
                        "What to cover on the demo": data.question || "Not given"
                    }),
                    signal: controller.signal
                });
                var result = await response.json().catch(function () { return {}; });
                return response.ok && String(result.success) === "true";
            } catch (err) {
                return false;
            } finally {
                clearTimeout(timer);
            }
        };

        form.addEventListener("submit", async function (event) {
            event.preventDefault();
            if (submit.disabled) return;

            var data = {};
            [].slice.call(form.elements).forEach(function (el) {
                if (!el.name || (el.type === "radio" && !el.checked)) return;
                data[el.name] = el.value.trim();
            });

            var errors = {};
            if (data.name.length < 2) errors.name = "Enter your name.";
            if (!EMAIL.test(data.email)) errors.email = "Enter a valid work email.";
            if (data.firm.length < 2) errors.firm = "Enter your firm.";
            ["name", "email", "firm"].forEach(function (name) { setError(name, errors[name] || ""); });
            var first = Object.keys(errors)[0];
            if (first) {
                say("Please check the highlighted fields.", true);
                form.elements[first].focus();
                return;
            }

            submit.disabled = true;
            say("Sending your request…");
            var sent = function () {
                form.classList.add("is-sent");
                done.focus();
            };

            // A filled honeypot is a bot: accept it quietly and send nothing.
            if (data.website) { sent(); return; }

            if (await viaFormSubmit(data)) { sent(); return; }

            // Delivery 2: our own endpoint, which sends through Resend.
            try {
                var response = await fetch("/api/demo", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data)
                });
                var result = await response.json().catch(function () { return {}; });
                if (response.ok && result.ok) { sent(); return; }
                if (result.errors) {
                    Object.keys(result.errors).forEach(function (name) { setError(name, result.errors[name]); });
                    say("Please check the highlighted fields.", true);
                } else {
                    sayWithEmail("We could not send your request.", data);
                }
            } catch (err) {
                sayWithEmail("We could not send your request.", data);
            }
            submit.disabled = false;
        });
    }
})();
