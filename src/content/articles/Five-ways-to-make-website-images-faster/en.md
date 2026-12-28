---
title: "Five ways to make your website's images faster"
description: "Images are usually the heaviest part of a web page. These five changes can make yours load much faster."
category:
  - Web
  - Performance
creationMode: AI generated
---

## Why start with images

On most web pages, images make up the largest share of the downloaded data. Oversized images slow down the page, delay the moment when the main content appears, and waste your visitors' mobile data. They are also one of the easiest things to improve.

## 1. Resize before you upload

Don't put a 4000-pixel-wide photo on a page that shows it at 800 pixels. Resize the file to the largest size it is actually displayed at. To stay sharp on high-density screens, you can go up to twice that size, but not much beyond it.

## 2. Use modern formats

WebP and AVIF can usually produce much smaller files than JPEG or PNG at a similar visual quality. Use the `<picture>` element so that older browsers fall back to a format they understand:

```html
<picture>
  <source srcset="photo.avif" type="image/avif">
  <source srcset="photo.webp" type="image/webp">
  <img src="photo.jpg" alt="A mountain lake at sunrise" width="800" height="533">
</picture>
```

For lossy formats, try quality settings of around 75 to 85 and compare the result with your eyes. Often the difference is invisible, while the file size is much smaller.

## 3. Serve the right size to each device

A phone doesn't need the same file as a large desktop monitor. `srcset` and `sizes` let the browser choose:

```html
<img
  src="photo-800.jpg"
  srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1600.jpg 1600w"
  sizes="(max-width: 600px) 100vw, 800px"
  alt="A mountain lake at sunrise"
  width="800" height="533">
```

## 4. Lazy-load images below the fold

Add `loading="lazy"` to images that are not visible when the page first opens. The browser then downloads them only when the visitor scrolls near them.

```html
<img src="gallery-1.jpg" alt="..." width="600" height="400" loading="lazy">
```

Do **not** lazy-load the main image at the top of the page. It should load as early as possible, and you can even give it `fetchpriority="high"`.

## 5. Always set width and height

When the browser knows an image's dimensions in advance, it can reserve the space before the image arrives. Without them, the text jumps down when the image finally loads, which is irritating and hurts the layout-stability score. You can also use the CSS `aspect-ratio` property.

## Bonus: caching and a CDN

Give static images a long cache lifetime, and put a version or hash in the file name so that you can still update them. A content delivery network (CDN) can serve them from a location close to each visitor.

## Measure the result

Run Lighthouse in the Chrome developer tools, or use PageSpeed Insights, before and after your changes. Numbers show you which change actually helped.

## Summary

Resize, choose a modern format, serve the right size, lazy-load what is out of sight, and reserve the space. These five steps are simple, and together they often cut the weight of an image-heavy page dramatically.
