// Active navigation on scroll
const navLinks = document.querySelectorAll(".nav a");
const sections = document.querySelectorAll("section[id]");

function updateActiveNav() {
    const scrollPosition = window.scrollY + 180;
    const isBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 60);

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
