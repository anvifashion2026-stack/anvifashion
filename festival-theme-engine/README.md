# Festival Theme Engine

Copy this folder to your site and add before `</body>`:

    <script src="festival-theme-engine/festival-loader.js"></script>

Optional: add `data-festival-hero` to your hero section to show the scene behind its content.
Optional: use `var(--festival-accent, yourColour)` on buttons and cards.

| File | Job |
|---|---|
| festival-config.js | calendar, priorities, override, greetings, assets |
| festival-resolver.js | date logic |
| festival-themes.js | colours and greetings (English, Tamil, Hindi) |
| festival-scenes.js | SVG artwork |
| festival-engine.js | theme switching, animation, banner, visitor controls |
| admin.html | preview and edit, then download the config |

- Preview: `?festival=pongal` or `?date=2027-01-15`
- `admin.html` has no login and cannot publish by itself. Publishing needs access to your repository.
- Moving festivals need verified dates added each year. Have a fluent reader check the greetings.
- Portraits and deity images are not included. Add licensed files under `assets`.
- Test: `node test.js`
