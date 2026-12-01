
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navbar = document.querySelector(".navbar");
  const header = document.querySelector(".header");

  if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
      navbar.classList.toggle("active");
      menuToggle.classList.toggle("active");
    });
  }

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (targetId && targetId.startsWith("#")) {
        const target = document.querySelector(targetId);

        if (target) {
          event.preventDefault();

          target.scrollIntoView({
            behavior: "smooth"
          });

          navbar?.classList.remove("active");
          menuToggle?.classList.remove("active");
        }
      }
    });
  });

  window.addEventListener("scroll", () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 50);
    }
  });

  const revealElements = document.querySelectorAll(
    ".about-content, .exhibition-card, .explore-card, .visit-content"
  );

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });

  const backToTop = document.createElement("button");

  backToTop.className = "back-to-top";
  backToTop.textContent = "↑";
  backToTop.setAttribute("aria-label", "Back to top");

  document.body.appendChild(backToTop);

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 400);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  const footer = document.querySelector(".footer-bottom");

  if (footer) {
    footer.innerHTML = footer.innerHTML.replace(
      /\d{4}/,
      new Date().getFullYear()
    );
  }
});
(function () {
  function run() {
    var d = document.querySelector(".visit-details");
    if (d) {
      d.innerHTML =
        '<div class="visit-detail"><span class="detail-icon">⌖</span><div><h4>LOCATION</h4>' +
        '<p>El Remayah Square, Cairo-Alexandria Desert Road, Giza, Egypt</p>' +
        '<p><a href="https://www.google.com/maps/search/?api=1&query=Grand+Egyptian+Museum" target="_blank" rel="noopener noreferrer">Open in Google Maps</a></p></div></div>' +
        '<div class="visit-detail"><span class="detail-icon">◷</span><div><h4>OPENING HOURS</h4>' +
        '<p>Wed and Sat: galleries 9:00 AM - 9:00 PM</p>' +
        '<p>Other days: galleries 9:00 AM - 6:00 PM</p>' +
        '<p>Last entry one hour before galleries close.</p></div></div>' +
        '<div class="visit-detail"><span class="detail-icon">✦</span><div><h4>TICKETS (from 1 Nov 2026)</h4>' +
        '<p>Egyptians: adult EGP 220, student / child / 60+ EGP 110</p>' +
        '<p>Arab and foreign visitors: adult EGP 1,830, student / child EGP 920</p>' +
        '<p>Foreign residents of Egypt: adult EGP 920, student / child EGP 460</p>' +
        '<p>Prices can change. Confirm on the official site.</p></div></div>';
    }
    document.querySelectorAll('a[href*="visit-gem.com"]').forEach(function (a) {
      a.href = "https://tickets.gem.eg/";
    });
  }
  try {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", run);
    } else {
      run();
    }
  } catch (e) {}
})();
(function () {
  var facts = {
    "tutankhamun": "All 5,398 objects found in Tutankhamun's tomb are shown together for the first time since Howard Carter discovered it in 1922. They fill two dedicated galleries.",
    "ancient egypt": "The main galleries cover Egyptian history from about 7000 BCE to 394 CE. The GEM is the world's largest museum dedicated to a single civilisation.",
    "royal treasures": "Four nested gilded shrines once surrounded Tutankhamun's sarcophagus. He was buried in three coffins, and the innermost one is solid gold.",
    "grand staircase": "The staircase rises through six levels and covers more than 6,000 square metres. At the top, a window frames the Pyramids of Giza.",
    "ancient artifacts": "Around 50,000 artefacts are on display. A 3,200-year-old statue of Ramesses II, weighing about 83 tonnes, welcomes visitors.",
    "royal collections": "The staircase displays royal statues such as a red granite colossus of King Seti I and a statue of Queen Hatshepsut. Its themes include Royal Image and Kings and Gods.",
    "khufu's solar boat": "King Khufu's boat is over 42 metres long and about 4,500 years old. It is the oldest and largest wooden artefact found in Egypt."
  };
  function run() {
    document.querySelectorAll(".exhibition-card, .explore-card").forEach(function (card) {
      var h = card.querySelector("h3");
      var p = card.querySelector("p");
      if (!h || !p) return;
      var key = h.textContent.replace(/\s+/g, " ").trim().toLowerCase().replace(/’/g, "'");
      if (facts[key]) p.textContent = facts[key];
    });
  }
  try {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", run);
    } else {
      run();
    }
  } catch (e) {}
})();
(function () {
  try {
    var AR = {"ا":"𓄿","أ":"𓄿","إ":"𓄿","آ":"𓄿","ء":"𓄿","ب":"𓃀","ت":"𓏏","ث":"𓋴","ج":"𓎼","ح":"𓎛","خ":"𓐍","د":"𓂧","ذ":"𓆓","ر":"𓂋","ز":"𓊃","س":"𓋴","ش":"𓈙","ص":"𓋴","ض":"𓂧","ط":"𓏏","ظ":"𓆓","ع":"𓂝","غ":"𓎼","ف":"𓆑","ق":"𓈎","ك":"𓎡","ل":"𓂋","م":"𓅓","ن":"𓈖","ه":"𓉔","ة":"𓏏","و":"𓅱","ي":"𓇌","ى":"𓇌","ئ":"𓇌","ؤ":"𓅱","پ":"𓊪","گ":"𓎼"};
    var DI = {"sh":"𓈙","kh":"𓐍","ch":"𓍿","gh":"𓎼","ph":"𓆑","th":"𓍿"};
    var LA = {"a":"𓄿","b":"𓃀","c":"𓎡","d":"𓂧","e":"𓇋","f":"𓆑","g":"𓎼","h":"𓉔","i":"𓇋","j":"𓆓","k":"𓎡","l":"𓂋","m":"𓅓","n":"𓈖","o":"𓅱","p":"𓊪","q":"𓈎","r":"𓂋","s":"𓋴","t":"𓏏","u":"𓅱","v":"𓆑","w":"𓅱","y":"𓇌","z":"𓊃"};
    function word(w) {
      var out = [], i = 0;
      w = w.toLowerCase();
      while (i < w.length) {
        var two = w.substr(i, 2), c = w.charAt(i), cc = w.charCodeAt(i);
        if ((cc >= 1611 && cc <= 1618) || cc === 1600) { i++; continue; }
        if (DI[two]) { out.push(DI[two]); i += 2; }
        else { if (AR[c]) out.push(AR[c]); else if (LA[c]) out.push(LA[c]); i++; }
      }
      return out.join("");
    }
    function build() {
      if (document.getElementById("hieroglyphs")) return;
      var font = document.createElement("link");
      font.rel = "stylesheet";
      font.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Egyptian+Hieroglyphs&display=swap";
      document.head.appendChild(font);
      var sec = document.createElement("section");
      sec.className = "hiero section-padding";
      sec.id = "hieroglyphs";
      sec.innerHTML =
        '<div class="section-heading"><span class="section-eyebrow">TRY IT YOURSELF</span>' +
        '<h2>Write Your Name In <span>Hieroglyphs</span></h2>' +
        '<p>Type your name in English or Arabic and see it inside a royal cartouche.</p></div>' +
        '<div class="hiero-box"><input class="hiero-input" id="hieroInput" type="text" dir="auto" maxlength="40" value="Malak" placeholder="Your name / اكتب اسمك" aria-label="Your name">' +
        '<div class="hiero-out" id="hieroOut" aria-live="polite"></div>' +
        '<p class="hiero-note">This is a sound-based approximation using the one-letter hieroglyph signs. It is not the exact ancient spelling, since ancient Egyptian had no signs for most vowels.</p></div>';
      var footer = document.querySelector(".footer");
      var wrap = document.querySelector(".site-wrapper");
      var main = document.querySelector("main");
      if (main) main.appendChild(sec);
      else if (footer && footer.parentNode) footer.parentNode.insertBefore(sec, footer);
      else if (wrap) wrap.appendChild(sec);
      else return;
      var input = document.getElementById("hieroInput");
      var out = document.getElementById("hieroOut");
      function render() {
        out.innerHTML = "";
        input.value.split(/\s+/).forEach(function (w) {
          var g = word(w);
          if (!g) return;
          var el = document.createElement("div");
          el.className = "hiero-cartouche";
          el.textContent = g;
          out.appendChild(el);
        });
      }
      input.addEventListener("input", render);
      render();
      var nav = document.querySelector(".navbar");
      if (nav) {
        var a = document.createElement("a");
        a.href = "#hieroglyphs";
        a.className = "nav-link";
        a.textContent = "Hieroglyphs";
        nav.appendChild(a);
      }
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
    else build();
  } catch (e) {}
})();
(function () {
  try {
    var TYPES = [
      ["Egyptian, adult", 220],
      ["Egyptian, student / child / 60+", 110],
      ["Arab or foreign visitor, adult", 1830],
      ["Arab or foreign visitor, student / child", 920],
      ["Foreign resident of Egypt, adult", 920],
      ["Foreign resident of Egypt, student / child", 460]
    ];
    var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    function fmt(n) { return n.toLocaleString("en-US"); }
    function build() {
      if (document.getElementById("booking")) return;
      var sec = document.createElement("section");
      sec.className = "booking section-padding";
      sec.id = "booking";
      var opts = TYPES.map(function (t, i) {
        return '<option value="' + i + '">' + t[0] + " - EGP " + fmt(t[1]) + "</option>";
      }).join("");
      sec.innerHTML =
        '<div class="section-heading"><span class="section-eyebrow">PLAN YOUR TICKETS</span>' +
        '<h2>Book Your <span>Visit</span></h2>' +
        '<p>Choose a date, ticket type and number of visitors to see the price. Payment is done on the official ticketing site.</p></div>' +
        '<div class="booking-box">' +
        '<div class="booking-row"><label for="bkDate">Visit date</label><input type="date" id="bkDate"></div>' +
        '<div class="booking-row"><label for="bkType">Ticket type</label><select id="bkType">' + opts + '</select></div>' +
        '<div class="booking-row"><label for="bkQty">Number of visitors</label><input type="number" id="bkQty" min="1" max="20" value="1"></div>' +
        '<div class="booking-summary" id="bkSummary"></div>' +
        '<a class="btn btn-primary" id="bkGo" href="https://tickets.gem.eg/" target="_blank" rel="noopener noreferrer">Continue to official tickets <span>↗</span></a>' +
        '<p class="booking-note">This page only estimates the price. No payment is taken here and no ticket is reserved. Prices can change, so confirm them on the official site.</p></div>';
      var main = document.querySelector("main");
      var hiero = document.getElementById("hieroglyphs");
      if (main) main.insertBefore(sec, hiero && hiero.parentNode === main ? hiero : null);
      else {
        var footer = document.querySelector(".footer");
        if (footer && footer.parentNode) footer.parentNode.insertBefore(sec, footer);
        else return;
      }
      var d = document.getElementById("bkDate");
      var t = document.getElementById("bkType");
      var q = document.getElementById("bkQty");
      var s = document.getElementById("bkSummary");
      var now = new Date();
      var iso = now.getFullYear() + "-" + ("0" + (now.getMonth() + 1)).slice(-2) + "-" + ("0" + now.getDate()).slice(-2);
      d.min = iso;
      d.value = iso;
      function update() {
        var n = parseInt(q.value, 10);
        if (!n || n < 1) n = 1;
        if (n > 20) n = 20;
        var tp = TYPES[parseInt(t.value, 10)];
        var parts = (d.value || iso).split("-");
        var day = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10), 12).getDay();
        var late = day === 3 || day === 6;
        s.innerHTML =
          "<div><strong>Date:</strong> " + DAYS[day] + " " + d.value + "</div>" +
          "<div><strong>Galleries:</strong> 9:00 AM - " + (late ? "9:00 PM" : "6:00 PM") + " (last entry one hour before closing)</div>" +
          "<div><strong>Tickets:</strong> " + n + " x " + tp[0] + " at EGP " + fmt(tp[1]) + "</div>" +
          '<div class="booking-total">Estimated total: EGP ' + fmt(tp[1] * n) + "</div>";
      }
      d.addEventListener("input", update);
      t.addEventListener("change", update);
      q.addEventListener("input", update);
      update();
      var nav = document.querySelector(".navbar");
      if (nav) {
        var a = document.createElement("a");
        a.href = "#booking";
        a.className = "nav-link";
        a.textContent = "Tickets";
        var hl = nav.querySelector('a[href="#hieroglyphs"]');
        nav.insertBefore(a, hl || null);
      }
    }if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
    else build();
  } catch (e) {}
})();/* Accounts and saved bookings (Firebase) */
(function () {
  try {
    var fbp = null, user = null, pending = false, view = "auth", mode = "in";
    var el = {};

    var css = document.createElement("style");
    css.textContent =
      ".gem-acct-btn{background:transparent;border:1px solid var(--gold);color:var(--gold);padding:11px 16px;font-family:var(--font-body);font-size:12px;letter-spacing:1px;cursor:pointer;white-space:nowrap}" +
      ".gem-acct-btn:hover{background:var(--gold);color:#090909}" +
      ".gem-modal{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.75);padding:16px}" +
      ".gem-modal.open{display:flex}" +
      ".gem-card{position:relative;width:100%;max-width:420px;max-height:90vh;overflow:auto;background:#101212;border:1px solid var(--gold);padding:30px 26px;color:var(--text-primary);font-family:var(--font-body)}" +
      ".gem-card h3{font-family:var(--font-heading);font-weight:500;font-size:24px;margin:0 0 6px;color:var(--gold-light)}" +
      ".gem-card p{color:var(--text-secondary);font-size:13px;margin:0 0 16px}" +
      ".gem-x{position:absolute;top:10px;right:14px;background:none;border:0;color:var(--text-secondary);font-size:26px;cursor:pointer}" +
      ".gem-card input{width:100%;padding:13px 14px;margin-bottom:12px;background:#151716;border:1px solid var(--border);color:var(--text-primary);font-size:15px;font-family:var(--font-body);outline:none}" +
      ".gem-card input:focus{border-color:var(--gold)}" +
      ".gem-card .btn{width:100%;margin-bottom:10px;cursor:pointer}" +
      ".gem-link{background:none;border:0;color:var(--gold);cursor:pointer;font-size:13px;text-decoration:underline;padding:6px 0}" +
      ".gem-msg{min-height:18px;font-size:13px;margin:4px 0 10px;color:#e5c987}" +
      ".gem-msg.err{color:#ff8a80}" +
      ".gem-bk{border:1px solid var(--border);padding:12px 14px;margin-bottom:10px;font-size:13px;line-height:1.7}" +
      ".gem-bk b{color:var(--gold-light)}" +
      ".gem-bk button{background:none;border:0;color:#ff8a80;cursor:pointer;font-size:12px;padding:0;text-decoration:underline}" +
      "button.btn{font-family:var(--font-body);font-size:13px}" +
      "button.btn-secondary{background:transparent;border:1px solid rgba(255,255,255,.4);color:#fff}" +
      "button.btn-secondary:hover{border-color:var(--gold);color:var(--gold)}" +
      "@media(max-width:768px){.gem-acct-btn{padding:9px 11px;font-size:11px}}";
    document.head.appendChild(css);

    function cfgOk() {
      var c = window.GEM_FIREBASE;
      return !!(c && c.apiKey && c.projectId && c.appId);
    }
    function getFb() {
      if (fbp) return fbp;
      var BASE = window.GEM_FB_BASE || "https://www.gstatic.com/firebasejs/12.11.0/";
      fbp = Promise.all([
        import(BASE + "firebase-app.js"),
        import(BASE + "firebase-auth.js"),
        import(BASE + "firebase-firestore.js")
      ]).then(function (m) {
        var app = m[0].initializeApp(window.GEM_FIREBASE);
        var auth = m[1].getAuth(app);
        var db = m[2].getFirestore(app);
        m[1].onAuthStateChanged(auth, function (u) {
          user = u;
          el.btn.textContent = u ? "My account" : "Sign in";
          if (u) {
            if (pending) { pending = false; saveBooking(); }
            if (el.modal.classList.contains("open")) showAccount();} else if (el.modal.classList.contains("open") && view === "account") {
            showAuth("");
          }
        });
        return { app: app, auth: auth, db: db, A: m[1], F: m[2] };
      });
      return fbp;
    }
    function say(node, text, err) {
      node.textContent = text || "";
      node.className = "gem-msg" + (err ? " err" : "");
    }
    function niceError(e) {
      var c = (e && e.code) || "";
      if (c.indexOf("email-already-in-use") > -1) return "This email already has an account. Try signing in.";
      if (c.indexOf("invalid-email") > -1) return "That email doesn't look right.";
      if (c.indexOf("weak-password") > -1) return "Password must be at least 6 characters.";
      if (c.indexOf("invalid-credential") > -1 || c.indexOf("wrong-password") > -1 || c.indexOf("user-not-found") > -1) return "Wrong email or password.";
      if (c.indexOf("popup-closed") > -1 || c.indexOf("cancelled-popup") > -1) return "Sign-in window was closed.";
      if (c.indexOf("unauthorized-domain") > -1) return "This website address is not allowed yet in Firebase (Authorized domains).";
      if (c.indexOf("operation-not-allowed") > -1) return "This sign-in method is not turned on in Firebase yet.";
      if (c.indexOf("permission-denied") > -1) return "Firestore rules are not set yet.";
      if (c.indexOf("network") > -1) return "No internet connection.";
      return "Something went wrong. " + (c || (e && e.message) || "");
    }
    function openModal() { el.modal.classList.add("open"); }
    function closeModal() { el.modal.classList.remove("open"); }

    function showAuth(note) {
      view = "auth";
      var inn = mode === "in";
      el.card.innerHTML =
        '<button class="gem-x" type="button" aria-label="Close">&times;</button>' +
        "<h3>" + (inn ? "Sign in" : "Create account") + "</h3>" +
        "<p>" + (inn ? "Sign in to save and see your bookings." : "Create a free account to save your bookings.") + "</p>" +
        '<input id="gemEmail" type="email" placeholder="Email" autocomplete="email">' +
        '<input id="gemPass" type="password" placeholder="Password (6+ characters)" autocomplete="' + (inn ? "current-password" : "new-password") + '">' +
        '<div class="gem-msg" id="gemMsg"></div>' +
        '<button class="btn btn-primary" id="gemGo" type="button">' + (inn ? "Sign in" : "Create account") + "</button>" +
        '<button class="btn btn-secondary" id="gemGoogle" type="button">Continue with Google</button>' +
        '<button class="gem-link" id="gemSwitch" type="button">' + (inn ? "No account? Create one" : "Have an account? Sign in") + "</button>";
      var msg = el.card.querySelector("#gemMsg");
      if (note) say(msg, note, false);
      el.card.querySelector(".gem-x").onclick = closeModal;
      el.card.querySelector("#gemSwitch").onclick = function () { mode = inn ? "up" : "in"; showAuth(""); };
      el.card.querySelector("#gemGo").onclick = function () {
        var email = el.card.querySelector("#gemEmail").value.trim();
        var pass = el.card.querySelector("#gemPass").value;
        if (!email || !pass) { say(msg, "Enter your email and password.", true); return; }
        say(msg, "Please wait...", false);
        getFb().then(function (f) {return inn ? f.A.signInWithEmailAndPassword(f.auth, email, pass) : f.A.createUserWithEmailAndPassword(f.auth, email, pass);
        }).catch(function (e) { say(msg, niceError(e), true); });
      };
      el.card.querySelector("#gemGoogle").onclick = function () {
        say(msg, "Please wait...", false);
        getFb().then(function (f) {
          return f.A.signInWithPopup(f.auth, new f.A.GoogleAuthProvider());
        }).catch(function (e) { say(msg, niceError(e), true); });
      };
    }

    function showAccount() {
      view = "account";
      el.card.innerHTML =
        '<button class="gem-x" type="button" aria-label="Close">&times;</button>' +
        "<h3>My account</h3><p></p>" +
        '<div class="gem-msg" id="gemMsg"></div>' +
        '<div id="gemList"></div>' +
        '<button class="btn btn-secondary" id="gemOut" type="button">Sign out</button>';
      el.card.querySelector("p").textContent = user ? user.email || user.displayName || "Signed in" : "";
      el.card.querySelector(".gem-x").onclick = closeModal;
      el.card.querySelector("#gemOut").onclick = function () {
        getFb().then(function (f) { return f.A.signOut(f.auth); });
      };
      loadBookings();
    }

    function loadBookings() {
      var msg = el.card.querySelector("#gemMsg");
      var list = el.card.querySelector("#gemList");
      say(msg, "Loading your bookings...", false);
      getFb().then(function (f) {
        var q = f.F.query(f.F.collection(f.db, "bookings"), f.F.where("uid", "==", user.uid));
        return f.F.getDocs(q).then(function (snap) {
          var rows = [];
          snap.forEach(function (d) { var x = d.data(); x._id = d.id; rows.push(x); });
          rows.sort(function (a, b) { return (b.createdMs || 0) - (a.createdMs || 0); });
          list.innerHTML = "";
          say(msg, rows.length ? "Your saved bookings (" + rows.length + "):" : "No saved bookings yet. Save one from the booking page.", false);
          rows.forEach(function (x) {
            var box = document.createElement("div");
            box.className = "gem-bk";
            var t = document.createElement("div");
            t.innerHTML = "<b></b><br><span></span><br><span></span>";
            t.querySelector("b").textContent = x.date + " (" + x.dayName + ")";
            var sp = t.querySelectorAll("span");
            sp[0].textContent = x.quantity + " x " + x.ticketType;
            sp[1].textContent = "Estimated total: EGP " + Number(x.total).toLocaleString("en-US");
            box.appendChild(t);
            var del = document.createElement("button");
            del.type = "button";
            del.textContent = "Remove";
            del.onclick = function () {
              f.F.deleteDoc(f.F.doc(f.db, "bookings", x._id)).then(loadBookings).catch(function (e) { say(msg, niceError(e), true); });
            };
            box.appendChild(del);
            list.appendChild(box);
          });
        });
      }).catch(function (e) { say(msg, niceError(e), true); });
    }

    function saveBooking() {
      var note = document.getElementById("gemSaveMsg");
      var d = document.getElementById("bkDate"), t = document.getElementById("bkType"), q = document.getElementById("bkQty");
      if (!d || !t || !q) return;
      if (!cfgOk()) { say(note, "Accounts are not set up yet.", true); return; }if (!user) { pending = true; mode = "in"; showAuth("Sign in to save your booking."); openModal(); return; }
      var opt = t.options[t.selectedIndex].text;
      var m = opt.match(/^(.*) - EGP ([\d,]+)$/);
      var price = m ? parseInt(m[2].replace(/,/g, ""), 10) : 0;
      var n = Math.max(1, Math.min(20, parseInt(q.value, 10) || 1));
      var p = (d.value || "").split("-");
      var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      var dn = p.length === 3 ? days[new Date(+p[0], +p[1] - 1, +p[2], 12).getDay()] : "";
      say(note, "Saving...", false);
      getFb().then(function (f) {
        return f.F.addDoc(f.F.collection(f.db, "bookings"), {
          uid: user.uid,
          date: d.value,
          dayName: dn,
          ticketType: m ? m[1] : opt,
          quantity: n,
          total: price * n,
          createdMs: Date.now()
        });
      }).then(function () {
        say(note, "Saved to your account. See it under My account.", false);
      }).catch(function (e) { say(note, niceError(e), true); });
    }

    function build() {
      if (document.getElementById("gemModal")) return;
      el.modal = document.createElement("div");
      el.modal.className = "gem-modal";
      el.modal.id = "gemModal";
      el.card = document.createElement("div");
      el.card.className = "gem-card";
      el.modal.appendChild(el.card);
      el.modal.addEventListener("click", function (e) { if (e.target === el.modal) closeModal(); });
      document.body.appendChild(el.modal);

      el.btn = document.createElement("button");
      el.btn.type = "button";
      el.btn.className = "gem-acct-btn";
      el.btn.id = "gemAcct";
      el.btn.textContent = "Sign in";
      var ha = document.querySelector(".header-actions");
      var mt = document.querySelector(".menu-toggle");
      if (ha) ha.insertBefore(el.btn, mt || null);
      el.btn.onclick = function () {
        if (!cfgOk()) { mode = "in"; showAuth(""); el.card.querySelector("#gemMsg").className = "gem-msg err"; el.card.querySelector("#gemMsg").textContent = "Accounts are not set up yet."; openModal(); return; }
        if (user) showAccount(); else { mode = "in"; showAuth(""); }
        openModal();
        getFb();
      };

      var go = document.getElementById("bkGo");
      if (go && go.parentNode) {
        var sv = document.createElement("button");
        sv.type = "button";
        sv.className = "btn btn-secondary";
        sv.id = "gemSave";
        sv.style.marginBottom = "12px";
        sv.textContent = "Save this booking to my account";
        sv.onclick = saveBooking;
        var nm = document.createElement("div");
        nm.id = "gemSaveMsg";
        nm.className = "gem-msg";
        nm.style.textAlign = "center";
        go.parentNode.insertBefore(sv, go);
        go.parentNode.insertBefore(nm, go);
      }
      if (cfgOk()) getFb();
    }

    function start() {
      if (window.GEM_FIREBASE) return build();
      var s = document.createElement("script");
      s.src = "firebase-config.js?v=" + Date.now();
      s.onload = build;
      s.onerror = build;
      document.head.appendChild(s);
    }
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start);
  } catch (e) {}
})();/* ===== Light / Dark theme toggle ===== */
(function () {
  try {
    var KEY = "gemTheme";
    var css = document.createElement("style");
    css.textContent =
      "html[data-theme='light']{--bg-primary:#faf6ec;--bg-secondary:#f1eadb;--bg-card:#ffffff;--gold:#9a7424;--gold-light:#7a5a14;--text-primary:#1c1a15;--text-secondary:#5d5849;--border:rgba(154,116,36,.35)}" +
      "html[data-theme='light'] body{background:#faf6ec;color:#1c1a15}" +
      "html[data-theme='light'] .header,html[data-theme='light'] .header.scrolled{background:rgba(250,246,236,.95)}" +
      "html[data-theme='light'] .navbar{background:#faf6ec}" +
      "html[data-theme='light'] .about,html[data-theme='light'] .exhibitions,html[data-theme='light'] .explore,html[data-theme='light'] .visit,html[data-theme='light'] .hiero,html[data-theme='light'] .booking,html[data-theme='light'] section{background-color:#faf6ec}" +
      "html[data-theme='light'] .hiero,html[data-theme='light'] .booking,html[data-theme='light'] .visit{background:#f1eadb}" +
      "html[data-theme='light'] footer,html[data-theme='light'] .footer{background:#e9e0cc;color:#1c1a15}" +
      "html[data-theme='light'] .booking-row input,html[data-theme='light'] .booking-row select{background:#fff;color:#1c1a15;color-scheme:light}" +
      "html[data-theme='light'] .booking-summary{background:rgba(154,116,36,.1)}" +
      "html[data-theme='light'] .gem-card{background:#fffdf7}" +
      "html[data-theme='light'] .gem-card input{background:#fff}" +
      "html[data-theme='light'] .gem-msg{color:#7a5a14}" +
      "html[data-theme='light'] .gem-msg.err,html[data-theme='light'] .gem-bk button{color:#c62828}" +
      "html[data-theme='light'] button.btn-secondary,html[data-theme='light'] .btn-secondary{color:#1c1a15;border-color:rgba(28,26,21,.5)}" +
      "html[data-theme='light'] .btn-primary,html[data-theme='light'] .gem-acct-btn:hover{color:#fff}" +
      "html[data-theme='light'] .hero,html[data-theme='light'] .hero *{color:#f5f1e8}" +
      "html[data-theme='light'] .hero .btn-secondary{color:#fff;border-color:rgba(255,255,255,.6)}" +
      "html[data-theme='light'] .hero .btn-primary{color:#090909}" +
      "html[data-theme='light'] .menu-toggle span{background:#1c1a15}" +
      "#gemThemeBtn{background:transparent;border:1px solid var(--gold);color:var(--gold);width:38px;height:38px;font-size:17px;line-height:1;cursor:pointer;margin-inline-end:8px;flex-shrink:0}" +
      "#gemThemeBtn:hover{background:var(--gold);color:#fff}";
    document.head.appendChild(css);

    function get() {
      try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }
    function apply(t) {
      document.documentElement.setAttribute("data-theme", t);
      var b = document.getElementById("gemThemeBtn");
      if (b) {
        b.textContent = t === "light" ? "\u263E" : "\u2600";
        b.setAttribute("aria-label", t === "light" ? "Switch to dark mode" : "Switch to light mode");
      }
    }
    var saved = get();
    var cur = saved === "light" || saved === "dark" ? saved : "dark";
    apply(cur);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "gemThemeBtn";
    var lang = document.getElementById("languageBtn");
    var host = lang && lang.parentNode ? lang.parentNode : document.querySelector(".header-actions");
    if (host) host.insertBefore(btn, lang || host.firstChild);
    apply(cur);
    btn.onclick = function () {
      cur = cur === "light" ? "dark" : "light";
      try { localStorage.setItem(KEY, cur); } catch (e) {}
      apply(cur);
    };
  } catch (e) {}
})();
/* ===== Arabic / English switch ===== */
(function () {
  try {
    var KEY = "gemLang";
    var D = {
      "Home": "الرئيسية", "About": "نبذة", "Exhibitions": "المعارض", "Explore": "استكشاف", "Visit": "الزيارة",
      "Tickets": "التذاكر", "Hieroglyphs": "الهيروغليفية", "Collections": "المجموعات",
      "Plan Your Visit": "خطط لزيارتك", "Sign in": "تسجيل الدخول", "My account": "حسابي",
      "A JOURNEY THROUGH ETERNITY": "رحلة عبر الخلود",
      "Discover The": "اكتشف", "Grand Egyptian": "المتحف المصري",
      "Where thousands of years of history meet the wonders of the future. Discover the treasures of ancient Egyptian civilization.": "حيث تلتقي آلاف السنين من التاريخ بعجائب المستقبل. اكتشف كنوز الحضارة المصرية القديمة.",
      "Explore The Museum": "استكشف المتحف", "Discover Our Story": "اكتشف قصتنا",
      "GIZA, EGYPT": "الجيزة، مصر", "SCROLL TO DISCOVER": "مرّر للاستكشاف", "EST. FOR ETERNITY": "مؤسَّس للخلود",
      "BEYOND HISTORY": "ما بعد التاريخ", "A Legacy That": "إرث", "Lives Forever": "يعيش للأبد",
      "More than a museum. A gateway to the extraordinary civilization of ancient Egypt.": "أكثر من مجرد متحف. بوابة إلى حضارة مصر القديمة الاستثنائية.",
      "EGYPTIAN HERITAGE": "التراث المصري", "OUR STORY": "قصتنا",
      "Preserving The Past, Inspiring The Future.": "نحافظ على الماضي ونُلهم المستقبل.",
      "The Grand Egyptian Museum is a cultural destination dedicated to celebrating Egypt's extraordinary heritage and sharing its timeless treasures with the world.": "المتحف المصري الكبير وجهة ثقافية تحتفي بتراث مصر الاستثنائي وتشارك كنوزه الخالدة مع العالم.",
      "Experience the stories, art, and achievements of one of history's greatest civilizations.": "عِش قصص وفنون وإنجازات واحدة من أعظم حضارات التاريخ.",
      "Discover More": "اكتشف المزيد", "→": "←", "↗": "↖",
      "EXPLORE OUR COLLECTIONS": "استكشف مجموعاتنا",
      "Explore extraordinary stories from ancient Egyptian civilization.": "استكشف قصصًا استثنائية من الحضارة المصرية القديمة.",
      "ROYAL HERITAGE": "التراث الملكي", "ANCIENT CIVILIZATION": "الحضارة القديمة", "ROYAL COLLECTION": "المجموعة الملكية",
      "Tutankhamun": "توت عنخ آمون", "Ancient Egypt": "مصر القديمة", "Royal Treasures": "الكنوز الملكية",
      "Discover the treasures and fascinating story of the young pharaoh.": "اكتشف كنوز الفرعون الشاب وقصته المذهلة.",
      "Journey through the art, culture, and achievements of ancient Egypt.": "رحلة عبر فنون مصر القديمة وثقافتها وإنجازاتها.","Discover remarkable objects connected to Egypt's royal history.": "اكتشف قطعًا رائعة مرتبطة بتاريخ مصر الملكي.",
      "Explore Collection →": "استكشف المجموعة ←", "Explore Collection": "استكشف المجموعة",
      "Explore The": "استكشف", "A WORLD OF DISCOVERY": "عالم من الاكتشاف",
      "Every corner holds a story waiting to be discovered.": "في كل ركن قصة تنتظر من يكتشفها.",
      "Grand Staircase": "الدرج الكبير", "Ancient Artifacts": "الآثار القديمة", "Royal Collections": "المجموعات الملكية", "Khufu's Solar Boat": "مركب خوفو الشمسية",
      "A remarkable architectural experience.": "تجربة معمارية مذهلة.",
      "Discover objects from thousands of years ago.": "اكتشف قطعًا عمرها آلاف السنين.",
      "Explore the legacy of ancient Egyptian royalty.": "استكشف إرث ملوك مصر القدماء.",
      "Discover an extraordinary piece of ancient history.": "اكتشف قطعة استثنائية من التاريخ القديم.",
      "All 5,398 objects found in Tutankhamun's tomb are shown together for the first time since Howard Carter discovered it in 1922. They fill two dedicated galleries.": "تُعرض معًا لأول مرة جميع القطع الـ 5,398 التي وُجدت في مقبرة توت عنخ آمون منذ اكتشفها هوارد كارتر عام 1922. وتشغل قاعتين مخصصتين.",
      "The main galleries cover Egyptian history from about 7000 BCE to 394 CE. The GEM is the world's largest museum dedicated to a single civilisation.": "تغطي القاعات الرئيسية تاريخ مصر من نحو 7000 ق.م حتى 394 م. والمتحف المصري الكبير هو أكبر متحف في العالم مخصص لحضارة واحدة.",
      "Four nested gilded shrines once surrounded Tutankhamun's sarcophagus. He was buried in three coffins, and the innermost one is solid gold.": "أربعة مقاصير مذهّبة متداخلة كانت تحيط بتابوت توت عنخ آمون. ودُفن في ثلاثة توابيت، أعمقها من الذهب الخالص.",
      "The staircase rises through six levels and covers more than 6,000 square metres. At the top, a window frames the Pyramids of Giza.": "يرتفع الدرج عبر ستة مستويات ويمتد على أكثر من 6,000 متر مربع. وفي أعلاه نافذة تطل على أهرامات الجيزة.",
      "Around 50,000 artefacts are on display. A 3,200-year-old statue of Ramesses II, weighing about 83 tonnes, welcomes visitors.": "يُعرض نحو 50,000 قطعة أثرية. ويستقبل الزوار تمثال لرمسيس الثاني عمره 3,200 عام ووزنه نحو 83 طنًا.","This page only estimates the price. No payment is taken here and no ticket is reserved. Prices can change, so confirm them on the official site.": "هذه الصفحة تقدّر السعر فقط. لا يتم الدفع هنا ولا يتم حجز أي تذكرة. قد تتغير الأسعار، لذا يُرجى التأكد منها على الموقع الرسمي.",
      "Save this booking to my account": "احفظ هذا الحجز في حسابي",
      "Saved to your account. See it under My account.": "تم الحفظ في حسابك. شاهده في «حسابي».",
      "Saving...": "جارٍ الحفظ...",
      "TRY IT YOURSELF": "جرّب بنفسك", "Write Your Name In": "اكتب اسمك", "Type your name in English or Arabic and see it inside a royal cartouche.": "اكتب اسمك بالعربية أو الإنجليزية وشاهده داخل خرطوش ملكي.",
      "This is a sound-based approximation using the one-letter hieroglyph signs. It is not the exact ancient spelling, since ancient Egyptian had no signs for most vowels.": "هذه كتابة تقريبية حسب النطق باستخدام علامات الحروف المفردة. وليست الهجاء القديم الدقيق، لأن المصرية القديمة لم تكن فيها علامات لمعظم أحرف العلة.",
      "EXPLORE": "استكشف", "OFFICIAL LINKS": "روابط رسمية", "Official Museum Website": "الموقع الرسمي للمتحف", "Visit & Tickets": "الزيارة والتذاكر",
      "Connecting the world with the wonders of ancient Egyptian civilization.": "نربط العالم بعجائب الحضارة المصرية القديمة.",
      "Designed with respect for Egyptian heritage.": "صُمم باحترام للتراث المصري.",
      "Create account": "إنشاء حساب", "Sign in to save and see your bookings.": "سجّل الدخول لتحفظ حجوزاتك وتشاهدها.",
      "Create a free account to save your bookings.": "أنشئ حسابًا مجانيًا لحفظ حجوزاتك.",
      "Continue with Google": "المتابعة باستخدام جوجل", "No account? Create one": "ليس لديك حساب؟ أنشئ حسابًا", "Have an account? Sign in": "لديك حساب؟ سجّل الدخول",
      "Enter your email and password.": "أدخل بريدك الإلكتروني وكلمة المرور.", "Please wait...": "من فضلك انتظر...",
      "Sign out": "تسجيل الخروج", "Signed in": "تم تسجيل الدخول", "Loading your bookings...": "جارٍ تحميل حجوزاتك...",
      "No saved bookings yet. Save one from the booking page.": "لا توجد حجوزات محفوظة بعد. احفظ حجزًا من صفحة الحجز.",
      "Remove": "حذف", "Accounts are not set up yet.": "الحسابات لم تُفعّل بعد.", "Sign in to save your booking.": "سجّل الدخول لحفظ حجزك.",
      "This email already has an account. Try signing in.": "هذا البريد لديه حساب بالفعل. جرّب تسجيل الدخول.",
      "That email doesn't look right.": "البريد الإلكتروني غير صحيح.","Password must be at least 6 characters.": "يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.",
      "Wrong email or password.": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      "Sign-in window was closed.": "تم إغلاق نافذة تسجيل الدخول.",
      "This website address is not allowed yet in Firebase (Authorized domains).": "عنوان هذا الموقع غير مسموح به بعد في Firebase (Authorized domains).",
      "This sign-in method is not turned on in Firebase yet.": "طريقة تسجيل الدخول هذه غير مفعّلة بعد في Firebase.",
      "Firestore rules are not set yet.": "قواعد Firestore لم تُضبط بعد.", "No internet connection.": "لا يوجد اتصال بالإنترنت.",
      "Email": "البريد الإلكتروني", "Password (6+ characters)": "كلمة المرور (6 أحرف أو أكثر)",
      "Back to top": "العودة للأعلى"
    };
    var TT = {
      "Egyptian, adult": "مصري، بالغ", "Egyptian, student / child / 60+": "مصري، طالب / طفل / فوق 60 سنة",
      "Arab or foreign visitor, adult": "زائر عربي أو أجنبي، بالغ", "Arab or foreign visitor, student / child": "زائر عربي أو أجنبي، طالب / طفل",
      "Foreign resident of Egypt, adult": "أجنبي مقيم في مصر، بالغ", "Foreign resident of Egypt, student / child": "أجنبي مقيم في مصر، طالب / طفل"
    };
    var DAY = { Sunday: "الأحد", Monday: "الإثنين", Tuesday: "الثلاثاء", Wednesday: "الأربعاء", Thursday: "الخميس", Friday: "الجمعة", Saturday: "السبت" };
    function tt(x) { return TT[x] || x; }
    function core(s) { return s.replace(new RegExp(String.fromCharCode(8217), "g"), "'").replace(/\s+/g, " ").trim(); }
    function tr(s, node) {
      var m, lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], c = core(s);
      if (!c) return s;
      var out = null;
      if (c === "Museum") {
        out = node && node.parentNode && node.parentNode.closest && node.parentNode.closest("h1") ? "الكبير" : "المتحف";
      } else if (c === "Visit") {
        out = node && node.parentNode && node.parentNode.closest && node.parentNode.closest("h2") ? "زيارتك" : "الزيارة";
      } else if (c === "Hieroglyphs") {
        out = node && node.parentNode && node.parentNode.closest && node.parentNode.closest("h2") ? "بالهيروغليفية" : "الهيروغليفية";
      } else if (c === "Exhibitions") {
        out = "المعارض";
      } else if (D.hasOwnProperty(c)) {
        out = D[c];
      } else if ((m = c.match(/^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday) (\d{4}-\d{2}-\d{2})$/))) {
        out = DAY[m[1]] + " " + String.fromCharCode(8206) + m[2] + String.fromCharCode(8206);
      } else if ((m = c.match(/^(\d{4}-\d{2}-\d{2}) \((Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday)\)$/))) {
        out = String.fromCharCode(8206) + m[1] + String.fromCharCode(8206) + " (" + DAY[m[2]] + ")";
      } else if ((m = c.match(/^(\d+) x (.+) at EGP ([\d,]+)$/))) {out = m[1] + " × " + tt(m[2]) + " بسعر " + m[3] + " جنيه";
      } else if ((m = c.match(/^(\d+) x (.+)$/))) {
        out = m[1] + " × " + tt(m[2]);
      } else if ((m = c.match(/^Estimated total: EGP ([\d,]+)$/))) {
        out = "الإجمالي التقريبي: " + m[1] + " جنيه";
      } else if ((m = c.match(/^(.+) - EGP ([\d,]+)$/)) && TT[m[1]]) {
        out = TT[m[1]] + " - " + m[2] + " جنيه";
      } else if ((m = c.match(/^9:00 AM - (6:00 PM|9:00 PM) \(last entry one hour before closing\)$/))) {
        out = "9:00 ص - " + (m[1] === "6:00 PM" ? "6:00" : "9:00") + " م (آخر دخول قبل الإغلاق بساعة)";
      } else if ((m = c.match(/^Your saved bookings \((\d+)\):$/))) {
        out = "حجوزاتك المحفوظة (" + m[1] + "):";
      } else if ((m = c.match(/^\xa9 (\d{4}) Grand Egyptian Museum Experience\.$/))) {
        out = String.fromCharCode(169) + " " + m[1] + " تجربة المتحف المصري الكبير.";
      } else if ((m = c.match(/^Something went wrong\. ?(.*)$/))) {
        out = "حدث خطأ ما. " + m[1];
      }
      return out === null ? s : lead + out + trail;
    }

    var lang = "en";
    try { lang = localStorage.getItem(KEY) === "ar" ? "ar" : "en"; } catch (e) {}

    var css = document.createElement("style");
    css.textContent =
      "#gemLangBtn{background:transparent;border:1px solid var(--gold);color:var(--gold);min-width:38px;height:38px;padding:0 8px;font-size:14px;font-weight:700;line-height:1;cursor:pointer;margin-inline-end:6px;flex-shrink:0;font-family:'Cairo',var(--font-body),sans-serif}" +
      "#gemLangBtn:hover{background:var(--gold);color:#fff}" +
      "#languageBtn{display:none!important}" +
      "@media(max-width:480px){#gemLangBtn,#gemThemeBtn{min-width:34px;height:34px;width:auto;margin-inline-end:4px}.header-actions{gap:6px}}" +
      "html[dir='rtl'] body *:not(.hiero-cartouche):not(.hiero-out):not(.logo-symbol):not(.detail-icon){letter-spacing:0!important;text-transform:none!important}" +
      "html[dir='rtl'] body,html[dir='rtl'] h1,html[dir='rtl'] h2,html[dir='rtl'] h3,html[dir='rtl'] h4,html[dir='rtl'] p,html[dir='rtl'] a:not(.logo),html[dir='rtl'] button,html[dir='rtl'] input,html[dir='rtl'] select,html[dir='rtl'] label,html[dir='rtl'] span:not(.logo-symbol):not(.detail-icon),html[dir='rtl'] div:not(.hiero-cartouche):not(.hiero-out){font-family:'Cairo','Tajawal',sans-serif}" +
      "html[dir='rtl'] .logo,html[dir='rtl'] .logo *{font-family:var(--font-heading),serif;direction:ltr;text-align:left}" +
      "html[dir='rtl'] .gem-x{right:auto;left:14px}" +
      "html[dir='rtl'] .hiero-out{direction:rtl}";
    document.head.appendChild(css);
    var fl = document.createElement("link");
    fl.rel = "stylesheet";
    fl.href = "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap";
    document.head.appendChild(fl);

    var map = new WeakMap();
    var origTitle = document.title;
    var busy = false, queued = false;

    function skip(n) {
      var p = n.parentNode;
      if (!p || !p.closest) return true;
      var t = p.nodeName;
      if (t === "SCRIPT" || t === "STYLE" || t === "TEXTAREA") return true;
      return !!p.closest(".logo,.hiero-out,#gemThemeBtn,#gemLangBtn");
    }function fixOptions() {
      document.querySelectorAll("#bkType option").forEach(function (o) {
        if (o.__gemFix) return;
        var en = o.textContent;
        o.__gemFix = true;
        try { Object.defineProperty(o, "text", { get: function () { return en; }, configurable: true }); } catch (e) {}
      });
    }
    function pass() {
      busy = true;
      try {
        fixOptions();
        var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, list = [];
        while ((n = w.nextNode())) list.push(n);
        list.forEach(function (n) {
          if (skip(n)) return;
          var r = map.get(n);
          if (!r) { r = { en: n.data, last: n.data }; map.set(n, r); }
          else if (n.data !== r.last) { r.en = n.data; r.last = n.data; }
          var target = lang === "ar" ? tr(r.en, n) : r.en;
          if (target !== n.data) n.data = target;
          r.last = n.data;
        });
        document.querySelectorAll("input[placeholder]").forEach(function (i) {
          if (i.id === "hieroInput") return;
          if (i.__gemPh === undefined || (i.getAttribute("placeholder") !== i.__gemPhLast)) {
            i.__gemPh = i.getAttribute("placeholder");
          }
          var v = lang === "ar" && D.hasOwnProperty(i.__gemPh) ? D[i.__gemPh] : i.__gemPh;
          if (i.getAttribute("placeholder") !== v) i.setAttribute("placeholder", v);
          i.__gemPhLast = v;
        });
        document.title = lang === "ar" ? "المتحف المصري الكبير" : origTitle;
        var bt = document.querySelector(".back-to-top");
        if (bt) bt.setAttribute("aria-label", lang === "ar" ? D["Back to top"] : "Back to top");
      } catch (e) {}
      if (obs) obs.takeRecords();
      busy = false;
    }
    function setLang(l) {
      lang = l;
      try { localStorage.setItem(KEY, l); } catch (e) {}
      var h = document.documentElement;
      h.setAttribute("lang", l);
      h.setAttribute("dir", l === "ar" ? "rtl" : "ltr");
      var b = document.getElementById("gemLangBtn");
      if (b) {
        b.textContent = l === "ar" ? "EN" : String.fromCharCode(1593);
        b.setAttribute("aria-label", l === "ar" ? "Switch to English" : "التبديل إلى العربية");
      }
      pass();
    }
    var obs = null;
    function schedule() {
      if (busy || queued) return;
      queued = true;
      setTimeout(function () { queued = false; pass(); }, 30);
    }
    obs = new MutationObserver(schedule);
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });

    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "gemLangBtn";
    var theme = document.getElementById("gemThemeBtn");
    var old = document.getElementById("languageBtn");
    var host = theme ? theme.parentNode : (old ? old.parentNode : document.querySelector(".header-actions"));
    if (host) host.insertBefore(btn, theme || old || host.firstChild);
    btn.onclick = function () { setLang(lang === "ar" ? "en" : "ar"); };
    setLang(lang);
    window.addEventListener("load", function () { setTimeout(pass, 300); });
  } catch (e) {}
})();/* Arabic fix */
(function(){try{var o=Object.prototype.hasOwnProperty,X={
"The staircase displays royal statues such as a red granite colossus of King Seti I and a statue of Queen Hatshepsut. Its themes include Royal Image and Kings and Gods.": "يعرض الدرج تماثيل ملكية، منها تمثال ضخم من الجرانيت الأحمر للملك سيتي الأول وتمثال للملكة حتشبسوت. ومن موضوعاته: الصورة الملكية، والملوك والآلهة.",
"King Khufu's boat is over 42 metres long and about 4,500 years old. It is the oldest and largest wooden artefact found in Egypt.": "يزيد طول مركب الملك خوفو على 42 مترًا ويبلغ عمره نحو 4,500 عام. وهو أقدم وأكبر قطعة خشبية أثرية عُثر عليها في مصر.",
"YOUR JOURNEY STARTS HERE": "رحلتك تبدأ هنا", "Experience The": "عِش", "Wonder Of Egypt": "عجائب مصر",
"Plan your visit and discover the extraordinary treasures of ancient Egyptian civilization.": "خطط لزيارتك واكتشف كنوز الحضارة المصرية القديمة الاستثنائية.",
"LOCATION": "الموقع", "El Remayah Square, Cairo-Alexandria Desert Road, Giza, Egypt": "ميدان الرماية، طريق القاهرة الإسكندرية الصحراوي، الجيزة، مصر",
"Open in Google Maps": "افتح في خرائط جوجل", "OPENING HOURS": "مواعيد العمل",
"Wed and Sat: galleries 9:00 AM - 9:00 PM": "الأربعاء والسبت: المعارض من 9:00 ص إلى 9:00 م",
"Other days: galleries 9:00 AM - 6:00 PM": "باقي الأيام: المعارض من 9:00 ص إلى 6:00 م",
"Last entry one hour before galleries close.": "آخر دخول قبل إغلاق المعارض بساعة.",
"TICKETS (from 1 Nov 2026)": "التذاكر (من 1 نوفمبر 2026)",
"Egyptians: adult EGP 220, student / child / 60+ EGP 110": "المصريون: بالغ 220 جنيهًا، طالب / طفل / فوق 60 سنة 110 جنيهات",
"Arab and foreign visitors: adult EGP 1,830, student / child EGP 920": "الزوار العرب والأجانب: بالغ 1,830 جنيهًا، طالب / طفل 920 جنيهًا",
"Foreign residents of Egypt: adult EGP 920, student / child EGP 460": "الأجانب المقيمون في مصر: بالغ 920 جنيهًا، طالب / طفل 460 جنيهًا",
"Prices can change. Confirm on the official site.": "قد تتغير الأسعار. يُرجى التأكد من الموقع الرسمي.",
"PLAN YOUR TICKETS": "خطط لتذاكرك", "Book Your": "احجز", "Visit date": "تاريخ الزيارة", "Ticket type": "نوع التذكرة", "Number of visitors": "عدد الزائرين",
"Choose a date, ticket type and number of visitors to see the price. Payment is done on the official ticketing site.": "اختر التاريخ ونوع التذكرة وعدد الزائرين لمعرفة السعر. الدفع يتم على موقع التذاكر الرسمي.",
"Date:": "التاريخ:", "Galleries:": "المعارض:", "Tickets:": "التذاكر:",
"Continue to official tickets": "المتابعة إلى التذاكر الرسمية",
};
Object.defineProperty(Object.prototype,"hasOwnProperty",{configurable:true,writable:true,enumerable:false,value:function(k){
if(o.call(this,"Back to top")&&!o.call(this,"LOCATION")){for(var e in X)this[e]=X[e];Object.defineProperty(Object.prototype,"hasOwnProperty",{configurable:true,writable:true,enumerable:false,value:o});}
return o.call(this,k);}});
setTimeout(function(){var c=document.createComment("");document.body.appendChild(c);document.body.removeChild(c);},400);
}catch(e){}})();/* Hide official-site buttons */
(function(){try{var s=document.createElement("style");s.textContent="#bkGo,a.btn[href*='visit-gem.com'],a.btn[href*='tickets.gem.eg']{display:none!important}";document.head.appendChild(s);}catch(e){}})();/* Intro video */
(function(){try{
if(sessionStorage.getItem("gemIntro"))return;
var ar=localStorage.getItem("gemLang")==="ar",lt=document.documentElement.getAttribute("data-theme")==="light";
var bg=lt?"#faf6ec":"#080909",fg=lt?"#1c1a15":"#f5f1e8",gd=lt?"#9a7424":"#c5a15a";
var s=document.createElement("style");
s.textContent="#gI{position:fixed;inset:0;z-index:99999;background:"+bg+";display:flex;align-items:center;justify-content:center;flex-direction:column}#gI video{max-width:100%;max-height:100%;object-fit:contain;display:none}#gI button{font:600 16px sans-serif;cursor:pointer;border-radius:30px;padding:12px 26px;border:1px solid "+gd+"}#gP{background:"+gd+";color:#fff;font-size:18px!important}#gS{position:absolute;top:14px;right:14px;background:rgba(0,0,0,.55);color:#fff;border-color:#fff!important}";
document.head.appendChild(s);
var d=document.createElement("div");d.id="gI";
d.innerHTML='<button id="gP"></button><video playsinline preload="auto" src="intro.mp4"></video><button id="gS"></button>';
document.body.appendChild(d);
var v=d.querySelector("video"),p=document.getElementById("gP"),k=document.getElementById("gS");
p.textContent=ar?String.fromCharCode(1588,1594,1617,1604,32,1575,1604,1573,1606,1578,1585,1608):"Play intro";
k.textContent=ar?String.fromCharCode(1578,1582,1591,1610):"Skip";
if(ar)d.dir="rtl";
function c(){try{sessionStorage.setItem("gemIntro","1")}catch(e){}v.pause();d.remove()}
k.onclick=c;v.onended=c;v.onerror=c;
p.onclick=function(){p.style.display="none";v.style.display="block";v.play().catch(c)};
}catch(e){}})();