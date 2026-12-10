# Om Prasad — Developer & SRE Portfolio (GitHub Pages + Pages CMS)

A dark-themed, responsive portfolio powered by centralized JSON data, static repository assets, GitHub Actions CI/CD, and **Pages CMS** (`pagescms.org`).

## 1. Run Locally in Google Chrome

```
npm install
npm run dev

```

Open **`http://localhost:5173`** in Chrome.

## 2. Profile Photo & Resume PDF Locations

Ensure your files are placed in these exact paths inside your project root:

* **Profile Photo:** `public/assets/profile/profile.png` (or `.jpg` / `.webp`)

* **Resume PDF:** `public/documents/resume.pdf`

## 3. Push & Deploy to GitHub Pages

### Step A: Prepare Required Config Files in Your Project Root

1. **`pages.config.yml`** — Copy from the **"CMS & GitHub Docs"** modal in your portfolio footer into the root of `D:\Downloads\om-prasad-portfolio\pages.config.yml`.

2. **`.github/workflows/deploy.yml`** — Copy the GitHub Actions workflow from the same modal into `D:\Downloads\om-prasad-portfolio\.github\workflows\deploy.yml`.

3. **Vite Base Path (`vite.config.ts` / `vite.config.js`):**

   * If deploying to `https://OmPrasad22.github.io/portfolio/`, set `base: '/portfolio/'` inside `vite.config.ts`.

   * If deploying to a root user site (`https://OmPrasad22.github.io/`), set `base: '/'`.

### Step B: Push Your Code to GitHub

Create a new repository on GitHub (e.g., `portfolio` under `https://github.com/OmPrasad22`), then run these commands in `D:\Downloads\om-prasad-portfolio`:

```
git init
git add .
git commit -m "Initial portfolio release with assets and resume"
git branch -M main
git remote add origin https://github.com/OmPrasad22/portfolio.git
git push -u origin main

```

### Step C: Enable GitHub Pages (GitHub Actions Source)

1. Open your repository on GitHub → **Settings** → **Pages**.

2. Under **Build and deployment → Source**, select **GitHub Actions**.

3. Go to the **Actions** tab to watch **Build & Deploy Portfolio to GitHub Pages** finish (\~1–2 minutes).

4. Your live site will be published at `https://OmPrasad22.github.io/portfolio/`.

## 4. Connect Pages CMS for Future No-Code Updates

1. Visit [**https://pagescms.org**](https://app.pagescms.org) and sign in with your **GitHub** account.

2. Select your `OmPrasad22/portfolio` repository (`main` branch).

3. Pages CMS automatically loads `pages.config.yml` so you can visually edit sections, upload new photos, or replace `resume.pdf`—every save commits to GitHub and triggers an automatic redeployment.