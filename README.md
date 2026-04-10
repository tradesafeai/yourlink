# YourLink

A dark, elegant link-in-bio page. Not another Linktree clone.

**[See it live](https://rebrand.ly/Notofworks7)**

## Features
- Dark bento grid that fills the viewport
- Interactive social selector with blur crossfade
- Crypto wallet with live QR code generation
- Smooth hover animations throughout
- One config file — no code knowledge needed
- Zero dependencies. Zero build tools. Zero sign-up.

## Get Started

### 1. Download
Click the green **Code** button above, then **Download ZIP**. Unzip it.

### 2. Add your images
Drop two files into the `assets/` folder:
- `photo.jpg` — your photo
- `logo.png` — your logo (transparent PNG works best)

### 3. Edit `config.js`
Open `config.js` in any text editor and replace the placeholder values:
```js
name: 'Your Name',
title: 'Founder of Your Brand',
quote: 'Your quote here.',
accent: '#00d4ff',
```
Fill in your social URLs, wallet addresses, and app links. Leave anything empty to hide it.

### 4. Deploy for free

**Netlify (easiest — 30 seconds):**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag your folder onto the page
3. Done. You have a live URL.

**GitHub Pages:**
1. Fork this repo
2. Edit `config.js` with your info
3. Settings > Pages > Source: main branch
4. Live at `yourusername.github.io/yourlink`

**Vercel:**
1. Fork this repo
2. Import at [vercel.com/new](https://vercel.com/new)
3. Deploy

## Customization

**Accent color** — one line changes the whole vibe:
```js
accent: '#00d4ff',  // cyan
accent: '#a78bfa',  // purple
accent: '#f59e0b',  // gold
accent: '#10b981',  // green
accent: '#e74c3c',  // red
```

**Hide anything** — leave the URL or address empty and the tile disappears:
```js
// Don't want apps? Empty url hides it
apps: [{ name: '', store: '', url: '', icon: '' }],

// No crypto? Empty addresses hide the wallet
wallets: { btc: { addr: '' }, eth: { addr: '' } },
```

## Attribution
Please keep the small footer credit. It helps others find the template.

## License
Free to use. Keep the attribution footer.

---

Made by [Hayden](https://x.com/Notofworks7) | [TradesafeAI](https://tradesafeai.io)
