# Image Names Reference

This file lists all image names currently used in the codebase. Please verify these match exactly with the image names in your Cloudinary `griffths` folder.

## Background Images

1. **Hero Background**: `Hero_background_umzqw2`
   - Used in: Hero.tsx, Footer.tsx, Services.tsx, Careers.tsx, Insights.tsx

2. **About Hero**: `About_hero_jltpa8.png`
   - Used in: About.tsx

## Regular Images

3. **Company Vision**: `Company vision image.png`
   - Used in: Home.tsx

## Bento Card Images (with hover states)

4. **Research Rest**: `Research rest.png`
   - Used in: Home.tsx (first bento card)

5. **Research Hover**: `Research hover.png`
   - Used in: Home.tsx (first bento card hover state)

6. **Marketing Rest**: `marketing rest.png`
   - Used in: Home.tsx (second bento card)

7. **Marketing Hover**: `marketing hover.png`
   - Used in: Home.tsx (second bento card hover state)

8. **Project Management Rest**: `project management rest.png`
   - Used in: Home.tsx (third bento card)

9. **Project Management Hover**: `project management hover.png`
   - Used in: Home.tsx (third bento card hover state)

10. **Statistics Rest**: `Statistics rest.png`
    - Used in: Home.tsx (fourth bento card)

11. **Statistics Hover**: `Statistics hover.png`
    - Used in: Home.tsx (fourth bento card hover state)

## Verification Checklist

Please verify in your Cloudinary Media Library (in the `griffths` folder) that you have images with these exact names:

- [ ] Hero_background_umzqw2 (or Hero_background_umzqw2.png if it has extension)
- [ ] About_hero_jltpa8.png
- [ ] Company vision image.png
- [ ] Research rest.png
- [ ] Research hover.png
- [ ] marketing rest.png
- [ ] marketing hover.png
- [ ] project management rest.png
- [ ] project management hover.png
- [ ] Statistics rest.png
- [ ] Statistics hover.png

## Important Notes

1. **Case Sensitivity**: Cloudinary is case-sensitive. Make sure the capitalization matches exactly.
2. **Spaces**: If your images have spaces in Cloudinary, they should match exactly (e.g., "About hero.png" not "About_hero.png")
3. **Extensions**: If your images in Cloudinary have file extensions, include them in the code. If not, don't include them.
4. **Underscores**: The hero background uses underscores (`Hero_background_umzqw2`), make sure this matches your Cloudinary name exactly.

## If Images Don't Match

If the image names in Cloudinary are different, you have two options:

1. **Rename in Cloudinary** (recommended): Rename the images in Cloudinary to match the names above
2. **Update the code**: Update the image names in the codebase to match your Cloudinary names

## Testing

To test if an image URL is correct, you can check the browser console Network tab or add this to see the generated URL:

```javascript
console.log(getImageUrl('Your Image Name.png'))
```

The URL should look like:
```
https://res.cloudinary.com/dfbhe27z4/image/upload/f_auto,q_85,fl_progressive,fl_immutable_cache/griffths/Your%20Image%20Name.png
```
