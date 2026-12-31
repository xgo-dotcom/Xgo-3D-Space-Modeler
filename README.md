# Xgo 3D Space Modeler — v1000.0

Original Xgo app. A 3D room / space modeler: draw a room plan, place furniture, rotate / zoom a 3D view, change wall and floor colours, save / load designs, export an estimate quote, and generate a simple client website preview.

## What it does
- Room: name, width / depth / height, wall + floor colour, style (Coastal, Modern, Hamptons, Scandi, Industrial)
- 3D view: isometric canvas view (no external 3D library), rotate view, zoom in / out
- Furniture: sofa, dining table, bed, desk, chair, wardrobe, TV unit, plant — tap to add, move with arrow buttons, rotate, delete, select
- Save / load: browser localStorage only, export JSON
- Quote: demo prices — flooring $45/m², painting $30/m² wall, labour $65/hr × 20 hrs, furniture at listed prices. **Estimate only, not a real quote.**
- Client website preview: one-page text preview from the design

## Honest limits
- **Demo only.** Not architectural plans, not building-accurate, not a real quote.
- No real measurements are guaranteed. Get a real quote / plans from a licensed builder / designer before spending.
- No data leaves the device. Save uses the browser only.
- Subscription: A$20/month, as a design / visualisation starter.

## Test
`node test.js` — jsdom, checks load, room apply, furniture add / move / rotate / delete, quote, website preview, save / load, export JSON. See test.js for counts.

---
© 2026 Joel Garland / Xgo — All rights reserved. Do not copy, redistribute or use commercially without permission.

## Contribute

Want to help add to this project? See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions are welcome via pull request and are licensed to Joel Garland / Xgo — see CONTRIBUTING.md for details.

## New specifications upgrade — v1000.0 (28 Dec 2026)

Upgraded locally to the Xgo new specifications: version label **v1000.0** shown in the app, a left-hand scrolling icon rail (every button scrolls to the top, a section, or the help/limits section), phone-first responsive layout with no horizontal overflow at 390px, dark terminal professional design, and honest demo/starter limits stated in-app and here. This package stays separate and single-purpose.

### How to use

Open `index.html` in a browser (phone or desktop) — no build step.

1. Set the room name, width, depth, height, wall/floor colours and style, then tap Apply room.
2. Tap a furniture item to add it, select it in the list, and use the move/rotate/delete buttons to place it.
3. Rotate/zoom the 3D view to check the layout, then save the design or export it as JSON.
4. Generate the estimate quote and client website preview to share the idea.

### Honest limits

Demo/visualisation only — not architectural or building plans, dimensions are not guaranteed accurate, and the quote is an estimate with demo prices, not a real quote. Get a licensed builder/designer before spending.

### Local & privacy

Local only: designs save in this browser (localStorage) and exports download to your device. No account and no network calls.

### Guide & promo

Step-by-step guide picture: `guide.png`. Promo video: `promo.mp4`. Both are referenced for the GitHub package where they exist; they are not added by this local upgrade.

### Tests

Run `node test.js` (Node with jsdom available). All checks must pass with 0 JS errors before this package is called upgraded.

### Permission rules & licence

Ask first / open an issue before coding. Pull requests only, at least one approval, and moelzy merges. Publishing to GitHub/Stripe/PayPal needs moelzy's approval, in batches, with live links sent per section — do not push, delete, merge, or change visibility/licences without that approval.

© Joel Garland / Xgo — All Rights Reserved. Do not copy, redistribute or use commercially without permission.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Files (17 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo 3D Space Modeler uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: A 3D room / space modeler: draw a room plan, place furniture, rotate / zoom a 3D view, change wall and….
