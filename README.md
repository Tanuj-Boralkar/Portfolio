# Tanuj Boralkar — Portfolio

A simple, sober, professional portfolio built with React.js, Bootstrap 5,
React Icons, and plain CSS (no Tailwind / MUI).

---

## 1. Folder Structure

```text
portfolio/
├── public/
│   └── resume.pdf.README.txt   # replace with your real resume.pdf
├── src/
│   ├── assets/
│   │   └── profile.jpg         # placeholder — replace with your photo
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js    # all site content lives here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               # design tokens + all styling
├── index.html
├── package.json
└── vite.config.js
```

## 2. Installation

```bash
npm install
```

This installs React, Bootstrap 5, and React Icons (already listed in
`package.json`).

## 3. Adding Your Real Profile Photo

A placeholder image already exists at `src/assets/profile.jpg` so the
project runs out of the box. To use your real photo:

1. Save your photo as `profile.jpg` (rectangular/portrait orientation
   works best, e.g. 720×860 or similar).
2. Copy it into `src/assets/`, overwriting the placeholder:
   ```bash
   cp /path/to/your-photo.jpg src/assets/profile.jpg
   ```
3. No code changes needed — `Hero.jsx` and `About.jsx` already import
   it via `import profileImage from "../assets/profile.jpg"`.

## 4. Adding Your Resume PDF

1. Place your resume PDF at `public/resume.pdf`.
2. Delete `public/resume.pdf.README.txt` (optional cleanup).
3. The navbar's **Resume** button links to `/resume.pdf` and downloads it —
   no code changes needed.

## 5. Running the Project Locally

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## 6. Building for Production

```bash
npm run build
```

Output goes to the `dist/` folder.

## 7. Deploying to Netlify

**Option A — Netlify CLI**

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

**Option B — Netlify dashboard (drag & drop)**

1. Run `npm run build`.
2. Go to [app.netlify.com](https://app.netlify.com) → "Add new site" →
   "Deploy manually".
3. Drag the generated `dist/` folder into the upload area.

**Option C — Git-based deploy (recommended for updates)**

1. Push this project to a GitHub repository.
2. In Netlify: "Add new site" → "Import an existing project" → connect
   the repo.
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy.

## 8. Editing Content

Almost everything on the site (name, title, bio, skills, experience,
projects, education, contact text) is defined in a single file:

```
src/data/portfolioData.js
```

Update the values there and the whole site updates — no need to touch
individual components for text changes.

## 9. Notes

- No backend is included for the contact form; it performs front-end
  validation only, as specified in the brief.
- All information reflects only what was provided in the brief/resume —
  nothing was invented.

Place your actual resume PDF here as "resume.pdf"
(i.e. public/resume.pdf) so the navbar's Download Resume button works.
