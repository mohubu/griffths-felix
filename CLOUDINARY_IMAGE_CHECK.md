# Cloudinary Image Name Verification

The images are returning 404 errors, which means the image names in Cloudinary don't match what's in the code.

## Current Image Names in Code (that are failing):

1. `Hero_background_umzqw2` (no extension)
2. `Company vision image.png`
3. `Research rest.png`
4. `Research hover.png`
5. `marketing rest.png`
6. `marketing hover.png`
7. `project management rest.png`
8. `project management hover.png`
9. `Statistics rest.png`
10. `Statistics hover.png`
11. `About hero.png`

## How to Find the Correct Names:

1. **Go to your Cloudinary Dashboard**: https://cloudinary.com/console
2. **Navigate to Media Library**
3. **Open the `griffths` folder**
4. **For each image, check the exact name** (hover over the image to see the full name)

## Common Issues:

- **File Extensions**: Cloudinary might store images with or without extensions. Check if your images have `.png`, `.jpg`, etc.
- **Case Sensitivity**: Cloudinary is case-sensitive. `Research rest.png` is different from `research rest.png`
- **Spaces vs Underscores**: `Company vision image.png` vs `Company_vision_image.png`
- **Special Characters**: Some characters might be encoded differently

## Test URLs Directly:

Try accessing these URLs directly in your browser (replace with actual names):

```
https://res.cloudinary.com/dfbhe27z4/image/upload/griffths/Hero_background_umzqw2
https://res.cloudinary.com/dfbhe27z4/image/upload/griffths/Hero_background_umzqw2.png
https://res.cloudinary.com/dfbhe27z4/image/upload/griffths/hero-background-umzqw2
```

## What I Need From You:

Please provide the **exact names** of all images in your Cloudinary `griffths` folder. You can:
1. List them here, or
2. Take a screenshot of the Media Library showing the folder contents

Once I have the exact names, I'll update the code to match them.
