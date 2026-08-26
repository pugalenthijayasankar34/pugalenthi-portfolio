# Pugalenthi J — Portfolio (React)

## File structure

```
portfolio-react/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── profile.jpg        ← placeholder photo, replace with your real photo (keep the filename "profile.jpg")
└── src/
    ├── main.jsx            ← React entry point
    ├── App.jsx             ← layout + scroll-spy (highlights active nav link)
    ├── index.css            ← all styling (dark navy theme)
    └── components/
        ├── Sidebar.jsx      ← fixed left column: photo, name, nav, socials
        ├── About.jsx        ← "01. About" section
        ├── Experience.jsx   ← "02. Experience" section
        └── Projects.jsx     ← "03. Projects" section
```

## How to run it

1. Install [Node.js](https://nodejs.org) (v18+) if you don't have it.
2. Open a terminal in this folder and run:
   ```
   npm install
   npm run dev
   ```
3. Open the URL shown in the terminal (usually `http://localhost:5173`).

## How to customize

- **Your photo**: replace `public/profile.jpg` with your real photo (any image works — just keep the name `profile.jpg`, or update the path in `Sidebar.jsx`).
- **Text content**: edit `About.jsx`, `Experience.jsx`, `Projects.jsx` directly — plain JSX, no build config needed.
- **Colors**: change the values at the top of `index.css` under `:root` (`--navy`, `--accent`, etc).
- **Add a new section**: create a new component file in `components/`, add its `id` to `SECTION_IDS` in `App.jsx`, and add a matching link to `NAV_LINKS` in `Sidebar.jsx`.

## Deploy

Once you're happy with it:
```
npm run build
```
This creates a `dist/` folder — upload that to Vercel, Netlify, or GitHub Pages.
