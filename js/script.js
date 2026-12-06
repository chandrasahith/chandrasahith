// Active navigation on scroll & centered section scrolling
const header = document.querySelector(".site-header");
const navLinks = document.querySelectorAll(".nav a");
const sections = document.querySelectorAll("section[id]");

function updateActiveNav() {
    const scrollPosition = window.scrollY + window.innerHeight * 0.42;
    const isBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 40);

    let currentSection = sections[0]?.id || "home";

    if (isBottom && sections.length > 0) {
        currentSection = sections[sections.length - 1].id;
    } else {
        sections.forEach((section) => {
            if (scrollPosition >= section.offsetTop) {
                currentSection = section.id;
            }
        });
    }

    navLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}

navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        const targetId = link.getAttribute("href");
        if (!targetId || !targetId.startsWith("#")) return;

        const targetSection = document.querySelector(targetId);
        if (!targetSection) return;

        e.preventDefault();

        if (targetId === "#home") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            history.replaceState(null, "", targetId);
            return;
        }

        const headerHeight = header ? header.offsetHeight : 0;
        const contentEl = targetSection.firstElementChild || targetSection;
        const contentRect = contentEl.getBoundingClientRect();
        const contentTop = contentRect.top + window.scrollY;
        const contentHeight = contentEl.offsetHeight;
        const usableViewport = window.innerHeight - headerHeight;

        let targetY;
        if (contentHeight < usableViewport - 40) {
            targetY = contentTop - headerHeight - (usableViewport - contentHeight) / 2;
        } else {
            targetY = contentTop - headerHeight - 28;
        }

        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo({
            top: Math.max(0, Math.min(targetY, maxScroll)),
            behavior: "smooth"
        });
        history.replaceState(null, "", targetId);
    });
});

window.addEventListener("scroll", updateActiveNav, { passive: true });
window.addEventListener("load", updateActiveNav);
updateActiveNav();

// 1-Click Copy Email interaction
const emailLink = document.querySelector(".email-link");
const emailTextSpan = document.querySelector(".email-text");

if (emailLink && emailTextSpan) {
    emailLink.addEventListener("click", (e) => {
        e.preventDefault();
        const email = "chandrasahiththetakala@gmail.com";

        navigator.clipboard.writeText(email).then(() => {
            const originalContent = emailTextSpan.innerHTML;
            emailTextSpan.innerHTML = `<span>Copied to clipboard! ✓</span>`;

            setTimeout(() => {
                emailTextSpan.innerHTML = originalContent;
            }, 2000);
        }).catch(() => {
            window.location.href = `mailto:${email}`;
        });
    });
}
