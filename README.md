# Will You Be My Girlfriend? 🌹

A premium, single-page romantic proposal website — built with plain HTML5, CSS3, and vanilla JavaScript. No frameworks, no build step, no external dependencies except Google Fonts.

The design language is **"Velvet Valentine"**: a deep plum-and-burgundy night lit by rose-gold candlelight, glassmorphism cards, a wax-seal entrance animation, and a full celebration sequence when she says yes.

---

## ✨ Features

- **Wax seal entrance** — the page opens on a glowing wax seal that cracks open on click/tap, revealing the invitation (auto-opens after 9s if ignored).
- **Ambient background** — softly floating heart particles rendered on `<canvas>`, animated glow gradients, and falling rose/flower petals.
- **Cursor heart trail** — tiny hearts trail your pointer as you move across the page (desktop).
- **The question** — "Will you be my girlfriend? ❤️" in an elegant serif display face, with a heartbeat animation.
- **YES button** — triggers a full celebration: confetti, a radial heart burst from the button, background transformation into a richer rose glow, a sequential 3-message reveal, and a blooming rose. Also starts the music.
- **NO button** — never clickable. It dodges the cursor/finger before you can reach it, occasionally shrinks, rotates, and jumps on its own, and always stays fully on-screen (desktop + mobile). If it's ever somehow clicked, it shows "Nice try 😝" and immediately flees again.
- **Music toggle** — 🔇 Play Music / 🔊 Stop Music, off by default, in the top-right corner.
- **Random easter eggs** — cute floating toast messages appear every 7–13 seconds before she answers ("You look beautiful today ❤️", "My heart chose you ❤️", etc.).
- **Fully responsive** — tested down to small phone widths; the evasive NO button logic works with both mouse and touch.
- **Accessible by default** — visible keyboard focus rings, `aria-live` toast, `prefers-reduced-motion` support (disables decorative motion for users who request it).

---

## 📁 Project Structure

```
project/
│
├── index.html          # Markup for both scenes (question + celebration)
├── style.css            # All styling, animations, responsive rules
├── script.js             # All interactivity (documented, sectioned)
├── assets/
│   ├── music.mp3         # Placeholder background audio — REPLACE ME
│   ├── heart.png         # Placeholder heart icon
│   ├── rose.png          # Placeholder rose icon
│   └── chocolate.png     # Placeholder chocolate icon
└── README.md
```

> Note: the current build uses emoji (❤️ 🌹 🍫) directly in HTML/CSS for the hearts, roses, and chocolates, so it works beautifully with zero image dependencies. The PNG files in `assets/` are provided as a starting point in case you'd rather swap in your own custom artwork or photos — see **Customization** below for how to wire them in.

---

## 🚀 Installation (run it locally)

No build tools, no npm install — it's static HTML.

1. Download or clone the project folder.
2. Open `index.html` directly in a browser, **or** (recommended, so the music file loads correctly under browser security rules) serve it locally:

   ```bash
   cd project
   python3 -m http.server 8000
   ```

   Then visit `http://localhost:8000` in your browser.

---

## 🎨 Customization

### 1. Change the text
Open `index.html` and edit:
- The headline inside `<h1 class="question-title">…</h1>`
- The three celebration messages: `#msg-1`, `#msg-2`, `#msg-3`
- The easter egg messages: open `script.js` and edit the `easterMessages` array near the bottom.

### 2. Change the colors
Open `style.css` — every color is defined once at the top as a CSS custom property:

```css
:root {
  --velvet-950: #1a0812;  /* deepest background */
  --rose-600:   #c2185b;  /* primary rose accent */
  --rose-400:   #ff6f91;  /* bright glow accent */
  --gold-400:   #d9a860;  /* metallic foil accent */
  --cream-50:   #fff8f3;  /* main text color */
}
```
Change these values and the entire palette updates everywhere (buttons, glow, text, confetti).

### 3. Change the music
Replace `assets/music.mp3` with any royalty-free instrumental track of your choice (keep the filename, or update the `<source src="...">` path in `index.html`). Good royalty-free sources: YouTube Audio Library, Pixabay Music, or Free Music Archive — search "romantic piano instrumental."

### 4. Use your own images instead of emoji
To swap the 🌹 / ❤️ / 🍫 emoji for the PNGs in `assets/`, replace an emoji span with an `<img>` tag, for example:

```html
<!-- before -->
<span class="mini-rose">🌹</span>

<!-- after -->
<img src="assets/rose.png" alt="" class="mini-rose" width="28" height="28" />
```

### 5. Adjust animation intensity
In `script.js`, look for `initParticles()` (controls how many floating hearts render) and `spawnPetal()` / `petalInterval` (controls how often petals fall). Lower the numbers for a calmer effect, raise them for more drama.

### 6. Adjust how hard the NO button is to catch
In `script.js`, inside `proximityCheck()`, the `threshold` value (in pixels) controls how close the cursor/finger can get before the button flees. Lower it to make it easier to "almost" touch; raise it to make it flee sooner.

---

## 🌐 Deployment — GitHub + GitHub Pages

### Step 1 — Initialize a git repository

```bash
git init
git add .
git commit -m "Initial commit"
```

### Step 2 — Create a repository on GitHub

Go to [github.com/new](https://github.com/new), create a new repository (e.g. `will-you-be-my-girlfriend`), and **do not** initialize it with a README (you already have one).

### Step 3 — Connect and push your local repo

```bash
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

Replace `USERNAME` with your GitHub username and `REPOSITORY` with the repository name you created.

### Step 4 — Enable GitHub Pages

1. On GitHub, open your repository.
2. Go to **Settings** → **Pages** (left sidebar).
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Under **Branch**, choose `main` and folder `/ (root)`, then click **Save**.
5. Wait about a minute, then refresh the page — GitHub will show a green banner with your live URL.

Your site will be live at:

```
https://USERNAME.github.io/REPOSITORY/
```

### Step 5 — Future updates

Any time you edit the text, colors, or music and want the live site to update:

```bash
git add .
git commit -m "Update proposal details"
git push
```

GitHub Pages automatically redeploys within a minute or two of every push to `main`.

---

## 💡 Tips before you send it

- Test on your own phone first — open the deployed link and make sure the NO button behaves and the music plays after a tap.
- Replace `assets/music.mp3` with a track that actually feels like "you two."
- If she's on iOS, remind her to tap the 🔇 **Play Music** button once — Safari blocks autoplay with sound until a tap happens.
- Consider sending the link somewhere with a nice preface message rather than out of nowhere — a little context makes the moment land even better.

Good luck. 🌹❤️
