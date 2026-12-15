/* Shared Peta Wilayah navigation item */
(() => {
  const nav = document.querySelector(".main-nav");
  if (!nav || nav.querySelector('a[href="peta-wilayah.html"]')) return;
  const link = document.createElement("a");
  link.href = "peta-wilayah.html";
  link.textContent = "Peta Wilayah";
  if (location.pathname.toLowerCase().endsWith("/peta-wilayah.html") || location.pathname.toLowerCase() === "peta-wilayah.html") {
    link.classList.add("active");
  }
  const partner = nav.querySelector('a[href="kemitraan.html"]');
  if (partner) nav.insertBefore(link, partner);
  else nav.appendChild(link);
})();

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.classList.toggle("is-active", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.classList.remove("is-active");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Buka navigasi");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => observer.observe(section));
}

/* Shared scroll-reveal motion; content stays visible if the observer is unavailable. */
(() => {
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = new Set(document.querySelectorAll([
    "main .hero-content > *","main .hero-visual","main h2","main article",
    "main .tanding-role","main .profile-card","main .profile-dark-card",
    "main .sm-operations-grid article","main .sm-scope-grid > *",
    "main .service-card","main .solution-card","main .feature-card",
    "main .tech-card","main .gallery-grid > *"
  ].join(",")));
  if (reduceMotion || !("IntersectionObserver" in window) || !targets.size) return;
  document.documentElement.classList.add("sm-motion-ready");
  const groups = new Map();
  targets.forEach((el) => {
    el.setAttribute("data-sm-reveal", "");
    const siblings = groups.get(el.parentElement) || [];
    siblings.push(el);
    groups.set(el.parentElement, siblings);
  });
  groups.forEach((siblings) => siblings.forEach((el, index) => {
    el.style.setProperty("--sm-reveal-delay", Math.min(index, 5) * 75 + "ms");
  }));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("sm-is-visible");
      observer.unobserve(entry.target);
    });
  }, {threshold:0.12,rootMargin:"0px 0px -35px 0px"});
  targets.forEach((el) => observer.observe(el));
})();
