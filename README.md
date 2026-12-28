# Hair Trends
A static website made with HTML, CSS and JavaScript. No build process, database or server is required.

## Preview
Open index.html in any browser, or serve this folder using `python -m http.server 8000`.

## Deploy
Publish the contents at the ZIP root on Cloudflare Pages, including _headers. The separate standalone preview is only for offline review. Other hosts may ignore _headers. Configure the same response headers at the host if necessary. The HTML policy alone cannot prevent framing. Use a dedicated HTTPS origin, enforce HTTPS and verify the live responses before launch. Enable HSTS only once HTTPS is reliable. Avoid storing credentials in any public asset.

## Editing content
Business address, phone, services and hours are in index.html. Opening-status logic, in local India time, is in script.js. Images are the AI-enhanced versions of the supplied salon and owner photographs in assets/. No invented prices or reviews are included. Contact is via phone or Google Maps; no appointment system is implied.


## Photo gallery
The gallery uses Fetch to load the full JPEG when a photo opens over HTTP or HTTPS. Keep the small files in assets/thumbs and full photos in assets. The home photo is already loaded at full resolution. Opening index.html directly uses local files without AJAX. Use the arrow keys or swipe to browse and Escape to close.

## Reviews
The rating and review count are a dated snapshot. To refresh them, check the Google Maps link in the reviews section and update the rating, count and date in index.html together.
