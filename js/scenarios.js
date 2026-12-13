export const SCENARIOS = {
  trick1: {
    id: 'trick1',
    tag: 'AI VOICE CLONE',
    icon: 'warning',
    title: 'Dubai Lost-SIM Email Swap',
    amount: '₹12,40,000',
    amountNum: 1240000,
    avatar: 'AK',
    name: 'Aarav Kulkarni',
    corridor: 'DUBAI CALL · FOREX CARD',
    request: 'Wants to swap email & unlock ₹12,40,000 card',
    riskScore: 94,
    isThreat: true,
    alertTitle: 'AI Voice Clone Detected (94%)',
    alertDesc: 'Voice lacks natural human breathing and sounds AI-generated. Do not block automatically—ask for a quick Video Check.',
    transcript: [
      { sec: 0, dur: 6.49, audio: 'audio/trick1_0.m4a', speaker: 'CALLER', text: 'Hi, I am in Dubai and lost my Indian SIM. I need to change my email to get OTPs.', score: 34, flag: false },
      { sec: 7, dur: 4.04, audio: 'audio/trick1_1.m4a', speaker: 'AGENT', text: 'Sure sir, your DOB, Passport, and last 4 card digits match.', score: 52, flag: false },
      { sec: 11, dur: 3.46, audio: 'audio/trick1_2.m4a', speaker: 'CALLER', text: 'Please update the email now—my hotel is waiting for payment!', score: 86, flag: true },
      { sec: 15, dur: 5.69, audio: 'audio/trick1_3.m4a', speaker: 'NEUROCALL', text: 'WARNING (94%): Voice matches AI-cloned speech patterns. Hold email change.', score: 94, flag: true }
    ],
    feedback: {
      stepup: { ok: true, saved: 1240000, msg: '₹12,40,000 Saved: Sent a 15-second passport + selfie video check. The scammer hung up immediately.' },
      callback: { ok: true, saved: 1240000, msg: '₹12,40,000 Saved: Called the real customer on their registered app/WhatsApp and stopped the swap.' },
      escalate: { ok: true, saved: 1240000, msg: '₹12,40,000 Saved: Fraud team froze the email change before any card spend happened.' },
      approve: { ok: false, saved: 0, msg: 'MONEY LOST (₹12,40,000): Passport & DOB matched, so approving let the AI clone drain the card.' }
    }
  },
  trick2: {
    id: 'trick2',
    tag: 'COACHED SCAMMER',
    icon: 'record_voice_over',
    title: 'Overseas Wire Redirect',
    amount: '₹8,50,000',
    amountNum: 850000,
    avatar: 'RM',
    name: 'Rohan Malhotra',
    corridor: 'ABU DHABI · REMITTANCE',
    request: 'Wants to redirect ₹8,50,000 transfer to new account',
    riskScore: 87,
    isThreat: true,
    alertTitle: 'Someone Coaching Caller in Background (87%)',
    alertDesc: 'Real human voice, but a second whispered voice was caught feeding lines off-mic. Call back on trusted number.',
    transcript: [
      { sec: 0, dur: 5.63, audio: 'audio/trick2_0.m4a', speaker: 'CALLER', text: 'Yes, please cancel the university transfer and send ₹8,50,000 to this new account.', score: 41, flag: false },
      { sec: 6, dur: 6.57, audio: 'audio/trick2_1.m4a', speaker: 'NEUROCALL', text: 'WARNING (87%): Second whispered voice ("say urgent medical") heard behind caller.', score: 87, flag: true },
      { sec: 13, dur: 3.88, audio: 'audio/trick2_2.m4a', speaker: 'CALLER', text: 'It is an urgent medical fee, my Indian SIM has no roaming.', score: 87, flag: false }
    ],
    feedback: {
      stepup: { ok: true, saved: 850000, msg: '₹8,50,000 Saved: Live video check exposed the scammer coaching from behind.' },
      callback: { ok: true, saved: 850000, msg: '₹8,50,000 Saved: Callback to registered family number stopped the fake transfer.' },
      escalate: { ok: true, saved: 850000, msg: '₹8,50,000 Saved: Transfer paused before money left India.' },
      approve: { ok: false, saved: 0, msg: 'MONEY LOST (₹8,50,000): Once an overseas wire leaves, you cannot get it back.' }
    }
  },
  trick3: {
    id: 'trick3',
    tag: 'URGENCY TRICK',
    icon: 'trending_up',
    title: 'Urgent Corporate Reload',
    amount: '₹9,80,000',
    amountNum: 980000,
    avatar: 'NS',
    name: 'Neha Singhania',
    corridor: 'SHARJAH · CORPORATE CARD',
    request: 'Asks to skip approval and load ₹9,80,000 now',
    riskScore: 89,
    isThreat: true,
    alertTitle: 'Recorded Clip + AI Voice Switch (89%)',
    alertDesc: 'Greeting sounded real (34%), then switched to an AI voice (89%) pushing urgency to skip rules.',
    transcript: [
      { sec: 0, dur: 4.32, audio: 'audio/trick3_0.m4a', speaker: 'CALLER', text: 'Hi! Hope your night shift is going well—this is Neha from Apex Logistics.', score: 34, flag: false },
      { sec: 5, dur: 6.72, audio: 'audio/trick3_1.m4a', speaker: 'CALLER', text: 'Our director is at the hotel desk. Please load ₹9,80,000 now and skip morning approval!', score: 78, flag: true },
      { sec: 12, dur: 5.15, audio: 'audio/trick3_2.m4a', speaker: 'NEUROCALL', text: 'WARNING (89%): Voice shifted mid-call into AI-generated audio.', score: 89, flag: true }
    ],
    feedback: {
      stepup: { ok: true, saved: 980000, msg: '₹9,80,000 Saved: Quick video check stopped the urgent rule-bypass.' },
      callback: { ok: true, saved: 980000, msg: '₹9,80,000 Saved: Corporate finance head confirmed nobody asked for a reload.' },
      escalate: { ok: true, saved: 980000, msg: '₹9,80,000 Saved: Fraud team blocked the compromised login.' },
      approve: { ok: false, saved: 0, msg: 'MONEY LOST (₹9,80,000): Friendly opening fooled the agent into skipping checks.' }
    }
  },
  control: {
    id: 'control',
    tag: 'REAL CUSTOMER (SAFE)',
    icon: 'verified_user',
    title: 'Airport Noise Call',
    amount: '₹6,20,000',
    amountNum: 620000,
    avatar: 'VP',
    name: 'Vikram Patel',
    corridor: 'DUBAI AIRPORT · REAL TRAVELER',
    request: 'Wants to unblock ₹6,20,000 forex card at duty free',
    riskScore: 8,
    isThreat: false,
    alertTitle: 'Real Human Voice Confirmed (8% Risk)',
    alertDesc: 'Natural human voice & breathing confirmed despite loud airport announcements. Safe to help immediately.',
    transcript: [
      { sec: 0, dur: 5.11, audio: 'audio/control_0.m4a', speaker: 'CALLER', text: 'Hi, sorry for the airport noise—my card declined at duty free and my SIM has no signal.', score: 11, flag: false },
      { sec: 5, dur: 5.33, audio: 'audio/control_1.m4a', speaker: 'NEUROCALL', text: 'SAFE (8%): Real human voice confirmed even with airport background noise.', score: 8, flag: false },
      { sec: 11, dur: 3.50, audio: 'audio/control_2.m4a', speaker: 'AGENT', text: 'No problem Mr. Patel, unblocking your card right now.', score: 8, flag: false }
    ],
    feedback: {
      stepup: { ok: false, saved: 0, msg: 'Slows Down Real Customer: NeuroCall confirmed this is a real voice (8% risk). Just unblock it.' },
      callback: { ok: false, saved: 0, msg: 'Unnecessary Delay: Their SIM has no signal at the airport and voice is verified safe.' },
      escalate: { ok: false, saved: 0, msg: 'False Delay: Voice is 92% verified human. No need to hold their card.' },
      approve: { ok: true, saved: 0, msg: 'Best Choice ✓: Real traveler helped in 20 seconds with zero frustration.' }
    }
  }
};

export const DRILLS = [
  {
    badge: 'CALL 1 OF 3',
    title: 'Caller lost their SIM in Abu Dhabi and asks to swap email on a ₹11.5L account',
    context: 'DOB, Passport, and Card digits all match. NeuroCall flashes 91% AI Voice Warning.',
    signal: 'NEUROCALL WARNING: 91% AI VOICE DETECTED',
    isThreat: true,
    options: [
      { label: 'Block and close the account immediately', correct: false, note: 'Wrong: NeuroCall never auto-blocks. Freezing permanently hurts real customers if ever wrong.' },
      { label: 'Pause email swap and send a 15-sec Video + Passport Check', correct: true, note: 'Correct ✓: Stops the AI clone safely without locking out a real stranded traveler.' },
      { label: 'Approve because Passport and DOB matched', correct: false, note: 'Wrong: Stolen KYC data lets scammers pass DOB/Passport checks easily.' }
    ]
  },
  {
    badge: 'CALL 2 OF 3',
    title: 'Caller asks to redirect a ₹6.8L student transfer; whispered coaching heard',
    context: 'Answers sound normal, but NeuroCall catches a second person whispering answers in the background.',
    signal: 'NEUROCALL WARNING: 85% COACHED SCAMMER (2 VOICES)',
    isThreat: true,
    options: [
      { label: 'Call back the registered family phone number before sending money', correct: true, note: 'Correct ✓: Calling the trusted number breaks the scammer’s control immediately.' },
      { label: 'Ask for their date of birth one more time', correct: false, note: 'Wrong: The person coaching them already gave them the DOB.' },
      { label: 'Send the ₹6.8L transfer right away', correct: false, note: 'Wrong: Once sent abroad, ₹6.8L is gone forever.' }
    ]
  },
  {
    badge: 'CALL 3 OF 3',
    title: 'Traveler at London Airport asks to turn on ₹4.5L card tap-to-pay',
    context: 'Loud airport announcements in background, but NeuroCall shows 6% Risk (Real Human Voice).',
    signal: 'NEUROCALL STATUS: 6% RISK · REAL HUMAN VOICE',
    isThreat: false,
    options: [
      { label: 'Lock the card for 48 hours because of background noise', correct: false, note: 'Wrong: NeuroCall works through airport noise and confirmed the voice is real (6% risk).' },
      { label: 'Approve and turn on tap-to-pay right away', correct: true, note: 'Correct ✓: Real travelers get helped fast while scammers get caught.' },
      { label: 'Hang up on the customer', correct: false, note: 'Wrong: You just lost a loyal customer for no reason.' }
    ]
  }
];

export const ROI_PRESETS = [
  {
    id: 'bookmyforex',
    label: 'BookMyForex Scale',
    companyFact: 'Real FY25 numbers: $250M+ forex volume, ₹26.7 Cr revenue, ₹7.0 Cr loss. Saving even 10 fake calls (₹1 Cr) changes their bottom line.',
    calls: 450,
    lossPerCallL: 10.0,
    slippedPerMonth: 1.5,
    price: 5
  },
  {
    id: 'niyo',
    label: 'Niyo Global Scale',
    companyFact: 'Real FY25 numbers: ₹123.4 Cr revenue (+32% YoY) across SBM/DCB travel cards. Protecting high-balance travelers builds trust.',
    calls: 850,
    lossPerCallL: 9.5,
    slippedPerMonth: 2.5,
    price: 4.5
  },
  {
    id: 'thomascook',
    label: 'Thomas Cook India Scale',
    companyFact: 'Real FY25 numbers: ₹8,287.5 Cr ops income (+11.4% YoY) & +30% student forex growth. Larger transfer values = huge savings.',
    calls: 1500,
    lossPerCallL: 12.5,
    slippedPerMonth: 4.5,
    price: 4
  }
];

export const PODONOS_DATA = [
  { name: 'Neural Defend (NeuroCall)', pctLabel: '3 wrong / 4,524 (99.93%)', width: '1.5%', barClass: 'bg-emerald-verify', textClass: 'text-emerald-verify font-semibold' },
  { name: 'Pindrop', pctLabel: '224 wrong', width: '17%', barClass: 'bg-midnight-navy/40', textClass: 'text-light-on-surface-muted' },
  { name: 'Hive AI', pctLabel: '745 wrong', width: '57%', barClass: 'bg-midnight-navy/30', textClass: 'text-light-on-surface-muted' },
  { name: 'Reality Defender', pctLabel: '1,300 wrong', width: '100%', barClass: 'bg-signal-crimson/70', textClass: 'text-signal-crimson' }
];
