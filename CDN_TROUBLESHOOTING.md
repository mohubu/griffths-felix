# CDN Troubleshooting Guide

## Quick Checklist

### 1. Verify Environment Variables

Make sure your `.env` file in the project root contains:

```env
VITE_USE_CDN=true
VITE_CLOUDINARY_CLOUD_NAME=dfbhe27z4
VITE_CLOUDINARY_FOLDER=griffths
```

**Important**: 
- Restart your dev server after creating/updating `.env` file
- Environment variables must start with `VITE_` to be accessible in Vite
- No spaces around the `=` sign

### 2. Verify Image Names in Cloudinary

Open your Cloudinary Media Library and check the `griffths` folder. The image names must match **exactly** (case-sensitive):

#### Background Images:
- `Hero_background_umzqw2` (or `Hero_background_umzqw2.png` if it has extension)
- `About hero.png` (or `About hero` if no extension)

#### Regular Images:
- `Company vision image.png` (or `Company vision image` if no extension)

#### Bento Card Images:
- `Research rest.png`
- `Research hover.png`
- `marketing rest.png`
- `marketing hover.png`
- `project management rest.png`
- `project management hover.png`
- `Statistics rest.png`
- `Statistics hover.png`

### 3. Check Browser Console

Open your browser's Developer Tools (F12) and check:

1. **Console Tab**: Look for CDN configuration logs
   - Should show: `CDN Config: { cloudName: 'dfbhe27z4', folder: 'griffths', useCDN: true }`
   - If you see "NOT SET", your `.env` file is not being read

2. **Network Tab**: 
   - Look for failed image requests
   - Check the actual URL being requested
   - Look for 404 errors

### 4. Test a URL Manually

Try accessing an image directly in your browser:

```
https://res.cloudinary.com/dfbhe27z4/image/upload/griffths/Hero_background_umzqw2
```

Or with transformations:
```
https://res.cloudinary.com/dfbhe27z4/image/upload/f_auto,q_80,fl_progressive,fl_immutable_cache/griffths/Hero_background_umzqw2
```

If this works, the image exists. If not, check:
- Image name spelling
- Folder name spelling
- Image is actually in the `griffths` folder

### 5. Common Issues

#### Images not loading at all
- **Check**: `.env` file exists and has correct values
- **Check**: Dev server was restarted after creating `.env`
- **Check**: Browser console for errors

#### 404 errors for images
- **Check**: Image names match exactly (case-sensitive)
- **Check**: Images are in the `griffths` folder
- **Check**: File extensions match (or don't exist in both places)

#### Images loading but from local path
- **Check**: `VITE_USE_CDN=true` (not `false`)
- **Check**: `VITE_CLOUDINARY_CLOUD_NAME` is set
- **Check**: Console shows `useCDN: true`

### 6. Debug Steps

1. **Check environment variables are loaded**:
   ```javascript
   // In browser console
   console.log(import.meta.env.VITE_CLOUDINARY_CLOUD_NAME)
   console.log(import.meta.env.VITE_CLOUDINARY_FOLDER)
   ```

2. **Check generated URLs**:
   - Open browser console
   - Look for log messages showing CDN URLs
   - Copy a URL and test it directly in browser

3. **Verify Cloudinary setup**:
   - Log into Cloudinary dashboard
   - Go to Media Library
   - Navigate to `griffths` folder
   - Verify all images are there with exact names

### 7. Image Name Mismatches

If your Cloudinary image names are different, you have two options:

**Option A: Rename in Cloudinary** (Recommended)
- Rename images in Cloudinary to match the code

**Option B: Update Code**
- Update image names in the codebase to match Cloudinary

### 8. Still Not Working?

1. Check the browser Network tab for the exact error
2. Verify the Cloudinary URL format in Cloudinary dashboard
3. Try accessing the image URL directly
4. Check if there are CORS issues
5. Verify your Cloudinary account is active and not over quota

## Expected URL Format

Images should generate URLs like:
```
https://res.cloudinary.com/dfbhe27z4/image/upload/f_auto,q_85,fl_progressive,fl_immutable_cache/griffths/Image%20Name.png
```

Where:
- `dfbhe27z4` = your cloud name
- `griffths` = your folder name
- `Image%20Name.png` = your image name (URL encoded)
