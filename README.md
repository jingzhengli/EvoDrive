# EvoHarness Series (`EvoAgent` · `EvoRobot` · `EvoDrive`)
### Sparse Risk-Triggered Skill Policies with Counterfactual Self-Evolution for Frozen Agents & VLAs

<p align="center">
  <a href="https://jingzhengli.github.io/EvoDrive/"><strong>🌐 Unified Project Page & Multi-Domain Interactive Demos (EN / 中文)</strong></a>
</p>

<p align="center">
  <img src="assets/images/unified_architecture.png" alt="Unified Three-Stage Self-Evolving Framework" width="100%" />
</p>

## Unified Research Thesis

A warning can identify a useful time to request guidance. For example, 71.5% of unguided WebShop episodes with a warning failed, compared with 12.5% of episodes without a warning. The monitor flagged 118 of 160 failed episodes.

**EvoHarness** combines a frozen executor and a separate recovery policy in three domains, **general digital agents (`EvoAgent`)**, **robotic manipulation (`EvoRobot`)**, and **autonomous driving (`EvoDrive`)**.

1. **Learn skills offline.** A teacher labels failure–correction pairs and routine examples with recovery skills (`GENERATE`) or abstentions (`ABSTAIN`).
2. **Monitor risk during execution.** Domain-specific monitors use observable signals to trigger the skill policy. The policy can abstain or guide the frozen executor through an adapter.
3. **Update the policy between runs.** Guided and unguided continuations from matched training prefixes reveal recoveries and regressions. Reviewed examples train the skill policy while the executor stays frozen.

---

## Executive Results Across All 3 Domains & 9 Benchmarks

| Domain | Benchmark & Split | Frozen Base Model | Primary Metric | Frozen Base | + EvoHarness (Ours) | Highlight |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| **Autonomous Driving (`EvoDrive`)** | Bench2Drive | `SafeDriveVLA`<br>`SimLingo` | DS / SR (%) | 88.16 / 68.64%<br>85.07 / 67.27%<br>Published, 220 routes | **94.34 / 84.52%** (155/220)<br>**93.90 / 83.77%** (191/220) | Five-ability mean of **80.57% / 78.92%** on scored routes. Coverage differs from published results. |
| **Autonomous Driving (`EvoDrive`)** | Fail2Drive (ID + OOD) | `SafeDriveVLA` (174 matched)<br>`SimLingo` (191/200) | OOD DS / Avg. SR | 74.9 / 70.7%<br>71.7 / 67.2% (published) | **83.5 / 83.9%**<br>**75.4 / 71.7%** | **+13.2 pp matched SR** for SafeDriveVLA (28 wins / 5 losses) |
| **Embodied Robotics (`EvoRobot`)** | LIBERO-Pro (8 suites) | `π0.5` (3 seeds)<br>`OpenVLA-7B-OFT` (zero-shot) | Macro SR (%) | 41.05% (±3.56)<br>9.20% | **46.47% (±1.02)**<br>**14.20%** | **+5.42 pp / +5.00 pp** (π0.5 mean ± SD over seeds, OpenVLA-OFT +54.3% relative) |
| **Embodied Robotics (`EvoRobot`)** | LIBERO-Plus (7-Dim OOD) & Std. ID | `π0.5` (3.35B) | All-7 / Init / ID SR | 50.89% / 25.00% / 85.0% | **58.93% / 68.75% / 85.0%** | **+8.04 pp / +43.75 pp** (ID unchanged, 8.5% fewer OOD steps) |
| **General Agents (`EvoAgent`)** | ALFWorld (Seen 140 / Unseen 134) | `Seed-AlfWorld-3B` | Success Rate (%) | 91.43% / 91.79% | **95.71% / 95.52%** | **-50.0% / -45.5% error reduction** (100% fail recall at 2.8 μs/step) |
| **General Agents (`EvoAgent`)** | Official WebShop (Full N=500) | `GiGPO-7B-RL` | Score / Exact SR | 78.81 / 68.00% | **82.79 / 72.20%** | **+3.98 Score / +4.20 pp SR** (Zero category regressions) |
| **General Agents (`EvoAgent`)** | HotpotQA (ID) & 2Wiki (OOD) | `ZeroSearch-7B-RL` | EM / F1 | 38.67 / 49.31<br>38.33 / 45.32 | **44.67 / 56.57**<br>**42.67 / 49.57** | **+6.00 pp ID / +4.33 pp OOD** (300 questions each) |

### Driving results as of 21 December 2026, 07:10 UTC

| Bench2Drive with EvoDrive | Scored | Clean completions | DS | SR | Collision routes | Five-ability mean |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| SafeDriveVLA, first pass | 133/220 | 118 | 96.31 | 88.72% | 4 (3.01%) | 83.90% |
| SafeDriveVLA, including retries | 155/220 | 131 | 94.34 | 84.52% | 7 (4.52%) | 80.57% |
| SimLingo | 191/220 | 160 | 93.90 | 83.77% | 12 (6.28%) | 78.92% |

- **Coverage.** Extending the SafeDriveVLA timeout from 2,700 to 14,400 seconds on unresolved routes added 22 scored routes and 13 clean completions. Counting unresolved routes as failures gives 59.55% SR for SafeDriveVLA and 72.73% for SimLingo.
- **Matched comparisons.** On 143 Bench2Drive routes scored with both skill policies and the same fallback, Stage 1 and Stage 3 achieved 121 and 122 successes, respectively. On 174 matched Fail2Drive routes (88 ID, 86 OOD), SafeDriveVLA succeeded on 123 routes alone and 146 with EvoDrive.
- **Runtime.** In a separate 198-route Bench2Drive audit, the verifier flagged 186 routes, including all 33 routes with a collision, and queried the skill policy 759 times in 127,927 ticks. A flag anywhere on a route counts toward coverage, regardless of warning lead time.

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
