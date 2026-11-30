# Shree Shyam Jewellers Website: Owner's Guide

This guide explains how to edit, update and publish your website. You don't need to know how to code.
You only need a text editor: **Notepad** works, and **VS Code** (free) is easier.

---

## 1. What's in the folder

```
WEBSITE/
├── index.html              Home page (wholesale-first)
├── shop.html               Wholesale catalogue (filters, sorting, search)
├── limited-edition.html    Small Limited Edition collection for individual buyers
├── product.html            Product detail page (one page shows every product)
├── wholesale.html          Wholesale enquiry form + "How to Order Wholesale"
├── custom-design.html      Custom designs on 100+ pieces + enquiry form
├── about.html              Our story
├── guide.html              Jewellery guide (care, styling, sizes, bridal checklist)
├── faq.html                Business FAQs
├── contact.html            Contact + form + map
├── shipping-policy.html, return-policy.html, privacy-policy.html, terms.html
├── 404.html, robots.txt, sitemap.xml
├── assets/
│   ├── css/style.css       The design (colours, fonts, layout)
│   ├── js/config.js        ⭐ YOUR BUSINESS DETAILS: edit this first
│   ├── js/products.js      ⭐ YOUR PRODUCTS: add/edit products here
│   ├── js/…                Site behaviour (no need to touch)
│   ├── images/             Logo, browser icons and share image only (product photos come from Google Drive)
│   └── videos/             Put your MP4 videos here
└── images/                 Your original Instagram screenshots (don't upload these; see §9)
```

**To preview on your computer:** double-click `index.html`. Almost everything works this way.
For the most accurate preview, use the VS Code extension "Live Server" (right-click `index.html` → *Open with Live Server*).

**Placeholder highlighter:** every unfinished item shows a **dashed yellow box** on the site.
When you've filled everything in, open `assets/js/config.js` and set `highlightPlaceholders: false`.

---

## 2. Checklist: everything you need to replace

### A. In `assets/js/config.js` (one file, updates every page)
Already filled in (from your visiting card and messages): **WhatsApp +91 79769 99405** (the only WhatsApp number; every WhatsApp button uses it),
call numbers **+91 89499 46742** and **+91 93142 76144 (Lokesh Mishra)** in `phones` (add more lines there for extra numbers),
email **ssjewellers9204@gmail.com**, address **Shyam Prachin Mandir, Kawatiyon Ka Khurra, Ramganj Bazar, Jaipur**, Instagram,
"we ship all over India", "we take wholesale orders", custom designs on **100+ pieces per design** (`customDesignMinimum`), and the custom-order timeline ("depends on the season, confirmed with your quote").
Every WhatsApp button opens `https://wa.me/917976999405` with the message pre-filled.

**Logo:** the SSJ monogram was traced from your visiting card and recoloured in gold: `assets/images/logo-mark.svg` (round mark, also the browser-tab icon), `logo-full.jpg` / `logo-full.png` (full logo with "Mfg. of Setting Jewellery"). You can use these for printing or social media too.

Still to fill:
- [ ] `deliveryTime` (e.g. "3–7 working days after dispatch")
- [ ] `mapEmbedUrl` (Google Maps embed link; see §8) and `shopHours`
- [ ] `stats`: "500+ retail & reseller partners" and "100+ cities" are **placeholders**. Use real numbers or remove them.
- [ ] `siteUrl`: your real web address once it's live
- [ ] `heroVideo` (optional; see §4)
- [ ] `formMode` (see §6)
- [ ] Finally: `highlightPlaceholders: false`

### B. In `assets/js/products.js`
- [ ] **Limited Edition pieces.** I marked 4 designs as Limited Edition (for individual buyers): Mint Medallion,
      Blush Pink Medallion, Chandni Flower Vine and Dil Heart-Cut Tennis. **This was my choice, so please change it.**
      Add or remove `limited: true,` on any product. Limited pieces show "Price on request" + "Order on WhatsApp"
      and appear only on the Limited Edition page. All others are wholesale products with
      "Wholesale Price on Request" + "Enquire on WhatsApp".
- [ ] **Prices.** Every product has `price: null`, so it shows "Wholesale Price on Request" (or "Price on request" for limited pieces).
      If you ever want to show a price, add it (e.g. `price: 349`); this also enables the price filters.
- [ ] **Product names & descriptions.** I wrote these from the photos, because your captions only showed "DM for Price…". Rename them freely.
- [ ] **Badges.** I chose "Bestseller" from the posts with the most likes, "New Arrival" from the newest posts (4 July), and "Bridal Pick" from the bridal-style sets. Change them to match your real sales.
- [ ] `PRODUCT_DEFAULTS`: **plating type** and **weight/size** placeholders. Also confirm the material ("American Diamond (AD) / CZ stones on alloy base" is my guess from the photos).

### C. Text inside the HTML pages (search each file for `[` to find placeholders)
- [ ] `index.html`: 3 **trade-partner testimonials** (add real reviews only, with permission)
- [ ] `about.html`: your story, founder/team names, and the craftsmanship steps (edit them to match how you actually work)
- [ ] `custom-design.html`: sample/preview policy, revisions (in the FAQ)
- [ ] `wholesale.html`: reply time
- [ ] `faq.html`: catalogue format, sample policy, shipping charges, pickup timings, GST invoice, damaged items, returns, materials, skin safety
- [ ] All 4 policy pages: every `[highlighted]` part, the "Last updated" date, and then delete the yellow "Note for the owner" box
- [ ] `assets/js/product.js` (line with "ADD YOUR EXCHANGE RULE"): exchange rule shown on Limited Edition products

### D. Media
- [ ] Hero video and Reel videos (optional; §4)
- [ ] **Better photos (recommended).** Your current photos were cropped from phone screenshots, so they're only 720px wide and a little soft on big screens. Upload the **original photo files** to Google Drive and update the links in your sheet.
- [ ] Founder photo (optional): `assets/images/founder.jpg`

### E. If your domain is NOT `shreeshyamjewellers.com`
- [ ] Use VS Code → *Edit → Replace in Files* → replace `shreeshyamjewellers.com` with your domain (it's in the page headers, `robots.txt` and `sitemap.xml`).

---

## 3. (a) How to add a new product

> **Using Google Sheets?** (recommended, see §11) Then just add a row in the sheet. The steps below are for editing `products.js` directly.

1. **Prepare the photo.** Square or portrait (4:5) works best, about 800–1200 px wide, under 300 KB.
   Free tool to shrink photos: https://squoosh.app (choose MozJPEG, quality 75).
2. **Upload it to your Google Drive photos folder** and copy its share link (right-click → Share → Copy link).
3. **Open `assets/js/products.js`** and find `const PRODUCTS = [`.
4. **Copy an existing block** (from `{` to `},`) and paste it **right after** `const PRODUCTS = [` so the new product appears first.
5. **Edit the details:**

```js
  {
    id: "red-kundan-choker",                 // unique, lowercase, dashes
    name: "Lal Kundan Choker Set",
    category: "bridal-long",                 // statement | floral | leaf | classic | bridal-long
    colours: ["ruby", "pearl"],              // white, ruby, emerald, sapphire, multicolour, pastel, pearl
    occasions: ["bridal", "festive"],        // bridal, festive, party, daily, gifting
    badges: ["New Arrival"],                 // or [] for none
    // limited: true,                        // add this line ONLY for Limited Edition (individual buyer) pieces
    price: null, mrp: null,                  // null = "Wholesale Price on Request"
    images: ["red-kundan-choker.jpg", "red-kundan-choker-2.jpg"],
    includes: ["Choker", "Pair of earrings", "Maang tikka"],
    added: "2026-12-01",
    description: "A rich red kundan choker with pearl drops…",
  },
```

6. **Save** and refresh the website. The product automatically appears in the shop, search, filters,
   its category, the "You may also like" sections and the sitemap's product page (`product.html?id=red-kundan-choker`).

**Adding a new category** (e.g. Earrings, Bangles, Kundan): add a line to `CATEGORIES` at the top of `products.js`:
```js
  "earrings": { label: "Earrings", hi: "झुमके", image: "your-earring-photo.jpg", blurb: "Jhumkas, studs and chandbalis." },
```
It then shows up in the menu, the home-page circles, the shop filters and the footer.

**Remove a product:** delete its whole `{ … },` block.

---

## 4. (b) How to add or replace a video

**Home page hero video**
1. Export a short clip (10–20 s, landscape 16:9, **under 8 MB**, no sound needed) as MP4.
   Free compressor: https://handbrake.fr. You can download your own Reels from the Instagram app (Reel → ⋯ → Download).
2. Save it as `assets/videos/hero.mp4`.
3. In `assets/js/config.js` set `heroVideo: "assets/videos/hero.mp4",`
4. Optional: a vertical phone version → `assets/videos/hero-mobile.mp4` and `heroVideoMobile: "assets/videos/hero-mobile.mp4",`
5. To go back to the animated photo slideshow, set it back to `""`.

**Reels section**
1. Save vertical (9:16) MP4s in `assets/videos/`, e.g. `reel-bridal.mp4` (under 10 MB each).
2. In `assets/js/products.js` → `REELS`, set `video: "assets/videos/reel-bridal.mp4"` on the reel you want.
3. Optional: paste the Instagram link of that reel into `instagramUrl` to add an Instagram button.

Each reel without a video plays as an animated "story" built from the product photos listed in `slides`.
You can change which products appear by editing those lists.

**Hero slideshow photos/captions:** edit `HERO_SLIDES` at the top of `assets/js/home.js`.

---

## 5. (c) How to put the website online for free

### Option 1: Netlify (easiest, and forms work with photo uploads) ⭐ recommended
1. Go to https://app.netlify.com/signup and sign up (free; use Google or GitHub).
2. Open https://app.netlify.com/drop
3. **Drag the `WEBSITE` folder** onto the page (first move the `images/` screenshot folder out of it; see §9).
4. Within a minute you get a live link like `https://shree-shyam-123.netlify.app`.
5. Rename it: *Site configuration → Change site name* (e.g. `shreeshyamjewellers` → `shreeshyamjewellers.netlify.app`).
6. To update later: *Deploys* tab → drag the folder again.
7. Turn on forms: set `formMode: "netlify"` in `config.js`, re-upload, then in Netlify go to
   *Forms → Enable form detection*, and *Forms → Form notifications → Add notification → Email* to get every enquiry by email.

### Option 2: GitHub Pages (your repo already exists: `Akshumishra/Shree-Shyam-Jewellers`)
1. Upload/commit the website files to the repo's `main` branch (the files must be at the top level, not in a sub-folder).
2. On GitHub: *Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save*.
3. After 1–2 minutes your site is at `https://akshumishra.github.io/Shree-Shyam-Jewellers/`.
4. Forms: GitHub Pages can't receive forms itself. Use `formspree` or `sheets` mode (§6).

---

## 6. Connect your forms (free)

Forms already work in **demo mode**: the customer sees a success message plus a **"Send on WhatsApp too"**
button that opens WhatsApp with everything they typed. That alone already gets enquiries to you.
To also *receive* form entries, pick one option in `config.js`:

| Option | Cost | Photo uploads | Setup |
|---|---|---|---|
| `"netlify"` | Free (100 entries/month) | ✅ Yes | Host on Netlify, set `formMode: "netlify"`, enable form detection + email notifications |
| `"formspree"` | Free (50/month) | ❌ (paid) | Sign up at https://formspree.io → *New form* → copy the URL (`https://formspree.io/f/xxxx`) into `formEndpoint`, set `formMode: "formspree"` |
| `"sheets"` | Free | ❌ | Saves every entry to a Google Sheet (steps below) |

**Google Sheets setup**
1. Create a new Google Sheet → *Extensions → Apps Script*.
2. Delete what's there and paste:
```js
function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var name = e.parameter['form-name'] || 'Enquiries';
  var sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  var data = e.parameter;
  if (sheet.getLastRow() === 0) sheet.appendRow(['Date'].concat(Object.keys(data)));
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  Object.keys(data).forEach(function (k) {
    if (headers.indexOf(k) === -1) { headers.push(k); sheet.getRange(1, headers.length).setValue(k); }
  });
  sheet.appendRow(headers.map(function (h) { return h === 'Date' ? new Date() : (data[h] || ''); }));
  MailApp.sendEmail(Session.getActiveUser().getEmail(), 'New website enquiry: ' + name, JSON.stringify(data, null, 2));
  return ContentService.createTextOutput('ok');
}
```
3. *Deploy → New deployment → type: Web app → Execute as: Me → Who has access: Anyone → Deploy*. Allow the permissions.
4. Copy the **Web app URL** into `formEndpoint` and set `formMode: "sheets"`.
   Each form (wholesale, custom-design, contact, catalogue-updates) gets its own tab, and you also get an email.

---

## 7. (d) Connect your own domain (e.g. shreeshyamjewellers.com)

1. **Buy the domain** from GoDaddy, Hostinger, Namecheap, Google/Squarespace Domains or similar (a .com or .in costs a yearly fee; compare prices).
2. **Netlify:** *Domain management → Add a domain* → type your domain → *Verify* → Netlify shows the DNS records. Either:
   - easiest: switch your domain's **nameservers** to the 4 Netlify nameservers it shows (at your domain seller → DNS / Nameservers), **or**
   - add records at your seller: `A` record, host `@`, value `75.2.60.5`; and `CNAME` record, host `www`, value `your-site.netlify.app`.
   HTTPS (the padlock) turns on automatically within an hour or so.
3. **GitHub Pages:** *Settings → Pages → Custom domain* → enter domain → Save. At your seller add four `A` records for `@`:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, plus a `CNAME` for `www` → `akshumishra.github.io`. Then tick *Enforce HTTPS*.
4. DNS changes can take from a few minutes up to 24–48 hours.
5. Update `siteUrl` in `config.js` (and the domain in the HTML files if it's different; see §2E).
6. Submit your site to Google: https://search.google.com/search-console → add property → submit `https://yourdomain/sitemap.xml`.

---

## 8. Small how-tos

- **Google Map:** Google Maps → search your shop → *Share → Embed a map → Copy HTML* → copy only the link inside `src="…"` into `mapEmbedUrl`.
  If your shop isn't on Maps yet, create a free **Google Business Profile** (https://business.google.com). It also gives you Google reviews.
- **Change colours or fonts:** at the top of `assets/css/style.css`, change the values under `:root` (e.g. `--maroon-700`).
- **Change the top announcement messages:** in `assets/js/site.js`, search for `announcements`.
- **Change menu links:** in `assets/js/site.js`, search for `main-nav`.

---

## 9. Images used (from your Instagram screenshots in `images/`)

I removed the Instagram app bars, liker profile pictures, "1/4" counters and mute icons, then compressed every photo (14–110 KB each).

| Screenshot (in `images/`) | Became product photo | Used for |
|---|---|---|
| …4.47.22 PM.jpeg | `brand-logo.jpg` | Old Instagram logo, no longer used on the site (the logo now comes from your visiting card) |
| …4.47.22 PM (1) | `heart-tennis-set.jpg` | Dil Heart-Cut Tennis Set (Bestseller); Classic category circle; Instagram grid |
| …4.47.22 PM (2) | `ruby-vine-drop-set.jpg` | Gulabi Bel Set (Bestseller); Ruby Romance reel |
| …4.47.22 PM (3) | `ivory-fringe-set.jpg` | Chandni Fringe Set (Bestseller) |
| …4.47.23 PM.jpeg | `ivory-fringe-model.jpg` | Chandni Fringe Set (2nd photo); hero slide 2; "Party" occasion; About page. *Instagram may label this post as AI content* |
| …4.47.23 PM (1) | `pearl-square-rani-haar.jpg` | Rani Haar Long Set (Bridal Pick); hero slide 5; About page hero |
| …4.47.23 PM (2) | `ruby-blossom-detail.jpg` | Ruby Blossom Set (2nd photo) |
| …4.47.23 PM (3) | `ruby-blossom-set.jpg` | Ruby Blossom Set; Custom Design page hero; share image; Instagram grid |
| …4.47.24 PM.jpeg | `sapphire-tikka-set.jpg` | Neelam Set with Maang Tikka (Bridal Pick); hero slide 3; Bridal category circle |
| …4.47.24 PM (1) | `ruby-pearl-wave-set.jpg` | Moti Lehar Ruby & Pearl Set |
| …4.47.24 PM (2) | `emerald-geometric-set.jpg` | Panna Geometric Pendant Set; Instagram grid |
| …4.47.25 PM.jpeg | `emerald-leaf-set.jpg` | Hari Patti Emerald Leaf Set; "Daily Wear" occasion |
| …4.47.25 PM (1) | `ruby-emerald-drop-set-2.jpg` | Ruby–Emerald Drop Set (2nd photo) |
| …4.47.27 PM.jpeg | `sapphire-lotus-choker-set.jpg` | Kamal Sapphire Long Set with Choker (Bridal Pick); "Bridal" occasion; Instagram grid |
| …4.47.28 PM.jpeg | `pink-green-floral-real.jpg` | Phoolon Ki Bel Set (2nd photo) |
| …4.47.28 PM (1) | `pink-green-floral-set.jpg` | Phoolon Ki Bel Floral Set |
| …4.47.29 PM.jpeg | `ruby-emerald-drop-set.jpg` | Ruby–Emerald Drop Set; Wholesale page hero |
| …4.47.29 PM (1) | `rose-flower-set-2.jpg` | Gulaab Phool Set (2nd photo) |
| …4.47.29 PM (2) | `ruby-emerald-medallion-set.jpg` | Shahi Ruby–Emerald Medallion Set (Bridal Pick); hero slide 1; "Festive" occasion |
| …4.47.30 PM.jpeg | `jali-medallion-set.jpg` | Jaali Medallion Set (Bridal Pick); Statement category circle |
| …4.47.30 PM (1) | `rose-flower-set.jpg` | Gulaab Phool Set; Floral category circle; Instagram grid |
| …4.47.30 PM (2) | `ruby-leaf-closeup.jpg`, `ruby-leaf-bust.jpg` | Ruby Leaf Garland Set (2nd & 3rd photos) |
| …4.47.30 PM (3) | `ruby-leaf-garland-set.jpg` | Ruby Leaf Garland Set (New Arrival) |
| …4.47.31 PM.jpeg | `ruby-leaf-flower-set.jpg` | Ruby Leaf & Flower Set (New Arrival); Leaf category circle |
| …4.47.31 PM (1) | `ivory-leaf-flower-set.jpg` | Ivory Leaf & Flower Set; photo in the home page "Custom designs on 100+ pieces" section |
| …4.47.31 PM (2) | `emerald-flower-vine-set.jpg` | Panna Flower Vine Set (New Arrival) |
| …4.47.32 PM.jpeg | `ivory-flower-vine-set.jpg` | Chandni Flower Vine Set |
| …4.47.32 PM (1) | `blush-medallion-set.jpg` | Blush Pink Medallion Set (New Arrival); hero slide 4; "Gifting" occasion |
| …4.47.32 PM (2) | `mint-medallion-set.jpg` | Mint Medallion Set (New Arrival); Instagram grid |

**Please don't upload the `images/` folder** to the live site or a public GitHub repo. The screenshots show
other people's Instagram profile pictures and usernames (likes), which aren't yours to publish. Keep the folder
somewhere else on your computer.

---

## 10. Ideas to upgrade later

All ordering and payment happens on WhatsApp by design, so there is no cart or online payment on this site.

1. **Google reviews:** create a Google Business Profile, collect reviews, then show the real ones in the testimonials section.
2. **Live Instagram feed:** a free widget like Behold.so or LightWidget can replace the static Instagram grid with your latest posts.
3. **WhatsApp Business catalogue + quick replies:** mirror these products in WhatsApp Business so customers can browse there too.
4. **Analytics:** add Google Analytics 4 or Microsoft Clarity (free) to see which designs people view most. Update the Privacy Policy if you do.
5. **More categories:** Earrings, Bangles & Kadas, Kundan/Polki, Maang Tikka, Anklets: just add them to `CATEGORIES` when you have products.
6. **Gift cards / combo offers**, a "Shop the look" feature, and festive sale banners in the announcement bar.
7. **Hindi language version** of key pages.
8. **Professional photos** in good daylight on the same maroon velvet backdrop. This makes the biggest visual difference.

---

## 11. Manage products from Google Sheets + photos from Google Drive

Once this is set up, **you never edit code to add or change products.** You add a row in a Google Sheet,
paste a Google Drive photo link, and the website updates by itself.

### How it works
```
Google Drive (photos)  ──link──►  Google Sheet (one row per product)  ──"Publish to web"──►  Website reads it
```
- No database or server is needed. Google Sheets acts as your free product database.
- The website keeps a saved copy in each visitor's browser, so pages open instantly and still work if Google is slow.
- If the sheet link is empty, the website uses `assets/js/products.js` as before.

### One-time setup (about 15 minutes)

**Step 1: Create the sheet**
1. Go to https://sheets.google.com → **Blank spreadsheet**. Name it e.g. *SSJ Website Products*.
2. **File → Import → Upload** → choose `google-sheet-template.csv` (in your WEBSITE folder) →
   *Import location: Replace current sheet* → **Import data**.
3. You now have all 22 current products, one per row. Rename the tab at the bottom to `Products`.

**Step 2: Put photos on Google Drive**
1. Go to https://drive.google.com → **New → New folder** → name it *SSJ Website Photos*.
2. Upload your product photos into it (JPG, square or portrait, ideally under 1 MB each).
3. Right-click the folder → **Share → General access → "Anyone with the link" → Viewer** → Done.
   *(Without this, photos won't show on the website.)*
4. For each photo: right-click → **Share → Copy link**. Paste that link into the product's `images` cell.
   For several photos, separate the links with commas. The first photo is the main one.

**Step 3: Share or publish the sheet** (either option works)

*Easiest:* click **Share** (top right) → General access → **"Anyone with the link" → Viewer** → **Copy link**. Paste that link in Step 4. The website converts it automatically.

*Or* publish it as CSV:
1. In the sheet: **File → Share → Publish to web**.
2. Under *Link*, choose the **Products** tab and **Comma-separated values (.csv)** → **Publish** → OK.
3. Copy the link it shows (it ends with `output=csv`).

**Step 4: Connect the website (only once)**
1. Open `assets/js/config.js` and paste the link:
   `productsSheetCsvUrl: "https://docs.google.com/spreadsheets/d/e/....../pub?gid=0&single=true&output=csv",`
2. Upload the website again (Netlify drag-and-drop / GitHub). Done!

### Daily use
| To… | Do this in the sheet |
|---|---|
| Add a product | Add a new row (name + at least one photo link are required) |
| Change details | Edit the cell (price, plating, weight, description…) |
| Hide a product for now | Set `show` to `no` |
| Remove a product | Delete the row |
| Mark out of stock / low stock | Type in `availability`, e.g. `Out of stock` or `Only 5 left` (shows as a badge) |
| Add a new category | Just type a new name in `category` (e.g. `Earrings`); it appears in the menu filters and home page automatically |

Changes appear on the website within about **5 minutes** (Google refreshes published sheets every few minutes).
Visitors see them the next time they open or refresh a page.

### Column guide
| Column | What to write | Example |
|---|---|---|
| `id` | Optional short code (also used as the design code). Leave blank to auto-create from the name. | `kundan-choker-red` |
| `name` | Product name (**required**) | `Lal Kundan Choker Set` |
| `category` | One of: Statement Pendant Sets, Floral Sets, Leaf & Vine Sets, Classic & Minimal Sets, Bridal & Layered Sets, **or any new name** | `Earrings` |
| `colours` | Any of: white, ruby, emerald, sapphire, multicolour, pastel, pearl (comma-separated) | `ruby, pearl` |
| `occasions` | Any of: bridal, festive, party, daily, gifting | `bridal, festive` |
| `badges` | Any of: Bestseller, New Arrival, Bridal Pick | `New Arrival` |
| `limited` | `yes` for Limited Edition (individual buyers), blank for wholesale | `yes` |
| `availability` | Optional stock note shown as a badge | `Only 5 left` |
| `price` | Leave blank to show "Wholesale Price on Request" | |
| `images` | Google Drive share links, comma-separated (**required**) | `https://drive.google.com/file/d/…/view` |
| `includes` | What's in the set, comma-separated | `Choker, Pair of earrings, Maang tikka` |
| `description` | 1–3 sentences | |
| `material` / `plating` / `weight_size` / `closure` | Shown in "Product details" on the product page | `Micro gold plating` · `45 g, 16 inch` |
| `added` | Date `YYYY-MM-DD` (used for "Newest" sorting) | `2026-12-01` |
| `variant_group` | Same word on products that are colour variations of one design | `medallion` |
| `show` | `yes` / `no` | `yes` |

**Rules:** keep the first (header) row exactly as it is, and don't rename the columns. Column order doesn't matter.

### Good to know
- **The published sheet is public**: anyone with the link can read it. Never put cost prices, supplier names or
  private notes in this sheet; keep those in a separate private sheet.
- **Drive photos** load slightly slower than photos stored with the website. For the hero banner and category
  pictures, the website uses your product photos too, so everything is managed from Drive. To change which product a banner shows, see "Which photo appears where" below.
- Still edited in code (rarely changes): the home-page hero slides, reels, category pictures, occasion pictures and business settings (`config.js`).
- Products added only in the sheet won't be listed in `sitemap.xml`; that only affects Google search listings,
  not the website itself.

---

## 12. Customer reviews from a separate Google Sheet

The "What our trade partners say" section on the home page is **hidden** until you add reviews.

1. In Google Sheets: **File → Import → Upload** `google-reviews-template.csv` (in your WEBSITE folder).
2. Columns: `name`, `business`, `city`, `review`, `rating` (1–5), `show` (`yes`/`no`).
   Add one row per review, and only use real reviews with the customer's permission. The example row has `show = no`, so it never appears.
3. Click **Share → General access → "Anyone with the link" → Viewer → Copy link**.
4. Paste the link in `assets/js/config.js` → `reviewsSheetUrl: "…"` and upload the website once.

From then on, add, edit or hide reviews in the sheet. The section appears automatically when at least one
review has `show` set to yes (or blank), and shows up to 6 reviews.

**Which photo appears where:** the home banner slideshow is set in `assets/js/home.js` (`HERO_SLIDES`), category and occasion pictures in `assets/js/products.js` (`image: "product-id"`, or `"product-id#2"` for its 2nd photo), and the page banners in the HTML files (`data-product-img="product-id"`). They all use that product's Drive photo. If a product is removed from the sheet, another product's photo is used automatically.
**Don't delete this folder**, even though product photos now come from Google Drive.

---

## 13. Email every enquiry to you (Brevo SMTP + Netlify)

Every form on the site (Wholesale enquiry, Custom design, Contact, Catalogue sign-up) is emailed to
**ssjewellers9204@gmail.com**, with the customer's details, a "Reply on WhatsApp" button and any reference photos attached.

**How it's built:** the website sends the form to a small private function (`netlify/functions/send-enquiry.js`).
That function logs in to Brevo and sends the email. Your SMTP password lives **only** in Netlify's secret settings,
never in the website files, which anyone can read.

### Setup (one time)
1. **Create a new Brevo SMTP key.** The old one was shared in a chat, so treat it as exposed:
   Brevo → profile menu → **SMTP & API → SMTP** → **Generate a new SMTP key**, then delete the old key.
2. **Allow Netlify to connect:** Brevo → profile menu → **Security → Authorised IPs** → **deactivate** IP blocking.
   (Brevo currently rejects logins from unknown IPs with "Unauthorized IP address", and Netlify's servers change IPs.)
3. **Verify the sender:** Brevo → **Senders, Domains & Dedicated IPs → Senders** → make sure the `EMAILS_FROM` address
   (akshitamishra421@gmail.com) is verified. Better still, use an address on your own domain once you have one.
4. **Deploy on Netlify from GitHub** (the function needs this; *drag-and-drop deploys do not run functions*):
   push the WEBSITE folder to your GitHub repo → Netlify → **Add new site → Import from Git** → pick the repo →
   build command: *(leave empty)*, publish directory: `.` → Deploy.
5. **Add the secret settings:** Netlify → your site → **Site configuration → Environment variables → Add a variable**:

   | Key | Value |
   |---|---|
   | `SMTP_SERVER` | `smtp-relay.brevo.com` |
   | `SMTP_PORT` | `587` |
   | `SMTP_USERNAME` | your Brevo SMTP login (e.g. `xxxxxx@smtp-brevo.com`) |
   | `SMTP_PASSWORD` | the **new** SMTP key from step 1 |
   | `EMAILS_FROM` | the verified sender address |
   | `EMAILS_TO` | `ssjewellers9204@gmail.com` |

6. **Deploys → Trigger deploy** so the function picks up the settings.
7. **Test:** submit the Contact form on the live site. The email should arrive within a minute (check Spam the first time and mark it "Not spam").

`config.js` already has `formMode: "email"`. Until the function is live (e.g. when you open the site from your
computer), forms show a "couldn't send" message with a **Send on WhatsApp instead** button, so no enquiry is lost.

**Never** put the SMTP password in `config.js`, `.env.example` or any file you upload. `.gitignore` already keeps a local `.env` out of GitHub.
