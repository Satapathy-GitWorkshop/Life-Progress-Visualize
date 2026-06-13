# ⏳ Life Progress Visualizer

> See your life clearly — every week, every milestone, no sugarcoating.

A beautiful, minimal React app that turns your date of birth into a rich, interactive visualization of your life — built with Vite + React, zero dependencies beyond React itself.

---

## ✨ Features

| Tab | What's inside |
|-----|---------------|
| **Overview** | Life % ring, time bars (today/week/year/life), core stats, milestones, fun facts, motivational nudge, copy-to-clipboard |
| **Week Grid** | Every week of your life as a dot — lived, current, and remaining |
| **Health** | Sleep donuts, daily time breakdown, lifetime health numbers, interactive sleep impact slider |
| **World Events** | Historical events that happened during your lifetime, with your age at each moment |
| **What If** | Simulate how sleep & exercise habits affect your adjusted life expectancy |

### Bonus
- 🎉 **Birthday confetti** — fires automatically if today is your birthday
- 📋 **Copy life stats** — shareable text card with a progress bar

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (https://nodejs.org)
- npm 9+

### Install & Run

```bash
# 1. Clone or unzip the project
cd life-progress-visualizer

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open your browser at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder — ready to deploy to Vercel, Netlify, or any static host.

### Preview Production Build

```bash
npm run preview
```

---

## 🗂 Project Structure

```
life-progress-visualizer/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── InputForm.jsx          # Name, DOB, life expectancy, sleep input
│   │   ├── InputForm.module.css
│   │   ├── ProgressRing.jsx       # Animated SVG ring chart
│   │   ├── ProgressRing.module.css
│   │   ├── StatCard.jsx           # Reusable metric card
│   │   ├── StatCard.module.css
│   │   ├── BarRow.jsx             # Reusable progress bar row
│   │   ├── BarRow.module.css
│   │   ├── OverviewTab.jsx        # Main overview panel
│   │   ├── OverviewTab.module.css
│   │   ├── WeekGridTab.jsx        # 52×80 week dot grid
│   │   ├── WeekGridTab.module.css
│   │   ├── HealthTab.jsx          # Sleep & health stats
│   │   ├── HealthTab.module.css
│   │   ├── HistoryTab.jsx         # World events timeline
│   │   ├── HistoryTab.module.css
│   │   ├── WhatIfTab.jsx          # Life simulator sliders
│   │   └── WhatIfTab.module.css
│   ├── utils/
│   │   └── lifeCalc.js            # All life calculations & constants
│   ├── App.jsx                    # Root component with tab routing
│   ├── App.module.css
│   ├── index.css                  # Global styles & design tokens
│   └── main.jsx                   # React entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 🎨 Design System

The app uses a cohesive **purple palette** with CSS custom properties:

| Token | Value | Use |
|-------|-------|-----|
| `--purple-50` | `#EEEDFE` | Backgrounds, cards |
| `--purple-400` | `#7F77DD` | Muted accents |
| `--purple-600` | `#534AB7` | Primary accent |
| `--purple-900` | `#26215C` | Dark headings |
| `--bg` | `#F6F5FF` | Page background |
| `--surface` | `#ffffff` | Card surfaces |

All colors, spacing, and radius values are defined as CSS variables in `src/index.css`.

---

## 🔧 Customization

### Add more world events
Edit the `WORLD_EVENTS` array in `src/utils/lifeCalc.js`.

### Change life expectancy default
Update the default value in `InputForm.jsx` (`value={80}`) and `WhatIfTab.jsx`.

### Change the color theme
Update the `:root` variables in `src/index.css`.

---

## 🌐 Free Deployment

### Vercel (recommended)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Drag the dist/ folder to netlify.com/drop
```

### GitHub Pages
```bash
# Add to vite.config.js: base: '/your-repo-name/'
npm run build
# Push dist/ to gh-pages branch
```

---

## 🛣️ Roadmap

- [ ] Backend integration with Spring Boot for saved profiles
- [ ] User accounts with persistent data
- [ ] Shareable link generation
- [ ] Dark mode toggle
- [ ] PWA / offline support
- [ ] Export as PDF card

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -m 'add my feature'`
4. Push: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

MIT — free to use, modify, and distribute.

---

*Built with React + Vite · Styled with CSS Modules · Zero UI library dependencies*
