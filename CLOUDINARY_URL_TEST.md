# Cloudinary URL Test Guide

## How to Find the Correct Image URL in Cloudinary

1. **Go to Cloudinary Dashboard**: https://cloudinary.com/console
2. **Navigate to Media Library**
3. **Open the `griffths` folder**
4. **Click on the hero background image**
5. **Look at the URL shown** - it will be something like:
   ```
   https://res.cloudinary.com/dfbhe27z4/image/upload/v1234567890/griffths/actual-image-name
   ```

## Test URLs to Try

Copy and paste these URLs directly in your browser to see which one works:

### Option 1: With .png extension
```
https://res.cloudinary.com/dfbhe27z4/image/upload/griffths/Hero_background_umzqw2.png
```

### Option 2: Without extension
```
https://res.cloudinary.com/dfbhe27z4/image/upload/griffths/Hero_background_umzqw2
```

### Option 3: Different naming (with spaces)
```
https://res.cloudinary.com/dfbhe27z4/image/upload/griffths/Hero%20background%20umzqw2
```

### Option 4: Check if it's in root, not in folder
```
https://res.cloudinary.com/dfbhe27z4/image/upload/Hero_background_umzqw2
```

## What to Do

1. **Find the image in Cloudinary Media Library**
2. **Click on it to see the details**
3. **Copy the "Delivery URL" or "Secure URL"** shown in Cloudinary
4. **Share that URL with me** and I'll update the code

OR

1. **Right-click the image in Cloudinary**
2. **Select "Copy URL" or "Copy image address"**
3. **Share that URL**

The URL from Cloudinary will have the exact correct path and name!
