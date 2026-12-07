# EvoDrive: Self-Evolving Skill Harness for Autonomous Driving VLAs

<p align="center">
  <a href="https://jingzhengli.github.io/EvoDrive/"><strong>🌐 Project Page & Failure → Success Closed-Loop Demos</strong></a>
</p>

<p align="center">
  <img src="assets/images/figure1.png" alt="EvoDrive Paradigm Overview" width="100%" />
</p>

## Overview

**EvoDrive** is a self-evolving, VLA-agnostic skill harness that improves closed-loop autonomous driving safety **without retraining a single weight of the underlying driving VLA**.

Instead of costly model-specific fine-tuning or static hand-crafted rules, EvoDrive wraps frozen driving VLAs (e.g., **SimLingo**, **SafeDriveVLA**) through three connected stages:
1. **Offline Skill Learning**: An offline multimodal Teacher (`Qwen3.6-27B`) inspects failure–expert pairs to synthesize verified 4-field open-vocabulary JSON driving skills (`when`, `what`, `until`, `safety`) or calibrated `ABSTAIN` labels, training a causal online Skill Policy (`Qwen3.5-4B` with language-only LoRA).
2. **Online Harness-Guided Driving**: A zero-ground-truth perception-based trajectory verifier monitors nominal VLA plans and triggers structured skill guidance only when risk is detected, transferring across distinct VLAs via lightweight adapters (with physically verified motion primitives as fallback when text hits braking/reverse limits).
3. **Continual Self-Evolution**: Matched counterfactual replay, strict outcome verification, and automated Teacher review incrementally improve the Skill Policy from closed-loop experience while keeping all driving VLAs frozen.

<p align="center">
  <img src="assets/images/figure2.png" alt="EvoDrive Three-Stage Framework" width="100%" />
</p>

## Highlights on Bench2Drive

Transferring our SimLingo-trained Skill Policy zero-shot onto **frozen SafeDriveVLA** improves all four official Bench2Drive metrics while keeping normal driving untouched:

| Method | Paradigm | DS &uarr; | SR (%) &uarr; | Efficiency &uarr; | Comfortness &uarr; |
| :--- | :--- | :---: | :---: | :---: | :---: |
| SimLingo | VLA | 85.07 | 67.27 | 259.23 | 33.67 |
| SafeDriveVLA | VLA | 88.16 | 68.64 | 264.51 | 30.14 |
| SparseDriveV2 | E2E | 89.15 | 70.00 | 199.84 | 18.32 |
| **SafeDriveVLA + EvoDrive (Ours)** | **Frozen VLA + Skill Harness** | **90.45 (+2.29)** | **73.74 (+5.10)** | **265.62 (+1.11)** | **32.17 (+2.03)** |

- **100.0% Collision-Route Recall**: Flags 33 / 33 collision routes and 96.2% (50 / 52) of safety-infraction routes with **0% dynamic-actor simulator ground truth**.
- **0.59% Skill Policy Query Rate**: Only 759 VLM queries across 127,927 ticks (**+8.9%** amortized wall-time overhead).
- **Real Failure &rarr; Success Recovery**: Turns colliding routes (`DS = 60.0`, 1 collision) into collision-free `DS = 100.0 (+40.0)` successes across both SafeDriveVLA and SimLingo.

<p align="center">
  <img src="assets/images/figure4_qualitative.png" alt="Qualitative Failure to Success Comparison" width="100%" />
</p>

## Interactive Demos & Full Project Page

Watch all 4 side-by-side **Failure (60.0 DS) &rarr; EvoDrive Success (100.0 DS)** closed-loop CARLA comparison videos, interactive charts, and bilingual (EN/中文) walkthroughs:

👉 **https://jingzhengli.github.io/EvoDrive/**

## Contact

- **Author**: Jingzheng Li
- **Email**: maxlijingzheng@163.com
- **GitHub**: https://github.com/jingzhengli
