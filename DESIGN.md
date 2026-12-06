---
name: Boxmate
description: Night Route. A dark, photo-led logistics site under a precise grid, with signal-lime accents, live-looking tracking details and routes that draw themselves.
colors:
  ink: "#0b0f12"
  steel: "#151c21"
  steel-2: "#1d262c"
  line: "rgba(255,255,255,.14)"
  lime: "#d4ff3a"
  lime-deep: "#b8e61a"
  mist: "#aab4ba"
  paper: "#eef1ec"
  paper-ink-soft: "#4b555b"
  white: "#f4f6f4"
typography:
  display:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(48px, 6.2vw, 92px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(40px, 5vw, 72px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(26px, 2.6vw, 36px)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  data:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  control: "10px"
  card: "14px"
  media: "16px"
spacing:
  gutter: "clamp(20px, 4.4vw, 64px)"
  section: "clamp(88px, 10vw, 140px)"
components:
  button-primary: { backgroundColor: "{colors.lime}", textColor: "{colors.ink}", rounded: "{rounded.control}", padding: "18px 28px" }
  button-ghost: { textColor: "{colors.white}", border: "1px solid rgba(255,255,255,.35)", rounded: "{rounded.control}", padding: "18px 28px" }
  nav-cta: { border: "1px solid {colors.lime}", textColor: "{colors.lime}", rounded: "{rounded.control}" }
  tracking-card: { backgroundColor: "rgba(11,15,18,.66)", border: "1px solid {colors.line}", rounded: "{rounded.card}", typography: "{typography.data}" }
---

# Design System: Boxmate

## Overview

**Creative North Star: "Night Route"**

Boxmate is a fulfillment center that runs while its clients sleep. The site looks like the operation: a dark loading dock, a grid laid over it like warehouse floor markings, and one signal colour, safety lime, used the way lime tape and status lights are used in a real warehouse: to mark what is moving. Data (tracking codes, cut-off times, route names) is set in IBM Plex Mono because it really is data; everything else is Hanken Grotesk, set tight and confident.

Approved sketch: `_proposals/approved.html` (direction B), chosen by the owner 2026-12-07. Changes from the sketch: the hero headline is shortened so it no longer fills the first screen, and the fonts are Hanken Grotesk and IBM Plex Mono (Geist was dropped as overused).

**Style base:** `image-first-grid-layout` (full-bleed image stage, visible rails with square markers, bottom-anchored copy, a secondary box in another lane).

**Key characteristics:**
- Dark fields (ink, steel) for most of the page, with two light paper sections and one full lime field for the final call to action.
- Four vertical rails with lime square markers run through the hero and come back as dividers in the facts strip.
- Lime is a signal: buttons, active dots, route lines, the hover state. Never body text on light fields.
- Photos are full-bleed or framed at 16px radius, darkened with directional gradients, never boxed in heavy cards.

## Colors
- **Ink** (#0b0f12): the night field: hero, coverage, reviews, footer.
- **Steel / Steel-2**: services and FAQ fields; row hovers.
- **Line** (white 14%): rails, row rules, card borders. The only line work.
- **Signal Lime** (#d4ff3a): primary buttons, status dots, route lines, markers, headline highlight words on dark. On the lime CTA field, text is ink.
- **Mist** (#aab4ba): secondary text on dark (7.6:1 on ink).
- **Paper** (#eef1ec): the two light sections (How it works, About) so the page breathes. Text ink; secondary paper-ink-soft.

**The Signal Rule.** Lime marks what moves or what to press. If it isn't a status, a route or an action, it isn't lime.

## Typography
- **Display** (Hanken Grotesk 700, up to 92px, 0.95): hero headline only, with "Same day." in lime.
- **Headline** (700, up to 72px): section titles, max two or three lines, words mask up on scroll.
- **Title** (650, 26 to 36px): service rows, step names, FAQ questions.
- **Lead / Body** (400, 20 / 17px, 1.55 to 1.6), max 34em.
- **Data** (IBM Plex Mono 500, 13px): tracking codes, row tags (`/ store`), times, map labels, small labels. Tabular numerals on.
No eyebrows above headings. Mono labels only where they carry data.

## Layout
12-column grid inside the gutter (64px desktop, 20px phone). Sections pad `clamp(88px, 10vw, 140px)` top and bottom. Breakpoints: 1100px (nav collapses to a menu, splits stack), 760px (phone layout).

## Sections
1. **Header**: wordmark (lime square + "Boxmate"), links Services, How it works, Coverage, About, FAQ, and a lime-outlined "Get a quote". Transparent over the hero, turns to blurred ink after 40px of scroll. Under 1100px a "Menu" button opens a full-screen ink menu with 44px links.
2. **Hero** (ink, 100svh, min 720px): full-bleed loading-dock photo with a left and bottom gradient, four rails with lime markers, bottom-left headline "Stored in Cavite. Delivered same day.", lead, primary and ghost buttons. Bottom-right: the tracking card (code BX-1207-0412, three steps). On phones the card moves under the copy.
3. **Facts strip** (ink, ruled into four lanes by the rails): 1,500 sqm racked storage; 12:00 nn same day cut-off; 3 services, one team; 24/7 CCTV-monitored. Sample numbers.
4. **Services** (steel, id `services`): left a sticky title and intro; right three big rows (Warehousing (B2B and B2C), Domestic delivery, Same day delivery), each with a mono tag, description, three short points and a framed photo that opens on hover.
5. **How it works** (paper, id `how`): four steps along a horizontal track that draws itself: Send us your stock, We store and track it, We pick and pack, We deliver. The packing photo sits beside the title. Numbers stay because the order matters.
6. **Coverage** (ink, id `coverage`): an authored SVG route map with the General Trias hub and lines drawing out to nearby cities, plus a legend: Same day zone (Cavite, Metro Manila, nearby Laguna) and Domestic (Luzon, Visayas, Mindanao).
7. **Wide photo band**: the dark aisle photo opening from a narrow inset to full width (the one mask transition), with one line across it.
8. **About** (paper, id `about`): "Built in General Trias, for businesses that ship." Copy beside the warehouse-racks photo, plus three short commitments.
9. **Reviews** (ink): three quotes from early clients in a three-lane grid, with a name, last initial and business type. Sample.
10. **FAQ** (steel, id `faq`): six questions in `details` rows, the plus icon turning into a minus.
11. **Get a quote** (lime field, id `contact`): big ink headline, what to prepare for a quote, location with a Google Maps link to General Trias, sample hours. No phone or email yet.
12. **Footer** (ink): a huge outline "Boxmate" wordmark that fills on hover, nav links, location, © 2026 Boxmate.

## Components
- **Buttons:** primary lime with ink label and a trailing arrow; ghost white-outlined. Hover: lift 2px, the arrow slides 4px, and a light sweep crosses the lime button. Focus: 2px lime outline at 3px offset (ink outline on lime fields).
- **Service row:** a full-width row with a line rule. Hover: the background turns steel-2, the title shifts 8px right, the arrow turns lime and the framed photo opens from a narrow clip to full.
- **Tracking card:** translucent ink, mono text, a three-step list with lime dots; the last dot turns lime when its line finishes typing.
- **Photos:** 16px radius frames; slow 1.06 zoom inside the frame on hover.
- **Text links:** mist to white with a lime underline growing from the left.

## Motion
Timing: entrances 0.6 to 0.9s on `expo.out`; hovers 0.25 to 0.35s on `cubic-bezier(.2,.8,.2,1)`. One authored opening: rails draw down (0 to 0.8s), headline lines mask up (0.2s, staggered 0.08s), lead and buttons rise (0.6s), the tracking card fades in at 0.9s and starts typing.
- **Scroll reveals:** section headings mask up word by word; rows and cards rise 24px and fade, staggered 0.08s.
- **Picked effects** (from motion-effects.md):
  1. **Line draw**: hero rails, the How it works track and the coverage routes. A route sketching itself is the most literal picture of delivery.
  2. **Typewriter**: the tracking card's status lines. It feels like a live system, the techy part of logistics.
  3. **Count-up**: the facts strip numbers.
  4. **Kinetic typography** (masked word reveal): every section headline.
  5. **Parallax**: the hero photo drifts slower than the copy, and the aisle band moves inside its frame. Off on phones.
  6. **Mask transition**: the aisle photo band opens from `inset(0 30% round 16px)` to full width with scroll. Used once.
  7. **Light sweep**: across the primary lime buttons on hover.
- **Bold moment:** none (direction B is the no-3D direction). The route map is the signature moment.
- **Reduced motion:** everything shows in its final state, no typing, no parallax, no count-up, no smooth scroll. **No JS:** all content is visible; reveals only add classes once JS runs, with a 3s failsafe.

## Phone (375px)
Hero copy bottom-anchored, headline 46px, buttons full width, tracking card below the buttons. Facts become 2×2. Services rows stack the photo above the text (always open). Steps stack vertically with a vertical track. The map scales to the full width with the legend below. Reviews and the FAQ are one column. The footer wordmark scales with the viewport width.

## Do's and Don'ts
- **Do** keep lime for signals and actions, and keep data in mono.
- **Do** keep rails thin (1px, 14% white) and the markers 7px squares.
- **Don't** use glow halos, gradient text, glass cards as decoration (only the tracking card uses blur, because it sits on a photo), or eyebrow labels.
- **Don't** invent contact details. Every "Get a quote" goes to `#contact`.
