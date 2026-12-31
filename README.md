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

## Customization (Only Edit This)

Open `config.js` and change:
- `storeName`, `tagline`, `description`
- `products` array (name, price, description, premium flag)
- `pricing` tiers
- `stripeLink` → your real Stripe Payment Link or Checkout URL
- Support email

That's it. Everything else is done.

## Deploy to Vercel (Recommended)

### Option 1: Drag & Drop (Fastest)
1. Clone or download the repo.
2. Go to [vercel.com/drop](https://vercel.com/drop)
3. Drop the folder.
4. Live site in seconds.

### Option 2: GitHub + Vercel (Best for ongoing)
1. This repo is already on GitHub.
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import this repository.
4. Framework Preset: **Other**
5. Build Command: leave empty
6. Output Directory: `.` (root)
7. Deploy.

Every future push auto-deploys.

## Local Preview

Just open `index.html` in any browser. No server needed.

## Production Notes

- Replace the placeholder Stripe link with a real one.
- Add your own images (create images/ folder and add hero.jpg + products.jpg, or update paths in config.js).
- For full autonomy later: connect backend agents via APIs (this frontend is ready to consume them).
- All high-impact financial actions should route through your approval policy in future modules.

## Next Steps (Tomorrow's Module Suggestion)

Backend Product Research & Creation Agents + simple API that this frontend can call.

---

**Legal Owner Only** — The system is designed so you never operate day-to-day.  
Built as Day 1 of the Autonomous AI Commerce Platform.

Sponsored by CREIGNIFICENT LLC.