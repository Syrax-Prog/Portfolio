        // Mobile menu toggle
        const menuBtn = document.getElementById("menuBtn");
        const menu = document.getElementById("menu");

        menuBtn.addEventListener("click", () => {
            menu.classList.toggle("open");
        });

        // Close menu when clicking outside
        document.addEventListener("click", (e) => {
            if (!menuBtn.contains(e.target) && !menu.contains(e.target)) {
                menu.classList.remove("open");
            }
        });

        // Active navigation link on scroll
        const sections = document.querySelectorAll("section[id]");
        const navLinks = document.querySelectorAll(".nav-link");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute("id");

                        navLinks.forEach((link) => {
                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") === "#" + id
                            );
                        });
                    }
                });
            },
            { rootMargin: "-50% 0px -45% 0px", threshold: 0 }
        );

        sections.forEach((section) => observer.observe(section));

        // Reveal on scroll animation
        const revealElements = document.querySelectorAll(".reveal, .reveal-item");

        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in");
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
        );

        revealElements.forEach((el) => revealObserver.observe(el));

        // Animate skill bars
        const skillBars = document.querySelectorAll(".skill-progress");

        const skillObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const bar = entry.target;
                        const width = bar.getAttribute("data-width");

                        setTimeout(() => {
                            bar.style.width = width;
                        }, 100);

                        skillObserver.unobserve(bar);
                    }
                });
            },
            { threshold: 0.5 }
        );

        skillBars.forEach((bar) => {
            bar.style.width = "0%";
            skillObserver.observe(bar);
        });

        // Scroll to top button
        const scrollTopBtn = document.getElementById("scrollTop");

        window.addEventListener("scroll", () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add("visible");
            } else {
                scrollTopBtn.classList.remove("visible");
            }
        });

        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener("click", function (e) {
                e.preventDefault();

                const target = document.querySelector(this.getAttribute("href"));

                if (target) {
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                    menu.classList.remove("open");
                }
            });
        });

        // Screenshot preview popup
        const previewDialog = document.getElementById("previewDialog");
        const previewImg = document.getElementById("previewImg");
        const previewTitle = document.getElementById("previewTitle");
        const previewCounter = document.getElementById("previewCounter");
        const previewPrev = document.getElementById("previewPrev");
        const previewNext = document.getElementById("previewNext");

        let previewImages = [];
        let previewIndex = 0;

        function showPreview(index) {
            if (previewImages.length === 0) return;

            // Wrap around at both ends
            previewIndex = (index + previewImages.length) % previewImages.length;

            previewImg.src = previewImages[previewIndex];

            previewCounter.textContent =
                previewImages.length > 1
                    ? `${previewIndex + 1} / ${previewImages.length}`
                    : "";
        }

        // Handle image loading errors
        previewImg.addEventListener("error", () => {
            previewCounter.textContent =
                "Could not load: " + previewImages[previewIndex];
        });

        // Open preview popup
        document.querySelectorAll("[data-preview]").forEach((button) => {
            button.addEventListener("click", () => {

                previewImages = button.dataset.preview
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean);

                if (previewImages.length === 0) return;

                const title = button.dataset.title || "Preview";

                previewTitle.textContent = title;
                previewImg.alt = title + " screenshot";

                const multiple = previewImages.length > 1;

                previewPrev.hidden = !multiple;
                previewNext.hidden = !multiple;

                showPreview(0);

                previewDialog.showModal();

                document.body.style.overflow = "hidden";
            });
        });

        // Previous and next screenshots
        previewPrev.addEventListener("click", () => {
            showPreview(previewIndex - 1);
        });

        previewNext.addEventListener("click", () => {
            showPreview(previewIndex + 1);
        });

        // Close popup
        document.getElementById("previewClose").addEventListener("click", () => {
            previewDialog.close();
        });

        // Click backdrop to close popup
        previewDialog.addEventListener("click", (e) => {
            if (e.target === previewDialog) {
                previewDialog.close();
            }
        });

        // Keyboard navigation
        previewDialog.addEventListener("keydown", (e) => {
            if (previewImages.length < 2) return;

            if (e.key === "ArrowLeft") {
                showPreview(previewIndex - 1);
            }

            if (e.key === "ArrowRight") {
                showPreview(previewIndex + 1);
            }
        });

        // Restore scrolling when popup closes
        previewDialog.addEventListener("close", () => {
            document.body.style.overflow = "";
        });

// Portrait intro: reveal the page after a short beat or when skipped.
const introScreen = document.getElementById("introScreen");
let introTimer;

function finishIntro() {
    if (!introScreen || !document.body.classList.contains("intro-active")) return;
    window.clearTimeout(introTimer);

    const brandLogo = document.querySelector(".brand .logo");
    const introPhoto = document.querySelector(".intro-photo");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setBrandPhoto = () => {
        if (!brandLogo) return;
        brandLogo.classList.add("has-avatar");
        brandLogo.replaceChildren(Object.assign(document.createElement("img"), {
            className: "brand-avatar",
            src: "affan.jpg",
            alt: ""
        }));
    };

    if (brandLogo && introPhoto && !reducedMotion && introPhoto.animate) {
        const source = introPhoto.getBoundingClientRect();
        const target = brandLogo.getBoundingClientRect();
        brandLogo.classList.add("has-avatar");
        brandLogo.replaceChildren();
        const flight = introPhoto.cloneNode();
        const dx = target.left - source.left;
        const dy = target.top - source.top;
        const scale = target.width / source.width;

        Object.assign(flight.style, {
            position: "fixed", left: `${source.left}px`, top: `${source.top}px`,
            width: `${source.width}px`, height: `${source.height}px`,
            objectFit: "cover", objectPosition: "center 35%", borderRadius: "50%",
            border: "1px solid rgba(212,169,106,.75)",
            boxShadow: "0 16px 48px rgba(0,0,0,.4)",
            zIndex: "1100", pointerEvents: "none", transformOrigin: "top left"
        });
        document.body.appendChild(flight);

        const animation = flight.animate([
            { transform: "translate(0, 0) scale(1) rotate(0deg)", offset: 0 },
            { transform: `translate(${dx * .58}px, ${dy * .58}px) scale(${1 - (1 - scale) * .58})`, offset: .58 },
            { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, offset: 1 }
        ], { duration: 850, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" });

        animation.onfinish = () => {
            flight.remove();
            setBrandPhoto();
        };
    } else {
        setBrandPhoto();
    }

    introScreen.classList.add("is-leaving");
    document.body.classList.remove("intro-active");
    window.setTimeout(() => introScreen.remove(), 750);
}

if (introScreen) {
    introTimer = window.setTimeout(finishIntro, 1750);
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && document.body.classList.contains("intro-active")) finishIntro();
    }, { once: true });
}
// Reveal project cards on scroll and introduce the most visible one.
const tourGuide = document.getElementById("tourGuide");
const tourGuideTitle = document.getElementById("tourGuideTitle");
const tourGuideDescription = document.getElementById("tourGuideDescription");
const tourItems = document.querySelectorAll(".tour-item");
const tourVisibility = new Map();
let currentTourItem = null;

if (tourItems.length && "IntersectionObserver" in window) {
    const tourObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("tour-visible");
                tourVisibility.set(entry.target, entry.intersectionRatio);
            } else {
                tourVisibility.delete(entry.target);
            }
        });

        const mostVisible = [...tourVisibility.entries()]
            .sort((a, b) => b[1] - a[1])[0]?.[0];

        if (mostVisible) {
            if (mostVisible !== currentTourItem) {
                currentTourItem = mostVisible;
                tourGuideTitle.textContent = mostVisible.dataset.tourTitle;
                tourGuideDescription.textContent = mostVisible.dataset.tourDescription;
            }
            tourGuide.classList.add("is-visible");
            tourGuide.setAttribute("aria-hidden", "false");
        } else {
            currentTourItem = null;
            tourGuide.classList.remove("is-visible");
            tourGuide.setAttribute("aria-hidden", "true");
        }
    }, { threshold: [0, .15, .3, .5, .75] });

    tourItems.forEach((item) => tourObserver.observe(item));
} else {
    tourItems.forEach((item) => item.classList.add("tour-visible"));
}
// Auto-advancing Other Projects carousel with manual controls.
const projectCarousel = document.querySelector("#projects .projects-grid");
const projectSlides = projectCarousel ? [...projectCarousel.querySelectorAll(".project-card")] : [];
const projectDots = [...document.querySelectorAll(".carousel-dot")];
const projectCount = document.getElementById("projectCarouselCount");
const projectPrevious = document.getElementById("projectPrevious");
const projectNext = document.getElementById("projectNext");
let activeProjectSlide = 0;
let projectCarouselTimer;
let carouselPaused = false;
let carouselInView = false;

function showProjectSlide(index) {
    if (!projectSlides.length) return;
    activeProjectSlide = (index + projectSlides.length) % projectSlides.length;
    projectSlides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeProjectSlide;
        slide.hidden = !isActive;
        if (isActive) slide.classList.add("tour-visible");
    });
    projectDots.forEach((dot, dotIndex) => {
        const isActive = dotIndex === activeProjectSlide;
        dot.classList.toggle("is-active", isActive);
        if (isActive) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
    });
    if (projectCount) projectCount.textContent = `${String(activeProjectSlide + 1).padStart(2, "0")} / ${String(projectSlides.length).padStart(2, "0")}`;
}

function stopProjectCarousel() {
    window.clearInterval(projectCarouselTimer);
}

function startProjectCarousel() {
    stopProjectCarousel();
    if (carouselPaused || !carouselInView || projectSlides.length < 2 || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    projectCarouselTimer = window.setInterval(() => showProjectSlide(activeProjectSlide + 1), 5000);
}

if (projectSlides.length) {
    showProjectSlide(0);
    projectPrevious.addEventListener("click", () => { showProjectSlide(activeProjectSlide - 1); startProjectCarousel(); });
    projectNext.addEventListener("click", () => { showProjectSlide(activeProjectSlide + 1); startProjectCarousel(); });
    projectDots.forEach((dot) => dot.addEventListener("click", () => { showProjectSlide(Number(dot.dataset.slide)); startProjectCarousel(); }));
    const projectSection = document.getElementById("projects");
    if ("IntersectionObserver" in window) {
        const carouselObserver = new IntersectionObserver(([entry]) => {
            carouselInView = entry.isIntersecting;
            if (carouselInView) startProjectCarousel();
            else stopProjectCarousel();
        }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
        carouselObserver.observe(projectSection);
    } else {
        carouselInView = true;
    }
    projectSection.addEventListener("mouseenter", () => { carouselPaused = true; stopProjectCarousel(); });
    projectSection.addEventListener("mouseleave", () => { carouselPaused = false; startProjectCarousel(); });
    projectSection.addEventListener("focusin", () => { carouselPaused = true; stopProjectCarousel(); });
    projectSection.addEventListener("focusout", (event) => {
        if (!projectSection.contains(event.relatedTarget)) { carouselPaused = false; startProjectCarousel(); }
    });
    document.addEventListener("visibilitychange", startProjectCarousel);
    startProjectCarousel();
}
// Live Projects carousel, opening on the featured OrderFlow project.
const liveCarousel = document.querySelector(".live-projects-grid");
const liveSlides = liveCarousel ? [...liveCarousel.querySelectorAll(".live-project-card")] : [];
const liveDots = [...document.querySelectorAll("[data-live-slide]")];
const liveCount = document.getElementById("liveCarouselCount");
const livePrevious = document.getElementById("livePrevious");
const liveNext = document.getElementById("liveNext");
let activeLiveSlide = Math.max(0, liveSlides.findIndex((slide) => slide.classList.contains("orderflow-featured")));
let liveCarouselTimer;
let liveCarouselPaused = false;
let liveCarouselInView = false;

function showLiveSlide(index) {
    if (!liveSlides.length) return;
    activeLiveSlide = (index + liveSlides.length) % liveSlides.length;
    liveSlides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeLiveSlide;
        slide.hidden = !isActive;
        if (isActive) slide.classList.add("tour-visible");
    });
    liveDots.forEach((dot, dotIndex) => {
        const isActive = dotIndex === activeLiveSlide;
        dot.classList.toggle("is-active", isActive);
        if (isActive) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
    });
    if (liveCount) liveCount.textContent = `${String(activeLiveSlide + 1).padStart(2, "0")} / ${String(liveSlides.length).padStart(2, "0")}`;
}

function stopLiveCarousel() { window.clearInterval(liveCarouselTimer); }
function startLiveCarousel() {
    stopLiveCarousel();
    if (liveCarouselPaused || !liveCarouselInView || liveSlides.length < 2 || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    liveCarouselTimer = window.setInterval(() => showLiveSlide(activeLiveSlide + 1), 5000);
}

if (liveSlides.length) {
    showLiveSlide(activeLiveSlide);
    livePrevious.addEventListener("click", () => { showLiveSlide(activeLiveSlide - 1); startLiveCarousel(); });
    liveNext.addEventListener("click", () => { showLiveSlide(activeLiveSlide + 1); startLiveCarousel(); });
    liveDots.forEach((dot) => dot.addEventListener("click", () => { showLiveSlide(Number(dot.dataset.liveSlide)); startLiveCarousel(); }));
    const liveSection = document.getElementById("live-projects");
    if ("IntersectionObserver" in window) {
        const liveCarouselObserver = new IntersectionObserver(([entry]) => {
            liveCarouselInView = entry.isIntersecting;
            if (liveCarouselInView) startLiveCarousel();
            else stopLiveCarousel();
        }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
        liveCarouselObserver.observe(liveSection);
    } else {
        liveCarouselInView = true;
    }
    liveSection.addEventListener("mouseenter", () => { liveCarouselPaused = true; stopLiveCarousel(); });
    liveSection.addEventListener("mouseleave", () => { liveCarouselPaused = false; startLiveCarousel(); });
    liveSection.addEventListener("focusin", () => { liveCarouselPaused = true; stopLiveCarousel(); });
    liveSection.addEventListener("focusout", (event) => {
        if (!liveSection.contains(event.relatedTarget)) { liveCarouselPaused = false; startLiveCarousel(); }
    });
    document.addEventListener("visibilitychange", startLiveCarousel);
    startLiveCarousel();
}