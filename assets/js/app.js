/* ==================================================
   TRANSCELL MEDICAL CENTER
   Main JavaScript
================================================== */

"use strict";


/* ==================== 01. DOM ELEMENTS ==================== */

const header = document.getElementById("header");
const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".navbar a");

const mobileBreakpoint = window.matchMedia("(max-width: 1100px)");


/* ==================== 02. MOBILE NAVIGATION ==================== */

function setMenuState(isOpen) {

    hamburger.classList.toggle("active", isOpen);
    navbar.classList.toggle("active", isOpen);

    hamburger.setAttribute("aria-expanded", String(isOpen));

    hamburger.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

}

hamburger.addEventListener("click", () => {

    const isOpen = hamburger.classList.contains("active");

    setMenuState(!isOpen);

});


/* ==================== 03. CLOSE MENU ON LINK CLICK ==================== */

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        setMenuState(false);

    });

});


/* ==================== 04. CLOSE MENU ON OUTSIDE CLICK ==================== */

document.addEventListener("click", (event) => {

    const clickedInsideHeader = header.contains(event.target);

    if (!clickedInsideHeader) {

        setMenuState(false);

    }

});


/* ==================== 05. CLOSE MENU WITH ESCAPE ==================== */

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        hamburger.classList.contains("active")
    ) {

        setMenuState(false);
        hamburger.focus();

    }

});


/* ==================== 06. RESPONSIVE MENU RESET ==================== */

mobileBreakpoint.addEventListener("change", () => {

    setMenuState(false);

});


/* ==================== 07. HEADER SCROLL EFFECT ==================== */

function updateHeader() {

    header.classList.toggle("scrolled", window.scrollY > 20);

}

window.addEventListener("scroll", updateHeader, {
    passive: true
});

updateHeader();

/* ==================== 08. DYNAMIC COPYRIGHT YEAR ==================== */

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}

/* ==================================================
   ANIMATED STATISTICS COUNTER
================================================== */

(function initStatistics() {

    const statisticsSection =
        document.querySelector('.statistics-section');

    // Only run on pages containing the statistics section
    if (!statisticsSection) return;

    const counters =
        statisticsSection.querySelectorAll('.statistic-number');

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    const numberFormatter = new Intl.NumberFormat('en-US');

    let hasAnimated = false;


    /* ==================== FORMAT NUMBER ==================== */

    function formatNumber(number) {

        return numberFormatter.format(number);

    }


    /* ==================== COUNTER ANIMATION ==================== */

    function animateCounter(counter, duration = 2200) {

        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target) || target < 0) return;

        let startTime = null;

        counter.textContent = '0';


        function updateCounter(currentTime) {

            if (startTime === null) {

                startTime = currentTime;

            }

            const elapsedTime = currentTime - startTime;

            const progress = Math.min(
                elapsedTime / duration,
                1
            );


            // Smooth ease-out animation
            const easedProgress =
                1 - Math.pow(1 - progress, 3);


            const currentValue = Math.floor(
                target * easedProgress
            );


            counter.textContent = formatNumber(currentValue);


            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent = formatNumber(target);

            }

        }

        requestAnimationFrame(updateCounter);

    }


    /* ==================== START STATISTICS ==================== */

    function startStatistics() {

        if (hasAnimated) return;

        hasAnimated = true;

        statisticsSection.classList.add('statistics-visible');


        counters.forEach((counter, index) => {

            const target = Number(counter.dataset.target);

            if (!Number.isFinite(target) || target < 0) return;


            if (reducedMotion.matches) {

                counter.textContent = formatNumber(target);

                return;

            }


            counter.textContent = '0';


            setTimeout(() => {

                animateCounter(counter, 2200);

            }, index * 150);

        });

    }


    /* ==================== ACCESSIBILITY ==================== */

    if (reducedMotion.matches) {

        startStatistics();

        return;

    }


    /* ==================== BROWSER FALLBACK ==================== */

    if (!('IntersectionObserver' in window)) {

        startStatistics();

        return;

    }


    /* ==================== PREPARE ANIMATION ==================== */

    statisticsSection.classList.add('statistics-ready');


    /* ==================== SCROLL OBSERVER ==================== */

    const statisticsObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    startStatistics();

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );


    statisticsObserver.observe(statisticsSection);

})();


/* ==================================================
   HOMEPAGE CTA SCROLL ANIMATION
================================================== */

(function initHomeCTA() {

    const ctaSection = document.querySelector('.home-cta');

    // Only run on pages containing the CTA section
    if (!ctaSection) return;


    /* ==================== REDUCED MOTION ==================== */

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    if (
        reducedMotion.matches ||
        !('IntersectionObserver' in window)
    ) {
        return;
    }


    /* ==================== PREPARE ANIMATION ==================== */

    ctaSection.classList.add('cta-ready');


    /* ==================== SCROLL OBSERVER ==================== */

    const ctaObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('cta-visible');

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );


    /* ==================== START OBSERVING ==================== */

    ctaObserver.observe(ctaSection);

})();


/* ==================================================
   ABOUT US - OUR MISSION SCROLL ANIMATION
================================================== */

(function initAboutMission() {

    const missionSection =
        document.querySelector(".about-mission");

    // Only run on pages containing the mission section
    if (!missionSection) return;


    /* ==================== REDUCED MOTION ==================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }


    /* ==================== PREPARE ANIMATION ==================== */

    missionSection.classList.add("mission-ready");


    /* ==================== SCROLL OBSERVER ==================== */

    const missionObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("mission-visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );


    /* ==================== START OBSERVING ==================== */

    missionObserver.observe(missionSection);

})();


/* ==================================================
   ABOUT US - OUR VISION SCROLL ANIMATION
================================================== */

(function initAboutVision() {

    const visionSection =
        document.querySelector(".about-vision");

    // Only run on pages containing the vision section
    if (!visionSection) return;


    /* ==================== REDUCED MOTION ==================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }


    /* ==================== SCROLL OBSERVER ==================== */

    const visionObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "vision-visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0,
            rootMargin: "0px 0px -60px 0px"
        }

    );


    /* ==================== PREPARE ANIMATION ==================== */

    visionSection.classList.add("vision-ready");


    /* ==================== START OBSERVING ==================== */

    visionObserver.observe(visionSection);

})();

/* ==================================================
   ABOUT US - WHY TRANSCELL SCROLL ANIMATION
================================================== */

(function initAboutWhy() {

    const whySection =
        document.querySelector(".about-why");

    // Only run on pages containing this section
    if (!whySection) return;


    /* ==================== REDUCED MOTION ==================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }


    /* ==================== SCROLL OBSERVER ==================== */

    const whyObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("why-visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0,
            rootMargin: "0px 0px -60px 0px"
        }

    );


    /* ==================== PREPARE ANIMATION ==================== */

    whySection.classList.add("why-ready");


    /* ==================== START OBSERVING ==================== */

    whyObserver.observe(whySection);

})();


/* ==================================================
   ABOUT US - TREATMENT PROCESS SCROLL ANIMATION
================================================== */

(function initAboutProcess() {

    const processSection =
        document.querySelector(".about-process");

    // Only run on pages containing this section
    if (!processSection) return;


    /* ==================== REDUCED MOTION ==================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }


    /* ==================== SCROLL OBSERVER ==================== */

    const processObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "process-visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0,
            rootMargin: "0px 0px -60px 0px"
        }

    );


    /* ==================== PREPARE ANIMATION ==================== */

    processSection.classList.add("process-ready");


    /* ==================== START OBSERVING ==================== */

    processObserver.observe(processSection);

})();



/* ==================================================
   ABOUT US - FAQ ACCORDION
================================================== */

(function initAboutFAQ() {

    const faqSection =
        document.querySelector(".about-faq");

    // Only run on pages containing the FAQ section
    if (!faqSection) return;


    const faqItems =
        faqSection.querySelectorAll(".about-faq-item");


    /* ==================== ACCORDION FUNCTIONALITY ==================== */

    faqItems.forEach((item) => {

        const button =
            item.querySelector(".about-faq-button");

        const answer =
            item.querySelector(".about-faq-answer");

        if (!button || !answer) return;


        /* ==================== SET INITIAL STATE ==================== */

        const initiallyOpen =
            button.getAttribute("aria-expanded") === "true";

        item.classList.toggle("active", initiallyOpen);

        answer.inert = !initiallyOpen;


        /* ==================== TOGGLE QUESTION ==================== */

        button.addEventListener("click", () => {

            const isOpen =
                button.getAttribute("aria-expanded") === "true";

            const nextState = !isOpen;


            /* ==================== UPDATE ACTIVE CLASS ==================== */

            item.classList.toggle("active", nextState);


            /* ==================== UPDATE ACCESSIBILITY ==================== */

            button.setAttribute(
                "aria-expanded",
                String(nextState)
            );

            answer.inert = !nextState;

        });

    });


    /* ==================================================
       FAQ SCROLL ENTRANCE ANIMATION
    ================================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ==================== BROWSER FALLBACK ==================== */

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }


    /* ==================== SCROLL OBSERVER ==================== */

    const faqObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "faq-visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0,
            rootMargin: "0px 0px -60px 0px"
        }

    );


    /* ==================== PREPARE ANIMATION ==================== */

    faqSection.classList.add("faq-ready");


    /* ==================== START OBSERVING ==================== */

    faqObserver.observe(faqSection);

})();


/* ==================================================
   STEM CELL PAGE - OVERVIEW SCROLL ANIMATION
================================================== */

(function initStemCellOverview() {

    const overviewSection =
        document.querySelector(".stem-cell-overview");

    // Only run on pages containing this section
    if (!overviewSection) return;


    /* ==================== REDUCED MOTION ==================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ==================== BROWSER FALLBACK ==================== */

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }


    /* ==================== SCROLL OBSERVER ==================== */

    const overviewObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "overview-visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0,
            rootMargin: "0px 0px -60px 0px"
        }

    );


    /* ==================== PREPARE ANIMATION ==================== */

    overviewSection.classList.add("overview-ready");


    /* ==================== START OBSERVING ==================== */

    overviewObserver.observe(overviewSection);

})();


/* ==================================================
   STEM CELL PAGE - APPLICATIONS SCROLL ANIMATION
================================================== */

(function initStemCellApplications() {

    const applicationsSection =
        document.querySelector(".stem-cell-applications");


    // Only run on pages containing this section
    if (!applicationsSection) return;


    /* ==================== REDUCED MOTION ==================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ==================== BROWSER FALLBACK ==================== */

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }


    /* ==================== SCROLL OBSERVER ==================== */

    const applicationsObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "applications-visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0,
            rootMargin: "0px 0px -60px 0px"
        }

    );


    /* ==================== PREPARE ANIMATION ==================== */

    applicationsSection.classList.add(
        "applications-ready"
    );


    /* ==================== START OBSERVING ==================== */

    applicationsObserver.observe(applicationsSection);

})();


/* ==================================================
   STEM CELL PAGE - THERAPY METHODS SCROLL ANIMATION
================================================== */

(function initStemCellMethods() {

    const methodsSection =
        document.querySelector(".stem-cell-methods");


    // Only run on pages containing this section
    if (!methodsSection) return;


    /* ==================== REDUCED MOTION ==================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ==================== BROWSER FALLBACK ==================== */

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }


    /* ==================== SCROLL OBSERVER ==================== */

    const methodsObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "methods-visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0,
            rootMargin: "0px 0px -60px 0px"
        }

    );


    /* ==================== PREPARE ANIMATION ==================== */

    methodsSection.classList.add("methods-ready");


    /* ==================== START OBSERVING ==================== */

    methodsObserver.observe(methodsSection);

})();


/* ==================================================
   STEM CELL PAGE - THREE PILLARS SCROLL ANIMATION
================================================== */

(function initStemPillars() {

    const pillarsSection =
        document.querySelector(".stem-pillars-section");


    // Only run on pages containing the pillars section
    if (!pillarsSection) return;


    const pillarCards =
        pillarsSection.querySelectorAll(".stem-pillar-card");


    /* ==================== REDUCED MOTION ==================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ==================== BROWSER FALLBACK ==================== */

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }


    /* ==================== SCROLL OBSERVER ==================== */

    const pillarsObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "pillar-card-visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );


    /* ==================== PREPARE ANIMATION ==================== */

    pillarsSection.classList.add("pillars-ready");


    /* ==================== OBSERVE EACH CARD ==================== */

    pillarCards.forEach((card) => {

        pillarsObserver.observe(card);

    });

})();


/* ==================================================
   CONTACT PAGE - CONTACT FORM
   Frontend Demonstration
================================================== */

(function initContactForm() {

    /* ==================== DOM ELEMENTS ==================== */

    const contactForm =
        document.getElementById("contact-form");

    const submitButton =
        document.getElementById("contact-submit-btn");

    const successMessage =
        document.getElementById("contact-form-success");

    const sendAnotherButton =
        document.getElementById("contact-send-another");

    const phoneInput =
        document.getElementById("contact-phone");

    const fullNameInput =
        document.getElementById("contact-full-name");


    /* ==================== PAGE CHECK ==================== */

    // Only run on the Contact Us page.

    if (
        !contactForm ||
        !submitButton ||
        !successMessage ||
        !sendAnotherButton ||
        !phoneInput ||
        !fullNameInput
    ) {
        return;
    }


    const submitText = submitButton.querySelector(
        ".contact-submit-text"
    );

    const formHeading = contactForm
        .closest(".contact-form-panel")
        .querySelector(".contact-form-heading");

    let isSubmitting = false;


    /* ==================================================
       PHONE NUMBER VALIDATION
    ================================================== */

    function validatePhoneNumber() {

        let phoneNumber = phoneInput.value.replace(/\D/g, "");

        // Remove an optional Lebanese domestic leading zero.

        if (phoneNumber.startsWith("0")) {

            phoneNumber = phoneNumber.substring(1);

        }

        // Basic validation for Lebanese national numbers.
        // Accepts 7 or 8 digits without the +961 country code.

        const isValid = /^[1-9]\d{6,7}$/.test(phoneNumber);


        if (!isValid) {

            phoneInput.setCustomValidity(
                "Please enter a valid Lebanese phone number without +961."
            );

        } else {

            phoneInput.setCustomValidity("");

        }

        return isValid;

    }


    /* ==================== PHONE INPUT EVENT ==================== */

    phoneInput.addEventListener("input", () => {

        // Allow numbers, spaces, parentheses and hyphens.

        phoneInput.value = phoneInput.value.replace(
            /[^\d\s()-]/g,
            ""
        );

        phoneInput.setCustomValidity("");

    });


    /* ==================================================
       FORM SUBMISSION
    ================================================== */

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();


        /* ==================== PREVENT DOUBLE SUBMISSION ==================== */

        if (isSubmitting) return;


        /* ==================== VALIDATE PHONE ==================== */

        if (!validatePhoneNumber()) {

            phoneInput.reportValidity();

            return;

        }


        /* ==================== VALIDATE FORM ==================== */

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }


        /* ==================== START LOADING ==================== */

        isSubmitting = true;

        submitButton.disabled = true;

        submitButton.classList.add("is-loading");

        submitButton.setAttribute("aria-busy", "true");

        submitText.textContent = "Processing...";


        /* ==================================================
           SIMULATED SUBMISSION
           No information is sent or stored.
        ================================================== */

        setTimeout(() => {


            /* ==================== RESET FORM ==================== */

            contactForm.reset();

            phoneInput.setCustomValidity("");


            /* ==================== RESET BUTTON ==================== */

            submitButton.disabled = false;

            submitButton.classList.remove("is-loading");

            submitButton.removeAttribute("aria-busy");

            submitText.textContent = "Submit Message";

            isSubmitting = false;


            /* ==================== HIDE FORM ==================== */

            contactForm.hidden = true;

            if (formHeading) {

                formHeading.hidden = true;

            }


            /* ==================== SHOW SUCCESS MESSAGE ==================== */

            successMessage.hidden = false;

            successMessage.focus();


        }, 1200);

    });


    /* ==================================================
       SEND ANOTHER MESSAGE
    ================================================== */

    sendAnotherButton.addEventListener("click", () => {


        /* ==================== HIDE SUCCESS MESSAGE ==================== */

        successMessage.hidden = true;


        /* ==================== SHOW FORM ==================== */

        contactForm.hidden = false;

        if (formHeading) {

            formHeading.hidden = false;

        }


        /* ==================== FOCUS FIRST INPUT ==================== */

        fullNameInput.focus();

    });

})();