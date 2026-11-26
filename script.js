const titles = [
    "DATA<br>ANALYST",
    "DATA<br>STORYTELLER",
    "INSIGHT<br>EXPLORER"
];

let currentIndex = 0;

const changingText = document.getElementById("changing-text");

setInterval(() => {

    changingText.classList.add("fade-out");

    setTimeout(() => {

        currentIndex = (currentIndex + 1) % titles.length;

        changingText.innerHTML = titles[currentIndex];

        changingText.classList.remove("fade-out");
        changingText.classList.add("fade-in");

    }, 500);

}, 3000);
// SECOND PAGE SCROLL ANIMATION

const introElements = document.querySelectorAll(
    ".intro-image, .intro-content"
);

const introObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.2
    }
);

introElements.forEach((element) => {
    introObserver.observe(element);
});
// THIRD SECTION SCROLL ANIMATIONS

const insightElements = document.querySelectorAll(
    ".insights-header, .insight-item"
);

const insightsObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15
    }
);

insightElements.forEach((element, index) => {
    element.style.transitionDelay = `${index * 0.12}s`;
    insightsObserver.observe(element);
});
// HORIZONTAL PROJECT SCROLL ANIMATION

const projectSection = document.querySelector(".projects-section");
const projectWindow = document.querySelector(".projects-window");
const projectTrack = document.querySelector(".projects-track");
const progressFill = document.querySelector(".progress-fill");

let projectScrollDistance = 0;
let dragOffset = 0;

const mobileProjects = window.matchMedia("(max-width: 768px)");

function setupHorizontalProjects() {

    if (!projectSection || !projectTrack || !projectWindow) return;

    // MOBILE — NATIVE TOUCH SCROLL
    if (mobileProjects.matches) {

        projectSection.style.height = "auto";
        projectTrack.style.transform = "none";

        updateMobileProgress();
        return;
    }

    // DESKTOP — ORIGINAL HORIZONTAL SCROLL
    projectTrack.style.transform = "translate3d(0, 0, 0)";

    const trackWidth = projectTrack.scrollWidth;
    const windowWidth = projectWindow.clientWidth;

    projectScrollDistance = Math.max(
        0,
        trackWidth - windowWidth
    );

    projectSection.style.height =
        `${window.innerHeight + projectScrollDistance}px`;

    updateHorizontalProjects();
}

function updateHorizontalProjects() {

    if (!projectSection || !projectTrack) return;
    if (mobileProjects.matches) return;

    const sectionTop =
        projectSection.getBoundingClientRect().top;

    const scrolled = Math.max(
        0,
        Math.min(-sectionTop, projectScrollDistance)
    );

    const finalScroll = Math.max(
        0,
        Math.min(scrolled + dragOffset, projectScrollDistance)
    );

    const progress = projectScrollDistance > 0
        ? finalScroll / projectScrollDistance
        : 0;

    projectTrack.style.transform =
        `translate3d(${-finalScroll}px, 0, 0)`;

    if (progressFill) {
        progressFill.style.width = `${progress * 100}%`;
    }
}

// MOBILE PROGRESS
function updateMobileProgress() {

    if (!mobileProjects.matches || !projectWindow) return;

    const maxScroll =
        projectWindow.scrollWidth - projectWindow.clientWidth;

    const progress = maxScroll > 0
        ? projectWindow.scrollLeft / maxScroll
        : 0;

    if (progressFill) {
        progressFill.style.width = `${progress * 100}%`;
    }
}

// LAPTOP TOUCHPAD — HORIZONTAL TWO-FINGER SWIPE
projectWindow?.addEventListener("wheel", (e) => {

    if (mobileProjects.matches) return;

    // Detect horizontal touchpad movement
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {

        e.preventDefault();

        const sectionTop =
            projectSection.getBoundingClientRect().top;

        const scrolled = Math.max(
            0,
            Math.min(-sectionTop, projectScrollDistance)
        );

        dragOffset += e.deltaX;

        // Keep scrolling within project limits
        dragOffset = Math.max(
            -scrolled,
            Math.min(
                dragOffset,
                projectScrollDistance - scrolled
            )
        );

        updateHorizontalProjects();
    }

}, { passive: false });

// DESKTOP — MOUSE DRAG
let isDragging = false;
let startX = 0;
let startDragOffset = 0;

projectWindow?.addEventListener("pointerdown", (e) => {

    if (mobileProjects.matches) return;
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    isDragging = true;
    startX = e.clientX;
    startDragOffset = dragOffset;

    projectWindow.setPointerCapture(e.pointerId);
    projectWindow.classList.add("is-dragging");

});

projectWindow?.addEventListener("pointermove", (e) => {

    if (!isDragging) return;

    const movement = startX - e.clientX;

    dragOffset = Math.max(
        -projectScrollDistance,
        Math.min(
            startDragOffset + movement,
            projectScrollDistance
        )
    );

    updateHorizontalProjects();

});

function stopProjectDragging() {

    isDragging = false;
    projectWindow?.classList.remove("is-dragging");

}

projectWindow?.addEventListener("pointerup", stopProjectDragging);
projectWindow?.addEventListener("pointercancel", stopProjectDragging);
projectWindow?.addEventListener("lostpointercapture", stopProjectDragging);

// EVENT LISTENERS
window.addEventListener(
    "scroll",
    updateHorizontalProjects,
    { passive: true }
);

projectWindow?.addEventListener(
    "scroll",
    updateMobileProgress,
    { passive: true }
);

window.addEventListener("resize", setupHorizontalProjects);
window.addEventListener("load", setupHorizontalProjects);

setupHorizontalProjects();
/* ==========================================
   TECHNOLOGIES — SILVER REVEAL ANIMATION
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".technologies-section");
    const cards = document.querySelectorAll(".technology-card");

    if (!section || !cards.length) return;

    // Initial card appearance
    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(25px)";
        card.style.transition =
            "opacity 0.7s ease, transform 0.7s ease, border-color 0.4s ease, box-shadow 0.4s ease";
        card.style.transitionDelay = `${index * 100}ms`;
    });

    // Reveal cards when the section enters the screen
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    cards.forEach((card) => {
                        card.style.opacity = "1";
                        card.style.transform = "translateY(0)";
                    });

                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });

        observer.observe(section);
    } else {
        cards.forEach((card) => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        });
    }
});
/* ==========================================
   THE FOUNDATION — CURVED TIMELINE INTERACTION
========================================== */

(function () {

    const educationSection =
        document.querySelector(".education-section");

    const timeline =
        document.querySelector(".education-timeline");

    if (!educationSection || !timeline) return;


    /* DRAW THE CURVE WHEN SECTION ENTERS VIEW */

    if ("IntersectionObserver" in window) {

        const educationObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        educationSection.classList.add("is-visible");

                        observer.unobserve(educationSection);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        educationObserver.observe(educationSection);

    } else {

        educationSection.classList.add("is-visible");

    }


    /* MOUSE MOVEMENT INTERACTION */

    const curve = timeline.querySelector(".timeline-draw");

    if (!curve) return;

    function handlePointerMove(event) {

        const rect = timeline.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const svgX = (x / rect.width) * 1000;
        const svgY = (y / rect.height) * 650;

        const point = curve.getPointAtLength(
            Math.min(
                curve.getTotalLength(),
                Math.max(0, (svgY / 650) * curve.getTotalLength())
            )
        );

        const distance = Math.hypot(
            point.x - svgX,
            point.y - svgY
        );

        if (distance < 100) {
            timeline.classList.add("is-interacting");
        } else {
            timeline.classList.remove("is-interacting");
        }

    }

    timeline.addEventListener("pointermove", handlePointerMove);

    timeline.addEventListener("pointerleave", () => {
        timeline.classList.remove("is-interacting");
    });

})();
/* ==========================================
   CONTACT SECTION — HANDWRITING ANIMATION
========================================== */

(function () {

    const contactSection = document.querySelector(".contact-section");

    if (!contactSection) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
        contactSection.classList.add("contact-visible");
        return;
    }

    function startContactAnimation() {
        contactSection.classList.add("contact-visible");
    }

    if ("IntersectionObserver" in window) {

        const contactObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {
                        startContactAnimation();
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.2
            }
        );

        contactObserver.observe(contactSection);

    } else {
        startContactAnimation();
    }

})();