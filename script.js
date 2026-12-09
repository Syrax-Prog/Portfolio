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
        const revealElements = document.querySelectorAll(".reveal");

        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in");
                    }
                });
            },
            { threshold: 0.1 }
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
