# LetsGoGlobal — React + Tailwind CSS (Blue Theme)

## Stack
- React 18 + React Router v6
- Tailwind CSS v3
- Vite
- Vercel

## Local Dev
```bash
npm install
npm run dev
# → http://localhost:5173
```

## Deploy to Vercel via GitHub

```bash
# 1. Init git
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/letsgoglobal.git
git push -u origin main

# 2. Go to vercel.com → Add New Project → import repo → Deploy
# Every push to main auto-deploys.
```

## Customise
- **Colors**: `tailwind.config.js` → `brand.*`
- **Fonts**: `index.html` Google Fonts link + `tailwind.config.js` fontFamily
- **Content**: `src/pages/`
- **Contact form**: wire to Formspree / EmailJS in `Contact.jsx`
