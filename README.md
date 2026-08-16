# CoverCalc

Static quantity calculators and field guides for US homeowners and small contractors.

**Site name:** CoverCalc  
**Tagline:** How much material do you actually need?

This is HTML, CSS, and a small amount of JavaScript. There is no framework, no build step, and no live ad code.

## Preview locally

From this folder:

```bash
cd /workspace/covercalc
python3 -m http.server 8080
```

Then open <http://127.0.0.1:8080/>.

You can also open `index.html` directly in a browser (`file://`). Relative links work either way. A local server is nicer for testing the calculators.

## AdSense

Google AdSense requires a **custom domain** on a site that is actually serving on the public internet. Do not submit `covercalc.example`, `localhost`, or a raw IP if the program asks for a real domain you own.

Before you apply:

1. Put this folder on a host (any static host is enough).
2. Point a domain you own at it (replace every `covercalc.example` below).
3. Keep About, Privacy, and Contact linked in the footer.
4. Insert real ad units only after approval, in the HTML comments marked `ADSENSE PLACEHOLDER`. This project ships **no** ad scripts and **no** fake ads.

## Placeholders to replace

| What | Current value |
| --- | --- |
| Public domain in `robots.txt` and `sitemap.xml` | `https://covercalc.example` |
| Contact email | `contact@covercalc.example` |
| Privacy policy contact | same email |

Search the tree for `covercalc.example` after you have a real domain.

## What’s on the site

- `/` — homepage
- `/about.html` — audience, waste-factor methodology, estimating disclaimer
- `/privacy.html` — static-site privacy policy (local math, future cookies, Google partner-sites link)
- `/contact.html` — `mailto:` form
- `/calculators/index.html` — hub for the four tools
- `/calculators/paint.html` — interior walls, 350 sq ft/gal typical latex, 10% waste
- `/calculators/flooring.html` — laminate / vinyl / hardwood / tile waste
- `/calculators/concrete.html` — cubic yards and 80-lb bags; not engineering
- `/calculators/fence.html` — panels, posts, gates
- `/guides/` — seven original articles (roughly 800–1,200 words each)

JavaScript only runs the same formulas printed on each calculator page. Inputs stay in the browser. No accounts, no analytics in these files.

## License / affiliation

CoverCalc is an independent calculator site. Not affiliated with any retailer.
