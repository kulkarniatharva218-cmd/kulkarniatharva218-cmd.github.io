// Execute once the HTML structure is parsed and ready
document.addEventListener("DOMContentLoaded", function () {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // =========================================================================
  // 1. MOBILE NAVIGATION OPEN / CLOSE & ACCESSIBILITY
  // =========================================================================
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-navigation");
  const navLinks = primaryNav ? primaryNav.querySelectorAll("a") : [];

  function setMenuState(isOpen) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    primaryNav.classList.toggle("is-open", isOpen);
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!currentlyOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuState(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
        if (currentlyOpen) {
          setMenuState(false);
          navToggle.focus();
        }
      }
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".site-header")) {
        setMenuState(false);
      }
    });
  }

  // =========================================================================
  // 2. SMOOTH SCROLLING FOR SAME-PAGE ANCHOR LINKS
  // =========================================================================
  const samePageAnchors = document.querySelectorAll('a[href^="#"]');

  samePageAnchors.forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      event.preventDefault();
      targetElement.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });

      if (history.pushState) {
        history.pushState(null, "", targetId);
      }
    });
  });

  // =========================================================================
  // 3. ACTIVE NAVIGATION & CASE STUDY TOC HIGHLIGHTING ON SCROLL
  // =========================================================================
  const sectionsToObserve = document.querySelectorAll("main section[id]");
  const headerNavLinks = document.querySelectorAll(".nav-link");
  const tocLinks = document.querySelectorAll(".toc-list a");

  function setActiveLink(activeId) {
    headerNavLinks.forEach(function (link) {
      const isMatch = link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    tocLinks.forEach(function (link) {
      const isMatch = link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sectionsToObserve.length > 0) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-22% 0px -62% 0px",
        threshold: 0
      }
    );

    sectionsToObserve.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  // =========================================================================
  // 4. PROJECT & CASE STUDY DOMAIN FILTERING (FEATURED + MORE WORK)
  // =========================================================================
  const filterButtons = document.querySelectorAll(".filter-btn");
  const filterableCards = document.querySelectorAll(
    ".project-card[data-category], .more-work-card[data-category]"
  );
  const moreWorkSection = document.getElementById("more-work-section");
  const projectsStatus = document.getElementById("projects-status");

  if (filterButtons.length > 0 && filterableCards.length > 0) {
    function applyFilter(selectedFilter) {
      let visibleCount = 0;
      let visibleMoreWork = 0;

      filterableCards.forEach(function (card) {
        const categories = (card.getAttribute("data-category") || "")
          .split(",")
          .map(function (item) {
            return item.trim().toLowerCase();
          });

        const shouldShow =
          selectedFilter === "all" || categories.includes(selectedFilter);

        card.classList.toggle("is-hidden", !shouldShow);

        if (shouldShow) {
          visibleCount += 1;
          card.classList.add("is-revealed");
          if (card.classList.contains("more-work-card")) {
            visibleMoreWork += 1;
          }
        }
      });

      if (moreWorkSection) {
        moreWorkSection.style.display = visibleMoreWork > 0 ? "" : "none";
      }

      filterButtons.forEach(function (btn) {
        const isActive = btn.getAttribute("data-filter") === selectedFilter;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      if (projectsStatus) {
        const label = visibleCount === 1 ? "item" : "items";
        projectsStatus.textContent =
          "Showing " + visibleCount + " of " + filterableCards.length + " " + label;
      }
    }

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const selected = (button.getAttribute("data-filter") || "all").toLowerCase();
        applyFilter(selected);
      });
    });

    applyFilter("all");
  }

  // =========================================================================
  // 5. COPY EMAIL TO CLIPBOARD + ACCESSIBLE TOAST
  // =========================================================================
  const copyButtons = document.querySelectorAll("[data-copy-email]");
  const toastEl = document.getElementById("toast");
  let toastTimeout = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  function fallbackCopyText(text) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.select();
    let success = false;
    try {
      success = document.execCommand("copy");
    } catch (_err) {
      success = false;
    }
    document.body.removeChild(textArea);
    return success;
  }

  function handleCopyClick(button) {
    const email = button.getAttribute("data-copy-email");
    if (!email) return;

    const labelSpan = button.querySelector(".copy-label");
    const originalLabel = labelSpan ? labelSpan.textContent : button.textContent;

    function onCopied() {
      button.classList.add("is-copied");
      if (labelSpan) {
        labelSpan.textContent = "Copied!";
      }
      showToast("Email copied: " + email);

      window.setTimeout(function () {
        button.classList.remove("is-copied");
        if (labelSpan) {
          labelSpan.textContent = originalLabel;
        }
      }, 2200);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(email)
        .then(onCopied)
        .catch(function () {
          if (fallbackCopyText(email)) {
            onCopied();
          } else {
            showToast("Could not copy automatically — please copy " + email);
          }
        });
    } else if (fallbackCopyText(email)) {
      onCopied();
    } else {
      showToast("Please copy: " + email);
    }
  }

  copyButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      handleCopyClick(button);
    });
  });

  // =========================================================================
  // 6. BACK-TO-TOP BUTTON
  // =========================================================================
  const backToTopButton = document.getElementById("back-to-top");

  if (backToTopButton) {
    function updateBackToTopVisibility() {
      backToTopButton.classList.toggle("is-visible", window.scrollY > 360);
    }

    window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
    updateBackToTopVisibility();

    backToTopButton.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  }

  // =========================================================================
  // 7. SUBTLE PROGRESSIVE REVEAL ANIMATIONS
  // =========================================================================
  const revealTargets = document.querySelectorAll(
    ".skill-card, .experience-card, .project-card, .award-card, .credential-card, .highlight-box"
  );

  if (!prefersReducedMotion && "IntersectionObserver" in window && revealTargets.length > 0) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealTargets.forEach(function (element) {
      element.classList.add("reveal-ready");
      revealObserver.observe(element);
    });
  }

  // =========================================================================
  // 8. AUTOMATIC CURRENT YEAR IN FOOTER
  // =========================================================================
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
});
