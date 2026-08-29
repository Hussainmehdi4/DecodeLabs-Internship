/**
 * FlowState — vanilla JS interactions
 * 1. Mobile navigation toggle
 * 2. Waitlist form client-side validation
 */

(function () {
  "use strict";

  /* --- Mobile navigation ----------------------------------------------- */

  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector("#primary-nav");
  const navLinks = document.querySelectorAll(".nav-list a");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 767px)").matches) {
          primaryNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.setAttribute("aria-label", "Open navigation menu");
        }
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");
        navToggle.focus();
      }
    });
  }

  /* --- Waitlist form validation ---------------------------------------- */

  const form = document.querySelector("#waitlist-form");
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const formSuccess = document.querySelector("#form-success");

  function validateName() {
    const value = nameInput.value.trim();

    if (value.length === 0) {
      return "Please enter your name.";
    }
    if (value.length < 2) {
      return "Name must be at least 2 characters.";
    }
    if (value.length > 60) {
      return "Name must be 60 characters or fewer.";
    }
    return "";
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value.length === 0) {
      return "Please enter your email address.";
    }
    if (!emailPattern.test(value)) {
      return "Please enter a valid email address.";
    }
    return "";
  }

  function showFieldError(input, errorEl, message) {
    if (message) {
      input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  }

  function validateForm() {
    const nameMessage = validateName();
    const emailMessage = validateEmail();

    showFieldError(nameInput, nameError, nameMessage);
    showFieldError(emailInput, emailError, emailMessage);

    return !nameMessage && !emailMessage;
  }

  if (form) {
    nameInput.addEventListener("blur", function () {
      showFieldError(nameInput, nameError, validateName());
    });

    emailInput.addEventListener("blur", function () {
      showFieldError(emailInput, emailError, validateEmail());
    });

    nameInput.addEventListener("input", function () {
      if (nameInput.hasAttribute("aria-invalid")) {
        showFieldError(nameInput, nameError, validateName());
      }
    });

    emailInput.addEventListener("input", function () {
      if (emailInput.hasAttribute("aria-invalid")) {
        showFieldError(emailInput, emailError, validateEmail());
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      formSuccess.hidden = true;

      if (!validateForm()) {
        const firstInvalid = form.querySelector("[aria-invalid='true']");
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      form.reset();
      showFieldError(nameInput, nameError, "");
      showFieldError(emailInput, emailError, "");

      formSuccess.hidden = false;
      formSuccess.focus();
    });
  }
})();
