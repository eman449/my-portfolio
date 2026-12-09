const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const roles = [
  "Artificial Intelligence Student",
  "Python Programmer",
  "C++ Programmer",
  "Aspiring AI Developer"
];

const roleElement = document.querySelector("#typed-role");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (roleElement && !reducedMotion) {
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = true;

  const typeNext = () => {
    const currentRole = roles[roleIndex];
    roleElement.textContent = currentRole.slice(0, characterIndex);

    if (deleting) {
      characterIndex -= 1;
      if (characterIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(typeNext, 350);
        return;
      }
      window.setTimeout(typeNext, 38);
    } else {
      characterIndex += 1;
      if (characterIndex > roles[roleIndex].length) {
        deleting = true;
        window.setTimeout(typeNext, 1700);
        return;
      }
      window.setTimeout(typeNext, 65);
    }
  };

  window.setTimeout(typeNext, 1800);
}

const yearElement = document.querySelector("#year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(
  ".section-heading, .about-lead, .about-body, .skill-card, .project-card, .academic-work, .journey-math, .subject-item, .education-item, .growth-intro, .growth-points > div, .goals-panel, .contact-top, .contact-card"
);

if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

const sections = document.querySelectorAll("main section[id]");
const navigationItems = document.querySelectorAll(".nav-links a[href^='#']");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navigationItems.forEach((item) => {
          item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach((section) => sectionObserver.observe(section));
}