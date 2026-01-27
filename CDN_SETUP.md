# CDN Setup Guide for Image Optimization

This project uses **Cloudinary** as a CDN for optimized image delivery, which significantly improves page load times and performance.

## Why Use a CDN?

- **Faster Load Times**: Images are served from edge locations closest to your users
- **Automatic Optimization**: Images are automatically optimized (format, quality, size)
- **Responsive Images**: Automatically serves the right size for each device
- **Bandwidth Savings**: Reduced server load and bandwidth costs
- **Better SEO**: Faster page loads improve search rankings

## Setup Instructions

### Step 1: Create a Cloudinary Account

1. Go to [https://cloudinary.com](https://cloudinary.com)
2. Click "Sign Up" (free tier available with 25GB storage and 25GB bandwidth/month)
3. Complete the registration process

### Step 2: Get Your Cloud Name

1. After signing up, you'll be taken to your dashboard
2. Your **Cloud Name** is displayed at the top of the dashboard
3. Copy this value (e.g., `dxyz123abc`)

### Step 3: Upload Your Images

1. In the Cloudinary dashboard, go to **Media Library**
2. **Create a folder** called `griffths` (or use an existing folder)
3. Upload all images from your `public/` folder into the `griffths` folder:
   - `Hero background.png`
   - `About hero.png`
   - `Company vision image.png`
   - `Reaseach bento.png`
   - `Market bento.png`
   - `Project bento.png`
   - `statistical bento.png`
   - Any other images you're using

**Important**: 
- Keep the same file names when uploading to Cloudinary
- Make sure all images are in the `griffths` folder (or whatever folder name you specify in the env variable)

### Step 4: Configure Environment Variables

1. Create a `.env` file in the root of your project (if it doesn't exist)
2. Add the following:

```env
# CDN Configuration
VITE_USE_CDN=true
VITE_CLOUDINARY_CLOUD_NAME=dfbhe27z4
VITE_CLOUDINARY_FOLDER=griffths
```

**Note**: 
- Replace `dfbhe27z4` with your actual Cloudinary cloud name if different
- The `VITE_CLOUDINARY_FOLDER` should match the folder name in your Cloudinary Media Library where your images are stored

### Step 5: Restart Your Development Server

```bash
npm run dev
```

## How It Works

The CDN utility (`src/utils/cdn.ts`) automatically:

- **Generates optimized URLs** with automatic format conversion (WebP when supported)
- **Applies quality optimization** (80-85% quality for good balance)
- **Enables progressive loading** for better perceived performance
- **Falls back to local images** if CDN is disabled or not configured

## Usage Examples

### Background Images

```tsx
import { getBackgroundImageUrl } from '../utils/cdn'

// In your component
<div style={{
  backgroundImage: getBackgroundImageUrl('Hero background.png')
}} />
```

### Regular Images

```tsx
import { getImageUrl } from '../utils/cdn'

// In your component
<img src={getImageUrl('Company vision image.png')} alt="..." />
```

### Responsive Images (Advanced)

```tsx
import { getResponsiveImageSrcSet } from '../utils/cdn'

<img 
  src={getImageUrl('image.png', 1920)} 
  srcSet={getResponsiveImageSrcSet('image.png')}
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
  alt="..."
/>
```

## Disabling CDN (Development)

To use local images during development, set in your `.env`:

```env
VITE_USE_CDN=false
```

Or simply don't set `VITE_CLOUDINARY_CLOUD_NAME` - the utility will automatically fall back to local images.

## Image Optimization Features

Cloudinary automatically provides:

- **Format Optimization**: Serves WebP to supported browsers, falls back to original format
- **Quality Optimization**: Adjusts quality based on image type
- **Progressive JPEG**: Better perceived performance
- **Caching**: Images are cached at edge locations for faster delivery

## Monitoring Usage

1. Log in to your Cloudinary dashboard
2. Go to **Usage** to monitor:
   - Storage used
   - Bandwidth consumed
   - Transformations performed

## Free Tier Limits

- **Storage**: 25 GB
- **Bandwidth**: 25 GB/month
- **Transformations**: 25,000/month

For most websites, the free tier is sufficient. Upgrade if you need more.

## Troubleshooting

### Images not loading from CDN

1. Check that `VITE_CLOUDINARY_CLOUD_NAME` is set correctly
2. Verify images are uploaded to Cloudinary with the same names
3. Check browser console for errors
4. Ensure `VITE_USE_CDN=true` (or not set to `false`)

### Images loading but slow

1. Check Cloudinary dashboard for any issues
2. Verify images are properly uploaded
3. Check network tab in browser dev tools

### Want to use a different CDN?

The utility can be easily adapted for other CDNs like:
- AWS CloudFront + S3
- Imgix
- Cloudflare Images
- ImageKit

Just modify `src/utils/cdn.ts` to use your CDN's URL structure.

## Additional Resources

- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [Image Optimization Best Practices](https://cloudinary.com/documentation/image_optimization)
- [Responsive Images Guide](https://cloudinary.com/documentation/responsive_images)
