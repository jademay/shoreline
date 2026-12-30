/*
  Shoreline Vision and Mobility Services — shared site behaviour
  - Mobile navigation disclosure
  - Text size control (persisted)
  - High contrast mode (persisted)
  - Accessible contact form validation (contact.html only)
  All features are progressive enhancements: the site is fully usable
  with JavaScript disabled (navigation is a normal list of links, the
  form still exists as plain HTML).
*/
(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_KEYS = { textSize: "sm-text-size", contrast: "sm-contrast" };

  /* ---------------------------------------------------------------------
     Restore saved preferences as early as possible
     ------------------------------------------------------------------- */
  function restorePreferences() {
    try {
      var savedSize = localStorage.getItem(STORAGE_KEYS.textSize);
      if (savedSize) root.setAttribute("data-text-size", savedSize);
      var savedContrast = localStorage.getItem(STORAGE_KEYS.contrast);
      if (savedContrast === "high") root.setAttribute("data-contrast", "high");
    } catch (e) {
      /* localStorage unavailable — silently continue with defaults */
    }
  }
  restorePreferences();

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initTextSizeControls();
    initContrastToggle();
    initContactForm();
  });

  /* ---------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------- */
  function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function closeNav() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector(".nav-toggle-label").textContent = "Menu";
    }
    function openNav() {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.querySelector(".nav-toggle-label").textContent = "Close menu";
    }

    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.contains("is-open");
      if (isOpen) { closeNav(); } else { openNav(); }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });

    // Close the mobile menu after a link is activated
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 63.99em)").matches) closeNav();
      });
    });

    // Ensure the desktop layout never leaves the mobile panel "closed" mid-resize
    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 64em)").matches) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.querySelector(".nav-toggle-label").textContent = "Menu";
      }
    });
  }

  /* ---------------------------------------------------------------------
     Text size controls (A- / A / A+)
     ------------------------------------------------------------------- */
  function initTextSizeControls() {
    var buttons = document.querySelectorAll("[data-text-size-option]");
    if (!buttons.length) return;

    function setSize(size) {
      if (size === "base") {
        root.removeAttribute("data-text-size");
      } else {
        root.setAttribute("data-text-size", size);
      }
      try { localStorage.setItem(STORAGE_KEYS.textSize, size); } catch (e) {}
      updatePressedState();
    }

    function updatePressedState() {
      var current = root.getAttribute("data-text-size") || "base";
      buttons.forEach(function (btn) {
        var match = btn.getAttribute("data-text-size-option") === current;
        btn.setAttribute("aria-pressed", match ? "true" : "false");
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setSize(btn.getAttribute("data-text-size-option"));
      });
    });

    updatePressedState();
  }

  /* ---------------------------------------------------------------------
     High contrast toggle
     ------------------------------------------------------------------- */
  function initContrastToggle() {
    var toggle = document.querySelector(".contrast-toggle");
    if (!toggle) return;

    function updateState() {
      var isHigh = root.getAttribute("data-contrast") === "high";
      toggle.setAttribute("aria-pressed", isHigh ? "true" : "false");
    }

    toggle.addEventListener("click", function () {
      var isHigh = root.getAttribute("data-contrast") === "high";
      if (isHigh) {
        root.removeAttribute("data-contrast");
        try { localStorage.setItem(STORAGE_KEYS.contrast, "standard"); } catch (e) {}
      } else {
        root.setAttribute("data-contrast", "high");
        try { localStorage.setItem(STORAGE_KEYS.contrast, "high"); } catch (e) {}
      }
      updateState();
    });

    updateState();
  }

  /* ---------------------------------------------------------------------
     Contact form: validation, submission, busy state and outcomes.

     DELIVERY MECHANISM: this posts to a JSON-accepting form endpoint —
     the pattern used by Formspree and equivalent services, which need no
     backend of your own. FORM_ENDPOINT must be set to a real endpoint
     before this form can actually deliver anything (see README.md for
     exact setup steps). Until it is, submissions are correctly refused
     with a clear explanation rather than silently discarded or falsely
     reported as sent — the honest behaviour for a form that isn't wired
     up to an inbox yet.
     ------------------------------------------------------------------- */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var FORM_ENDPOINT = "https://formspree.io/f/xyejvkyk";

    var errorSummary = document.getElementById("form-error-summary");
    var errorList = document.getElementById("form-error-list");
    var successMessage = document.getElementById("form-success");
    var networkError = document.getElementById("form-network-error");
    var statusRegion = document.getElementById("form-status");
    var submitButton = document.getElementById("contact-submit");
    var submitButtonDefaultText = submitButton ? submitButton.textContent : "Send message";
    var isSubmitting = false;

    var fields = [
      {
        id: "contact-name",
        messages: { valueMissing: "Enter your full name." }
      },
      {
        id: "contact-email",
        messages: {
          valueMissing: "Enter your email address.",
          typeMismatch: "Enter an email address in the correct format, like name@example.com."
        }
      },
      {
        id: "contact-reason",
        groupId: "contact-reason-group",
        focusId: "reason-individual",
        messages: { valueMissing: "Select one option to let us know who you're contacting us as." },
        element: function () { return document.getElementById("reason-individual"); }
      },
      {
        id: "contact-message",
        messages: { valueMissing: "Enter a message so we know how to help." }
      }
    ];

    function getElement(field) {
      return field.element ? field.element() : document.getElementById(field.id);
    }

    // Prefer the browser's own validity reasons (native HTML validation
    // semantics) over hand-rolled checks, and pick the matching message.
    function messageFor(field, el) {
      if (el.validity.valueMissing) return field.messages.valueMissing;
      if (el.validity.typeMismatch && field.messages.typeMismatch) return field.messages.typeMismatch;
      return field.messages.valueMissing || "Check this field and try again.";
    }

    function setFieldValidity(field, isValid, message) {
      var fieldWrapper = document.getElementById((field.groupId || field.id) + "-field");
      var errorEl = document.getElementById(field.id + "-error");

      if (fieldWrapper) fieldWrapper.classList.toggle("has-error", !isValid);
      if (errorEl) errorEl.textContent = isValid ? "" : message;

      // Always set an explicit "true"/"false" rather than removing the
      // attribute — some browsers otherwise fall back to inferring an
      // "invalid" state themselves from the native required/:invalid
      // state once our own aria-invalid is gone, which produces
      // inconsistent behaviour (observed on required radio buttons).
      if (field.groupId) {
        // aria-invalid is exposed per control, not per <fieldset>, so
        // reflect it on every radio in the group.
        document.querySelectorAll('input[name="' + field.id + '"]').forEach(function (radio) {
          radio.setAttribute("aria-invalid", isValid ? "false" : "true");
        });
      } else {
        var el = getElement(field);
        if (el) el.setAttribute("aria-invalid", isValid ? "false" : "true");
      }
    }

    function validateAll() {
      var errors = [];
      fields.forEach(function (field) {
        var el = getElement(field);
        var isValid = el.validity.valid;
        var message = isValid ? "" : messageFor(field, el);
        setFieldValidity(field, isValid, message);
        if (!isValid) errors.push({ focusId: field.focusId || field.id, message: message });
      });
      return errors;
    }

    function showErrorSummary(errors) {
      errorList.innerHTML = "";
      errors.forEach(function (err) {
        var li = document.createElement("li");
        var link = document.createElement("a");
        link.href = "#" + err.focusId;
        link.textContent = err.message;
        link.addEventListener("click", function (e) {
          e.preventDefault();
          var target = document.getElementById(err.focusId);
          if (target) target.focus();
        });
        li.appendChild(link);
        errorList.appendChild(li);
      });
      errorSummary.classList.add("is-visible");
      errorSummary.focus();
    }

    function hideErrorSummary() {
      errorSummary.classList.remove("is-visible");
    }

    function showNetworkError(message) {
      networkError.textContent = message;
      networkError.classList.add("is-visible");
      networkError.focus();
    }

    function hideNetworkError() {
      networkError.classList.remove("is-visible");
      networkError.textContent = "";
    }

    function showSuccess() {
      successMessage.textContent = "Thank you — your message has been sent. We'll be in touch soon.";
      successMessage.classList.add("is-visible");
      successMessage.focus();
    }

    function hideSuccess() {
      successMessage.classList.remove("is-visible");
      successMessage.textContent = "";
    }

    // Disables the button (preventing accidental duplicate submissions),
    // updates its visible label, and announces the busy state to screen
    // readers via a dedicated polite live region.
    function setBusy(isBusy) {
      isSubmitting = isBusy;
      form.setAttribute("aria-busy", isBusy ? "true" : "false");
      if (submitButton) {
        submitButton.disabled = isBusy;
        submitButton.textContent = isBusy ? "Sending…" : submitButtonDefaultText;
      }
      if (statusRegion) statusRegion.textContent = isBusy ? "Sending your message…" : "";
    }

    // Label the email subject with who the enquiry is from, so enquiries
    // can be sorted at a glance (Formspree reads the "_subject" field).
    function buildFormData() {
      var data = new FormData(form);
      var reason = data.get("contact-reason");
      data.set("_subject", "New website enquiry" + (reason ? " – " + reason : ""));
      return data;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (isSubmitting) return; // guards against a near-simultaneous second submit event

      hideSuccess();
      hideNetworkError();

      var errors = validateAll();
      if (errors.length > 0) {
        showErrorSummary(errors);
        return;
      }
      hideErrorSummary();

      if (!FORM_ENDPOINT || FORM_ENDPOINT.indexOf("REPLACE_WITH") === 0) {
        showNetworkError("This form hasn't been connected to an inbox yet, so we can't send your message this way. Please get in touch by telephone or email instead — see the details on this page.");
        return;
      }

      setBusy(true);

      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: buildFormData()
      }).then(function (response) {
        setBusy(false);
        if (response.ok) {
          form.reset();
          showSuccess();
        } else {
          showNetworkError("Sorry, something went wrong sending your message. Your details below have been kept — please try again, or contact us by telephone or email instead.");
        }
      }).catch(function () {
        setBusy(false);
        showNetworkError("Sorry, we couldn't reach the server to send your message. Please check your connection and try again, or contact us by telephone or email instead. Your details below have been kept.");
      });
    });
  }
})();
