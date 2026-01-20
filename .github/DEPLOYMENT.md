# GitHub Pages Deployment Guide

This project is configured to deploy automatically to GitHub Pages using GitHub Actions.

## Setup Instructions

### 1. Enable GitHub Pages

1. Go to your repository on GitHub: `https://github.com/mohubu/griffths-felix`
2. Navigate to **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions** (not "Deploy from a branch")
4. Save the settings

### 2. Push Your Code

The GitHub Actions workflow will automatically:
- Build your site when you push to the `main` branch
- Deploy it to GitHub Pages
- Make it available at: `https://mohubu.github.io/griffths-felix/`

```bash
git add .
git commit -m "Configure GitHub Pages deployment"
git push origin main
```

### 3. Monitor Deployment

1. Go to the **Actions** tab in your repository
2. You'll see the "Deploy to GitHub Pages" workflow running
3. Once it completes, your site will be live!

## Custom Domain (Optional)

If you want to use a custom domain:

1. Update `vite.config.ts` - change the base from `/griffths-felix/` to `/`
2. Update `public/404.html` - set `pathSegmentsToKeep` to `0`
3. Add your custom domain in GitHub Pages settings
4. Configure DNS records as instructed by GitHub

## Manual Build (for testing)

To test the GitHub Pages build locally:

```bash
npm run build:gh-pages
npm run preview
```

## Troubleshooting

- **404 errors on routes**: Make sure `public/404.html` is present and the SPA redirect script in `index.html` is working
- **Assets not loading**: Check that the `base` path in `vite.config.ts` matches your repository name
- **Build fails**: Check the Actions tab for error messages

## URL Structure

- **With repository name**: `https://mohubu.github.io/griffths-felix/`
- **With custom domain**: `https://yourdomain.com/`
