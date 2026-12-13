/* =========================================
   SCHOOL 021 — BADGES & INLINE LABELS
   Interactive functionality
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =========================================
       01. ELEMENT REFERENCES
    ========================================= */

    const badgeTextInput = document.getElementById("badgeText");
    const badgeSizeSelect = document.getElementById("badgeSize");
    const badgePreview = document.getElementById("badgePreview");

    const colorOptions = document.querySelectorAll(".color-option");
    const shapeOptions = document.querySelectorAll(".shape-option");

    const resetButton = document.getElementById("resetBadge");
    const previewShapeLabel = document.getElementById("previewShapeLabel");

    const navLinks = document.querySelectorAll(".nav-link");
    const lessonSections = document.querySelectorAll(".lesson-section");

    /* =========================================
       02. DEFAULT PLAYGROUND SETTINGS
    ========================================= */

    const defaultSettings = {
        text: "NEW BADGE",
        color: "coral",
        size: "medium",
        shape: "square",
    };

    const badgeSettings = {
        ...defaultSettings,
    };

    const colorClasses = [
        "badge-coral",
        "badge-blue",
        "badge-green",
        "badge-dark",
    ];

    const shapeClasses = ["shape-square", "shape-rounded", "shape-pill"];

    const sizeClasses = ["size-small", "size-medium", "size-large"];

    /* =========================================
       03. UPDATE BADGE TEXT
    ========================================= */

    function updateBadgeText() {
        if (!badgeTextInput || !badgePreview) return;

        const value = badgeTextInput.value.trim();

        badgeSettings.text = value || "YOUR BADGE";

        // Use textContent instead of innerHTML.
        // This prevents user-entered text from being interpreted as HTML.
        badgePreview.textContent = badgeSettings.text;
    }

    /* =========================================
       04. UPDATE BADGE COLOR
    ========================================= */

    function updateBadgeColor(color) {
        if (!badgePreview) return;

        const isValidColor = colorClasses.includes(`badge-${color}`);

        if (!isValidColor) return;

        badgeSettings.color = color;

        // Remove previous color class.
        badgePreview.classList.remove(...colorClasses);

        // Apply selected color.
        badgePreview.classList.add(`badge-${color}`);

        // Update button states.
        colorOptions.forEach((option) => {
            const isSelected = option.dataset.color === color;

            option.classList.toggle("selected", isSelected);
            option.setAttribute("aria-pressed", String(isSelected));
        });
    }

    /* =========================================
       05. UPDATE BADGE SIZE
    ========================================= */

    function updateBadgeSize(size) {
        if (!badgePreview) return;

        const className = `size-${size}`;

        if (!sizeClasses.includes(className)) return;

        badgeSettings.size = size;

        // Remove previous size class.
        badgePreview.classList.remove(...sizeClasses);

        // Apply selected size.
        badgePreview.classList.add(className);
    }

    /* =========================================
       06. UPDATE BADGE SHAPE
    ========================================= */

    function updateBadgeShape(shape) {
        if (!badgePreview) return;

        const className = `shape-${shape}`;

        if (!shapeClasses.includes(className)) return;

        badgeSettings.shape = shape;

        // Remove previous shape class.
        badgePreview.classList.remove(...shapeClasses);

        // Apply selected shape.
        badgePreview.classList.add(className);

        // Update button states.
        shapeOptions.forEach((option) => {
            const isSelected = option.dataset.shape === shape;

            option.classList.toggle("selected", isSelected);
            option.setAttribute("aria-pressed", String(isSelected));
        });

        updatePreviewLabel();
    }

    /* =========================================
       07. UPDATE PREVIEW INFORMATION
    ========================================= */

    function updatePreviewLabel() {
        if (!previewShapeLabel) return;

        const shapeName = badgeSettings.shape.toUpperCase();
        const sizeName = badgeSettings.size.toUpperCase();

        previewShapeLabel.textContent = `${shapeName} / ${sizeName}`;
    }

    /* =========================================
       08. COLOR BUTTON EVENTS
    ========================================= */

    colorOptions.forEach((option) => {
        option.addEventListener("click", () => {
            const selectedColor = option.dataset.color;

            updateBadgeColor(selectedColor);
        });
    });

    /* =========================================
       09. SHAPE BUTTON EVENTS
    ========================================= */

    shapeOptions.forEach((option) => {
        option.addEventListener("click", () => {
            const selectedShape = option.dataset.shape;

            updateBadgeShape(selectedShape);
        });
    });

    /* =========================================
       10. TEXT INPUT EVENT
    ========================================= */

    if (badgeTextInput) {
        badgeTextInput.addEventListener("input", updateBadgeText);
    }

    /* =========================================
       11. SIZE SELECT EVENT
    ========================================= */

    if (badgeSizeSelect) {
        badgeSizeSelect.addEventListener("change", () => {
            updateBadgeSize(badgeSizeSelect.value);
            updatePreviewLabel();
        });
    }

    /* =========================================
       12. RESET PLAYGROUND
    ========================================= */

    function resetPlayground() {
        // Restore settings object.
        Object.assign(badgeSettings, defaultSettings);

        // Restore text input.
        if (badgeTextInput) {
            badgeTextInput.value = defaultSettings.text;
        }

        // Restore size selector.
        if (badgeSizeSelect) {
            badgeSizeSelect.value = defaultSettings.size;
        }

        // Restore badge text.
        updateBadgeText();

        // Restore badge appearance.
        updateBadgeColor(defaultSettings.color);
        updateBadgeSize(defaultSettings.size);
        updateBadgeShape(defaultSettings.shape);

        // Refresh preview information.
        updatePreviewLabel();
    }

    if (resetButton) {
        resetButton.addEventListener("click", resetPlayground);
    }

    /* =========================================
       13. INITIALIZE PLAYGROUND
    ========================================= */

    function initializePlayground() {
        updateBadgeText();
        updateBadgeColor(badgeSettings.color);
        updateBadgeSize(badgeSettings.size);
        updateBadgeShape(badgeSettings.shape);
        updatePreviewLabel();
    }

    initializePlayground();

    /* =========================================
   14. ACTIVE NAVIGATION / SCROLLSPY
========================================= */

    const navigationLinks = [...navLinks];

    const navigationTargets = navigationLinks
        .map((link) => {
            const href = link.getAttribute("href");

            if (!href || !href.startsWith("#")) return null;

            const target = document.getElementById(href.slice(1));

            if (!target) {
                console.warn(`Navigation target not found: ${href}`);
                return null;
            }

            return {
                link,
                target,
            };
        })
        .filter(Boolean);

    let scrollTicking = false;

    /* =========================================
   15. SET ACTIVE NAVIGATION ITEM
========================================= */

    function setActiveNavigation(sectionId) {
        navigationTargets.forEach(({ link, target }) => {
            const isActive = target.id === sectionId;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    /* =========================================
   16. GET ACTIVATION LINE
========================================= */

    function getActivationLine() {
        const header = document.querySelector(".site-header");
        const sidebar = document.querySelector(".lesson-sidebar");

        const headerBottom = header ? header.getBoundingClientRect().bottom : 0;

        let activationLine = headerBottom + 35;

        // On mobile, the horizontal navigation is sticky
        // and occupies space below the header.
        if (window.matchMedia("(max-width: 820px)").matches && sidebar) {
            const sidebarBottom = sidebar.getBoundingClientRect().bottom;

            activationLine = Math.max(activationLine, sidebarBottom + 24);
        }

        return activationLine;
    }

    /* =========================================
   17. DETECT CURRENT SECTION
========================================= */

    function updateActiveNavigation() {
        if (!navigationTargets.length) return;

        const activationLine = getActivationLine();

        let activeSection = navigationTargets[0].target;

        // Find the last section whose top has crossed
        // the activation line.
        navigationTargets.forEach(({ target }) => {
            const rect = target.getBoundingClientRect();

            if (rect.top <= activationLine) {
                activeSection = target;
            }
        });

        // Ensure the final section becomes active
        // when the user reaches the bottom of the page.
        const scrollPosition = window.scrollY + window.innerHeight;

        const pageHeight = document.documentElement.scrollHeight;

        if (scrollPosition >= pageHeight - 3) {
            activeSection =
                navigationTargets[navigationTargets.length - 1].target;
        }

        setActiveNavigation(activeSection.id);
    }

    /* =========================================
   18. THROTTLED SCROLL HANDLER
========================================= */

    function requestNavigationUpdate() {
        if (scrollTicking) return;

        scrollTicking = true;

        window.requestAnimationFrame(() => {
            updateActiveNavigation();
            scrollTicking = false;
        });
    }

    window.addEventListener("scroll", requestNavigationUpdate, {
        passive: true,
    });

    window.addEventListener("resize", requestNavigationUpdate);

    /* =========================================
   19. NAVIGATION CLICK EVENTS
========================================= */

    navigationTargets.forEach(({ link, target }) => {
        link.addEventListener("click", () => {
            // Immediately reflect the selected destination.
            setActiveNavigation(target.id);

            // Recalculate after the browser begins navigation.
            requestNavigationUpdate();
        });
    });

    /* =========================================
   20. INITIAL NAVIGATION STATE
========================================= */

    function initializeNavigation() {
        // Respect an existing URL hash when it matches a lesson section.
        const hash = window.location.hash.slice(1);

        const hashTarget = navigationTargets.find(
            ({ target }) => target.id === hash,
        );

        if (hashTarget) {
            setActiveNavigation(hashTarget.target.id);
        }

        updateActiveNavigation();
    }

    initializeNavigation();

    console.log(
        "%c SCHOOL/LAB — LESSON 021 ",
        "background: #30342f; color: #f5f2ec; padding: 8px 12px; border-radius: 4px;",
    );

    console.log(
        "%c Badges, Inline Labels & Pill Shapes ",
        "color: #ed765d; font-weight: bold;",
    );
});
