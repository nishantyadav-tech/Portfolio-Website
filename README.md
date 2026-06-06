# Nishant Yadav — Portfolio

A modern, dark-themed portfolio built with **React.js + Vite**.

---

## 📁 Project Structure

```
portfolio/
├── index.html                   ← HTML entry point
├── vite.config.js               ← Vite configuration
├── package.json                 ← Dependencies & scripts
└── src/
    ├── main.jsx                 ← React entry point
    ├── App.jsx                  ← Root component (assembles all sections)
    ├── styles.css               ← All CSS styles
    ├── assets/
    │   └── profile.jpg          ← Your profile photo
    ├── data/
    │   └── portfolioData.js     ← All content/data (edit this to update info)
    ├── hooks/
    │   └── useReveal.js         ← Scroll-reveal animation hook
    └── components/
        ├── Navbar.jsx           ← Fixed top navigation
        ├── Hero.jsx             ← Hero section with photo
        ├── About.jsx            ← About + stats cards
        ├── Skills.jsx           ← Skills grouped by category
        ├── Projects.jsx         ← Featured projects
        ├── Achievements.jsx     ← Awards & research
        ├── Education.jsx        ← Education + Leadership + Certifications
        ├── Contact.jsx          ← Contact section with social links
        └── Footer.jsx           ← Site footer
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```
Opens at **http://localhost:3000**

### 3. Build for production
```bash
npm run build
```
Output goes to `dist/` folder — ready to deploy.

### 4. Preview production build
```bash
npm run preview
```

---

## ✏️ How to Update Content

All portfolio content is in one file: **`src/data/portfolioData.js`**

- Update personal info, GitHub, LinkedIn → `personalInfo` object
- Add/edit projects → `projects` array
- Add/edit skills → `skillGroups` array
- Add achievements → `achievements` array
- Update education → `education` array

---

## 🌐 Deployment

Deploy the `dist/` folder to any static host:
- **Vercel** — `vercel deploy`
- **Netlify** — drag & drop `dist/` folder
- **GitHub Pages** — push `dist/` to `gh-pages` branch
