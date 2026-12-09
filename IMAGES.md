# Image checklist

Put your images in `public/images/` using these exact file names (`.jpg` by default).
Using PNG or WebP instead? Change `IMAGE_EXT` at the top of `lib/data.ts`; all files must then share that extension.
Until a file exists, the site shows a labelled empty slot, so nothing breaks.

| File | Where it appears | Suggested size |
|---|---|---|
| hero | Full-screen hero background | 2400 × 1400, landscape |
| story | Our Story, portrait image | 1200 × 1500 |
| signature | Chef's signature dish, tall image | 1400 × 1800 |
| burrata, bruschetta, antipasto | Menu: Starters | 1200 × 1500 (4:5) |
| tagliatelle, ravioli, aglio | Menu: Pasta | 1200 × 1500 |
| tenderloin, chicken, risotto | Menu: Main Course | 1200 × 1500 |
| tiramisu, panna, fondant | Menu: Desserts | 1200 × 1500 |
| espresso, citrus, mocktail | Menu: Beverages | 1200 × 1500 |
| g-dining | Gallery: main dining room | 1600 × 1100, landscape |
| g-candle | Gallery: candlelit tables | 1100 × 1500, portrait |
| g-chef | Gallery: the pass, mid-service | 1600 × 1100, landscape |
| g-dish | Gallery: plated by hand | 1100 × 1500, portrait |
| g-bar | Gallery: the bar after dark | 1600 × 1100, landscape |

Tips: keep each file under about 400 KB (compress with squoosh.app) and use photos you have the rights to.
Edit captions and dish names in `lib/data.ts`.
