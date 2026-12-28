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
- Suggested price if sold: US$19, as a design / visualisation starter.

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

Ask first / open an issue before coding. Pull requests only, at least one approval, and moelzy merges. Publishing to GitHub/Gumroad needs moelzy's approval, in batches, with live links sent per section — do not push, delete, merge, or change visibility/licences without that approval.

© Joel Garland / Xgo — All Rights Reserved. Do not copy, redistribute or use commercially without permission.
