---
title: "Smart Helmet System: Helmet with Bike Ignition Access Sensor"
shortTitle: "Smart Helmet System"
order: 1
category: "IoT · Hardware · Safety"
summary: "An IoT safety system that keeps a bike's ignition physically locked until a pressure sensor confirms the rider is wearing their helmet. Granted a Government of India design patent."
tags: ["Arduino", "SEN38 pressure sensor", "HC-05 Bluetooth", "Servo motor", "Arduino C/C++", "Hardware testing"]
cover: "/img/projects/smart-helmet.png"
coverCaption: "Illustration of the system concept, not a prototype photograph."
status: "Prototype built and tested · Design patent granted"
role: "Built the project for the Introduction to IoT course (2nd semester); designed the sensor layout and fail-safe, and ran the test programme"
period: "B.Tech, 2nd semester"
badge: "Design Patent · Govt. of India"
diagram: "helmet"
metrics:
  - value: "40+"
    label: "test cases"
    note: "Across rider weights, helmet types and sensor thresholds"
  - value: "~22%"
    label: "better reliability"
    note: "Revised sensor layout vs. the initial prototype"
  - value: "~30%"
    label: "fewer false activations"
    note: "With the fail-safe mechanism, during field testing"
  - value: "98%"
    label: "rider-detection accuracy"
    note: "After calibrating pressure/contact sensors across multiple helmets"
metricsNote: "These numbers come from prototype testing. They describe how the prototype performed in those tests and are not a real-world safety guarantee."
links:
  - label: "Design registration certificate"
    url: "/img/certs/design-registration.jpg"
  - label: "Project materials (Google Drive)"
    url: "https://drive.google.com/drive/folders/1_e5UYIMH102cNb21r7UGROPUw8xjJBBy?usp=sharing"
---

## The problem

Two-wheeler riders often skip the helmet on short trips. Laws and reminders rely on the rider choosing to comply. I wanted the bike to enforce it: **no helmet, no ignition.** The goal was an add-on that blocks access to the ignition itself, rather than a dashboard warning that can be ignored.

## How it works

The system has two units that talk over Bluetooth:

1. **Helmet unit.** A **SEN38 pressure sensor** sits inside the helmet shell. When a rider puts the helmet on, the sensor reading crosses a calibrated threshold. An **Arduino** in the helmet reads the sensor and sends a "helmet worn" state through an **HC-05 Bluetooth module**.
2. **Bike unit.** A second **HC-05** module receives the state and passes it to the bike-side Arduino. That Arduino drives a **servo motor** which rotates a **circular valve shutter** over the ignition key slot. The shutter only opens when a valid "helmet worn" signal arrives.
3. **Fail-safe logic.** If the signal drops or the reading is ambiguous, the system defaults to keeping the slot closed. Threshold checks are designed to reject brief pressure spikes, such as the helmet being dropped or pressed by hand.

<div class="callout callout-todo"><strong>To confirm:</strong> the exact split of components between the helmet and bike units against the final circuit diagram.</div>

## Implementation

- Arduino-based firmware for both units, with sensor sampling, threshold calibration and paired Bluetooth communication.
- Mechanical integration of the servo and circular shutter over the key slot.
- An iterative sensor layout. The initial placement gave inconsistent readings across head shapes and helmet types, so the layout was redesigned.

## Testing

I ran **40+ test cases** across different rider weights, helmet types and sensor thresholds.

- The revised **sensor layout improved reliability by ~22%** compared with the initial prototype.
- The **fail-safe mechanism reduced false activation events by ~30%** during field testing.
- After calibrating the pressure/contact sensors across multiple helmets, the prototype reached **98% rider-detection accuracy**.

<div class="callout callout-note"><strong>Context:</strong> these are prototype test results. They do not certify road safety or guarantee performance in every helmet, rider or environment.</div>

## My contribution

- Took the idea from concept to working prototype as part of the *Introduction to IoT* course at IIIT Naya Raipur.
- Designed the sensor layout and the fail-safe mechanism.
- Planned and ran the test programme, and calibrated sensors across helmets.
- Given the project's merit, it was filed for a patent with the course faculty, and the patent was granted.

## Patent

**Design Patent, Government of India: Smart Helmet System.** An IoT safety product that keeps a bike's ignition locked unless the rider wears a helmet.

<div class="callout callout-todo"><strong>To add:</strong> design number, filing and registration dates, and a certificate image or link.</div>

## Challenges and limitations

- **Calibration varies.** Pressure readings depend on helmet padding, fit and head shape, so thresholds need per-helmet calibration.
- **Spoofing.** A determined user could try to trigger the sensor without wearing the helmet. The fail-safe reduces casual false activations, but it is not tamper-proof.
- **Power and pairing.** The helmet unit needs its own battery, and Bluetooth pairing adds a failure point.
- **Retrofit fit.** The shutter mechanism was built around one ignition layout, and other bikes may need a different mount.

## Future improvements

- Add a second sensing mode (for example a chin-strap contact) to make spoofing harder.
- Low-power firmware and battery-level alerts for the helmet unit.
- Integration with the bike's electrical ignition circuit instead of a mechanical shutter.
- A compact, weatherproof enclosure for both units.

<div class="callout callout-todo"><strong>To add:</strong> prototype photographs, the circuit diagram and test-log screenshots from the project folder.</div>
