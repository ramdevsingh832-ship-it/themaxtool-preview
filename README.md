# TheMaxTool Preview

Temporary GitHub Pages preview for TheMaxTool. Preview URL: https://ramdevsingh832-ship-it.github.io/themaxtool-preview/

## Preview vs. live search indexing

- **GitHub Pages preview:** every HTML page keeps the `noindex,nofollow` robots meta directive. The preview `robots.txt` also disallows crawling. Keep this preview excluded from search results and do not submit its URLs to search engines.
- **Live custom domain:** the production deployment at https://themaxtool.com/ must use `index,follow` (or omit the robots meta directive). Its production `robots.txt` should allow crawling and reference `https://themaxtool.com/sitemap.xml`. Do not copy the preview's noindex directive or blocking robots rules to the live deployment.
- Canonical URLs and sitemap entries refer to the live custom domain. The preview intentionally remains noindex while it is used for testing.

## Phase A

The homepage groups the existing 32 tools into five categories and provides direct category landing pages. Tool implementation files and their client-side processing logic were not changed. The Open Graph metadata points to `og-image.png` (1200 × 630 PNG). Ensure this asset is present at the repository root before treating social-preview image delivery as complete.
