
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
})();