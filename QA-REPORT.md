# QA report: Boxmate

## Round 1 (full), 2026-12-07

RESULT: FAIL

Build, layout, links and facts pass, and most of the motion passes. Fixes needed:

1. `aisle-dark.jpg` (Band) is grainy and motion-smeared, an orange blur. Replace it with a sharp Unsplash photo of a warehouse aisle.
2. `rider-box.jpg` (Same day delivery row) shows a Papa John's food-delivery box. Replace it with an unbranded rider or parcel photo. The yellow food bag in `rider-street.jpg` is a lesser case of the same problem.
3. The footer wordmark's `-webkit-text-stroke` on the variable font shows the letters' inner contour lines. Use a filled ghost wordmark instead.
4. These hover effects have no matching `:focus-visible` style:
   - `.btn`
   - `.tlink`
   - `.nav a`
   - `.nav .cta`
   - `.menu-btn`
   - `.menu-links a`
   - `.brand`
   - FAQ `summary`
5. On the coverage map, the drive times only show on hover, so touch users never see them, and the labels can't be read at 375px.
6. The failsafe doesn't cover reveals after motion starts. Add a post-init failsafe.
7. HANDOFF-NOTES.md is missing.
8. At 375px the hero h1 leaves "day." alone on its own line.

Checks that passed:
- Build is clean.
- No overflow and no broken images at 375 or 1440.
- scan.mjs is clean.
- Facts are exact, with no invented contacts. The only external link is a Google Maps search.
- Logo: N/A.
- All photos are credited to Unsplash.
- All 7 picked motion effects are present.
- Reduced motion works.

## Round 1 recheck, 2026-12-07

RESULT: FAIL (2 items)

- Items 1, 2, 3, 6, 7 and 8 pass. Item 4 passes except for one gap.
- Item 5: at 375px the coverage map labels render at about 8 to 10px and overlap (Pasay with Makati, Dasmariñas with the hub label, Santa Rosa).
- Item 4 gap: in Contact.astro, `.card .btn-ink` has no `:focus-visible` pair for its hover colour.
- Not a fail: `warehouse-racks.jpg` appears twice on phones (Services row and About).

Round 2 fixes:
- At 760px and below, the SVG city labels are hidden and an HTML list of the stops with drive times shows under the map, in two columns at 13px.
- Added the `:focus-visible` pair to `.card .btn-ink`.

## Round 2 recheck, 2026-12-07

RESULT: PASS

- The coverage map on phones (the HTML stop list) is readable with no overlaps, and the 1440 map labels still show.
- The contact button has its focus style.
- The build passes, nothing overflows, no images are broken, and scan.mjs is clean.
- Optional note: at 1440, Dasmariñas's "~30m" almost touched the hub label. I moved the Dasmariñas dot up 16px afterwards.
