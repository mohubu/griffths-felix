# Render Deployment - Quick Start Guide

## 🚀 Deploy in 5 Minutes

### Step 1: Sign Up
1. Go to [render.com](https://render.com)
2. Sign up with your GitHub account (recommended)

### Step 2: Create Static Site
1. Click **"New +"** → **"Static Site"**
2. Connect your GitHub repository
3. Select your repo: `mohubu/griffths-felix` (or your repo name)

### Step 3: Configure
- **Name**: `griffiths-felix` (or any name you like)
- **Branch**: `main`
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`

### Step 4: Deploy
Click **"Create Static Site"** and wait ~5-10 minutes for the first build.

### Step 5: Access Your Site
Your site will be live at: `https://griffiths-felix.onrender.com`

## ✅ That's It!

Render will automatically:
- Deploy on every push to `main`
- Provide free SSL/HTTPS
- Support custom domains
- Handle SPA routing (via `render.yaml`)

## 🔧 Optional: Custom Domain

1. In Render dashboard → Your Site → Settings → Custom Domains
2. Add your domain
3. Follow DNS instructions provided by Render

## 📚 Need More Details?

See the full guide: `.github/RENDER_DEPLOYMENT.md`

## 🆚 Why Render?

- ✅ **Free** for static sites
- ✅ **Simple** interface
- ✅ **Reliable** hosting
- ✅ **Auto-deploy** from GitHub
- ✅ **Custom domains** included

Perfect as a backup to Vercel or primary hosting solution!
