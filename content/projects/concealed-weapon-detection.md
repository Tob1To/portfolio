---
title: "Multi-Modal Concealed Weapon Detection Using YOLOv8 on X-Ray and Thermal Imagery"
shortTitle: "Multi-Modal Concealed Weapon Detection"
order: 2
category: "Computer Vision · Research"
summary: "A walking-pace screening concept that scans a person (thermal) and their luggage (X-ray) at the same time. Includes a fine-tuned YOLOv8n X-ray detector, a fusion engine and an alerts dashboard. Presented at ISICVA 2026."
tags: ["YOLOv8n", "PyTorch", "STCray dataset", "ONNX", "Thermal imaging", "Sensor fusion"]
cover: "/img/projects/weapon-detection.png"
coverCaption: "Illustration of the screening concept, not a system photograph."
status: "Presented at ISICVA 2026 · paper in the publication process"
role: "Co-developer and co-author (M. Sharma, M. Malviya, S. Kamble, G. Atram, S. N. Mishra)"
badge: "Conference paper · ISICVA 2026"
diagram: "weapon"
metrics:
  - value: "29,444"
    label: "training images"
    note: "STCray X-ray dataset, 24 object classes"
  - value: "90.7%"
    label: "mAP50"
    note: "Mean average precision at IoU 0.5, X-ray detector"
  - value: "84.1%"
    label: "precision"
    note: "X-ray detector"
  - value: "91.4%"
    label: "recall"
    note: "X-ray detector"
  - value: "87.6%"
    label: "F1-score"
    note: "X-ray detector"
  - value: "<50 ms"
    label: "inference per image"
    note: "X-ray detector"
metricsNote: "All metrics are for the X-ray baggage detector only. mAP50 is an object-detection metric (mean average precision at 0.5 IoU), not classification accuracy. These are not results for the thermal pipeline or the full dual-modal system."
links:
  - label: "Certificate of authorship (ISICVA 2026)"
    url: "/img/certs/isicva-authorship.jpg"
  - label: "Project materials (Google Drive)"
    url: "https://drive.google.com/drive/u/1/folders/1UudY4eRAAnX2E1KqPWJ0DRlH0FnlClku"
---

## The screening problem

Airport security checks people and luggage in separate, stop-and-go steps, which creates long queues. We asked whether a single **walking-pace screening concept** could check a traveller and their bag *at the same time*, and still identify who an alert belongs to.

The concept is a **3 m tunnel** that reaches a decision in roughly **2.1–2.5 seconds** while the person walks through.

## Two modalities, two roles

| Modality | What it screens | Role in the system |
|---|---|---|
| **X-ray** | Carried baggage | Detects prohibited objects inside luggage |
| **Thermal** | The person walking through | Flags possible objects concealed on the body |

## X-ray detection with YOLOv8n

- **Model:** YOLOv8n, the smallest YOLOv8 variant, chosen for real-time speed.
- **Dataset:** **STCray**, with **29,444 training images** across **24 object classes**.
- **Training:** fine-tuned from pretrained weights on STCray.
- **Deployment:** exported to **ONNX**, with inference **under 50 ms per image**.

### Evaluation (X-ray detector)

| Metric | Result |
|---|---|
| mAP50 | **90.7%** |
| Precision | **84.1%** |
| Recall | **91.4%** |
| F1-score | **87.6%** |

<div class="callout callout-note"><strong>Reading these numbers:</strong> mAP50 is the mean average precision of the bounding boxes at an IoU threshold of 0.5. It measures how well objects are located and classified, and is not the same as accuracy. High recall matters most in screening, because a missed threat costs more than a false alarm.</div>

## Thermal workflow and fusion

- **Thermal branch.** Thermal frames of the person are analysed for possible concealed objects on the body.
- **Fusion engine.** Combines X-ray and thermal outputs into one screening decision.
- **Session-token linking.** Each person and their bag share a session token, so an alert can be traced to the traveller who triggered it.
- **Alerts dashboard.** Shows operators flagged sessions and the evidence behind them.

<div class="callout callout-todo"><strong>To add:</strong> details of the thermal model, its dataset and the fusion rules, plus any thermal-specific results from the paper. No thermal metrics are reported here yet.</div>

## Testing and limitations

- The reported metrics come from the X-ray evaluation set. They are not field results from a real checkpoint.
- The 3 m tunnel and 2.1–2.5 s decision window are **design targets** of the concept.
- Thermal imaging depends on clothing, ambient temperature and distance, which limits what it can reveal.
- A real deployment would need operator studies, privacy safeguards and regulatory approval.

## My contribution

- Co-developed the walking-pace screening concept.
- Worked on fine-tuning and evaluating YOLOv8n on STCray, and on the ONNX export.
- Designed the fusion engine, alerts dashboard and session-token linking with the team.
- Co-authored the conference paper.

## Publication

**Multi-Modal Concealed Weapon Detection Using YOLOv8 on X-Ray and Thermal Imagery.** M. Sharma, M. Malviya, S. Kamble, G. Atram, S. N. Mishra. Presented at the *2nd International Symposium on Innovations in Computer Vision and Applications (ISICVA 2026)*, 13–14 October 2026. **In the publication process.**
