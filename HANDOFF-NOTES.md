# Handoff notes: Boxmate

_Demo made 2026-12-07 with the create-demo-webpage skill. This file is private: it is never shown on the site._

Preview: http://localhost:4321
QA result: PASS after 2 fix rounds (see QA-REPORT.md)

## First: no contact details yet
Boxmate has no phone, email, Messenger, Facebook or Google Maps listing ("Contacts - TBA"). Nothing was invented:
- Every "Get a quote" button scrolls to the quote section on the page.
- The quote card's only button is "Find us on Google Maps", a map search of **General Trias, Cavite** (the town, not a business pin).
- The card says: "Our phone line and email open with our launch. Until then, drop by our warehouse in General Trias."
- When contacts arrive, fill `src/data/site.json` (`phone`, `email`, `messenger`, `facebook`). The quote card adds a "Message us" or "Call us" button automatically. Remove the line above when it does.

## Sample content to replace
Everything here was written for the proposal. Replace it with real information before launch.

- **Hero headline and intro:** "Stored in Cavite. Delivered same day." and the paragraph under it.
- **Tracking card** (hero): code BX-1207-0412, times 10:42 / 11:05 / 15:30, "CAVITEX northbound", "Makati City". This is a made-up example delivery.
- **Facts strip:** 1,500 sqm racked storage; 12:00 nn same day cut-off; 3 services, one team; 24/7 CCTV, gated warehouse.
- **Service descriptions and bullet points** (`src/data/services.json`): the three service names are real; the descriptions, the "Luzon, Visayas and Mindanao" coverage, "proof of delivery", "rider or van" and pallet/shelf/bin storage are sample.
- **How it works**, 4 steps (`src/data/steps.json`), including "we pick up from your supplier".
- **Coverage section:** the same day zone (Cavite, Metro Manila, nearby Laguna), "courier partners", the route map cities and drive times (~20m to ~1h 40m), and the CAVITEX/CALAX line.
- **Photo band line:** "Packed tonight. At their door tomorrow, or this afternoon."
- **About text** and the three promises (counted in/out, packed like it is ours, a real person replies).
- **Reviews:** Carla M. (online skincare shop, Imus), Ramon D. (hardware distributor, Dasmariñas), Joanna P. (corporate gifts supplier, Bacoor). Invented, no real clients.
- **FAQ:** all six answers (`src/data/faq.json`).
- **Quote section:** the four "have these ready" items, and the hours "Monday to Saturday, 8:00 am to 6:00 pm, same day bookings until 12:00 noon".
- **Floating Messenger & chatbot** (`src/components/FloatingChat.astro`): the Messenger button currently scrolls to `#contact` because no Messenger/Facebook URL exists yet — once `messenger` or `facebook` is added to `src/data/site.json`, it automatically links straight to Messenger. The Boxmate Assistant chatbot answers sample FAQ/coverage/hours/quote questions client-side; update or connect it to a live chat tool before launch.
- **Wordmark:** a lime square plus "Boxmate" in text. It stands in for a logo; it is not a logo design.

## Stand-in photos
Unsplash photos used until the client sends their own (credits: `src/assets/images/CREDITS.md`). The client has no photos at all.

- `hero-dock.jpg`: forklift at a loading dock (hero)
- `warehouse-racks.jpg`: long warehouse aisle with racks (Warehousing row, About)
- `van-unload.jpg`: van being unloaded on a street (Domestic delivery row)
- `boxes-labelled.jpg`: two sealed, labelled boxes (Same day delivery row)
- `packing.jpg`: person packing a box (How it works)
- `box-label.jpg`: one sealed box with a blank label (About, small photo)
- `pallet-racks.jpg`: pallet racks with stacked goods (wide photo band)
- A real photo of Boxmate's riders or vans would be the best swap for the Same day row.

## Ask the client
What to collect if they say yes.

- **Phone, email, Messenger/Facebook page**, and whether they will make a Google Maps business listing.
- Their exact warehouse address in General Trias.
- A logo (or whether they want one made).
- Their own photos: warehouse inside and out, racks, packing area, vans or riders, the team.
- Real numbers: warehouse size, same day cut-off time, delivery areas, opening hours.
- Do they use their own riders or vans, or courier partners? Any pickup service?
- Real client quotes once they have clients (or remove the reviews section until then).
- Any tagline or brand colours they already have in mind.
