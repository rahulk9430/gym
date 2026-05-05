/* ============================================================
   POWERFIT GYM — JavaScript (Pure, No Frameworks)
   ============================================================ */

"use strict";

/* ===========================
   LOADER
=========================== */
(function initLoader() {
  const loader = document.getElementById("loader");
  document.body.style.overflow = "hidden";

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
      document.body.style.overflow = "";
    }, 1900);
  });
})();

/* ===========================
   NAVBAR — scroll + mobile toggle
=========================== */
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

// Scroll: add/remove "scrolled" class & update active link
window.addEventListener(
  "scroll",
  () => {
    navbar.classList.toggle("scrolled", window.scrollY > 80);
    updateActiveLink();
    handleBackToTop();
  },
  { passive: true },
);

// Mobile hamburger toggle
navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.classList.toggle("active", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
});

// Close mobile menu when a link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});
document.querySelector(".btn-nav")?.addEventListener("click", closeMobileMenu);

// Close on outside click
document.addEventListener("click", (e) => {
  if (navMenu.classList.contains("open") && !navbar.contains(e.target)) {
    closeMobileMenu();
  }
});

// Escape key closes menu
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navMenu.classList.contains("open"))
    closeMobileMenu();
});

function closeMobileMenu() {
  navMenu.classList.remove("open");
  navToggle.classList.remove("active");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

// Highlight active nav link based on scroll position
function updateActiveLink() {
  const scrollPos = window.scrollY + 120;
  document.querySelectorAll("section[id]").forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      link.classList.toggle(
        "active",
        scrollPos >= top && scrollPos < top + height,
      );
    }
  });
}

/* ===========================
   HERO SLIDER
=========================== */
const slides = document.querySelectorAll(".slide");
const heroDots = document.querySelectorAll("#sliderDots .dot");
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");

let currentSlide = 0;
let slideTimer = null;
const SLIDE_DELAY = 5500;

function goToSlide(index) {
  slides[currentSlide].classList.remove("active");
  heroDots[currentSlide].classList.remove("active");

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  heroDots[currentSlide].classList.add("active");
}

function advanceSlide() {
  goToSlide(currentSlide + 1);
}

function resetSlideTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(advanceSlide, SLIDE_DELAY);
}

prevSlideBtn.addEventListener("click", () => {
  goToSlide(currentSlide - 1);
  resetSlideTimer();
});
nextSlideBtn.addEventListener("click", () => {
  goToSlide(currentSlide + 1);
  resetSlideTimer();
});

heroDots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    goToSlide(i);
    resetSlideTimer();
  });
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    goToSlide(currentSlide - 1);
    resetSlideTimer();
  }
  if (e.key === "ArrowRight") {
    goToSlide(currentSlide + 1);
    resetSlideTimer();
  }
});

// Touch / swipe
(function addSliderSwipe() {
  const slider = document.getElementById("heroSlider");
  let touchX = 0;
  slider.addEventListener(
    "touchstart",
    (e) => {
      touchX = e.touches[0].clientX;
    },
    { passive: true },
  );
  slider.addEventListener(
    "touchend",
    (e) => {
      const diff = touchX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 48) {
        diff > 0 ? goToSlide(currentSlide + 1) : goToSlide(currentSlide - 1);
        resetSlideTimer();
      }
    },
    { passive: true },
  );
})();

// Auto-start
slideTimer = setInterval(advanceSlide, SLIDE_DELAY);

/* ===========================
   TESTIMONIALS SLIDER
=========================== */
const testiTrack = document.getElementById("testimonialsTrack");
const testiDots = document.querySelectorAll("#testiDots .dot");
const testiPrev = document.getElementById("testiPrev");
const testiNext = document.getElementById("testiNext");

let currentTesti = 0;
let testiTimer = null;
const TESTI_DELAY = 6500;

function goToTesti(index) {
  testiDots[currentTesti].classList.remove("active");
  currentTesti = (index + testiDots.length) % testiDots.length;
  testiDots[currentTesti].classList.add("active");
  testiTrack.style.transform = `translateX(-${currentTesti * 100}%)`;
}

function resetTestiTimer() {
  clearInterval(testiTimer);
  testiTimer = setInterval(() => goToTesti(currentTesti + 1), TESTI_DELAY);
}

testiPrev.addEventListener("click", () => {
  goToTesti(currentTesti - 1);
  resetTestiTimer();
});
testiNext.addEventListener("click", () => {
  goToTesti(currentTesti + 1);
  resetTestiTimer();
});

testiDots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    goToTesti(i);
    resetTestiTimer();
  });
});

testiTimer = setInterval(() => goToTesti(currentTesti + 1), TESTI_DELAY);

/* ===========================
   SCROLL REVEAL
=========================== */
(function initReveal() {
  const elements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );

  elements.forEach((el) => observer.observe(el));
})();

/* ===========================
   COUNTER ANIMATION (stats bar)
=========================== */
(function initCounters() {
  const counters = document.querySelectorAll(".stat-num");
  let started = false;

  const statsBar = document.querySelector(".hero-stats");
  if (!statsBar) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting || started) return;
      started = true;

      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute("data-target"), 10);
        const duration = 2000;
        const steps = Math.ceil(duration / 16);
        const inc = target / steps;
        let current = 0;

        const tick = setInterval(() => {
          current += inc;
          if (current >= target) {
            current = target;
            clearInterval(tick);
          }
          counter.textContent = Math.floor(current);
        }, 16);
      });
    },
    { threshold: 0.6 },
  );

  observer.observe(statsBar);
})();

/* ===========================
   BACK TO TOP
=========================== */
const backToTopBtn = document.getElementById("backToTop");

function handleBackToTop() {
  backToTopBtn.classList.toggle("show", window.scrollY > 420);
}

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===========================
   SMOOTH SCROLL (anchor links)
=========================== */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    const target = href === "#" ? document.body : document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight;
    window.scrollTo({ top: target.offsetTop - offset, behavior: "smooth" });
  });
});

/* ===========================
   CONTACT FORM
=========================== */
(function initContactForm() {
  const form = document.getElementById("contactForm");
  const successMsg = document.getElementById("formSuccess");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Basic client-side validation
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!name || !email || !message) {
      showFormError("Please fill in all required fields.");
      return;
    }
    if (!emailRx.test(email)) {
      showFormError("Please enter a valid email address.");
      return;
    }

    // Simulate async submission
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<span>Sending…</span> <i class="fas fa-spinner fa-spin"></i>';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML =
        '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';

      successMsg.textContent = "✓ Message sent! We'll get back to you shortly.";
      successMsg.classList.add("show");
      form.reset();

      setTimeout(() => {
        successMsg.textContent = "";
        successMsg.classList.remove("show");
      }, 6000);
    }, 1600);
  });

  function showFormError(msg) {
    successMsg.textContent = msg;
    successMsg.classList.add("show");
    successMsg.style.background = "rgba(239,68,68,.1)";
    successMsg.style.color = "#dc2626";
    successMsg.style.borderColor = "rgba(239,68,68,.3)";
    setTimeout(() => {
      successMsg.textContent = "";
      successMsg.classList.remove("show");
      successMsg.style.cssText = "";
    }, 4500);
  }
})();

/* ===========================
   NAVBAR: ensure scrolled class on page reload
=========================== */
if (window.scrollY > 80) navbar.classList.add("scrolled");
