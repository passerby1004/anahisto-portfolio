# Vanderlianne Bernales | Anatomy & Histology e-Portfolio

A static GitHub Pages copy of the original e-portfolio. The original Site remains independent and unchanged. All public portfolio content, CSS, photographs, artifact interactions and original worksheet PDFs are retained. The platform-specific photo editor has been replaced by an editable static image.

## Deploy for free

1. Create a **public** repository named **anahisto-portfolio** on GitHub under **passerby1004**.
2. Upload the contents of this folder to the repository's root: `index.html`, `script.js`, `styles.css`, `favicon.svg`, `assets/`, `.nojekyll` (optional for this static site), and this README. Do not upload the ZIP itself or put the files inside an extra folder. Preserve all names and the two worksheet-page subdirectories.
3. Commit to `main`.
4. Open Settings → Pages. Under Build and deployment, choose Deploy from a branch; select `main` and `/ (root)`, then Save.
5. Wait for the Pages deployment to complete and open the URL shown by GitHub. The expected URL is https://passerby1004.github.io/anahisto-portfolio/ . No custom domain or subscription is necessary. Public visitors do not need accounts.
6. Verify all three cards, expanding details, gallery navigation, the two worksheet previews, page navigation, zoom, opening/downloading the original PDFs, and the portrait on desktop and mobile.

## Update your portfolio

- **Portrait:** Upload a square JPG named `professional-photo.jpg` to the `assets` folder, replacing the existing one. Commit the change; Pages will redeploy. No photo upload or login functionality is exposed publicly.
- **Student details, date submitted, and reflection:** Edit `index.html` using GitHub's pencil icon. Find the relevant text, edit only the text and commit. The submission date is intentionally still "To be added."
- **Artifact names, descriptions, grade, and image gallery:** Edit the `artifacts` array at the beginning of `script.js`. To upload a new image, add it to `assets` and reference its exact filename and caption in the corresponding artifact's `images` list.
- **Replace worksheets:** Update the matching PDF in `assets` and render each page to WebP (sequentially as `page-01.webp`, `page-02.webp`, etc.) in its existing worksheet page folder. Change `worksheetPages` in the corresponding artifact when the page count changes. Keep PDF and preview images in sync. Both original PDF files remain available from the preview dialog.

All information and full worksheets in this public repository will be publicly accessible, including direct asset URLs. The original ChatGPT Site is retained as a separate backup; updates on GitHub do not automatically sync back to it.
