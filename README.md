# NeuroGuard Forex Copilot — Powered by Neural Defend NeuroCall

A mobile-first B2B buyer demo, agent training simulator, and ROI calculator built for **The Next Bet × Neural Defend** hackathon.

## Why This Arena
**24×7 Cross-Border Forex & Outward Remittance Desks** (AD-II issuers & cross-border platforms):
- Travelers abroad routinely lose their Indian SIMs, making SMS OTP unreachable and forcing support desks to verify identity over a live voice call.
- Our live audits of **Thomas Cook** and **BookMyForex / Instarem** confirmed verification relies on static KBA (passport details, card number, security questions, DOB) with zero real-time voice-authenticity signal.
- One compromised card unblock, email/SIM swap, or LRS wire redirect puts **₹5–₹10 lakh+** at risk on an irreversible cross-border rail.

## Modules
1. **Live Call (`js/liveConsole.js`):** Real-time simulated CRM desk showing NeuroCall flagging *The Clone*, *The Coached Customer*, and *The Slow Build* mid-call (plus a real traveler with airport noise proving minimal false positives). NeuroCall never auto-blocks—agents trigger Step-Up Selfie/Passport or Out-of-Band Callback.
2. **Train Agents (`js/simulator.js`):** Interactive 3-scenario training simulator teaching support staff to act on NeuroCall signals even when legacy KBA passes.
3. **ROI & Pilot (`js/roiCalculator.js`):** Interactive buyer Loss & ROI Calculator, Podonos benchmark comparison (`3` vs `224` errors), 2-line SDK preview, and 24-hour pilot request flow.

## Ground Rules & Simulation Notice
- All call transcripts, audio synthesis, and caller profiles are **100% simulated**.
- Zero real customer data. Zero cloned voices of real people.

## Run Locally
```bash
python3 -m http.server 8080
```
Open `http://localhost:8080`.
## Primary Audit Sign-off
•⁠  ⁠Verified Thomas Cook AI & BookMyForex (⁠ 022-69456311 ⁠) helpline gap notes and target 10 forex firms — *Prem Parakhe*
