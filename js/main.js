/* ==========================================================================
   Chennai PVC Works — Main Application Script
   Handles config hydration, legacy #hash redirects, mobile menu, gallery
   filtering, media fallbacks, and enquiry form submission.
   ========================================================================== */

(function () {
  var cfg = window.SITE_CONFIG || {};

  // ---- 1. Support legacy #about / #services / #gallery / #contact links ----
  var legacyRoutes = {
    "#about": "about.html",
    "#services": "services.html",
    "#gallery": "gallery.html",
    "#contact": "contact.html",
    "#privacy": "privacy.html",
    "#terms": "terms.html"
  };
  if (
    document.body.getAttribute("data-page") === "home" &&
    legacyRoutes[window.location.hash]
  ) {
    window.location.replace(legacyRoutes[window.location.hash]);
    return;
  }

  // ---- 2. Apply Central Configuration (js/site-config.js) ----
  function applySiteConfig() {
    var textMap = {
      businessName: cfg.businessName,
      brandSubtitle: cfg.brandSubtitle,
      copyrightYear: cfg.copyrightYear,
      phoneDisplay: cfg.phoneDisplay,
      whatsappDisplay: cfg.whatsappDisplay,
      emailDisplay: cfg.emailDisplay,
      address: cfg.address,
      workingHours: cfg.workingHours,
      aboutStory: cfg.aboutStory
    };

    document.querySelectorAll("[data-config-text]").forEach(function (el) {
      var key = el.getAttribute("data-config-text");
      if (textMap[key]) {
        el.textContent = textMap[key];
      }
    });

    if (cfg.phoneHref) {
      document.querySelectorAll("[data-config-phone]").forEach(function (el) {
        el.setAttribute("href", cfg.phoneHref);
      });
    }

    if (cfg.whatsappNumber) {
      var waUrl = "https://wa.me/" + cfg.whatsappNumber.replace(/\D/g, "");
      if (cfg.whatsappPrefillText) {
        waUrl += "?text=" + encodeURIComponent(cfg.whatsappPrefillText);
      }
      document.querySelectorAll("[data-config-wa]").forEach(function (el) {
        el.setAttribute("href", waUrl);
      });
    }

    if (cfg.emailDisplay && cfg.emailDisplay.indexOf("@") !== -1) {
      document.querySelectorAll("[data-config-email-link]").forEach(function (el) {
        el.setAttribute("href", "mailto:" + cfg.emailDisplay);
      });
    }

    var mapContainer = document.getElementById("mapContainer");
    if (mapContainer && cfg.googleMapsEmbedUrl) {
      mapContainer.innerHTML =
        '<iframe src="' +
        cfg.googleMapsEmbedUrl.replace(/"/g, "&quot;") +
        '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Chennai PVC Works Location Map"></iframe>';
    }
    if (cfg.googleMapsLink) {
      document.querySelectorAll("[data-config-map-link]").forEach(function (el) {
        el.setAttribute("href", cfg.googleMapsLink);
      });
    }

    if (Array.isArray(cfg.testimonials)) {
      document.querySelectorAll("[data-testimonial-index]").forEach(function (fig) {
        var idx = parseInt(fig.getAttribute("data-testimonial-index"), 10);
        var item = cfg.testimonials[idx];
        if (!item) return;
        var q = fig.querySelector("q");
        var who = fig.querySelector(".who");
        var where = fig.querySelector(".where");
        if (q && item.quote) q.textContent = item.quote;
        if (who && item.name) who.textContent = item.name;
        if (where && item.location) where.textContent = item.location;
      });
    }
  }

  // ---- 3. Media Image Fallback (shows .ph placeholder until image file exists) ----
  function initMediaSlots() {
    document.querySelectorAll(".media-slot img").forEach(function (img) {
      var placeholder = img.nextElementSibling;
      function showPlaceholder() {
        img.style.display = "none";
        if (placeholder && placeholder.classList.contains("ph")) {
          placeholder.style.display = "flex";
        }
      }
      function showImage() {
        img.style.display = "block";
        if (placeholder && placeholder.classList.contains("ph")) {
          placeholder.style.display = "none";
        }
      }

      if (!img.getAttribute("src")) {
        showPlaceholder();
        return;
      }

      if (img.complete) {
        if (img.naturalWidth > 0) showImage();
        else showPlaceholder();
      } else {
        img.addEventListener("load", showImage);
        img.addEventListener("error", showPlaceholder);
      }
    });
  }

  // ---- 4. Mobile Menu ----
  var header = document.getElementById("siteHeader");
  var toggle = document.getElementById("menuToggle");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // ---- 5. Gallery Category Filter ----
  document.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var filter = chip.getAttribute("data-filter");
      document.querySelectorAll(".chip").forEach(function (c) {
        c.classList.toggle("active", c === chip);
      });
      document.querySelectorAll(".gal .it").forEach(function (item) {
        item.hidden = !(filter === "all" || item.getAttribute("data-cat") === filter);
      });
    });
  });

  // ---- 6. Enquiry Form Submission ----
  function initEnquiryForms() {
    var endpointUrl = cfg.formEndpointUrl || "";
    var endpointType = cfg.formEndpointType || "apps-script";

    document.querySelectorAll(".enquiry-form").forEach(function (form) {
      var btn = form.querySelector("button[type=submit]");
      var status = form.querySelector(".status");

      function showStatus(type, msg) {
        status.className = "status show " + type;
        status.textContent = msg;
      }

      function resetButton() {
        btn.disabled = false;
        btn.textContent = "Submit Enquiry";
      }

      function onSuccess() {
        showStatus(
          "success",
          "Thank you! Your enquiry has been sent. Our Chennai team will contact you shortly."
        );
        form.reset();
        resetButton();
      }

      function onError() {
        showStatus(
          "error",
          "Something went wrong while sending your enquiry. Please try again, or message us on WhatsApp."
        );
        resetButton();
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();

        var name = form.name.value.trim();
        var email = form.email.value.trim();
        var phone = form.phone ? form.phone.value.trim() : "";

        if (!name || !email) {
          showStatus("error", "Please enter your name and email address.");
          return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showStatus("error", "Please enter a valid email address.");
          return;
        }

        if (!endpointUrl) {
          showStatus("error", "Form endpoint is not configured yet in js/site-config.js.");
          return;
        }

        status.className = "status";
        btn.disabled = true;
        btn.textContent = "Sending...";

        if (endpointType === "apps-script") {
          var url =
            endpointUrl +
            "?" +
            new URLSearchParams({ name: name, email: email, phone: phone });
          fetch(url, { method: "GET", mode: "no-cors" })
            .then(onSuccess)
            .catch(onError);
        } else {
          fetch(endpointUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({ name: name, email: email, phone: phone })
          })
            .then(function (res) {
              if (!res.ok) throw new Error("Request failed");
              onSuccess();
            })
            .catch(onError);
        }
      });
    });
  }

  applySiteConfig();
  initMediaSlots();
  initEnquiryForms();
})();
