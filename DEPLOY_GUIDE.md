# 🚀 Sai Samarth V — Portfolio Deployment Guide

## Files in this package:
- `index.html` — Main website
- `style.css` — All styles
- `app.js` — Interactions & form logic
- `netlify.toml` — Security headers (auto-applied on Netlify)

---

## ✅ STEP 1: Set Up Contact Form (Free)

1. Go to https://formspree.io and create a FREE account
2. Create a new form → copy your **Form ID** (looks like: `xaabbcc`)
3. Open `app.js` and find this line:
   ```
   const response = await fetch('https://formspree.io/f/YOUR_FORM_ID'), ...
   ```
4. Replace `YOUR_FORM_ID` with your actual Formspree ID
5. Also update `saisamarth@example.com` in app.js with your real email

---

## ✅ STEP 2: Deploy on Netlify (FREE — takes 2 minutes!)

### Option A: Drag & Drop (Easiest)
1. Go to https://netlify.com → Sign up free
2. Click **"Add new site"** → **"Deploy manually"**
3. Drag & drop the entire portfolio folder
4. 🎉 Done! You get a link like: `https://sai-samarth.netlify.app`

### Option B: Via GitHub (Best for updates)
1. Create a repo on https://github.com
2. Upload all 4 files to the repo
3. On Netlify → **"Import from Git"** → connect your GitHub repo
4. Every time you push to GitHub, the site auto-updates!

---

## ✅ STEP 3: Get a Custom Domain (Optional)
- On Netlify: Site settings → Domain management → Add custom domain
- You can buy a domain like `saisamarth.dev` for ~$12/year on Namecheap or Google Domains
- Netlify gives you FREE SSL/HTTPS automatically!

---

## 🔐 Security Features Already Built In:
- ✅ HTTPS enforced via Netlify
- ✅ X-Frame-Options: DENY (no clickjacking)
- ✅ X-Content-Type-Options (no MIME sniffing)
- ✅ Content Security Policy (XSS protection)
- ✅ Strict-Transport-Security (HSTS)
- ✅ Input sanitization on contact form
- ✅ Email validation on form
- ✅ No external scripts from unknown sources
- ✅ rel="noopener noreferrer" on all external links

---

## 📧 Update Your Email
In `app.js`, search for `saisamarth@example.com` and replace with your real email.

---

**Built for Sai Samarth V — Aspiring AI Engineer & Innovator 🚀**
