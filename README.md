# KAISER — Neural Face & Behavioral Cue Scanner (GitHub Pages PWA)

## Quick Deploy to GitHub Pages (Zero Config)
1. Create a new GitHub repository (e.g. `kaiser-scanner`) and upload all files from this folder to the repository root.
2. Go to **Settings -> Pages -> Build and deployment -> Branch: `main` / `/ (root)`** and click **Save**.
3. Open `https://<your-username>.github.io/<repo-name>/` in Android Chrome.
4. Wait a few seconds for the subtitle to show **AI Ready (68-pt + 128-D)**. The Service Worker (`sw.js`) caches the app shell and AI model weights permanently on your phone.
5. Tap Chrome's menu (**⋮ -> Install app / Add to Home screen**) to run KAISER offline anytime as a standalone full-screen Android PWA.

## Optional: Self-Host AI Weights Inside Your Repo (Zero CDN Dependency)
If you want KAISER to load its ~6.7 MB neural models directly from your own GitHub Pages repository instead of jsDelivr:
```bash
bash download-models.sh
git add models/
git commit -m "Bundle local Face-API neural weights"
git push
```
KAISER automatically detects `./models/face-api/` first before falling back to jsDelivr CDN, and falls back to its built-in pure-JS offline tracker if completely air-gapped on first launch.
