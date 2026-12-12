// Verified 94% risk threshold, waveform & live session savings log — Nikhil Pawar
import { SCENARIOS } from './scenarios.js';

export function initLiveConsole(container, { onCallResolved }) {
  let activeKey = 'trick1';
  let isPlaying = false;
  let elapsed = 0;
  let timer = null;
  let audioOn = true;
  let spokenSecs = new Set();
  const incidentLog = [];

  function stopPlayback() {
    isPlaying = false;
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speak(line) {
    if (!audioOn || !('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(line.text);
    u.rate = line.speaker === 'CALLER' ? 1.05 : 1.0;
    u.pitch = line.speaker === 'CALLER' ? 0.92 : 1.05;
    window.speechSynthesis.speak(u);
  }

  function render() {
    const s = SCENARIOS[activeKey];
    const barHeights = [28, 45, 72, 38, 86, 60, 42, 92, 54, 78, 34, 66, 88, 48, 70, 38, 82, 56, 44, 76, 62, 36, 52, 30];

    container.innerHTML = `
      <div class="flex flex-col gap-5">
        <div>
          <span class="font-mono text-[11px] uppercase tracking-wider text-gold-ink">LIVE AGENT CONSOLE</span>
          <h1 class="font-display text-[26px] md:text-[32px] font-bold text-light-on-surface leading-tight mt-0.5">
            Watch NeuroCall Catch a Fake Call Mid-Conversation
          </h1>
          <p class="font-body text-[14px] text-light-on-surface-muted mt-1">
            Even when the caller passes DOB, Passport, and Card digits, NeuroCall warns the agent before money leaves.
          </p>
        </div>

        <!-- 4 Scenario Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3" role="tablist">
          ${Object.values(SCENARIOS).map((item) => {
            const active = item.id === activeKey;
            const colorCls = item.isThreat ? 'text-signal-crimson' : 'text-emerald-verify';
            return `
              <button type="button" data-scen="${item.id}" class="text-left bg-light-surface ${active ? 'border-2 border-cobalt-accent shadow-sm' : 'border border-border-crisp hover:border-midnight-navy'} rounded-md p-3.5 flex flex-col justify-between gap-1.5 transition-colors cursor-pointer">
                <div class="flex items-center justify-between gap-1 w-full">
                  <span class="font-mono text-[11px] ${colorCls} uppercase font-bold">${item.tag}</span>
                  <span class="material-symbols-outlined text-[18px] ${colorCls}" aria-hidden="true">${item.icon}</span>
                </div>
                <span class="font-headline font-bold text-[15px] text-light-on-surface">${item.title}</span>
                <span class="font-mono text-[13px] text-light-on-surface-muted tabular-nums">${item.amount}</span>
              </button>
            `;
          }).join('')}
        </div>

        <!-- CRM Desk Card -->
        <div class="bg-light-surface border border-border-crisp rounded-md overflow-hidden shadow-sm">
          <div class="bg-light-surface-slate border-b border-border-crisp px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <span class="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-midnight-navy text-on-midnight-navy font-mono text-[14px] font-bold">${s.avatar}</span>
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h2 class="font-headline font-bold text-[16px] text-light-on-surface">${s.name}</h2>
                  <span class="font-mono text-[11px] px-2 py-0.5 rounded-xs bg-light-surface border border-border-crisp text-light-on-surface-muted">${s.corridor}</span>
                </div>
                <p class="font-body text-[13px] text-light-on-surface-muted">${s.request}</p>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <div class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xs bg-light-surface border border-border-crisp">
                <span class="material-symbols-outlined text-[16px] text-signal-crimson" aria-hidden="true">timer</span>
                <span id="crm-timer" class="font-mono text-[13px] font-bold text-light-on-surface tabular-nums">00:00</span>
              </div>
              <button type="button" id="crm-play-btn" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-midnight-navy text-on-midnight-navy font-label text-[13px] font-bold hover:bg-navy-elevated cursor-pointer">
                <span class="material-symbols-outlined text-[18px]" id="crm-play-icon" aria-hidden="true">play_arrow</span>
                <span id="crm-play-label">Simulate Call</span>
              </button>
              <button type="button" id="crm-voice-btn" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm border border-border-crisp bg-light-surface text-light-on-surface font-mono text-[11px] hover:bg-light-surface-slate cursor-pointer">
                ${audioOn ? '🔊 Voice On' : '🔇 Muted'}
              </button>
            </div>
          </div>

          <div class="px-4 py-2 border-b border-border-crisp bg-light-surface flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-[11px] uppercase text-light-on-surface-muted">LEGACY CHECKS:</span>
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 rounded-xs bg-emerald-tint text-on-emerald-tint font-mono text-[11px]">DOB ✓</span>
              <span class="px-2 py-0.5 rounded-xs bg-emerald-tint text-on-emerald-tint font-mono text-[11px]">Passport ✓</span>
              <span class="px-2 py-0.5 rounded-xs bg-emerald-tint text-on-emerald-tint font-mono text-[11px]">Card Last 4 ✓</span>
              <span class="px-2 py-0.5 rounded-xs bg-amber-tint text-on-amber-tint font-mono text-[11px]">SIM OTP Unreachable ⚠</span>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border-crisp">
            <div class="lg:col-span-5 p-4 flex flex-col gap-4">
              <div class="bg-midnight-navy rounded-sm p-3.5 border border-navy-border flex flex-col gap-2">
                <div class="flex items-center justify-between">
                  <span class="font-mono text-[10px] text-on-navy-muted uppercase">LIVE CALL AUDIO</span>
                  <span id="wave-status" class="font-mono text-[10px] text-on-midnight-navy">READY</span>
                </div>
                <div id="waveform-bars" class="h-16 flex items-center justify-between gap-1 px-1" aria-hidden="true">
                  ${barHeights.map((h, i) => `<div class="w-1.5 rounded-full bg-on-navy-muted/60 transition-all" style="height:${h}%;animation-delay:${i * 45}ms"></div>`).join('')}
                </div>
              </div>

              <div class="flex flex-col gap-2">
                <div class="flex items-baseline justify-between">
                  <span class="font-mono text-[11px] uppercase text-light-on-surface-muted">NEUROCALL FAKE-VOICE RISK</span>
                  <span id="risk-score-text" class="font-mono text-[22px] font-bold text-light-on-surface tabular-nums">0%</span>
                </div>
                <div class="w-full h-3 bg-light-surface-slate rounded-full overflow-hidden border border-border-crisp">
                  <div id="risk-meter-fill" class="h-full bg-emerald-verify transition-all" style="width: 0%;"></div>
                </div>
                <div id="risk-alert-box" class="p-3 rounded-sm bg-light-surface-slate border border-border-crisp flex items-start gap-2.5">
                  <span class="material-symbols-outlined text-[18px] text-light-on-surface-muted shrink-0" id="risk-alert-icon" aria-hidden="true">graphic_eq</span>
                  <div>
                    <p id="risk-alert-title" class="font-label text-[13px] font-bold text-light-on-surface">Press Simulate Call to start</p>
                    <p id="risk-alert-desc" class="font-body text-[12px] text-light-on-surface-muted">NeuroCall listens silently mid-call and warns the agent before money moves.</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="lg:col-span-7 p-4 flex flex-col justify-between gap-4">
              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <span class="font-mono text-[11px] uppercase text-light-on-surface-muted">LIVE TRANSCRIPT</span>
                  <span class="font-mono text-[11px] text-light-on-surface-muted">NEUROCALL · ZERO STORAGE</span>
                </div>
                <div id="crm-transcript" class="bg-light-surface-slate border border-border-crisp rounded-sm p-3 flex flex-col gap-2 min-h-[160px] max-h-[210px] overflow-y-auto">
                  <p class="font-body text-[13px] text-light-on-surface-muted text-center my-auto">Click <strong>Simulate Call</strong> to watch NeuroCall score each second of speech live.</p>
                </div>
              </div>

              <div class="flex flex-col gap-2">
                <span class="font-mono text-[11px] uppercase text-light-on-surface-muted">CHOOSE AGENT ACTION (NEVER AUTO-BLOCKS):</span>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button type="button" data-decision="stepup" class="px-3 py-2.5 rounded-sm bg-midnight-navy text-on-midnight-navy font-label text-[13px] font-bold hover:bg-navy-elevated text-left flex items-center justify-between cursor-pointer">
                    <span>Ask for Video Check (Save Money)</span>
                    <span class="material-symbols-outlined text-[18px]" aria-hidden="true">videocam</span>
                  </button>
                  <button type="button" data-decision="callback" class="px-3 py-2.5 rounded-sm bg-light-surface border border-border-crisp text-light-on-surface font-label text-[13px] font-semibold hover:bg-light-surface-slate text-left flex items-center justify-between cursor-pointer">
                    <span>Call Back Trusted Number</span>
                    <span class="material-symbols-outlined text-[18px]" aria-hidden="true">phone_callback</span>
                  </button>
                  <button type="button" data-decision="escalate" class="px-3 py-2.5 rounded-sm bg-light-surface border border-border-crisp text-light-on-surface font-label text-[13px] font-semibold hover:bg-light-surface-slate text-left flex items-center justify-between cursor-pointer">
                    <span>Send to Fraud Team</span>
                    <span class="material-symbols-outlined text-[18px]" aria-hidden="true">security</span>
                  </button>
                  <button type="button" data-decision="approve" class="px-3 py-2.5 rounded-sm bg-light-surface border border-border-crisp text-light-on-surface font-label text-[13px] font-semibold hover:bg-light-surface-slate text-left flex items-center justify-between cursor-pointer">
                    <span>Approve Without Check</span>
                    <span class="material-symbols-outlined text-[18px]" aria-hidden="true">check_circle</span>
                  </button>
                </div>
                <div id="decision-feedback" hidden class="p-3 rounded-sm border font-body text-[13px]"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Live Incident Ledger -->
        <div class="bg-light-surface border border-border-crisp rounded-md p-4 shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-headline font-bold text-[15px] text-light-on-surface">Session Audit Log (Money Protected in This Demo)</h3>
            <span class="font-mono text-[11px] text-light-on-surface-muted">${incidentLog.length} actions logged</span>
          </div>
          <div id="incident-log-body" class="flex flex-col gap-1.5">
            ${incidentLog.length === 0
              ? '<p class="font-body text-[13px] text-light-on-surface-muted">Take an agent action above to record money saved or lost in this live session.</p>'
              : incidentLog.map((item) => `
                <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xs ${item.ok ? 'bg-emerald-tint text-on-emerald-tint' : 'bg-crimson-tint text-on-crimson-tint'} font-body text-[13px]">
                  <span><strong>${item.caller}</strong> (${item.tag}) → ${item.actionLabel}</span>
                  <span class="font-mono font-bold">${item.amountText}</span>
                </div>
              `).join('')
            }
          </div>
        </div>
      </div>
    `;

    bindEvents();
  }

  function updateStream(sec) {
    const s = SCENARIOS[activeKey];
    const timerEl = container.querySelector('#crm-timer');
    if (timerEl) timerEl.textContent = `00:${String(sec).padStart(2, '0')}`;

    const visible = s.transcript.filter((l) => l.sec <= sec);
    let score = 12;
    if (visible.length > 0) {
      score = visible[visible.length - 1].score;
      visible.forEach((l) => {
        if (!spokenSecs.has(l.sec)) {
          spokenSecs.add(l.sec);
          speak(l);
        }
      });

      const box = container.querySelector('#crm-transcript');
      box.innerHTML = visible.map((line) => `
        <div class="flex flex-col gap-0.5 p-2 rounded-xs ${line.flag ? 'bg-crimson-tint border border-signal-crimson/20' : 'bg-light-surface border border-border-crisp'}">
          <div class="flex items-center justify-between">
            <span class="font-mono text-[11px] ${line.flag ? 'text-on-crimson-tint font-bold' : 'text-midnight-navy'}">${line.speaker}</span>
            <span class="font-mono text-[11px] text-light-on-surface-muted tabular-nums">00:${String(line.sec).padStart(2, '0')}</span>
          </div>
          <p class="font-body text-[13px] ${line.flag ? 'text-on-crimson-tint font-semibold' : 'text-light-on-surface'}">${line.text}</p>
        </div>
      `).join('');
      box.scrollTop = box.scrollHeight;
    }

    const maxSec = s.transcript[s.transcript.length - 1].sec + 1;
    const isFinal = sec >= maxSec;
    if (isFinal) score = s.riskScore;

    const scoreText = container.querySelector('#risk-score-text');
    const meterFill = container.querySelector('#risk-meter-fill');
    const alertBox = container.querySelector('#risk-alert-box');
    const alertIcon = container.querySelector('#risk-alert-icon');
    const alertTitle = container.querySelector('#risk-alert-title');
    const alertDesc = container.querySelector('#risk-alert-desc');

    scoreText.textContent = `${score}%`;
    meterFill.style.width = `${score}%`;

    const highRisk = score >= 75;
    if (highRisk) {
      scoreText.className = 'font-mono text-[22px] font-bold text-signal-crimson tabular-nums';
      meterFill.className = 'h-full bg-signal-crimson transition-all';
      alertBox.className = 'p-3 rounded-sm bg-crimson-tint border border-signal-crimson/20 flex items-start gap-2.5';
      alertIcon.className = 'material-symbols-outlined text-[18px] text-signal-crimson shrink-0';
      alertIcon.textContent = 'gpp_maybe';
      alertTitle.className = 'font-label text-[13px] font-bold text-on-crimson-tint';
      alertDesc.className = 'font-body text-[12px] text-on-crimson-tint';
      alertTitle.textContent = isFinal ? s.alertTitle : 'Warning: AI Voice Signs Rising';
      alertDesc.textContent = isFinal ? s.alertDesc : 'Voice looks synthetic—prepare a quick Video Check before unlocking funds.';
    } else if (isFinal && !s.isThreat) {
      scoreText.className = 'font-mono text-[22px] font-bold text-emerald-verify tabular-nums';
      meterFill.className = 'h-full bg-emerald-verify transition-all';
      alertBox.className = 'p-3 rounded-sm bg-emerald-tint border border-emerald-verify/20 flex items-start gap-2.5';
      alertIcon.className = 'material-symbols-outlined text-[18px] text-emerald-verify shrink-0';
      alertIcon.textContent = 'verified_user';
      alertTitle.className = 'font-label text-[13px] font-bold text-on-emerald-tint';
      alertDesc.className = 'font-body text-[12px] text-on-emerald-tint';
      alertTitle.textContent = s.alertTitle;
      alertDesc.textContent = s.alertDesc;
    } else {
      scoreText.className = 'font-mono text-[22px] font-bold text-emerald-verify tabular-nums';
      meterFill.className = 'h-full bg-emerald-verify transition-all';
      alertTitle.textContent = 'Checking live call voice...';
      alertDesc.textContent = 'Static details matched; monitoring voice authenticity.';
    }

    if (sec >= maxSec + 1) {
      stopPlayback();
      container.querySelector('#crm-play-icon').textContent = 'replay';
      container.querySelector('#crm-play-label').textContent = 'Replay Call';
      container.querySelector('#wave-status').textContent = s.isThreat ? 'ALERT FLAGGED' : 'HUMAN VERIFIED';
      container.querySelectorAll('#waveform-bars > div').forEach((b) => b.classList.remove('wave-bar-active'));
    }
  }

  function startPlayback() {
    stopPlayback();
    isPlaying = true;
    elapsed = 1;
    spokenSecs.clear();
    container.querySelector('#decision-feedback').setAttribute('hidden', '');
    container.querySelector('#crm-play-icon').textContent = 'pause';
    container.querySelector('#crm-play-label').textContent = 'Pause Call';
    container.querySelector('#wave-status').textContent = 'ANALYZING LIVE';

    const s = SCENARIOS[activeKey];
    container.querySelectorAll('#waveform-bars > div').forEach((b) => {
      b.classList.add('wave-bar-active');
      b.classList.remove('bg-on-navy-muted/60');
      b.classList.add(s.isThreat ? 'bg-signal-crimson' : 'bg-emerald-verify');
    });

    updateStream(1);
    timer = setInterval(() => {
      elapsed += 1;
      updateStream(elapsed);
    }, 1000);
  }

  function bindEvents() {
    container.querySelectorAll('[data-scen]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopPlayback();
        activeKey = btn.dataset.scen;
        elapsed = 0;
        spokenSecs.clear();
        render();
      });
    });

    container.querySelector('#crm-play-btn').addEventListener('click', () => {
      if (isPlaying) {
        stopPlayback();
        container.querySelector('#crm-play-icon').textContent = 'play_arrow';
        container.querySelector('#crm-play-label').textContent = 'Resume Call';
        container.querySelector('#wave-status').textContent = 'PAUSED';
        container.querySelectorAll('#waveform-bars > div').forEach((b) => b.classList.remove('wave-bar-active'));
      } else {
        startPlayback();
      }
    });

    container.querySelector('#crm-voice-btn').addEventListener('click', (e) => {
      audioOn = !audioOn;
      if (!audioOn && 'speechSynthesis' in window) window.speechSynthesis.cancel();
      e.currentTarget.textContent = audioOn ? '🔊 Voice On' : '🔇 Muted';
    });

    container.querySelectorAll('[data-decision]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = SCENARIOS[activeKey];
        const key = btn.dataset.decision;
        const fb = s.feedback[key];
        const actionText = btn.querySelector('span').textContent;

        incidentLog.unshift({
          caller: s.name,
          tag: s.tag,
          actionLabel: actionText,
          ok: fb.ok,
          amountText: fb.saved > 0 ? `+₹${fb.saved.toLocaleString('en-IN')} Saved` : s.isThreat ? `-₹${s.amountNum.toLocaleString('en-IN')} Lost` : 'Real Traveler'
        });

        onCallResolved(s.id, fb.saved);

        const logEl = container.querySelector('#incident-log-body');
        logEl.innerHTML = incidentLog.map((item) => `
          <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xs ${item.ok ? 'bg-emerald-tint text-on-emerald-tint' : 'bg-crimson-tint text-on-crimson-tint'} font-body text-[13px]">
            <span><strong>${item.caller}</strong> (${item.tag}) → ${item.actionLabel}</span>
            <span class="font-mono font-bold">${item.amountText}</span>
          </div>
        `).join('');

        const box = container.querySelector('#decision-feedback');
        box.removeAttribute('hidden');
        box.className = fb.ok
          ? 'p-3 rounded-sm border bg-emerald-tint border-emerald-verify/20 text-on-emerald-tint font-body text-[13px]'
          : 'p-3 rounded-sm border bg-crimson-tint border-signal-crimson/20 text-on-crimson-tint font-body text-[13px]';
        box.textContent = fb.msg;
      });
    });
  }

  render();
  return { startPlayback };
}
