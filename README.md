# Aaranya Crafts website

A fast, free-to-host showcase website for Aaranya Crafts. There is no shop software, no payment gateway and no database. Every product has an **Order on WhatsApp** button that opens WhatsApp (98258 92724) with the product name, the chosen option and the single-piece price already typed in.

## What is in this folder 

| Path | What it is |
|---|---|
| `index.html` | Home page |
| `shop.html` | All products, with category filters, search and sorting |
| `product.html` | One product page (opened as `product.html?id=…`) |
| `services.html` | Corporate gifting, workshops, custom work and events, each with a form that sends to WhatsApp |
| `about.html`, `care.html`, `contact.html` | About us, care guide + FAQ, contact |
| `shipping.html`, `returns.html`, `privacy.html`, `terms.html` | Policy pages |
| `data/products.json` | **Every product, price and photo list.** Edited from the admin panel |
| `data/settings.json` | WhatsApp number, phone, email, delivery note, top banner. Edited from the admin panel |
| `images/products/` | Product photos (taken from the 2026 catalogues). New uploads from the admin land here |
| `admin/` | The admin panel at `/admin` |
| `css/style.css`, `js/site.js` | Design and behaviour |
| `Preview website.bat` | Double-click to preview the site on this computer |

## Preview on this computer

Double-click **Preview website.bat**. A black window opens and your browser shows http://localhost:8080. Close the black window to stop.
(Opening `index.html` directly will not load the products; use the preview.)

## Going live (free), step by step

1. **Put the folder on GitHub.** Create a free GitHub account, make a new private repository (for example `aaranyacrafts`), and upload this whole folder with GitHub Desktop or the "Add file → Upload files" button.
2. **Open `admin/config.yml`** and change `repo: YOUR-GITHUB-USERNAME/aaranyacrafts` to your real repository, for example `repo: krupashah/aaranyacrafts`. If you bought a domain, also change `site_url` and `display_url`.
3. **Connect a free host** to the repository. Any of these works; there is no build step.
   - **Netlify**: Add new site → Import from GitHub → pick the repo → Deploy. (Publish directory is `.`, already set in `netlify.toml`.)
   - **Vercel**: Add New → Project → import the repo → Framework preset "Other" → Deploy.
   - **Cloudflare Pages**: Create → Pages → connect the repo → leave build command empty, output directory `/`.
4. **Connect your domain** (aaranyacrafts.com or .in) in the host's Domains settings. HTTPS is free and automatic.
5. **Share image:** in each page's `<head>`, change `content="/images/share.jpg"` to the full address, e.g. `https://aaranyacrafts.com/images/share.jpg`, so WhatsApp link previews show the picture.

## The admin panel (/admin): editing prices and adding products

Open `https://your-domain/admin`. Changes are saved to GitHub and the live site updates by itself in a minute or two.

**Signing in (this is the password protection).** Only people who can sign in to the GitHub repository can edit. Pick one:

- **Easiest, works on every host: "Sign In Using Access Token".** On GitHub go to Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate. Choose *Only select repositories* → your website repo, and under Repository permissions set **Contents: Read and write**. Copy the token and paste it on the admin sign-in screen. The browser remembers it. Treat the token like a password; you can delete it on GitHub at any time.
- **On Netlify: "Sign In with GitHub".** In Netlify, open the site's OAuth settings (Access control → OAuth) and install the GitHub provider; this needs a free GitHub OAuth app, and Netlify's page links to the steps. Then the GitHub button on `/admin` works.

**Everyday tasks**

- *Change a price:* Shop → Products and prices → open the product → change "Price per piece" (and the prices inside "Options" if it has them) → **Save**.
- *Add a product:* Shop → Products and prices → **Add Product** at the bottom → fill in name, web address name (e.g. `kalash-terrarium`), category, price, short description, and upload photos → Save.
- *Sold out or paused:* tick **Hide from website**. Untick to bring it back.
- *Best sellers on the home page:* tick **Show as best seller**.
- *Change the order of products:* drag products up or down in the list.
- *Change WhatsApp number, email, delivery note or the top banner:* Contact & delivery details.

**Photos:** square photos on a plain white background look best. Keep each photo under about 300 KB (a phone photo resized to 1000 pixels wide is ideal).

## Things to confirm before launch

These were left as sensible defaults from the draft policies and should be checked once:

- Delivery times and the 2 to 5 day dispatch time (shipping page and `data/settings.json`).
- Return window (24 hours with unboxing video), refund time (5 to 7 working days) and workshop cancellation terms.
- Cash on delivery is not mentioned anywhere (prepaid on WhatsApp only).
- Studio address, legal business name and GSTIN are not shown yet; add them to the Terms and Contact pages once ready.
- Names of the nine preserved moss pieces were suggested from the rate card photos.
- The photo used for **Aaranya Premium Vase** is a best match from the catalogue; replace it if a better one exists.
- Kalash, Traditional Handi, Globe Nano, coffee table terrariums and green walls have no price yet, so they are not listed as products (green walls and coffee tables appear on the Services page). Add them from the admin when ready.
- Client names on the home page (Adani Airports, ONGC, Zoya and others) are shown as text, not logos. Check each client is happy to be named.
- Have a CA or lawyer read the policy pages once.

## Editing on this computer without GitHub

In Chrome or Edge, run **Preview website.bat**, open http://localhost:8080/admin and choose **Work with Local Repository**, then pick this folder (after step 1 above, use the copy GitHub Desktop keeps on your computer). Changes are saved straight into the files here (upload them to GitHub afterwards to publish).
