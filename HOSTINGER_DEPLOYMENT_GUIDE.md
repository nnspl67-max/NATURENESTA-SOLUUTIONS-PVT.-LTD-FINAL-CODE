# Hostinger Node.js Web App Deployment Guide — Naturenesta Soluutions

This project runs a full-stack **React + Vite + TypeScript** frontend served by an **Express** backend (`server.ts`) configured for Hostinger's Node.js Web App hosting via GitHub.

---

## 1. Prerequisites

1. A **Hostinger** hosting plan that includes **Node.js Web App** hosting.
2. A **GitHub repository** containing this project (synced from AI Studio or pushed from your computer).
3. **Node.js 22.18+ (select Node.js 22.x or 24.x in Hostinger)** — `package.json` uses `"start": "node server.ts"`, which relies on Node.js native TypeScript execution (enabled by default in Node `>=22.18.0`).
4. At least one email delivery credential if you want automated form emails:
   - **Web3Forms (Recommended):** Free access key from [https://web3forms.com](https://web3forms.com) linked to your receiving email (`nnspl67@gmail.com` or your company inbox).
   - **Optional Backup:** Resend (`RESEND_API_KEY`) or SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` — compatible with Hostinger Email `smtp.hostinger.com` or Gmail App Passwords).

---

## 2. Verify GitHub Repository Before Deploying

Confirm these files are committed to your GitHub repository:
- `package.json` and `package-lock.json`
- `server.ts`, `vite.config.ts`, `tsconfig.json`, `index.html`
- `src/` and `public/` (including `public/assets/aistudio/Naturenesta_Brochure_Edited__1__4a263af1.pdf`)
- `.env.example` and `.gitignore`

Confirm these files are **NOT** in GitHub (protected by `.gitignore`):
- `.env`, `.env.local`, `.env.production`
- `node_modules/`
- `dist/`

---

## 3. Connect GitHub to Hostinger Node.js Web App

1. Log in to **Hostinger hPanel** → go to **Websites** → **Add Website** (or open your domain dashboard → **Node.js Web App**).
2. Choose **Deploy from GitHub** and authorize Hostinger to access your GitHub repository and target branch (e.g., `main`).
3. Configure the build and runtime settings:
   - **Node.js Version:** Select **22.x** (or **24.x** if available; must be `>=22.18.0`).
   - **Install Command:** `npm install` (or `npm ci`)
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start` *(runs `node server.ts`)*
   - **Entry File (if prompted):** `server.ts`

> **Important:** `server.ts` automatically binds to `0.0.0.0` using Hostinger's assigned `process.env.PORT` (falling back to `3000` only if `PORT` is unset).

---

## 4. Configure Environment Variables in Hostinger

In your Hostinger Node.js Web App dashboard → **Environment Variables**, add:

| Variable | Value / Notes | Required? |
|---|---|---|
| `NODE_ENV` | `production` | **Yes** |
| `VITE_WEB3FORMS_ACCESS_KEY` | Your public Web3Forms key | Recommended for direct browser email delivery |
| `INQUIRY_TO_EMAIL` | `nnspl67@gmail.com` *(or your target inbox)* | Optional (defaults to `nnspl67@gmail.com`) |
| `RESEND_API_KEY` | Your Resend API key (`re_...`) | Optional (backend email fallback) |
| `RESEND_FROM_EMAIL` | Verified sender e.g. `Naturenesta <noreply@yourdomain.com>` | Optional (when using Resend) |
| `SMTP_HOST` | e.g. `smtp.hostinger.com` or `smtp.gmail.com` | Optional (backend SMTP fallback) |
| `SMTP_PORT` | `465` (SSL) or `587` (STARTTLS) | Optional |
| `SMTP_SECURE` | `true` for port `465`, `false` for `587` | Optional |
| `SMTP_USER` | Your SMTP email address | Optional |
| `SMTP_PASS` | Your SMTP password or Gmail App Password | Optional |

> **Notes:**
> - Never commit `.env` files to GitHub. Set variables directly in Hostinger's Environment Variables panel.
> - Because `server.ts` exposes `GET /api/inquiry-public-key` at runtime, `VITE_WEB3FORMS_ACCESS_KEY` works whether set before `npm run build` or added at runtime in Hostinger.
> - If you add or change `VITE_WEB3FORMS_ACCESS_KEY` and want it baked into the static bundle as well, trigger a **Redeploy / Rebuild** in Hostinger.
> - If no email keys are set, all three forms still validate input and provide a working **Open Email App (`mailto:`)** and **WhatsApp** fallback.

---

## 5. Enable SSL (HTTPS) in Hostinger

1. In Hostinger hPanel → **Security** → **SSL**, ensure an active SSL certificate is installed and enabled for your domain.
2. Once `NODE_ENV=production` is set, `server.ts` automatically:
   - Redirects HTTP requests (`x-forwarded-proto: http`) to `https://` (`301`).
   - Sends `Strict-Transport-Security` (HSTS), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy` headers.
   - Enables Gzip compression and immutable asset caching for `dist/assets/*`.

---

## 6. Post-Deployment Verification Checklist

After Hostinger finishes building and starting the app, test these URLs and features in your browser:

1. **Backend Health Check:** Visit `https://yourdomain.com/api/health` → should return `{"ok":true,"status":"healthy"}`.
2. **Homepage & Assets:** Open `https://yourdomain.com/` → verify hero carousel slides, service cards, industry cards, and project gallery images all load cleanly.
3. **Brochure PDF:** Click **Brochure** in the top navigation or footer → verify the 11-page PDF renders inside the modal and **Open PDF** / **Download Brochure** works.
4. **All Three Forms:**
   - **Contact Form** (`#contact`)
   - **Request Quote / RFQ Modal** (`GET A QUOTE` button)
   - **Careers Application Modal** (`Careers` link in footer)
   Submit a test entry on each and confirm delivery to your inbox (or `mailto:` fallback if keys are intentionally omitted).
5. **Responsive Check:** Test navigation drawer, floating WhatsApp/Call/Back-to-Top buttons, and modals on both mobile and desktop screens.

---

## 7. Troubleshooting

- **App fails to start with `SyntaxError` on `.ts` syntax:**
  Check Hostinger's selected **Node.js version**. It must be **Node 22.18+** (or Node 24). If Hostinger only provides an older Node 22/20 minor version on your plan, set Hostinger's custom Start Command to `npx tsx server.ts` (note: `tsx` must be installed—run `npm install` without `--omit=dev`).
- **`dist/index.html not found` warning in logs:**
  Make sure **Build Command** is set to `npm run build` in Hostinger so `dist/` is generated before `npm start` runs.
- **Forms submit to Email App instead of sending directly:**
  Confirm `VITE_WEB3FORMS_ACCESS_KEY` is saved in Hostinger Environment Variables and check `https://yourdomain.com/api/inquiry-public-key` returns your public key (or configure `SMTP_*` / `RESEND_API_KEY`).
