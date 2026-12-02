// ---------------------------------------------------------
// Mobile navigation toggle
// ---------------------------------------------------------
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ---------------------------------------------------------
// Highlight nav link for section currently in view
// ---------------------------------------------------------
const navLinks = document.querySelectorAll(".nav-link");
const sectionMap = new Map();

navLinks.forEach((link) => {
  const href = link.getAttribute("href");
  if (!href || !href.startsWith("#")) return;
  const target = document.getElementById(href.slice(1));
  if (target) sectionMap.set(target, link);
});

if ("IntersectionObserver" in window && sectionMap.size) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = sectionMap.get(entry.target);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.remove("is-active"));
          link.classList.add("is-active");
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );
  sectionMap.forEach((_, section) => navObserver.observe(section));
}

// ---------------------------------------------------------
// Scroll reveal animations
// ---------------------------------------------------------
const revealEls = document.querySelectorAll(".reveal");

function revealVisibleNow() {
  const triggerBottom = window.innerHeight * 1.1;
  revealEls.forEach((el) => {
    if (el.classList.contains("is-visible")) return;
    const rect = el.getBoundingClientRect();
    if (rect.top <= triggerBottom) {
      el.classList.add("is-visible");
    }
  });
}

// If the user lands directly on a hash (e.g. #journey or #contact), reveal everything up to that section immediately
if (window.location.hash) {
  const target = document.querySelector(window.location.hash);
  if (target) {
    revealEls.forEach((el) => {
      if (target.contains(el) || el.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING) {
        el.classList.add("is-visible");
      }
    });
  }
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

window.addEventListener("load", revealVisibleNow);
window.addEventListener("scroll", revealVisibleNow, { passive: true });
window.addEventListener("hashchange", () => setTimeout(revealVisibleNow, 150));
requestAnimationFrame(revealVisibleNow);
setTimeout(revealVisibleNow, 250);

// ---------------------------------------------------------
// Lightbox modal for milestone & hero background photos
// ---------------------------------------------------------
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxSub = document.getElementById("lightboxSub");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");

function openLightbox(src, title, sub) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = title || "Portfolio highlight";
  if (lightboxTitle) lightboxTitle.textContent = title || "";
  if (lightboxSub) lightboxSub.textContent = sub || "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    openLightbox(
      trigger.dataset.lightboxSrc,
      trigger.dataset.lightboxTitle,
      trigger.dataset.lightboxSub
    );
  });
});

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox && !lightbox.hidden) {
    closeLightbox();
  }
});

// ---------------------------------------------------------
// Subtle desktop hero depth parallax
// ---------------------------------------------------------
const hero = document.querySelector(".hero");
const heroType = document.querySelector(".hero-type");
const heroCards = document.querySelectorAll(".hero-cards .bg-card");
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (hero && !prefersReduced) {
  hero.addEventListener("mousemove", (e) => {
    if (window.innerWidth <= 768) return;
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    if (heroType) {
      heroType.style.transform = `translateX(calc(-50% + ${x * -14}px)) translateY(${y * -8}px)`;
    }
    heroCards.forEach((card, idx) => {
      const factor = idx % 2 === 0 ? 10 : -8;
      card.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });

  hero.addEventListener("mouseleave", () => {
    if (heroType) heroType.style.transform = "translateX(-50%)";
    heroCards.forEach((card) => {
      card.style.transform = "";
    });
  });
}

// ---------------------------------------------------------
// Footer year
// ---------------------------------------------------------
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
