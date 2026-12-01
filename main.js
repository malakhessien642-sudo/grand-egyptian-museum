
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