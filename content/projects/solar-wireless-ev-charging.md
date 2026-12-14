---
title: "Solar-Powered Wireless EV Charging Using Inductive Power Transfer"
shortTitle: "Solar-Powered Wireless EV Charging"
order: 5
category: "Power Electronics · Renewable Energy"
summary: "A project exploring how solar energy could feed an inductive (wireless) power-transfer pad to charge electric vehicles without a plug."
tags: ["Inductive power transfer", "Solar PV", "Power electronics", "EV charging"]
cover: "/img/projects/solar-ev-charging.png"
coverCaption: "Illustration of the system concept."
status: "Exploratory project"
role: "Worked on the system concept and technical approach"
needsMaterials: true
---

## The problem

Plug-in EV charging needs cables and connectors and depends on grid power. **Wireless charging** removes the plug, and **solar input** could reduce grid dependence. This project explores putting the two together.

## System concept

1. **Solar PV array** generates DC power.
2. **Power conditioning** (DC-DC conversion and an inverter) produces the high-frequency AC needed for inductive transfer.
3. A **transmitter coil** in the ground pad creates a magnetic field.
4. A **receiver coil** on the vehicle picks up that energy, which is rectified to charge the battery.

## Design considerations

- **Coil alignment and air gap.** Coupling drops as the vehicle is misaligned or the gap grows.
- **Resonant compensation**, to keep the transmitter and receiver tuned to each other.
- **Solar variability**, which may need energy storage or grid backup.
- **Heat and electromagnetic safety** around the pad.

## Implementation work

<div class="callout callout-todo"><strong>To add:</strong> the circuits, simulations or hardware built, and any measurements. No efficiency figures or results are shown, because none are documented in the materials shared so far.</div>

## Limitations

- Inductive transfer loses efficiency with distance and misalignment.
- Solar output varies with weather and time of day.
- This page describes the concept and approach. It does not claim measured performance.
