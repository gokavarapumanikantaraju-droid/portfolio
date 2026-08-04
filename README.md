# 🚀 Gokavarapu S V S Manikanta Raju — Premium Portfolio

## 🖥️ Live Demo
Open `index.html` directly in any browser — **no build step needed** for the standalone version.

For the full React/Vite version, follow the setup below.

---

## ⚡ Quick Start (React + Vite)

### Prerequisites
- Node.js ≥ 18.0
- npm ≥ 9.0

### 1. Copy Assets
Before running, copy your photos to the public folder:
```
node setup-assets.js
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Dev Server
```bash
npm run dev
```
Opens at **http://localhost:3000**

### 4. Build for Production
```bash
npm run build
```
Output goes to `dist/` folder.

---

## 🌐 Deploy to Vercel

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel --prod
```

### Option B — Vercel Dashboard
1. Push to GitHub
2. Connect repo at [vercel.com](https://vercel.com)
3. Framework: **Vite**
4. Build Command: `npm run build`
5. Output Dir: `dist`

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── assets/            ← Profile photos & project images
│   ├── favicon.svg
│   ├── manifest.json
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Preloader.jsx
│   │   ├── Navbar.jsx
│   │   ├── BackgroundCanvas.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── ResearchQuantum.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Skills.jsx
│   │   ├── Achievements.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── SEO.jsx
│   ├── data/
│   │   └── portfolioData.js   ← All resume data (edit here)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── tailwind.config.js
├── vite.config.js
└── setup-assets.js
```

---

## ✉️ Contact Form Setup (Web3Forms)
1. Get a free API key at [web3forms.com](https://web3forms.com)
2. Open `src/components/Contact.jsx`
3. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with your actual key

---

## 🎨 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI Framework |
| Vite 5 | Build Tool |
| Tailwind CSS 3 | Utility Styling |
| Framer Motion | Animations |
| GSAP | Advanced Animations |
| Lenis | Smooth Scrolling |
| React Helmet Async | SEO |
| Lucide React | Icons |
| Web3Forms | Contact Form |

---

## 🌟 Features

- ✅ Quantum State Bloch Sphere visualizer widget
- ✅ Dual photo mode toggle (Original ↔ UI Cybernetic render)
- ✅ Animated quantum particle canvas background
- ✅ Full glassmorphism design system
- ✅ Mobile-responsive across all viewports
- ✅ SEO optimized with JSON-LD schema
- ✅ Scroll progress indicator
- ✅ Active section navbar highlighting
- ✅ AQVH 2025 achievement spotlight
- ✅ Expandable project detail cards

---

## 📝 Updating Content
All portfolio content (resume data) is centralized in one file:
**`src/data/portfolioData.js`**

Edit that file to update any section: personal info, projects, experience, skills, certifications, or education.
