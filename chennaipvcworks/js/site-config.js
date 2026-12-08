/* ==========================================================================
   Chennai PVC Works — Central Site Configuration
   Edit this single file to update your business name, phone numbers,
   WhatsApp link, email, address, working hours, Google Maps, testimonials,
   and Google Apps Script endpoint across every page of the website.
   ========================================================================== */

window.SITE_CONFIG = {
  // Brand & SEO
  businessName: "Chennai PVC Works",
  brandSubtitle: "Chennai Interiors",
  pageTitle: "Chennai PVC Works | PVC, UPVC & Modular Home Interiors",
  copyrightYear: "2026",

  // Contact Details
  phoneDisplay: "+91 87788 10924",
  phoneHref: "tel:+918778810924",

  whatsappDisplay: "+91 87788 10924",
  // Digits only with country code (91 + 10-digit mobile number)
  whatsappNumber: "918778810924",
  whatsappPrefillText:
    "Hello Chennai PVC Works! I would like to enquire about home interior services in Chennai.",

  // Update this if you use a different business email address
  emailDisplay: "info@chennaipvcworks.in",

  address: "AP1387, 6th Sector, 31st Street, M.G.R. Nagar, Chennai - 600078, Tamil Nadu",
  workingHours: "Mon - Sat: 9:30 AM - 7:30 PM (Sunday by Appointment)",

  // Google Maps Links:
  // 1) Direct Google Maps link for the "Open in Google Maps" button
  googleMapsLink:
    "https://www.google.com/maps/search/?api=1&query=AP1387+6th+Sector+31st+Street+M+G+R+Nagar+Chennai+600078",
  // 2) Optional iframe embed URL (Google Maps -> Share -> Embed a map -> copy src="...")
  googleMapsEmbedUrl: "",

  // Form Submission Settings (Connected to Google Apps Script)
  formEndpointType: "apps-script",
  formEndpointUrl:
    "https://script.google.com/macros/s/AKfycbzFlQESAPaqCAba14BRFuiY172VMQuU9khyS5oQMOdrM0HcwLvY_In0ubjTlHcMjh1d/exec",

  // About Page Story (editable here)
  aboutStory:
    "Based in M.G.R. Nagar, Chennai PVC Works was founded to give homeowners a reliable, straightforward partner for PVC, UPVC, modular kitchens, wardrobes, and customised woodwork. From initial site measurements to neat on-site installation, our team focuses on practical layouts, durable materials, and clean finishes built for everyday Chennai living.",

  // Client Testimonials (replace with verified homeowner reviews anytime)
  testimonials: [
    {
      quote:
        "Very neat PVC modular kitchen and loft covering work for our apartment. Measurements were accurate, the finish looks clean, and handover was completed on time.",
      name: "Karthik Subramanian",
      location: "M.G.R. Nagar, Chennai"
    },
    {
      quote:
        "We chose Chennai PVC Works for our bedroom wardrobes and pooja unit. They explained PVC and UPVC material differences clearly and stayed within our budget.",
      name: "Priya Venkatesh",
      location: "K.K. Nagar, Chennai"
    },
    {
      quote:
        "Good workmanship on our UPVC kitchen cabinets and TV showcase. Smooth hardware fitting and polite team throughout the installation.",
      name: "Ramesh Narayanan",
      location: "Valasaravakkam, Chennai"
    }
  ]
};
