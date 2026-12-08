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
      '  <a class="btn-gold hdr-wa" href="' + waUrl + '" data-config-wa target="_blank" rel="noopener">' +
      '    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />' +
      "    </svg>" +
      "    WhatsApp Enquiry" +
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
      '<a class="fbtn fwa" href="' + waUrl + '" data-config-wa target="_blank" rel="noopener">' +
      '  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />' +
      "  </svg>" +
      "  WhatsApp" +
      "</a>";
  }
})();
