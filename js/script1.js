/* =========================================================
   SUNIL PORTFOLIO — SCRIPT (3D DIVINE + MODAL)
   ========================================================= */

"use strict";

const CONFIG = {
    typingWords: [
        "I'm a Web Developer",
        "I'm a Frontend Developer",
        "I build websites",
        "I'm learning JavaScript"
    ],
    whatsappNumber: "918814867940",
    themeStorageKey: "theme",
    scrollTopThreshold: 400,
    resumePath: "files/Sunil-Resume.pdf"
};

const dom = {
    typingText: document.querySelector("#typing-text"),
    themeToggle: document.querySelector("#theme-toggle"),
    themeToggleText: document.querySelector("#theme-toggle span"),
    menuToggle: document.querySelector("#menu-toggle"),
    navMenu: document.querySelector("#nav-menu"),
    skillsSection: document.querySelector("#skills"),
    skillBars: document.querySelectorAll(".skill-progress"),
    contactForm: document.querySelector("#contact-form"),
    nameInput: document.querySelector("#name"),
    emailInput: document.querySelector("#email"),
    whatsappInput: document.querySelector("#whatsapp"),
    messageInput: document.querySelector("#message"),
    nameError: document.querySelector("#name-error"),
    emailError: document.querySelector("#email-error"),
    whatsappError: document.querySelector("#whatsapp-error"),
    messageError: document.querySelector("#message-error"),
    messageCount: document.querySelector("#message-count"),
    submitButton: document.querySelector("#contact-submit"),
    formSuccess: document.querySelector("#form-success"),
    scrollTopButton: document.querySelector("#scroll-top"),
    sections: document.querySelectorAll("section"),
    navLinks: document.querySelectorAll("#nav-menu a"),
    currentYear: document.querySelector("#current-year"),
    heroImage: document.querySelector(".hero-image"),
    resumeBtn: document.querySelector("#resume-download-btn"),
    resumeModal: document.querySelector("#resume-modal"),
    modalCancel: document.querySelector("#modal-cancel"),
    modalConfirm: document.querySelector("#modal-confirm")
};

/* =========================================================
   1. UTILITIES
   ========================================================= */

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(field, errorEl, message) {
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.classList.add("form-error");
    if (field) field.setAttribute("aria-invalid", "true");
}

function clearError(field, errorEl) {
    if (errorEl) {
        errorEl.textContent = "";
        errorEl.classList.remove("form-error");
    }
    if (field) field.removeAttribute("aria-invalid");
}

/* =========================================================
   2. TYPING EFFECT
   ========================================================= */

(function initTypingEffect() {
    const el = dom.typingText;
    if (!el) return;

    const words = CONFIG.typingWords;
    const reduceMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
        el.textContent = words[0];
        return;
    }

    let wordIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;

    function tick() {
        const currentWord = words[wordIndex];
        characterIndex += isDeleting ? -1 : 1;
        el.textContent = currentWord.substring(0, characterIndex);

        if (!isDeleting && characterIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(tick, 1500);
            return;
        }

        if (isDeleting && characterIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

        setTimeout(tick, isDeleting ? 50 : 100);
    }

    el.textContent = "";
    tick();
})();

/* =========================================================
   3. THEME TOGGLE
   ========================================================= */

(function initThemeToggle() {
    const toggle = dom.themeToggle;
    const toggleText = dom.themeToggleText;

    function apply(theme) {
        const isDark = theme === "dark";
        document.body.classList.toggle("dark-mode", isDark);

        if (toggleText) {
            toggleText.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
        }
        if (toggle) {
            toggle.setAttribute("aria-pressed", String(isDark));
        }
    }

    const saved = localStorage.getItem(CONFIG.themeStorageKey);
    apply(saved === "dark" ? "dark" : "light");

    if (toggle) {
        toggle.addEventListener("click", () => {
            const next =
                document.body.classList.contains("dark-mode") ? "light" : "dark";
            apply(next);
            localStorage.setItem(CONFIG.themeStorageKey, next);
        });
    }
})();

/* =========================================================
   4. MOBILE MENU
   ========================================================= */

(function initMobileMenu() {
    const toggle = dom.menuToggle;
    const menu = dom.navMenu;
    if (!toggle || !menu) return;

    function open() {
        menu.classList.add("active");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close menu");
    }

    function close() {
        menu.classList.remove("active");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
    }

    toggle.addEventListener("click", () => {
        menu.classList.contains("active") ? close() : open();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.classList.contains("active")) {
            close();
            toggle.focus();
        }
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            if (menu.classList.contains("active")) close();
        });
    });
})();

/* =========================================================
   5. SKILLS ANIMATION + FALLBACK
   ========================================================= */

(function initSkillsAnimation() {
    const section = dom.skillsSection;
    const bars = dom.skillBars;
    if (!section || !bars.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                bars.forEach((bar) => bar.classList.add("visible"));
                observer.disconnect();
            });
        },
        { threshold: 0.25 }
    );

    observer.observe(section);

    window.addEventListener("load", () => {
        setTimeout(() => {
            bars.forEach((bar) => bar.classList.add("visible"));
        }, 800);
    });
})();

/* =========================================================
   6. 3D MOUSE TILT
   ========================================================= */

(function init3DTilt() {
    const reduceMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    if (window.matchMedia("(max-width: 800px)").matches) return;

    const tiltTargets = document.querySelectorAll(
        ".project-card, .contact-info-card, .skills-container, .contact-form-card, #about p"
    );

    tiltTargets.forEach((card) => {
        card.style.transformStyle = "preserve-3d";

        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateY = ((x - centerX) / centerX) * 6;
            const rotateX = ((centerY - y) / centerY) * 6;

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });

    const hero = dom.heroImage;
    const heroImg = hero ? hero.querySelector("img") : null;
    if (hero && heroImg) {
        window.addEventListener("mousemove", (e) => {
            const x = (window.innerWidth / 2 - e.clientX) / 45;
            const y = (window.innerHeight / 2 - e.clientY) / 45;
            heroImg.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
        });
    }
})();

/* =========================================================
   7. DIVINE FLOATING PARTICLES
   ========================================================= */

(function initDivineParticles() {
    const reduceMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const symbols = ["✦", "✧", "❖", "✺", "☬", "•", "✦"];
    const count = 24;

    for (let i = 0; i < count; i++) {
        const p = document.createElement("span");
        p.className = "divine-particle";
        p.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        p.style.left = `${Math.random() * 100}vw`;
        p.style.top = `${Math.random() * 100}vh`;
        p.style.fontSize = `${12 + Math.random() * 18}px`;
        p.style.animationDuration = `${14 + Math.random() * 18}s`;
        p.style.animationDelay = `${-Math.random() * 22}s`;

        document.body.appendChild(p);
    }
})();

/* =========================================================
   8. RESUME DOWNLOAD MODAL (NEW)
   ========================================================= */

(function initResumeModal() {
    const btn = dom.resumeBtn;
    const modal = dom.resumeModal;
    const cancelBtn = dom.modalCancel;
    const confirmBtn = dom.modalConfirm;

    if (!btn || !modal) return;

    function openModal() {
        modal.hidden = false;
        document.body.style.overflow = "hidden";
        if (confirmBtn) confirmBtn.focus();
    }

    function closeModal() {
        modal.hidden = true;
        document.body.style.overflow = "";
        btn.focus();
    }

    function downloadResume() {
        const link = document.createElement("a");
        link.href = CONFIG.resumePath;
        link.download = "Sunil-Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        closeModal();
    }

    btn.addEventListener("click", (e) => {
        e.preventDefault();
        openModal();
    });

    if (cancelBtn) {
        cancelBtn.addEventListener("click", closeModal);
    }

    if (confirmBtn) {
        confirmBtn.addEventListener("click", downloadResume);
    }

    // Click outside modal box closes it
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    // Escape key closes modal
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.hidden) {
            closeModal();
        }
    });
})();

/* =========================================================
   9. CONTACT FORM (WhatsApp)
   ========================================================= */

(function initContactForm() {
    const form = dom.contactForm;
    if (!form) return;

    const {
        nameInput, emailInput, whatsappInput, messageInput,
        nameError, emailError, whatsappError, messageError,
        messageCount, submitButton, formSuccess
    } = dom;

    if (messageInput && messageCount) {
        messageInput.addEventListener("input", () => {
            const len = messageInput.value.length;
            messageCount.textContent = `${len} / 500`;

            if (len >= 450) {
                messageCount.style.color =
                    document.body.classList.contains("dark-mode")
                        ? "#ffb300"
                        : "#e65100";
            } else {
                messageCount.style.color = "";
            }
        });
    }

    function clearAllErrors() {
        clearError(nameInput, nameError);
        clearError(emailInput, emailError);
        clearError(whatsappInput, whatsappError);
        clearError(messageInput, messageError);

        if (formSuccess) {
            formSuccess.textContent = "";
            formSuccess.classList.remove("show");
        }
    }

    function validate() {
        let valid = true;

        const name = nameInput ? nameInput.value.trim() : "";
        if (!name) {
            setError(nameInput, nameError, "Please enter your name.");
            valid = false;
        } else if (name.length < 2) {
            setError(nameInput, nameError, "Name must contain at least 2 characters.");
            valid = false;
        }

        const email = emailInput ? emailInput.value.trim() : "";
        if (!email) {
            setError(emailInput, emailError, "Please enter your email.");
            valid = false;
        } else if (!isValidEmail(email)) {
            setError(emailInput, emailError, "Please enter a valid email address.");
            valid = false;
        }

        let digits = whatsappInput ? whatsappInput.value.replace(/\D/g, "") : "";
        if (digits.length === 12 && digits.startsWith("91")) {
            digits = digits.slice(2);
        }
        if (!digits) {
            setError(whatsappInput, whatsappError, "Please enter your WhatsApp number.");
            valid = false;
        } else if (digits.length !== 10) {
            setError(
                whatsappInput,
                whatsappError,
                "Please enter a valid 10-digit WhatsApp number."
            );
            valid = false;
        }

        const message = messageInput ? messageInput.value.trim() : "";
        if (!message) {
            setError(messageInput, messageError, "Please enter your message.");
            valid = false;
        } else if (message.length < 10) {
            setError(
                messageInput,
                messageError,
                "Message must contain at least 10 characters."
            );
            valid = false;
        }

        return valid ? { name, email, whatsapp: digits, message } : null;
    }

    function buildMessage(data) {
        const customerLink = `https://wa.me/91${data.whatsapp}`;

        return `Hello Sunil,

I want to contact you through your portfolio.

👤 YOUR DETAILS
-------------------------

Name: ${data.name}

Email: ${data.email}

WhatsApp: +91 ${data.whatsapp}

📱 Direct WhatsApp:
${customerLink}

💬 MESSAGE
-------------------------

${data.message}

-------------------------
Sent from Sunil Portfolio`;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        clearAllErrors();

        const data = validate();
        if (!data) return;

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.classList.add("loading");
        }

        const whatsappURL =
            `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(
                buildMessage(data)
            )}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

        setTimeout(() => {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.classList.remove("loading");
            }

            if (formSuccess) {
                formSuccess.textContent = "✅ WhatsApp is opening with your details.";
                formSuccess.classList.add("show");
            }

            form.reset();

            if (messageCount) {
                messageCount.textContent = "0 / 500";
                messageCount.style.color = "";
            }

            setTimeout(() => {
                if (formSuccess) formSuccess.classList.remove("show");
            }, 5000);
        }, 300);
    });
})();

/* =========================================================
   10. SCROLL TO TOP
   ========================================================= */

(function initScrollTop() {
    const button = dom.scrollTopButton;
    if (!button) return;

    window.addEventListener("scroll", () => {
        button.classList.toggle(
            "show",
            window.scrollY > CONFIG.scrollTopThreshold
        );
    });

    button.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
})();

/* =========================================================
   11. ACTIVE NAV LINK
   ========================================================= */

(function initActiveNavLink() {
    const sections = dom.sections;
    const links = dom.navLinks;
    if (!sections.length || !links.length) return;

    window.addEventListener("scroll", () => {
        let currentId = "";

        sections.forEach((section) => {
            if (window.scrollY >= section.offsetTop - 200) {
                currentId = section.id;
            }
        });

        links.forEach((link) => {
            const isActive = link.getAttribute("href") === "#" + currentId;
            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    });
})();

/* =========================================================
   12. CURRENT YEAR
   ========================================================= */

(function initCurrentYear() {
    if (dom.currentYear) {
        dom.currentYear.textContent = new Date().getFullYear();
    }
})();
