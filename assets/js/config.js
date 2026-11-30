/* =====================================================================
   SHREE SHYAM JEWELLERS — BUSINESS SETTINGS  (edit this file first!)
   ---------------------------------------------------------------------
   Every phone number, email, address and shop setting used on the
   website comes from this ONE file. Change a value here and it updates
   on every page automatically.

   Anything written like "[ADD ... HERE]" is a placeholder you must fill.
   ===================================================================== */

const SITE = {
   name: "Shree Shyam Jewellers",
   tagline: "Manufacturer of Setting Jewellery",    // from your visiting card ("Mfg. of Setting Jewellery")
   since: "2012",                                    // from your Instagram bio ("Since 2012")

   /* ---------- CONTACT ---------- */
   // WHATSAPP: the ONLY number used for WhatsApp (country code + number, digits only)
   whatsappNumber: "917976999405",
   whatsappDisplay: "+91 79769 99405",

   // CALL NUMBERS: the first one is the main number (header, buttons). Add more lines if needed.
   phones: [
      { display: "+91 89499 46742", link: "+918949946742", name: "" },
      { display: "+91 93142 76144", link: "+919314276144", name: "Lokesh Mishra" },
      { display: "+91 93528 89683", link: "+919352889683", name: "" },
   ],
   phoneDisplay: "+91 89499 46742",                  // main call number (same as phones[0])
   phoneLink: "+918949946742",
   contactPerson: "Lokesh Mishra",                   // from your visiting card

   email: "ssjewellers9204@gmail.com",               // main email
   email2: "",                                       // optional second email ("" = not shown anywhere)
   instagramUrl: "https://www.instagram.com/shreeshyam_jewellers01",
   instagramHandle: "@shreeshyam_jewellers01",
   // Address from your visiting card
   addressLine: "Shyam Prachin Mandir, Kawatiyon Ka Khurra",
   area: "Ramganj Bazar, Jaipur",
   // Google Maps: open Google Maps → find your shop → Share → Embed a map → copy the src="..." link here
   mapEmbedUrl: "https://maps.app.goo.gl/VMY9yojHnkjE3FeD6",   // any Google Maps link (share link is fine)
   mapPin: "26.922709,75.8309571",   // exact map location (latitude,longitude) — taken from the link above
   shopHours: "[ADD SHOP HOURS HERE]",

   /* ---------- SHOP SETTINGS ---------- */
   shipsAllIndia: true,                              // true / false  — null shows a placeholder
   takesWholesale: true,                             // true / false  — null shows a placeholder
   paymentMethods: "Shared on WhatsApp when you confirm your order",   // all payments are handled on WhatsApp
   customOrderTime: "Depends on the season, confirmed with your quote",
   deliveryTime: "[ADD DELIVERY TIME, e.g. 3–7 working days after dispatch]",
   paymentTerms: "Shared on WhatsApp when you confirm your order",
   wholesaleMinimum: "100 pieces per design",

   /* ---------- PRODUCTS FROM GOOGLE SHEETS (optional) ----------
      Paste your sheet's "Publish to web → CSV" link here and the website will read
      ALL products from the sheet (photos can be Google Drive links).
      Leave "" to use assets/js/products.js instead. Full steps: SETUP-GUIDE.md §11. */
   /* ---------- CUSTOMER REVIEWS FROM GOOGLE SHEETS (optional) ----------
     Paste the share link of a separate "Reviews" sheet (columns: name, business, city,
     review, rating, show). The reviews section on the home page stays hidden until
     this sheet has at least one review. */
  reviewsSheetUrl: "https://docs.google.com/spreadsheets/d/1zRgeKv9ux5S1H51pTSF3zJSrAxQ12jMPj6XWw2KjgyM/edit?usp=sharing",

  productsSheetCsvUrl: "https://docs.google.com/spreadsheets/d/1DmUM-LKYqaskX16UNc8mO-NNUoRbp9YpiPvLUM5nGAQ/edit?usp=sharing",
   customDesignMinimum: 100,                         // custom designs are made on this many pieces or more PER DESIGN

   /* ---------- COUNTERS ON THE HOME PAGE (placeholders — use real numbers) ---------- */
   stats: [
      { value: 500, suffix: "+", label: "Retail & reseller partners", placeholder: true },
      { value: 2012, suffix: "", label: "Serving since", placeholder: false, noComma: true },
      { value: 20, suffix: "+", label: "Designs in our catalogue", placeholder: false },
      { value: 100, suffix: "+", label: "Cities delivered", placeholder: true },
   ],

   /* ---------- VIDEOS ----------
      Put your MP4 files inside the  assets/videos/  folder, then write the
      file name here. Leave "" to keep the animated photo showcase instead. */
   heroVideo: "",            // e.g. "assets/videos/hero.mp4"  (landscape, under 8 MB)
   heroVideoMobile: "",      // optional vertical version for phones, e.g. "assets/videos/hero-mobile.mp4"

   /* ---------- FORMS ----------
      "demo"      → shows a success message + offers to send details on WhatsApp (works anywhere)
      "netlify"   → saves every form in your Netlify dashboard + emails you (free, supports photo upload)
      "email"     → emails every enquiry to you via Brevo SMTP (Netlify Function, see SETUP-GUIDE §13)
      "formspree" → emails you via formspree.io  (put your form URL in formEndpoint)
      "sheets"    → saves to a Google Sheet via Apps Script (put the script URL in formEndpoint)
      See SETUP-GUIDE.md → "Connect your forms".                                         */
   formMode: "email",   // "email" = every form is emailed to you via Brevo (needs Netlify; see SETUP-GUIDE §13)
   formEndpoint: "",

   /* Your live website address (used for sharing links). Update after you go online. */
   siteUrl: "https://shreeshyamjewellers.com",

   /* While true, every placeholder on the site gets a dashed yellow outline so you can
      spot what still needs editing. Set to false before you share the site. */
   highlightPlaceholders: true,
};
