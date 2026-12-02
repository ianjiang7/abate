# Brunchibition poster (Dec 11, 2026)

- `poster-abate.pdf`: print-ready, 24 × 30 in portrait. Hand this in on Icerynk.
- `poster.html`: the editable original, sized at 2304 × 2880 CSS px (96 px per inch). Text and the
  QR code sit at least 1 in from every edge. To re-export after an edit, open it in Chrome and
  choose Print, then Save as PDF, with margins set to None and Background graphics on.
- `assets/`: the logo (SVG and 1024 px PNG), the QR code (SVG and PNG) and the three screen crops.
  `assets/full-screenshots/` has the uncropped phone screenshots at 4× (1560 px wide).

The QR code goes to `https://abate-mu.vercel.app/?utm_source=poster`, so poster visits show up in
PostHog under `utm_source=poster`. We decoded it from the exported PDF to confirm it scans.

The screenshots are from the real app running on a **made-up demo case** (245 E 7th St, Apt 4B,
$2,400 rent, a leak and mold reported Nov 6). No real tenant data is shown.

Where the poster's numbers come from (AGENTS.md and the landing page):
- 12 of 13: Sprint 1 interviews. Most tenants had never heard of a rent abatement; the one who
  had has lawyer parents.
- ~1M rent-stabilized apartments: Rent Guidelines Board's Housing Supply Report (1,006,000 units in
  the 2021 HVS) and the Furman Center (966,000+ registered in 2025, about 42% of NYC rentals).
- The quote: a Sprint 1 tenant interview.
- $9 per repair: the price we plan to charge after testing. The first letter is free.
