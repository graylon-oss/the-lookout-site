# The Lookout Rooftop Bar: menu site

One-page menu site for The Lookout Rooftop Bar, 1000 N Atlantic Ave, Daytona Beach. Built by Halifax Media Group for Maa Shantoshi LLC.

Static HTML: `index.html` plus photos in `img/` and self-hosted fonts in `fonts/` (Kaushan Script and Barlow, both SIL Open Font License). No build step. Design notes and the reasoning behind them: `DESIGN.md`. Open `index.html` in a browser to preview.

## Content sources
- Menu: client's printed menu (Sep 2026 proof), confirmed current Dec 6, 2026.
- Hours, address, phone: client brief (hours confirmed Dec 10, phone Dec 11, 2026).
- Photos: HMG Nov 23, 2026 shoot (food and drink), header photo of the rooftop at sunset (Nov 6, 2026).

## Hosting
Cloudflare Pages, account "The Lookout", project `the-lookout-site`. Every push to `main` deploys to https://the-lookout-site.pages.dev.

While in preview, `functions/_middleware.js` asks for a password on every page. The password lives only in Cloudflare (environment variable `PREVIEW_PASSWORD`, Production). The username can be anything. If the variable is missing, the site stays locked.

## Before it goes live
- Client approves the page.
- Confirm with Marriott whether the site needs the franchisee disclaimer.
- Website work is an extra under the service agreement: quote it first.
- Delete `functions/_middleware.js` to remove the password gate, then connect lookoutoceanfront.com in Cloudflare Pages.
