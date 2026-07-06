# Deenbandhu Sharma — Academic Website

A static site (HTML/CSS/JS, no build step) built from your CV. Ready to deploy on GitHub Pages.

## Deploy on GitHub Pages

1. Create a new GitHub repository (e.g. `deenbandhu-sharma.github.io` for a user site,
   or any name like `portfolio` for a project site).
2. Upload all files in this folder to the repository, keeping the folder structure:
   ```
   index.html
   css/style.css
   js/script.js
   ```
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then **Save**.
6. Wait a minute or two — your site will be live at:
   - `https://<your-username>.github.io/<repo-name>/`
   - or `https://<your-username>.github.io/` if the repo is named `<your-username>.github.io`

No dependencies to install — fonts load from Google Fonts over a CDN link already in `index.html`.

## Editing content later

- **Text/sections:** edit `index.html` directly — it's plain, readable HTML.
- **Colors/type/spacing:** edit the variables at the top of `css/style.css` under `:root`.
- **The halide-tuning slider:** logic lives in `js/script.js` (`updateLab` function) — it
  interpolates color, bandgap (eV), and emission wavelength (nm) between CsPbCl₃ and CsPbBr₃
  endpoints, referencing your own published Sn²⁺-doping work.

## Notes

- The contact section uses your university affiliation address rather than your personal
  home address, and both your email and phone from the CV — edit `#contact` in `index.html`
  if you'd like to change what's public.
- All publication links point to the DOIs / IEEE Xplore link listed in your CV.
