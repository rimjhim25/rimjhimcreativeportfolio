RIMJHIM CHAUHAN — VIDEO EDITOR PORTFOLIO

Static responsive portfolio site (no build tools or dependencies required).

INCLUDED ASSETS (ALL WIRED UP)
- assets/videos/
  - reel-01.mp4 (00:32 · 1080x1920 · 30 fps · Talking-Head Hook Edit)
  - reel-02.mp4 (00:35 · 1080x1920 · 60 fps · Jewelry Store Presenter Promo)
  - reel-03.mp4 (01:23 · 1080x1920 · 60 fps · Desk-Side Explainer Edit)
  - reel-04.mp4 (00:14 · 1080x1920 · 60 fps · Bracelet Product Teaser)
- assets/images/
  - 1..7_20261219_151236_*.png — Little Dump (Diwali Scrapbook, 7-slide 4:5 carousel)
  - 1..4_20261219_151555_*.png — Bookstore & Mall Day (4-slide 9:16 vertical carousel)
  - NAVRATRII_20261219_151208_0000.png — Navratri Vibes (5-panel seamless 5400x1080 strip)
- assets/brochures/
  - Drishtikon.pdf (7 pages · 0.67 MB)
  - DSSA Sponsorship Prospectus.pdf (11 pages · 30.9 MB)
- assets/thumbs/
  - Lightweight JPEG previews generated from the reels and PNGs for fast initial page loads.
    Full-resolution PNGs load automatically inside the lightbox modal.

PREVIEW LOCALLY
Open with a local server (e.g. VS Code Live Server, or run a simple HTTP server) for smooth video streaming and PDF previews.

IMPORTANT BEFORE PUBLISHING LIVE
1. Video codec note: all 4 reels are currently encoded in HEVC (H.265). Some browsers (Firefox, certain Windows/Linux Chrome builds) cannot play HEVC inline. The site automatically shows a clean download fallback if decoding fails, but for instant universal playback on every recruiter's browser, re-export the 4 MP4s as H.264 (AVC), 1080x1920, AAC audio (target 5–15 MB each).
2. File size note: reel-03.mp4 (118 MB) and DSSA Sponsorship Prospectus.pdf (30.9 MB) are large for web hosting (Netlify Drop/GitHub Pages). Compressing them before uploading will make loading dramatically faster for hiring managers.

DEPLOY FOR FREE
- Netlify Drop: https://app.netlify.com/drop (drag the folder onto the page)
- Vercel / Cloudflare Pages / GitHub Pages (note GitHub's 100 MB per-file limit for reel-03.mp4!)
