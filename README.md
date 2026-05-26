# 🌱 Digital Seeds Growers
### Ka-Seedlings Community — Virtual Assistant Learning Portal

A premium, fully responsive VA learning portal built with **React + Vite + Tailwind CSS**.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Opens at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```
Generates the `dist/` folder — ready for deployment.

### 4. Preview Production Build Locally
```bash
npm run preview
```

---

## 📁 Project Structure

```
digital-seeds-growers/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Chip.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Toast.jsx
│   │   └── Topbar.jsx
│   ├── data/
│   │   └── index.js          ← All app data (niches, tools, platforms, etc.)
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Journey.jsx
│   │   ├── Niche.jsx
│   │   ├── Resources.jsx
│   │   ├── Apply.jsx
│   │   ├── Interview.jsx
│   │   ├── ComingSoon.jsx
│   │   └── Community.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── vercel.json
└── README.md
```

---

## ✅ Features

- 🏠 **Dashboard** — Welcome hero, progress bar, quick access cards, daily quotes
- ⭐ **My Journey** — 11-step clickable checklist, donut chart, LocalStorage auto-save
- 📚 **Learn Your Niche** — 9 niches with Beginner/Intermediate/Advanced lessons + accordion
- 📁 **Resources** — Templates, 39 free tools (with search + category filter modal), CV guides, downloads
- 🌐 **Where to Apply** — 12 platforms + 10 agencies, full application tracker (add/edit/delete)
- 💬 **How to Answer Interview** — 6 Q&As with expandable tips, success mindset checklist
- 🕐 **Coming Soon** — 6 premium feature cards with badges
- 👥 **Community** — Facebook CTA, 6 testimonials, community events, join buttons

---

## 🌍 GitHub Deployment

### Step 1 — Initialize Git
```bash
cd digital-seeds-growers
git init
git add .
git commit -m "Initial commit: Digital Seeds Growers Portal"
```

### Step 2 — Create GitHub Repository
1. Go to [github.com](https://github.com) → Click **New Repository**
2. Name it: `digital-seeds-growers`
3. Leave it **Public** (or Private)
4. Do **NOT** initialize with README (you already have one)
5. Click **Create repository**

### Step 3 — Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/digital-seeds-growers.git
git branch -M main
git push -u origin main
```

---

## ▲ Vercel Deployment

### Option A — Deploy via Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) → Sign in with GitHub
2. Click **Add New Project**
3. Import your `digital-seeds-growers` repository
4. Set these settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
5. Click **Deploy**
6. ✅ Your site is live!

### Option B — Deploy via Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## 🔧 Netlify Deployment (Alternative)

1. Go to [netlify.com](https://netlify.com) → New site from Git
2. Connect your GitHub repo
3. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Add a `_redirects` file in `public/` with:
   ```
   /* /index.html 200
   ```
5. Click **Deploy site**

---

## 🛠 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18.3 | UI framework |
| Vite | 5.3 | Build tool |
| Tailwind CSS | 3.4 | Styling |
| Framer Motion | 11 | Animations |
| React Router | 6.22 | SPA routing |
| Recharts | 2.12 | Donut chart |
| Lucide React | 0.383 | Icons |

---

## 💾 Data Persistence

All user data is saved to **localStorage** automatically:
- `dsg_journey` — Journey checklist progress
- `dsg_niche` — Per-niche lesson completion
- `dsg_apps` — Application tracker entries

---

## 🎨 Brand Colors

| Name | Hex |
|------|-----|
| Primary Green | `#1F5E2C` |
| Dark Sidebar | `#062B16` |
| Background | `#F6F5F1` |
| Soft Green | `#DDE8D7` |
| Accent | `#7DA36B` |

---

## 👩‍💻 Created By

**workwithvacristine** — Helping Filipino VAs grow from zero to confident.

- 📘 [Facebook Profile](https://www.facebook.com/share/1af2WNbz3M/)
- 👥 [Ka-Seedlings Community Group](https://www.facebook.com/share/g/18fq4Y27C5/)

---

*Keep planting skills. Grow your future. 🌱*
