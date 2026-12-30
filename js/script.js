/* =========================================================
   SUNIL PORTFOLIO — SCRIPT
   ========================================================= */

"use strict";


/* =========================
   Typing Effect
========================= */

const typingText = document.querySelector("#typing-text");

const typingWords = [
    "I'm a Web Developer",
    "I'm a Frontend Developer",
    "I build websites",
    "I'm learning JavaScript"
];

const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let wordIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!typingText) return;

    const currentWord = typingWords[wordIndex];

    characterIndex += isDeleting ? -1 : 1;
    typingText.textContent = currentWord.substring(0, characterIndex);

    if (!isDeleting && characterIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1500);
        return;
    }

    if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % typingWords.length;
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

if (typingText) {
    if (prefersReducedMotion) {
        typingText.textContent = typingWords[0];
    } else {
        typingText.textContent = "";
        typeEffect();
    }
}


/* =========================
   Dark / Light Mode
========================= */

const themeToggle = document.querySelector("#theme-toggle");
const themeToggleText = themeToggle ? themeToggle.querySelector("span") : null;

function applyTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    if (themeToggleText) {
        themeToggleText.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
    }

    if (themeToggle) {
        themeToggle.setAttribute("aria-pressed", String(isDark));
    }
}

const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme === "dark" ? "dark" : "light");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        const isDark = document.body.classList.contains("dark-mode");
        const newTheme = isDark ? "light" : "dark";
        applyTheme(newTheme);
        localStorage.setItem("theme", newTheme);
    });
}


/* =========================
   Resume Download Modal
========================= */

const resumeBtn = document.getElementById("resume-download-btn");
const resumeModal = document.getElementById("resume-modal");
const modalCancel = document.getElementById("modal-cancel");
const modalConfirm = document.getElementById("modal-confirm");

let modalCloseTimer = null;

function openResumeModal() {
    if (!resumeModal) return;
    if (modalCloseTimer) {
        clearTimeout(modalCloseTimer);
        modalCloseTimer = null;
    }
    resumeModal.hidden = false;
    requestAnimationFrame(() => {
        resumeModal.classList.add("show");
    });
    if (modalConfirm) modalConfirm.focus();
}

function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.remove("show");
    modalCloseTimer = setTimeout(() => {
        resumeModal.hidden = true;
        modalCloseTimer = null;
    }, 250);
    if (resumeBtn) resumeBtn.focus();
}

async function triggerResumeDownload(fileUrl) {
    if (!fileUrl) return;

    try {
        const response = await fetch(fileUrl);
        if (!response.ok) throw new Error("Network error");

        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);

        const tempLink = document.createElement("a");
        tempLink.href = blobUrl;
        tempLink.download = "Sunil-Resume.pdf";
        document.body.appendChild(tempLink);
        tempLink.click();
        tempLink.remove();

        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (err) {
        const tempLink = document.createElement("a");
        tempLink.href = fileUrl;
        tempLink.download = "Sunil-Resume.pdf";
        document.body.appendChild(tempLink);
        tempLink.click();
        tempLink.remove();
    }
}

if (resumeBtn && resumeModal) {
    resumeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openResumeModal();
    });

    if (modalCancel) {
        modalCancel.addEventListener("click", closeResumeModal);
    }

    if (modalConfirm) {
        modalConfirm.addEventListener("click", () => {
            const fileUrl = resumeBtn.getAttribute("href");
            closeResumeModal();
            triggerResumeDownload(fileUrl);
        });
    }

    resumeModal.addEventListener("click", (e) => {
        if (e.target === resumeModal) {
            closeResumeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !resumeModal.hidden) {
            closeResumeModal();
        }
    });
}


/* =========================
   Mobile Menu
========================= */

const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

function openMenu() {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
}

function closeMenu() {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
}

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        if (navMenu.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Escape key closes the menu (keyboard accessibility)
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navMenu.classList.contains("active")) {
            closeMenu();
            menuToggle.focus();
        }
    });
}


/* =========================
   Skills Animation
========================= */

const skillsSection = document.querySelector("#skills");
const skillProgress = document.querySelectorAll(".skill-progress");

if (skillsSection && skillProgress.length) {
    const skillsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                skillProgress.forEach(function (bar) {
                    bar.classList.add("visible");
                });
                skillsObserver.disconnect();
            }
        });
    }, { threshold: 0.3 });

    skillsObserver.observe(skillsSection);
}
/* Fallback: agar observer der se fire ho (full-page screenshot / fast load) */
window.addEventListener("load", function () {
    setTimeout(function () {
        document.querySelectorAll(".skill-progress").forEach(function (bar) {
            bar.classList.add("visible");
        });
    }, 700);
});


/* =========================================================
   WHATSAPP CONTACT FORM
   ========================================================= */

const contactForm = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const whatsappInput = document.querySelector("#whatsapp");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const whatsappError = document.querySelector("#whatsapp-error");
const messageError = document.querySelector("#message-error");

const messageCount = document.querySelector("#message-count");

const submitButton = document.querySelector("#contact-submit");
const formSuccess = document.querySelector("#form-success");

const whatsappNumber = "918814867940";


/* =========================================================
   MESSAGE CHARACTER COUNTER
   ========================================================= */

if (messageInput && messageCount) {
    messageInput.addEventListener("input", function () {
        const currentLength = messageInput.value.length;
        messageCount.textContent = `${currentLength} / 500`;

        if (currentLength >= 450) {
            messageCount.style.color =
                document.body.classList.contains("dark-mode") ? "#ffb300" : "#e65100";
        } else {
            messageCount.style.color = "";
        }
    });
}


/* =========================================================
   EMAIL VALIDATION
   ========================================================= */

function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(btn.dataset.copy);
            btn.textContent = "Copied!";
            setTimeout(() => (btn.textContent = "Copy"), 1500);
        } catch (err) {
            btn.textContent = "Failed";
        }
    });
});


/* =========================================================
   CLEAR ERRORS
   ========================================================= */

function clearFormErrors() {
    nameError.textContent = "";
    emailError.textContent = "";
    whatsappError.textContent = "";
    messageError.textContent = "";

    nameError.classList.remove("form-error");
    emailError.classList.remove("form-error");
    whatsappError.classList.remove("form-error");
    messageError.classList.remove("form-error");

    formSuccess.textContent = "";
    formSuccess.classList.remove("show");
}


/* =========================================================
   FORM SUBMIT
   ========================================================= */

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        clearFormErrors();

        let isValid = true;

        /* ---------- NAME ---------- */
        const name = nameInput.value.trim();

        if (name === "") {
            nameError.textContent = "Please enter your name.";
            nameError.classList.add("form-error");
            isValid = false;
        } else if (name.length < 2) {
            nameError.textContent = "Name must contain at least 2 characters.";
            nameError.classList.add("form-error");
            isValid = false;
        }

        /* ---------- EMAIL ---------- */
        const email = emailInput.value.trim();

        if (email === "") {
            emailError.textContent = "Please enter your email.";
            emailError.classList.add("form-error");
            isValid = false;
        } else if (!isValidEmail(email)) {
            emailError.textContent = "Please enter a valid email address.";
            emailError.classList.add("form-error");
            isValid = false;
        }

        /* ---------- CUSTOMER WHATSAPP ---------- */
        let customerWhatsapp = whatsappInput.value.trim().replace(/\D/g, "");

        // Handle accidentally pasted country code ("91" prefix on 12 digits)
        if (customerWhatsapp.length === 12 && customerWhatsapp.startsWith("91")) {
            customerWhatsapp = customerWhatsapp.slice(2);
        }

        if (customerWhatsapp === "") {
            whatsappError.textContent = "Please enter your WhatsApp number.";
            whatsappError.classList.add("form-error");
            isValid = false;
        } else if (customerWhatsapp.length !== 10) {
            whatsappError.textContent = "Please enter a valid 10-digit WhatsApp number.";
            whatsappError.classList.add("form-error");
            isValid = false;
        }

        /* ---------- MESSAGE ---------- */
        const message = messageInput.value.trim();

        if (message === "") {
            messageError.textContent = "Please enter your message.";
            messageError.classList.add("form-error");
            isValid = false;
        } else if (message.length < 10) {
            messageError.textContent = "Message must contain at least 10 characters.";
            messageError.classList.add("form-error");
            isValid = false;
        }

        /* ---------- STOP IF INVALID ---------- */
        if (!isValid) return;

        /* ---------- LOADING ---------- */
        submitButton.disabled = true;
        submitButton.classList.add("loading");

        /* ---------- BUILD MESSAGE ---------- */
        const customerWhatsappLink = `https://wa.me/91${customerWhatsapp}`;

        const whatsappMessage =
            `Hello Sunil,

I want to contact you through your portfolio.

👤 YOUR DETAILS
-------------------------

Name: ${name}

Email: ${email}

WhatsApp: +91 ${customerWhatsapp}

📱 Direct WhatsApp:
${customerWhatsappLink}

💬 MESSAGE
-------------------------

${message}

-------------------------
Sent from Sunil Portfolio`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        /* ---------- OPEN WHATSAPP (synchronously, inside click) ---------- */
        window.open(whatsappURL, "_blank", "noopener,noreferrer");

        /* ---------- UI CLEANUP ---------- */
        setTimeout(function () {
            submitButton.disabled = false;
            submitButton.classList.remove("loading");

            formSuccess.textContent = "✅ WhatsApp is opening with your details.";
            formSuccess.classList.add("show");

            contactForm.reset();

            if (messageCount) {
                messageCount.textContent = "0 / 500";
                messageCount.style.color = "";
            }

            setTimeout(function () {
                formSuccess.classList.remove("show");
            }, 5000);
        }, 300);
    });
}


/* =========================
   Scroll To Top
========================= */

const scrollTopButton = document.querySelector("#scroll-top");

if (scrollTopButton) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            scrollTopButton.classList.add("show");
        } else {
            scrollTopButton.classList.remove("show");
        }
    });

    scrollTopButton.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


/* =========================
   Active Navbar Link
========================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("#nav-menu a");

if (sections.length && navLinks.length) {
    window.addEventListener("scroll", function () {
        let currentSection = "";

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;

            if (window.scrollY >= sectionTop - 200) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(function (link) {
            const isActive = link.getAttribute("href") === "#" + currentSection;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    });
}


/* =========================
   Mobile Menu Auto Close
========================= */

if (navMenu) {
    navMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            if (navMenu.classList.contains("active")) {
                closeMenu();
            }
        });
    });
}


/* =========================
   Current Year
========================= */

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
