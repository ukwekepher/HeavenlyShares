
/*
 * HEAVENLY SHARES — JavaScript Integration
 * WhatsApp: +234 814 737 6573
 */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // Official Heavenly Shares WhatsApp number.
  // Use country code and digits only.
  const WHATSAPP_NUMBER = "2348147376573";

  /* =========================================
     1. MOBILE NAVIGATION
  ========================================= */
  const menuToggle = document.getElementById("menu-toggle");
  const navigation = document.getElementById("primary-navigation");

  if (menuToggle && navigation) {
    function closeMenu() {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
      );
      navigation.classList.remove("is-open");
    }

    function openMenu() {
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute(
        "aria-label",
        "Close navigation menu"
      );
      navigation.classList.add("is-open");
    }

    menuToggle.addEventListener("click", () => {
      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    navigation.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", (event) => {
      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      if (
        isOpen &&
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 800) {
        closeMenu();
      }
    });
  }

  /* =========================================
     2. TESTIMONY READ MORE / READ LESS
  ========================================= */
  document
    .querySelectorAll(".testimony-card .read-more")
    .forEach((button) => {
      const card = button.closest(".testimony-card");

      if (!card) return;

      button.addEventListener("click", () => {
        const expanded = card.classList.toggle("is-expanded");

        button.setAttribute(
          "aria-expanded",
          String(expanded)
        );

        const symbol = button.querySelector("span");

        button.firstChild.textContent = expanded
          ? "Read less "
          : "Read more ";

        if (symbol) {
          symbol.textContent = expanded ? "−" : "＋";
        }
      });
    });

  /* =========================================
     3. WHATSAPP TESTIMONY SUBMISSION
  ========================================= */
  const testimonyForm =
    document.getElementById("testimony-form");

  const feedback =
    document.getElementById("form-feedback");

  const nameInput =
    document.getElementById("visitor-name");

  const locationInput =
    document.getElementById("visitor-location");

  const testimonyInput =
    document.getElementById("visitor-testimony");

  const consentInput =
    document.getElementById("publication-consent");

  function showFeedback(message, type = "") {
    if (!feedback) return;

    feedback.textContent = message;

    feedback.classList.remove(
      "is-error",
      "is-success"
    );

    if (type === "error") {
      feedback.classList.add("is-error");
    }

    if (type === "success") {
      feedback.classList.add("is-success");
    }
  }

  if (testimonyForm) {
    testimonyForm.addEventListener("submit", (event) => {
      event.preventDefault();

      // Check required fields and browser validation.
      if (!testimonyForm.checkValidity()) {
        testimonyForm.reportValidity();

        showFeedback(
          "Please complete all required fields and agree to the publication review terms.",
          "error"
        );

        return;
      }

      const name = nameInput?.value.trim() || "";
      const location = locationInput?.value.trim() || "";
      const testimony = testimonyInput?.value.trim() || "";
      const consentGiven = Boolean(consentInput?.checked);

      if (
        !name ||
        !location ||
        testimony.length < 20
      ) {
        showFeedback(
          "Please enter your name, location, and a testimony of at least 20 characters.",
          "error"
        );

        return;
      }

      if (!consentGiven) {
        showFeedback(
          "Please confirm that your testimony may be reviewed for possible publication.",
          "error"
        );

        consentInput?.focus();
        return;
      }

      // Confirm that the WhatsApp number is valid.
      if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
        showFeedback(
          "WhatsApp has not been configured correctly. Please contact the website administrator.",
          "error"
        );

        return;
      }

      // Prepare the message for the visitor.
      const message = [
        "Hello Heavenly Shares,",
        "",
        "I would like to submit my testimony for review.",
        "",
        `Name: ${name}`,
        `Location: ${location}`,
        "",
        "My testimony:",
        testimony,
        "",
        "I agree that this submission may be reviewed for possible publication."
      ].join("\n");

      const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

      showFeedback(
        "Your message is ready. WhatsApp will open with a draft. Please review the message and press Send in WhatsApp. Your testimony is not submitted until you send it.",
        "success"
      );

      // Open WhatsApp. The visitor must press Send manually.
      const whatsappWindow = window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
      );

      // Provide a link if the browser blocks the new tab.
      if (!whatsappWindow && feedback) {
        const fallback = document.createElement("a");

        fallback.href = whatsappURL;
        fallback.target = "_blank";
        fallback.rel = "noopener noreferrer";
        fallback.textContent = "Open WhatsApp message";

        fallback.style.display = "inline-block";
        fallback.style.marginTop = "8px";
        fallback.style.color = "var(--gold-light)";
        fallback.style.textDecoration = "underline";

        feedback.appendChild(
          document.createElement("br")
        );

        feedback.appendChild(fallback);
      }
    });
  }

  /* =========================================
     4. BACK-TO-TOP BUTTON
  ========================================= */
  const backToTop =
    document.getElementById("back-to-top");

  if (backToTop) {
    function updateBackToTop() {
      backToTop.classList.toggle(
        "is-visible",
        window.scrollY > 350
      );
    }

    window.addEventListener(
      "scroll",
      updateBackToTop,
      { passive: true }
    );

    updateBackToTop();

    backToTop.addEventListener("click", () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    });
  }

  /* =========================================
     5. AUTOMATIC COPYRIGHT YEAR
  ========================================= */
  const currentYear =
    document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent =
      String(new Date().getFullYear());
  }
});



document.addEventListener("DOMContentLoaded", function () {
  const card = document.getElementById("hsRechargeCard");
  const miniButton = document.getElementById("hsMiniButton");
  const closeButton = document.getElementById("hsCloseCard");

  if (!card || !miniButton) return;

  function setCardOpen(isOpen) {
    card.hidden = !isOpen;
    miniButton.classList.toggle("hs-visible", !isOpen);
    miniButton.setAttribute("aria-expanded", String(isOpen));
  }

  if (closeButton) {
    closeButton.addEventListener("click", function () {
      setCardOpen(false);
      miniButton.focus();
    });
  }

  miniButton.addEventListener("click", function () {
    setCardOpen(true);
    if (closeButton) closeButton.focus();
  });
});


document.addEventListener("DOMContentLoaded", function () {
  const whatsappButton = document.querySelector(".hs-whatsapp-float");

  if (!whatsappButton) return;

  whatsappButton.addEventListener("pointerdown", function () {
    whatsappButton.style.animationPlayState = "paused";
  });

  ["pointerup", "pointercancel", "pointerleave"].forEach(function (eventName) {
    whatsappButton.addEventListener(eventName, function () {
      whatsappButton.style.animationPlayState = "running";
    });
  });
});

