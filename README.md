# Firas Frigui — IEEE EPS SB Chair Candidature Website

## One-folder package
All website files are in this single folder. There are no `assets` or `scripts` subfolders. The photos, graphics, and video sit beside `index.html`.

## Deploy to Vercel
1. Extract the ZIP.
2. Upload the contents of this folder to the root of your GitHub repository. Keep all files together.
3. Import the repository into Vercel.
4. Settings → Build and Deployment:
   - Framework Preset: Other
   - Build Command: `npm run build`
   - Output Directory: `public`
   - Install Command: leave blank
5. Save and redeploy.

The root-level `build.js` creates `public` automatically and copies `index.html` plus all media files there.
