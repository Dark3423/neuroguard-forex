// Verified 3-call agent verification quiz and step-up coaching — Shakti Singh
import { DRILLS } from './scenarios.js';

export function initSimulator(container) {
  let currentDrill = 0;
  let score = 0;
  let answered = false;

  function render() {
    const d = DRILLS[currentDrill];
    answered = false;

    container.innerHTML = `
      <div class="flex flex-col gap-5">
        <div>
          <span class="font-mono text-[11px] uppercase tracking-wider text-gold-ink">FRONTLINE AGENT TRAINING</span>
          <h1 class="font-display text-[26px] md:text-[32px] font-bold text-light-on-surface leading-tight mt-0.5">
            <span class="sec-hl">3-Call Quiz</span> for Your Support Team
          </h1>
          <p class="font-body text-[14px] text-light-on-surface-muted mt-1">
            All 3 callers pass normal password/passport checks. Pick the right action using NeuroCall's live signal.
          </p>
        </div>

        <div class="bg-light-surface border border-border-crisp rounded-md p-5 md:p-6 flex flex-col gap-5 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border-crisp pb-3">
            <div class="flex items-center gap-2">
              <span class="font-mono text-[11px] px-2.5 py-1 rounded-xs bg-midnight-navy text-on-midnight-navy">${d.badge}</span>
              <span class="font-mono text-[11px] px-2.5 py-1 rounded-xs bg-emerald-tint text-on-emerald-tint">STATIC CHECKS: PASSED</span>
            </div>
            <span id="drill-score-counter" class="font-mono text-[12px] font-bold text-light-on-surface-muted tabular-nums">Score: ${score} / ${DRILLS.length}</span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div class="lg:col-span-6 flex flex-col gap-3">
              <h2 class="font-headline text-[20px] font-bold text-light-on-surface">${d.title}</h2>
              <p class="font-body text-[14px] text-light-on-surface-muted">${d.context}</p>
              <div class="p-3 rounded-sm ${d.isThreat ? 'bg-crimson-tint border border-signal-crimson/20 text-on-crimson-tint' : 'bg-emerald-tint border border-emerald-verify/20 text-on-emerald-tint'} font-mono text-[12px] font-bold">
                ${d.signal}
              </div>
            </div>

            <div class="lg:col-span-6 flex flex-col gap-2.5">
              <span class="font-mono text-[11px] uppercase text-light-on-surface-muted">SELECT AGENT ACTION:</span>
              <div class="flex flex-col gap-2">
                ${d.options.map((o, idx) => `
                  <button type="button" data-drill-opt="${idx}" class="w-full text-left px-4 py-3 rounded-sm border border-border-crisp bg-light-surface hover:border-midnight-navy font-body text-[14px] text-light-on-surface transition-colors cursor-pointer">
                    ${o.label}
                  </button>
                `).join('')}
              </div>
              <div id="drill-feedback" hidden class="p-3 rounded-sm border font-body text-[13px] mt-1"></div>
              <div class="flex justify-end pt-1">
                <button type="button" id="drill-next-btn" hidden class="px-4 py-2 rounded-sm bg-midnight-navy text-on-midnight-navy font-label text-[13px] font-bold hover:bg-navy-elevated cursor-pointer">
                  ${currentDrill + 1 < DRILLS.length ? 'Next Call →' : 'Restart Quiz ↻'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const opts = container.querySelectorAll('[data-drill-opt]');
    const fb = container.querySelector('#drill-feedback');
    const nextBtn = container.querySelector('#drill-next-btn');

    opts.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const chosen = d.options[Number(btn.dataset.drillOpt)];
        if (chosen.correct) score += 1;

        container.querySelector('#drill-score-counter').textContent = `Score: ${score} / ${DRILLS.length}`;
        opts.forEach((b) => {
          b.disabled = true;
          const opt = d.options[Number(b.dataset.drillOpt)];
          if (opt.correct) {
            b.className = 'w-full text-left px-4 py-3 rounded-sm border border-emerald-verify bg-emerald-tint text-on-emerald-tint font-body text-[14px] font-bold';
          } else if (b === btn && !chosen.correct) {
            b.className = 'w-full text-left px-4 py-3 rounded-sm border border-signal-crimson bg-crimson-tint text-on-crimson-tint font-body text-[14px]';
          }
        });

        fb.removeAttribute('hidden');
        fb.className = chosen.correct
          ? 'p-3 rounded-sm border bg-emerald-tint border-emerald-verify/20 text-on-emerald-tint font-body text-[13px] mt-1'
          : 'p-3 rounded-sm border bg-crimson-tint border-signal-crimson/20 text-on-crimson-tint font-body text-[13px] mt-1';
        fb.textContent = chosen.note;
        nextBtn.removeAttribute('hidden');
      });
    });

    nextBtn.addEventListener('click', () => {
      currentDrill = (currentDrill + 1) % DRILLS.length;
      if (currentDrill === 0) score = 0;
      render();
      document.dispatchEvent(new CustomEvent('neuroguard:animate-view', { detail: container }));
    });
  }

  render();
}
