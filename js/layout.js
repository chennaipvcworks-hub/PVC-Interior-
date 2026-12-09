/* ==========================================================================
   Chennai PVC Works — Shared Header, Footer & Floating Actions
   Edit navigation links, footer columns, or header buttons in this ONE file
   and they will automatically update across index.html, about.html,
   services.html, gallery.html, contact.html, privacy.html, and terms.html.
   ========================================================================== */

(function () {
  var cfg = window.SITE_CONFIG || {};
  var currentPage = document.body.getAttribute("data-page") || "home";
  var businessName = cfg.businessName || "Chennai PVC Works";
  var brandSubtitle = cfg.brandSubtitle || "Chennai Interiors";
  var phoneDisplay = cfg.phoneDisplay || "+91 87788 10924";
  var phoneHref = cfg.phoneHref || "tel:+918778810924";
  var whatsappDisplay = cfg.whatsappDisplay || "+91 87788 10924";
  var emailDisplay = cfg.emailDisplay || "info@chennaipvcworks.in";
  var address =
    cfg.address ||
    "AP1387, 6th Sector, 31st Street, M.G.R. Nagar, Chennai - 600078, Tamil Nadu";
  var copyrightYear = cfg.copyrightYear || "2026";

  var waDigits = (cfg.whatsappNumber || "918778810924").replace(/\D/g, "");
  var waUrl = "https://wa.me/" + waDigits;
  if (cfg.whatsappPrefillText) {
    waUrl += "?text=" + encodeURIComponent(cfg.whatsappPrefillText);
  }

  function navClass(id) {
    return currentPage === id ? ' class="active"' : "";
  }

  // ---- Header ----
  var headerEl = document.getElementById("siteHeader");
  if (headerEl) {
    headerEl.innerHTML =
      '<div class="container header-inner">' +
      '  <a class="brand" href="index.html">' +
      '    <span class="brand-mark">' +
      '      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '        <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" />' +
      "      </svg>" +
      "    </span>" +
      "    <span>" +
      '      <span class="brand-name" data-config-text="businessName">' + businessName + "</span>" +
      '      <span class="brand-sub" data-config-text="brandSubtitle">' + brandSubtitle + "</span>" +
      "    </span>" +
      "  </a>" +
      '  <nav class="nav" aria-label="Primary">' +
      '    <a href="index.html"' + navClass("home") + ">Home</a>" +
      '    <a href="about.html"' + navClass("about") + ">About Us</a>" +
      '    <a href="services.html"' + navClass("services") + ">Services</a>" +
      '    <a href="gallery.html"' + navClass("gallery") + ">Gallery</a>" +
      '    <a href="contact.html"' + navClass("contact") + ">Contact Us</a>" +
      "  </nav>" +
      '  <a class="btn-gold hdr-call" href="' + phoneHref + '" data-config-phone>' +
      '    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />' +
      "    </svg>" +
      '    <span data-config-text="phoneDisplay">' + phoneDisplay + "</span>" +
      "  </a>" +
      '  <button class="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false">' +
      '    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '      <path d="M4 6h16M4 12h16M4 18h16" />' +
      "    </svg>" +
      "  </button>" +
      "</div>";
  }

  // ---- Footer ----
  var footerEl = document.getElementById("siteFooter");
  if (footerEl) {
    footerEl.innerHTML =
      '<div class="container">' +
      '  <div class="foot-top">' +
      '    <div class="fc">' +
      '      <div class="fb">' +
      '        <span class="brand-mark">' +
      '          <svg class="icon" viewBox="0 0 24 24" style="width:18px;height:18px" aria-hidden="true">' +
      '            <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" />' +
      "          </svg>" +
      "        </span>" +
      '        <span class="brand-name" data-config-text="businessName">' + businessName + "</span>" +
      "      </div>" +
      "      <p>Residential PVC, UPVC, modular kitchen, wardrobe, and customised wooden interior solutions in Chennai, Tamil Nadu.</p>" +
      "    </div>" +
      '    <div class="fc">' +
      '      <div class="ft">Quick Links</div>' +
      '      <ul class="fl">' +
      '        <li><a href="index.html">Home</a></li>' +
      '        <li><a href="about.html">About Us</a></li>' +
      '        <li><a href="services.html">Services</a></li>' +
      '        <li><a href="gallery.html">Gallery</a></li>' +
      '        <li><a href="contact.html">Contact Us</a></li>' +
      "      </ul>" +
      "    </div>" +
      '    <div class="fc">' +
      '      <div class="ft">Our Services</div>' +
      '      <ul class="fl">' +
      '        <li><a href="services.html">PVC Interiors</a></li>' +
      '        <li><a href="services.html">UPVC Interiors</a></li>' +
      '        <li><a href="services.html">PVC Kitchen Interiors</a></li>' +
      '        <li><a href="services.html">UPVC Kitchen Interiors</a></li>' +
      '        <li><a href="services.html">PVC Wardrobes</a></li>' +
      '        <li><a href="services.html">Wooden Interior Works</a></li>' +
      "      </ul>" +
      "    </div>" +
      '    <div class="fc">' +
      '      <div class="ft">Contact Information</div>' +
      '      <ul class="fl">' +
      "        <li>" +
      '          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />' +
      "          </svg>" +
      '          <a href="' + phoneHref + '" data-config-phone data-config-text="phoneDisplay">' + phoneDisplay + "</a>" +
      "        </li>" +
      "        <li>" +
      '          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />' +
      "          </svg>" +
      '          <a href="' + waUrl + '" data-config-wa data-config-text="whatsappDisplay" target="_blank" rel="noopener">' + whatsappDisplay + "</a>" +
      "        </li>" +
      "        <li>" +
      '          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '            <rect x="2" y="4" width="20" height="16" rx="2" />' +
      '            <path d="m22 6-10 7L2 6" />' +
      "          </svg>" +
      '          <a href="mailto:' + emailDisplay + '" data-config-email-link data-config-text="emailDisplay">' + emailDisplay + "</a>" +
      "        </li>" +
      "        <li>" +
      '          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />' +
      '            <circle cx="12" cy="10" r="3" />' +
      "          </svg>" +
      '          <span data-config-text="address">' + address + "</span>" +
      "        </li>" +
      "      </ul>" +
      "    </div>" +
      "  </div>" +
      '  <div class="foot-bot">' +
      "    <span>© " +
      '      <span data-config-text="copyrightYear">' + copyrightYear + "</span> " +
      '      <span data-config-text="businessName">' + businessName + "</span>. All rights reserved." +
      "    </span>" +
      '    <nav aria-label="Legal">' +
      '      <a href="privacy.html">Privacy Policy</a>' +
      '      <a href="terms.html">Terms and Conditions</a>' +
      "    </nav>" +
      "  </div>" +
      "</div>";
  }

  // ---- Floating Call & WhatsApp Buttons ----
  var floatEl = document.getElementById("floatingActions");
  if (floatEl) {
    floatEl.innerHTML =
      '<a class="fbtn fcall" href="' + phoneHref + '" data-config-phone>' +
      '  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />' +
      "  </svg>" +
      '  <span class="lbl">Call Now</span>' +
      "</a>" +
      '<a class="fbtn fwa" href="' + waUrl + '" data-config-wa target="_blank" rel="noopener" aria-label="Chat on WhatsApp">' +
      '  <svg class="icon icon-wa" viewBox="0 0 32 32" aria-hidden="true">' +
      '    <path d="M16.04 2.67C8.69 2.67 2.73 8.63 2.73 15.98c0 2.35.61 4.64 1.78 6.66L2.62 29.5l7.02-1.84a13.27 13.27 0 0 0 6.4 1.63h.01c7.35 0 13.31-5.96 13.31-13.31 0-3.56-1.39-6.9-3.91-9.42a13.22 13.22 0 0 0-9.41-3.89zm0 24.38h-.01a11.06 11.06 0 0 1-5.64-1.54l-.4-.24-4.17 1.09 1.11-4.06-.26-.42a11.02 11.02 0 0 1-1.69-5.9c0-6.11 4.97-11.08 11.08-11.08 2.96 0 5.74 1.15 7.83 3.25a11.01 11.01 0 0 1 3.24 7.83c0 6.11-4.97 11.07-11.09 11.07zm6.08-8.29c-.33-.17-1.97-.97-2.27-1.08-.3-.11-.52-.17-.75.17-.22.33-.86 1.08-1.05 1.3-.19.22-.39.25-.72.08-.33-.17-1.4-.52-2.67-1.65-.99-.88-1.65-1.97-1.85-2.3-.19-.33-.02-.51.15-.68.15-.15.33-.39.5-.58.17-.19.22-.33.33-.55.11-.22.06-.42-.03-.58-.08-.17-.75-1.8-1.02-2.46-.27-.65-.54-.56-.75-.57h-.64c-.22 0-.58.08-.89.42-.3.33-1.17 1.14-1.17 2.77s1.19 3.22 1.36 3.44c.17.22 2.35 3.59 5.69 5.03.8.34 1.42.55 1.9.7.8.25 1.53.22 2.1.13.64-.1 1.97-.81 2.25-1.58.28-.78.28-1.44.19-1.58-.08-.14-.3-.22-.64-.39z" />' +
      "  </svg>" +
      "  <span>WhatsApp</span>" +
      "</a>";
  }
})();
