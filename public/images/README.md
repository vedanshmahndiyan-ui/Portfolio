# Portfolio Media & Privacy Preparation Guide

Place project screenshots, circuit photos, and Learning Lab visuals here before committing them to Git.

## Folder Structure

- `public/images/projects/` — Cover images and gallery visuals for project case studies (`/projects/[slug]`).
- `public/images/lab/` — Diagrams or photos used in Learning Lab notes (`/interests`).

## Mandatory Privacy & Optimization Checklist

1. **Strip all EXIF/GPS metadata** before adding any camera/phone photo (especially hardware/desk photos):
   ```bash
   # Using exiftool (recommended)
   exiftool -all= -overwrite_original public/images/projects/*.jpg public/images/projects/*.png

   # Or using ImageMagick / mogrify while converting to WebP
   mogrify -strip -format webp public/images/projects/*.jpg
   ```
2. **Check photo backgrounds:** Ensure no school IDs, notebooks with personal info, home details, or faces appear in hardware/desk shots.
3. **Use web-friendly formats & sizes:** Prefer `.webp` or `.avif` (aim for `< 300 KB` per image and consistent `16:9` or `4:3` cover ratios).
4. **Descriptive filenames:** Match the project slug (e.g., `esp32-weather-station-cover.webp`).
