---
title: "ONCORA™: HCP Target Setting for a Drug Launch"
order: 4
discipline: "Healthcare Analytics · Commercial Strategy"
question: "Which oncologists should a single field force prioritise at launch, and how should targets be set across territories?"
summary: "A group analytics case study (Group 12) that segments 1,500 oncologists by NSCLC patient volume into three tiers and turns a national launch goal into territory targets based on patient potential."
keyInsight: "Volume, not headcount, is the scarce resource. 30% of HCPs treat 58% of patients, so calls and targets should follow patients, not an equal split."
nature: "Group case study on a synthetic educational dataset"
role: "Member of Group 12: data analysis, segmentation and recommendations"
methods: ["Data cleaning", "Decile segmentation", "Pareto analysis", "Territory goal cascade", "Account planning"]
accent: "#4B83FF"
stats:
  - value: "1,500"
    label: "oncology HCPs analysed"
  - value: "26,463"
    label: "NSCLC patients"
    note: "52,713 prescriptions"
  - value: "58%"
    label: "of patients treated by Tier 1"
    note: "450 HCPs, deciles 8–10"
  - value: "71"
    label: "practices hold half of Tier-1 patients"
slides: "/img/cs/oncora"
slideCount: 6
slideCaptions: ["Title", "The challenge and the data", "Method: three priority tiers", "Who and where", "Setting the goal", "Recommendations"]
deck: "/docs/ONCORA_HCP_Target_Setting.pdf"
---

## Overview

An *AI for Health Care / Applied Health Care Analytics* case study, presented by **Group 12**. ONCORA™ launches in non-small cell lung cancer (NSCLC) with **one field force**. Reps can't see 1,500 oncologists equally, and territory goals decide where they spend time and how they're paid, so **targets must follow real patient potential.**

<div class="callout callout-note"><strong>Context:</strong> this was group work on a <em>synthetic educational dataset</em>. The names and numbers are not real-world clinical data.</div>

## The data

1,500 HCPs · 476 practices · 80 territories · 26,463 NSCLC patients · 52,713 prescriptions · 21 months (Dec 2024 – Sep 2026).

<div class="callout callout-observed"><strong>Data quality:</strong> every check passed. There were no missing values, duplicates or unknown HCPs, no patients seen by more than one HCP, and no prescriptions outside NSCLC.</div>

- 75% of HCPs treat 20 or fewer patients (median 13), with a long tail up to 110.
- Six drugs each hold 16–17% of prescriptions, so no brand dominates.
- 60% of patients have already used two or more drugs, so they switch often. **ONCORA enters an open market.**

## Method

1. **Clean:** filter to NSCLC and validate IDs and links.
2. **Measure:** count *unique patients* per HCP.
3. **Segment:** rank HCPs into deciles, then three tiers.
4. **Locate:** map Tier 1 by region, territory and practice.
5. **Set targets:** size the goal and split it by potential.

**Why count patients, not prescriptions?** There are about two prescriptions per patient. Counting unique patients measures how many people an HCP treats, not how often scripts are repeated.

| Tier | Deciles | Patients | HCPs | Share of patients |
|---|---|---|---|---|
| Tier 1 | 8–10 | 18–110 | 450 | 57.7% |
| Tier 2 | 4–7 | 10–18 | 600 | 30.5% |
| Tier 3 | 1–3 | 5–10 | 450 | 11.8% |

**Edge case:** 47 HCPs sit exactly on the Tier-1 cut-off and 90 on the Tier-2 cut-off. We recommended breaking ties on prescription count and reviewing those HCPs by hand.

## Key findings

- **Concentration:** decile 10 alone (150 HCPs) treats 31% of patients. The top 30% treat 58%, and the top half treat 75%.
- **Specialty barely matters:** the average is 17.0–18.5 patients per HCP across specialties, against 7.0–33.9 across tiers. Call lists should be built from patient counts.
- **Geography:** the South and Midwest hold 60% of patients and 265 of the 450 Tier-1 HCPs, so they need the most field capacity.
- **Check before launch:** 97 Tier-1 HCPs are radiation or surgical oncologists. Confirm they prescribe systemic therapy, or reach them through their medical-oncology colleagues.

## Setting the goal

New NSCLC patients average about 1,507 a month (18,085 a year), so **each point of share is worth about 181 patient starts a year**. Using a 10% share as the worked example (1,810 starts), the goal cascades to Tier 1 (1,044), Tier 2 (552) and Tier 3 (214), and to regions in proportion to their patients.

**Goal rule:** territory goal = national goal × the territory's share of NSCLC patients. At a 10% share, goals range from 42 (MI-04) down to 7 (WE-11). An equal split would give every territory 23, and 42 of the 80 territories differ from an equal share by more than 25%.

## Recommendations

1. Prioritise the **450 Tier-1 HCPs** with reps, MSL contact and speaker programmes.
2. Cover Tier 2 with lighter rep contact plus digital, and reach Tier 3 through digital only.
3. Build account plans for the **71 practices** that hold half of all Tier-1 patients.
4. Set territory goals by **patient potential**, not an equal split.
5. Refresh tiers at month 3, re-base territories at month 6 and set Year-2 targets at month 12.

**Track monthly:** Tier-1 HCPs with at least one ONCORA patient, ONCORA share of new NSCLC patients against goal, starts by tier, and territory goal attainment.

## Limitations

- Synthetic dataset, so the patterns illustrate the method rather than a real market.
- The share level (10%) is a management choice used as a worked example.
- June–September 2026 was excluded from the baseline because prescriptions taper off at the data cut-off.
