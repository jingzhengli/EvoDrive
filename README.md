# EvoHarness Series (`EvoAgent` · `EvoRobot` · `EvoDrive`)
### Sparse Risk-Triggered Skill Policies with Counterfactual Self-Evolution for Frozen Agents & VLAs

<p align="center">
  <a href="https://jingzhengli.github.io/EvoDrive/"><strong>🌐 Unified Project Page & Multi-Domain Interactive Demos (EN / 中文)</strong></a>
</p>

<p align="center">
  <img src="assets/images/unified_architecture.png" alt="Unified Three-Stage Self-Evolving Framework" width="100%" />
</p>

## Unified Research Thesis

Strong LLM agents and Vision-Language-Action (VLA) models already execute **78%–99% of routine steps** properly; task failures and safety accidents arise primarily from a **small fraction of rare, critical error states** (repetitive loops, OOD hover stalls, or long-tail traffic hazards).

Instead of costly model-specific weight retraining or unconditional episode-wide static prompts that disturb routine execution, **EvoHarness** introduces a unified three-stage runtime paradigm validated across **General Digital Agents (`EvoAgent`)**, **Embodied Robotic Manipulation (`EvoRobot`)**, and **Autonomous Driving (`EvoDrive`)**:

1. **Stage 1 — Paired Failure–Correction Skill SFT with Calibrated `ABSTAIN`**: Offline Teacher (`Qwen3.6-27B`) annotates causal failure–correction pairs into structured natural-language JSON skills (`GENERATE`) alongside explicit routine/benign-warning abstentions (`ABSTAIN`), keeping base weights $\theta$ **100% frozen**.
2. **Stage 2 — Zero-Privilege Runtime Risk Monitoring & Sparse Guidance**: Domain-grounded monitors screen execution with **zero LLM calls on normal steps** (`2.8–20 μs/step` in text & proprioception; onboard 5Hz 3D trajectory verification in driving) and invoke the lightweight LoRA Skill Policy $G_\phi$ only when risk appears.
3. **Stage 3 — Matched-State Counterfactual Self-Evolution**: Branches **Unguided** vs. **Skill-Guided** rollouts from identical triggered risk states $s_t$ to isolate causal step/episode rescue $\Delta R = R_{\mathrm{guided}} - R_{\mathrm{base}}$, evolving $G_\phi$ continually without forgetting.

---

## Executive Results Across All 3 Domains & 9 Benchmarks

| Domain | Benchmark & Split | Frozen Base Model | Primary Metric | Frozen Base | + EvoHarness (Ours) | Highlight |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| **Autonomous Driving (`EvoDrive`)** | Bench2Drive (Scored Routes) | `SafeDriveVLA` (133/220)<br>`SimLingo` (191/220) | DS / SR (%) | 88.16 / 68.64%<br>85.07 / 67.27% | **96.31 / 88.72%**<br>**93.90 / 83.77%** | **83.90% / 78.92% Multi-Ability Mean** (Surpasses LinkVLA; 0.59% query rate, 100% collision-route recall) |
| **Autonomous Driving (`EvoDrive`)** | Fail2Drive (Zero-Leakage OOD) | `SafeDriveVLA` (174 Matched)<br>`SimLingo` (191/200) | OOD DS / Avg. SR | 74.9 / 70.7%<br>71.7 / 67.2% | **83.5 / 83.9%**<br>**75.4 / 71.7%** | **+13.2 pp matched SR** (+28 wins / 5 losses; zero Fail2Drive exposure) |
| **Embodied Robotics (`EvoRobot`)** | LIBERO-Pro (8-Suite OOD, 3-Seed) | `π0.5` (3.35B)<br>`OpenVLA-7B-OFT` (0-Shot) | Macro SR (%) | 41.05% (±3.55)<br>9.20% | **46.47% (±1.01)**<br>**14.20%** | **+5.42 pp / +54.3% rel.** (3.5× lower var.; **9–20× faster** than cloud coding harnesses) |
| **Embodied Robotics (`EvoRobot`)** | LIBERO-Plus (7-Dim OOD) & Std. ID | `π0.5` (3.35B) | All-7 / Init / ID SR | 50.89% / 25.00% / 85.0% | **58.93% / 68.75% / 85.0%** | **+8.04 pp / +43.75 pp** (100% ID preservation; -8.5% steps) |
| **General Agents (`EvoAgent`)** | ALFWorld (Seen 140 / Unseen 134) | `Seed-AlfWorld-3B` | Success Rate (%) | 91.43% / 91.79% | **95.71% / 95.52%** | **-50.0% / -45.5% error reduction** (100% fail recall at 2.8 μs/step) |
| **General Agents (`EvoAgent`)** | Official WebShop (Full N=500) | `GiGPO-7B-RL` | Score / Exact SR | 78.81 / 68.00% | **82.79 / 72.20%** | **+3.98 Score / +4.20 pp SR** (Zero category regressions) |
| **General Agents (`EvoAgent`)** | HotpotQA (ID) & 2Wiki (OOD) | `ZeroSearch-7B-RL` | EM / F1 | 38.67 / 49.31<br>38.33 / 45.32 | **44.67 / 56.57**<br>**42.67 / 49.57** | **+6.00 pp ID / +4.34 pp OOD** (Up to **+11.0 pp EM** with 7B $G_{\phi_1}$) |

---

## Multi-Domain Failure &rarr; Self-Evolution Success Demos

Visit the interactive project page to explore **8 side-by-side closed-loop videos** (4 CARLA Autonomous Driving + 4 MuJoCo 7-DoF Robotic Manipulation) and **3 General Agent multi-turn trajectory rescues**:

👉 **https://jingzhengli.github.io/EvoDrive/**

<p align="center">
  <img src="assets/images/drive_qualitative.png" alt="Autonomous Driving Failure to Success Rollouts" width="100%" />
</p>

<p align="center">
  <img src="assets/images/robot_qualitative.png" alt="Embodied Manipulation Failure to Success Filmstrip" width="100%" />
</p>

## Contact

- **Author**: Jingzheng Li
- **Email**: maxlijingzheng@163.com
- **GitHub**: https://github.com/jingzhengli
