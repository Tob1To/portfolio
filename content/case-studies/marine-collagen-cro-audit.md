---
title: "Marine Collagen CRO Audit"
order: 2
discipline: "Conversion Rate Optimisation · E-commerce"
question: "Why does a product with 571 reviews and 20+ studies still undersell on its own page?"
summary: "A conversion-rate optimisation audit of the Pure Korean Marine Collagen Peptides product detail page, with prioritised fixes and a working prototype of the improved page."
keyInsight: "The page has the proof it needs, but it is scattered across 2,500+ words. Moving proof, pricing clarity and urgency into the first screen is the fastest lever."
nature: "Audit and proposal, submitted as a product internship assignment"
role: "Sole author: audit, prioritisation, redesign and prototype"
methods: ["Heuristic PDP audit", "Social-proof analysis", "Pricing psychology", "Information hierarchy", "Impact vs. effort"]
accent: "#9BBEFF"
stats:
  - value: "571"
    label: "reviews, but no star rating near the price"
    note: "Observed"
  - value: "6"
    label: "trust badges below the fold"
    note: "Observed"
  - value: "0"
    label: "urgency, guarantee or subscription mechanics"
    note: "Observed"
  - value: "+8–14%"
    label: "add-to-cart (projected)"
    note: "Benchmark-based estimate, to be A/B tested"
slides: "/img/cs/marine-collagen-cro"
slideCount: 12
slideCaptions: ["Title", "Executive summary", "Methodology", "Finding 01: hero and buy box", "Finding 02: social proof", "Finding 03: pack pricing", "Finding 04: content wall", "Finding 05: retention", "Prioritisation matrix", "The fix: before and after", "Projected impact", "Rollout plan"]
deck: "/docs/Marine_Collagen_CRO_Audit.pdf"
---

## Overview

The Korean Marine Collagen product page has real assets to convert on: **571 reviews**, **20+ clinical studies** and a differentiated bioavailability claim. But those assets are spread across a **2,500+ word page** instead of working together above the fold. *The buy box sells a product. It doesn't yet sell the decision to buy now.*

**Goal:** move proof, pricing clarity and urgency into the first screen, without losing the science-backed credibility that makes this product trustworthy.

<div class="legend"><span class="lg lg-observed">Observed finding</span><span class="lg lg-reco">Recommendation</span><span class="lg lg-projected">Projected, not measured</span></div>

## Methodology

I audited the page against five areas:

1. **Hero and buy box:** first-screen clarity, price logic, pack selection and CTA hierarchy.
2. **Trust and social proof:** review visibility, testimonial credibility and placement of clinical evidence.
3. **Pricing psychology:** anchor pricing, pack-savings framing and the membership offer.
4. **Content structure:** scannability, mobile readability and information hierarchy.
5. **Conversion mechanics:** urgency, scarcity, guarantees and subscribe-and-save.

## Findings

### 01: The buy box under-signals trust at the moment of decision
<div class="callout callout-observed">

- No star rating or review count near the title. "571 reviews" appears only deep in the page.
- Clinical claims (20+ studies, 1.8x hydration improvement) are not visible until well past the fold.
- Six trust badges (mercury-free, non-GMO, clinically proven) sit *below* Add to Cart, not beside it.
- "Only 11,567 left in stock" reads as unlimited supply, which undercuts scarcity instead of creating it.

</div>

### 02: Social proof is present but not built to persuade
<div class="callout callout-observed">

- The 4.9-star testimonial cards have no verified-buyer marker or photo, so they read as generic copy.
- The rating breakdown (74% five-star) is buried under the review list instead of leading it.
- Clinical studies are listed as citations, not translated into outcomes a shopper would care about.

</div>

### 03: Pack pricing doesn't nudge towards a higher order value
<div class="callout callout-observed">All four packs sit in a plain dropdown with almost the same visual weight, so the buyer has no reason to pick a Pack of 2 or 3 over the cheapest option.</div>

| Pack | Price | Discount | Cost per day |
|---|---|---|---|
| Pack of 1 | ₹1,745 | 3% off | ₹87/day |
| Pack of 2 | ₹3,418 | 5% off | ₹85/day |
| **Pack of 3 (recommended anchor)** | **₹5,019** | **7% off** | **₹84/day** |
| Pack of 4 | ₹6,476 | 10% off | ₹81/day |

<div class="callout callout-reco"><strong>Recommendation:</strong> show prices per day instead of per pack, and make the Pack of 3 the visually anchored default. It matches the 12-week clinical-results window the page already promotes.</div>

### 04: A content wall helps SEO but gets in the buyer's way
<div class="callout callout-observed">

- 15+ H2/H3 sections and 20 FAQs in one continuous scroll, with no way to jump to what matters.
- Key differentiators (bioavailability, sustainable sourcing) are repeated 3–4 times.
- On mobile, a buyer scrolls past about 2,500 words before reaching the comparison with bovine collagen, which could close the sale.
- No visual hierarchy separates must-read claims from supporting SEO copy.

</div>

### 05: Nothing turns a first purchase into a habit
<div class="callout callout-observed">

- No subscribe-and-save option, even though the product is positioned for 8–12 weeks of daily use.
- No satisfaction guarantee or return policy near the buy box, which is a common worry for an ingestible, non-vegetarian supplement.
- "Member Price" and the JOIN CTA appear with no explanation of what membership includes.
- No delivery-time estimate at the point of purchase.

</div>

## Prioritisation: impact vs. effort

| Bucket | Changes |
|---|---|
| **Do first** (high impact, low effort) | Star rating and trust badges above the fold · Rating breakdown visualisation · Pack pricing redesign (anchor + per-day) |
| **Do next** (high impact, more effort) | Sticky mobile add-to-cart bar · Subscribe & Save · In-page navigation and jump links |
| **Backlog** (lower relative impact) | Guarantee and delivery estimate · FAQ accordion restructure |

## The proposed fix

<div class="callout callout-reco">

| Element | Before | After |
|---|---|---|
| Proof at first glance | "571 reviews" text link only | ★ rating and review count beside the title, linked to reviews |
| Trust above the fold | Badges below Add to Cart | Icon strip directly under the buy box |
| Pricing clarity | Flat dropdown of 4 packs | Visual pack cards, Pack of 3 anchored, per-day cost |
| Urgency | "11,567 left in stock" | Ships-today cutoff and real low-stock threshold logic |
| Retention | One-time purchase only | Subscribe & Save toggle with a clear discount |
| Scannability | 20 FAQs, one long scroll | Sticky section nav and accordion FAQ |

</div>

The submission included a working, self-contained HTML prototype of the enhanced page.

## Projected impact

<div class="callout callout-projected"><strong>Projection, not a result.</strong> These ranges are directional estimates based on typical benchmarks for comparable changes on supplement product pages sold direct to consumers. They need A/B testing and are not guaranteed lift.</div>

| Metric | Projected range | Driven by |
|---|---|---|
| Add-to-cart rate | +8–14% | Rating and trust badges above the fold |
| Average order value | +5–9% | Anchored 3-pack pricing, per-day framing |
| Mobile scroll-to-CTA rate | +15–20% | Sticky bar and section navigation |
| 60-day repeat purchase | +10–18% | Subscribe & Save |

**KPIs to track after launch:** add-to-cart rate, share of Pack-of-3-or-larger orders, mobile conversion rate, subscription opt-in rate and product-page bounce rate.

## Rollout plan

1. **Week 1:** ship the enhanced hero, trust strip and pack pricing (largest impact, smallest engineering lift).
2. **Weeks 2–3:** build Subscribe & Save, the sticky mobile CTA and in-page navigation, then QA on the mobile Shopify theme.
3. **Week 4:** A/B test against the current page on add-to-cart rate and order value, and track clicks on the review widget.
4. **Week 5+:** roll the validated wins out to the rest of the Collagen & Skin Peptides collection.

## Limitations

- This is a heuristic audit. It used no access to the store's analytics, heatmaps or past A/B tests.
- The impact ranges are benchmark-based and could differ for this audience.
- Changes such as low-stock logic and subscriptions depend on operations and inventory systems I didn't review.
