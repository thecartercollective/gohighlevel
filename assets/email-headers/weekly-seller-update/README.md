# Weekly Seller Update — Email Header

`header.png` — 1200×600px, ~120KB, white background, brand flamingo wordmark top-left.

## Where to drop the stat each week

Open `source/header-template.html` in a browser (or re-render it — see below). Three lines drive everything:

```html
<div class="eyebrow">Weekly Seller Update<span class="week">3260 Lakeview Dr</span></div>
...
<div class="stat-number">134</div>
<div class="stat-unit">Views This Week</div>
...
<div class="stat-label">Your Listing Performance This Week</div>
```

| Field | Line | What to change |
|---|---|---|
| Property address | `<span class="week">...</span>` | Swap to that week's listing address |
| **The big number** | `<div class="stat-number">...</div>` | The one stat you're leading with — works with plain numbers (`134`, `470`) or a percent (`27%`) |
| Unit / stat name | `<div class="stat-unit">...</div>` | e.g. `Views This Week`, `Returning Visitors` |
| Small caption | `<div class="stat-label">...</div>` | Usually stays as-is: `Your Listing Performance This Week` |

The layout auto-centers regardless of digit count or label length — tested with `134 / Views This Week`, `470 / Views This Week`, and `27% / Returning Visitors` and all three hold up cleanly at both full size and inbox-thumbnail size.

## Re-rendering the PNG after an edit

The template needs a headless-browser screenshot (fonts + logo are loaded from local files, so it won't look right as a plain screenshot of the raw HTML at 1x — render at 2x and downscale for crisp text):

```python
from playwright.sync_api import sync_playwright
from PIL import Image

with sync_playwright() as p:
    b = p.chromium.launch()
    page = b.new_page(viewport={"width": 1200, "height": 600}, device_scale_factor=2)
    page.goto("file:///absolute/path/to/source/header-template.html")
    page.screenshot(path="render_2x.png")
    b.close()

Image.open("render_2x.png").resize((1200, 600), Image.LANCZOS).save("header.png")
```

No design tool required — just swap the three values above and re-run the script.

## Assets

- `source/header-template.html` — editable source (HTML/CSS)
- `source/fonts/` — Outfit Bold + Regular (SIL Open Font License, included)
- `source/assets/carter_collective_logo_transparent.png` — cropped, transparent-background version of The Carter Collective flamingo wordmark, pulled from brand Drive folder
