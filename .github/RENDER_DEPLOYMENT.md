# Render Deployment Guide

This guide will help you deploy your Griffiths & Felix website to Render, a modern cloud platform for hosting static sites and web services.

## What is Render?

Render is a cloud platform that provides:
- **Static Sites**: Free hosting for frontend applications
- **Automatic HTTPS**: SSL certificates included
- **Custom Domains**: Easy domain configuration
- **Auto-Deploy**: Automatic deployments from Git
- **Free Tier**: Generous free tier for static sites

## Prerequisites

1. A GitHub account with your code pushed to a repository
2. A Render account (sign up at [render.com](https://render.com))

## Deployment Steps

### Option 1: Deploy via Render Dashboard (Recommended)

1. **Sign up/Login to Render**
   - Go to [render.com](https://render.com)
   - Sign up with your GitHub account (easiest option)

2. **Create a New Static Site**
   - Click "New +" in the Render dashboard
   - Select "Static Site"
   - Connect your GitHub account if not already connected
   - Select your repository: `mohubu/griffths-felix` (or your repo name)

3. **Configure Build Settings**
   - **Name**: `griffiths-felix` (or your preferred name)
   - **Branch**: `main` (or your default branch)
   - **Root Directory**: Leave empty (or `./` if needed)
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`

4. **Environment Variables** (if needed)
   - If you have any environment variables, add them in the Environment section
   - Example:
     ```
     VITE_SANITY_PROJECT_ID=your_project_id
     VITE_SANITY_DATASET=production
     VITE_WEB3FORMS_ACCESS_KEY=your_key
     ```

5. **Deploy**
   - Click "Create Static Site"
   - Render will automatically:
     - Install dependencies (`npm install`)
     - Run the build command (`npm run build`)
     - Deploy the `dist` folder
   - Your site will be available at: `https://griffiths-felix.onrender.com` (or your custom name)

### Option 2: Deploy via render.yaml (Infrastructure as Code)

If you prefer to define your infrastructure in code, you can use the `render.yaml` file (see below).

## Custom Domain Setup

1. **In Render Dashboard**:
   - Go to your Static Site settings
   - Click "Custom Domains"
   - Add your domain (e.g., `www.griffithsfelix.com`)

2. **DNS Configuration**:
   - Render will provide DNS records to add
   - Add a CNAME record pointing to your Render site
   - Example:
     ```
     Type: CNAME
     Name: www
     Value: your-site.onrender.com
     ```

3. **SSL Certificate**:
   - Render automatically provisions SSL certificates via Let's Encrypt
   - HTTPS will be enabled automatically once DNS propagates

## Automatic Deployments

Render automatically deploys when you:
- Push to the `main` branch (or your configured branch)
- Create a new pull request (creates a preview deployment)

## Build Configuration

Your project uses:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node Version**: Render automatically detects from your `package.json` or `.nvmrc`

### Recommended: Add .nvmrc

Create a `.nvmrc` file to pin your Node version:

```bash
echo "18" > .nvmrc
```

Or for Node 20:
```bash
echo "20" > .nvmrc
```

## Environment Variables

If your app uses environment variables, add them in Render:

1. Go to your Static Site → Environment
2. Add each variable:
   - Key: `VITE_SANITY_PROJECT_ID`
   - Value: `your_actual_value`

**Note**: For Vite apps, environment variables must be prefixed with `VITE_` to be accessible in the browser.

## Troubleshooting

### Build Fails

1. **Check Build Logs**:
   - Go to your site in Render dashboard
   - Click "Logs" tab
   - Look for error messages

2. **Common Issues**:
   - **Node version mismatch**: Add `.nvmrc` file
   - **Missing dependencies**: Ensure `package.json` has all dependencies
   - **Build command error**: Test locally with `npm run build`

### 404 Errors on Routes

Since this is a Single Page Application (SPA), you need to configure redirects:

1. Create a `_redirects` file in your `public` folder (if using Netlify-style)
2. Or configure in Render's settings:
   - Go to Static Site → Settings → Redirects/Rewrites
   - Add: `/* /index.html 200`

### Assets Not Loading

- Check that your `vite.config.ts` has the correct `base` path
- For Render, use `base: '/'` (not the GitHub Pages path)

## Render vs Other Platforms

| Feature | Render | Vercel | Netlify | GitHub Pages |
|---------|--------|--------|---------|--------------|
| Free Tier | ✅ Generous | ✅ Generous | ✅ Generous | ✅ Free |
| Custom Domain | ✅ Free | ✅ Free | ✅ Free | ✅ Free |
| SSL/HTTPS | ✅ Auto | ✅ Auto | ✅ Auto | ✅ Auto |
| Auto-Deploy | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |
| Preview Deploys | ✅ Yes | ✅ Yes | ✅ Yes | ❌ No |
| Build Time | ~5-10 min | ~2-5 min | ~2-5 min | ~3-5 min |
| Cold Starts | None (static) | None (static) | None (static) | None |

## Cost

**Static Sites on Render are FREE** with:
- Unlimited sites
- 100 GB bandwidth/month
- Automatic SSL
- Custom domains

## Next Steps

1. Deploy to Render using the steps above
2. Set up your custom domain (optional)
3. Configure environment variables if needed
4. Monitor deployments in the Render dashboard

## Support

- Render Docs: [https://render.com/docs](https://render.com/docs)
- Render Community: [https://community.render.com](https://community.render.com)
- Render Status: [https://status.render.com](https://status.render.com)

---

**Pro Tip**: You can deploy to multiple platforms simultaneously! Your GitHub repo can deploy to:
- GitHub Pages (for free hosting)
- Render (for alternative hosting)
- Vercel (for edge network)
- Netlify (for additional redundancy)

This gives you multiple deployment options and redundancy.
