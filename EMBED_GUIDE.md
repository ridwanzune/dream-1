# How to Embed Your Interactive Resort Map

This guide explains how to host your map on **Cloudflare Pages** and embed it into your main website (**dreamsquare**) so it looks like a native part of the site.

## 1. Host on Cloudflare Pages (Recommended)

1.  **Push to GitHub**: You've already pushed your code to `ridwanzune/dream-1`.
2.  **Connect to Cloudflare**:
    *   Log in to your [Cloudflare Dashboard](https://dash.cloudflare.com/).
    *   Navigate to **Workers & Pages** > **Pages** > **Connect to Git**.
    *   Select your GitHub account and the `dream-1` repository.
3.  **Build Settings**:
    *   **Framework preset**: `Vite`
    *   **Build command**: `npm run build`
    *   **Build output directory**: `dist`
4.  **Deploy**: Click "Save and Deploy". Cloudflare will provide you with a URL (e.g., `https://dream-1.pages.dev`).

---

## 2. Embed into Your Website

To make the map appear on a new page in your `dreamsquare` website, create a new empty page and paste the following HTML code.

### The Embedding Code

```html
<!-- Container for the map -->
<div id="map-container" style="width: 100%; height: 100vh; overflow: hidden; margin: 0; padding: 0; position: relative;">
    <iframe 
        src="https://YOUR-CLOUDFLARE-PROJECT.pages.dev" 
        style="width: 100%; height: 100%; border: none;" 
        allow="autoplay; fullscreen"
        title="Interactive Resort Map">
    </iframe>
</div>

<!-- Optional: Script to ensure the container is always fullscreen -->
<style>
    body, html {
        margin: 0;
        padding: 0;
        height: 100%;
        overflow: hidden;
    }
</style>
```

### Tips for a Perfect Look:
1.  **Remove Headers/Footers**: If your CMS (like WordPress or a custom builder) adds a header or footer to the page, look for a "Blank Page" or "Canvas" template so the map takes up the **entire screen**.
2.  **HTTPS**: Ensure the parent site also uses HTTPS (which Cloudflare provides by default) to avoid mixed-content warnings.
3.  **Auto-Play**: The map includes background music. Most browsers block auto-play until the user interacts with the page (clicks anywhere). The map is designed to handle this—it will wait for the first click inside the iframe to start the music.

---

## 3. Advanced (Optional): Interactive Communication

If you ever want your main website to "talk" to the map (e.g., a button on your website that zooms into a specific building), you can use the `postMessage` API. Let me know if you need help setting that up!
