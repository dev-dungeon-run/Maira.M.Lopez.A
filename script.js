
/* =================================
   1. SCROLL REVEAL
================================= */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");

            // Animate only once
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach((element, index) => {

    // Slight stagger between nearby elements
    element.style.transitionDelay = `${(index % 3) * 100}ms`;

    observer.observe(element);

});


/* =================================
   2. MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    menuToggle.classList.toggle("active");
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu after selecting a section

document.querySelectorAll(".nav-links a").forEach((link) => {

    link.addEventListener("click", () => {

        menuToggle.classList.remove("active");
        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =================================
   3. HERO PARALLAX
================================= */

const backgroundText = document.querySelector(".hero-background-text");

let ticking = false;

window.addEventListener("scroll", () => {

    if (ticking) return;

    ticking = true;

    window.requestAnimationFrame(() => {

        const scrollPosition = window.scrollY;

        if (backgroundText && window.innerWidth > 650) {
            backgroundText.style.transform =
                `translateY(${scrollPosition * 0.18}px) rotate(-5deg)`;
        }

        ticking = false;

    });

}, { passive: true });


/* =================================
   4. CURRENT YEAR
================================= */

const footerYear = document.querySelector(".footer-bottom span");

if (footerYear) {
    footerYear.textContent =
        `© ${new Date().getFullYear()} MAYRA M. LOPEZ A.`;
}


/* =================================
   5. NAVIGATION ACTIVE STATE
================================= */

const sections = document.querySelectorAll("header[id], section[id], footer[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            navigationLinks.forEach((link) => {

                link.classList.remove("current");

                if (link.getAttribute("href") === `#${entry.target.id}`) {
                    link.classList.add("current");
                }

            });

        }

    });

}, {
    threshold: 0.25
});

sections.forEach((section) => {
    sectionObserver.observe(section);
});
