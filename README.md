# NexusAI Commerce — Day 1 Autonomous Storefront

**Production-ready AI Commerce Landing Page + Storefront**

Simple, understandable HTML/CSS/JS for the masses.  
Fully customizable via `config.js`.  
Deploy to Vercel in minutes. No build step required.

Sponsored by CREIGNIFICENT LLC.

## What This Is

A clean, professional landing page and product storefront for an autonomous AI commerce company.  
AI agents (conceptual + future backend) handle operations. You only own it legally and can override in emergencies.

Features:
- Hero with customizable messaging
- Product grid (edit in config.js)
- Clear pricing / paywall tiers
- Client-side cart
- Agents showcase
- Mobile responsive
- Zero dependencies

## Complete Build & Deploy Instructions

### 1. Customize (Only Step That Requires Editing Code)

1. Open `config.js`
2. Change these values only:
   - `storeName`
   - `tagline`
   - `description`
   - `products` array (name, price, description, image path, premium flag)
   - `pricing` tiers (name, price, features, CTA)
   - `stripeLink` → your real Stripe Payment Link or Checkout URL
   - `supportEmail`

That is the only file you need to edit.

### 2. Add Images (Optional but Recommended)

1. Create a folder named `images` in the root of the project
2. Add two files:
   - `images/hero.jpg` (recommended size ~1200x800)
   - `images/products.jpg` (or individual product images)
3. Update the image paths in `config.js` if you use different filenames

If you skip this step, the page still works; images will simply be missing until you add them.

### 3. Local Preview

1. Download or clone the repository
2. Open `index.html` directly in any modern browser (Chrome, Firefox, Safari, Edge)
3. No server, no install, no build required

### 4. Deploy to Vercel (Recommended)

#### Option A: Drag & Drop (Fastest)
1. Download the repository as a ZIP from GitHub
2. Unzip it
3. Go to [vercel.com/drop](https://vercel.com/drop)
4. Drag the entire folder onto the page
5. Your site is live in seconds

#### Option B: GitHub Integration (Best for Ongoing Updates)
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import this repository (`CreigT/nexusai-commerce-day1`)
3. Framework Preset: **Other**
4. Build Command: leave **empty**
5. Output Directory: `.` (root) or leave default
6. Click **Deploy**

Every future push to the `main` branch will automatically redeploy.

### 5. Connect Stripe (For Real Payments)

1. Create a Payment Link in your Stripe dashboard
2. Copy the Payment Link URL
3. Paste it into `config.js` as the `stripeLink` value
4. Redeploy (or push the change if using GitHub + Vercel)

### 6. Custom Domain (Optional)

1. In Vercel project settings → Domains
2. Add your domain
3. Follow Vercel’s DNS instructions

## Production Checklist

- [ ] Updated `config.js` with real store name and products
- [ ] Replaced Stripe placeholder link
- [ ] Added images (or confirmed missing images are acceptable)
- [ ] Tested locally by opening `index.html`
- [ ] Deployed to Vercel
- [ ] Verified checkout link works
- [ ] (Optional) Added custom domain

## File Structure

```
nexusai-commerce-day1/
├── index.html          # Main landing page
├── styles.css          # All styling
├── script.js           # Cart, dynamic rendering, agents
├── config.js           # ONLY file you edit
├── README.md           # This file
├── OPERATIONAL_CARD.md # Quick operational summary
└── images/             # Optional: hero.jpg + products.jpg
```

## Next Steps (Tomorrow's Module)

Backend Product Research & Creation Agents + simple API that this frontend can call.

---

**Legal Owner Only** — The system is designed so you never operate day-to-day.  
Built as Day 1 of the Autonomous AI Commerce Platform.

Sponsored by CREIGNIFICENT LLC.