# EvoDrive: Self-Evolving Skill Harness for Autonomous Driving VLAs

<p align="center">
  <a href="https://jingzhengli.github.io/EvoDrive/"><strong>🌐 Project Page & Interactive Demos</strong></a>
</p>

<p align="center">
  <img src="assets/images/figure1.png" alt="EvoDrive Paradigm Overview" width="100%" />
</p>

## Overview

**EvoDrive** is a self-evolving, VLA-agnostic skill harness that improves closed-loop autonomous driving safety **without retraining a single weight of the underlying driving VLA**.

Instead of costly model-specific fine-tuning or rigid static rules, EvoDrive wraps frozen driving VLAs with three connected stages:
1. **Offline Skill Learning**: Learns reusable, structured natural-language driving skills from historical failure–correction experiences.
2. **Online Guided Driving**: Monitors risk at runtime and intervenes with structured guidance only when needed, transferring across distinct VLA families via lightweight adapters.
3. **Continual Self-Evolution**: Improves the skill policy over time from verified closed-loop driving experience while keeping base driving VLAs completely frozen.

<p align="center">
  <img src="assets/images/figure2.png" alt="EvoDrive Framework" width="100%" />
</p>

## Bench2Drive Highlights

| Method | Paradigm | DS &uarr; | SR (%) &uarr; | Efficiency &uarr; | Comfortness &uarr; |
| :--- | :--- | :---: | :---: | :---: | :---: |
| SimLingo | VLA | 85.07 | 67.27 | 259.23 | 33.67 |
| SafeDriveVLA | VLA | 88.16 | 68.64 | 264.51 | 30.14 |
| SparseDriveV2 | E2E | 89.15 | 70.00 | — | — |
| **SafeDriveVLA + EvoDrive (Ours)** | **Frozen VLA + Skill Harness** | **90.45 (+2.29)** | **73.74 (+5.10)** | **265.62 (+1.11)** | **32.17 (+2.03)** |

## Project Page & Closed-Loop Demos

Visit the public project page for side-by-side CARLA closed-loop comparison videos, interactive charts, and bilingual (EN/中文) overview:

👉 **https://jingzhengli.github.io/EvoDrive/**

## Contact

- **Author**: Jingzheng Li
- **Email**: maxlijingzheng@163.com
- **GitHub**: https://github.com/jingzhengli
