---
name: add-app
description: Add a new app to the Papaya Loop website, or update an existing one (App Store launch, new screenshots, changed privacy policy or terms). Use when the user says they have a new app, an app is now live, or an app's pages need changing.
---

# Add or update an app on papayaloop.com

Static site, no build step. Cloudflare publishes the `public/` folder when `main` is pushed.
`public/simplediet.html` and `public/simplediet/` are the reference to copy.

## Collect first
Look in the app's own project before asking the user. Ask only for what is missing.
- Name and URL slug (lowercase, no spaces)
- One-line tagline, category, feature list
- App icon (1024 px) and iPhone screenshots
- Privacy policy and terms files
- App Store link, or "coming soon"

Never invent features, ratings, user numbers or policy text.

## Add an app
1. **Images** go in `public/assets/<slug>/`. Icon: `sips -Z 256 icon.png --out icon.png`. Screenshots: `sips --resampleWidth 640 -s format jpeg -s formatOptions 80 in.png --out 01-name.jpg`.
2. **Pages:** copy `public/simplediet.html` to `public/<slug>.html`, and `public/simplediet/` to `public/<slug>/`. In each copy change the title, description, canonical and `og:` tags, app nav links, content, and image paths and sizes. For the app's colour, add `style="background:#..."` to its `.app-hero` section and check white text is readable on it.
3. **Policies:** copy the wording exactly from the app's files. The website contact is always `support@papayaloop.com`. If the source file has a different contact, tell the user that the copy in the app needs the same change.
4. **Home page:** save 3 to 6 plain app screens (no frame, no caption) at 660 px wide in `public/assets/<slug>/screens/`. Fill in every field of a new entry in `public/data.js`; the animated scene is built from it. Chips and feature text must be true of the app and match the screen shown, and a link inside the `<noscript>` in `public/index.html`.
5. Search the new files for "simplediet" to catch anything left over.

## Put an app live on the App Store
1. In `public/data.js`, set `status` to `"Available"`.
2. In `public/<slug>.html`, replace the "Coming soon" pill with `<a class="btn" href="APP_STORE_URL">Download on the App Store</a>`.
3. **Search, only at launch:** the user wants an app promoted in search once it is on the App Store, not before.
   - Add the app's pages to `public/sitemap.xml`.
   - Put the words people search for in the title, description and `og:` tags of `public/<slug>.html`.
   - Add a `MobileApplication` JSON-LD block to that page. Never add ratings or reviews that are not real.
   - Remind the user to request indexing for the page in Google Search Console.

## Update a policy
Copy the new text and "Last updated" date from the app's file into `public/<slug>/privacy.html` or `terms.html`.

## Check, then ask
1. Run `npx wrangler pages dev public` if Node is installed. Otherwise use any local server that maps `/page` to `page.html`.
2. Check the home page and every page of the app at 320, 390, 768 and 1440 px wide: no sideways scrolling, no broken images or links.
3. Show the user the result. Commit and push only after they approve: pushing to `main` publishes the site.

The header and footer are repeated in every HTML file, so change them in all of them.
