// Verified FY25 BookMyForex, Niyo & Thomas Cook unit economics presets — Rohit Yadav
import { ROI_PRESETS, PODONOS_DATA } from './scenarios.js';

function formatINR(lakhs) {
  if (lakhs >= 100) {
    return `₹${(lakhs / 100).toFixed(2)} Cr`;
  }
  return `₹${lakhs.toFixed(2)} L`;
}

export function initRoiCalculator(container, { openPilotModal, onPresetChange, goToCalls }) {
  let activePreset = ROI_PRESETS[0].id;
  let state = { ...ROI_PRESETS[0] };

  function compute() {
    const annualCalls = state.calls * 365;
    const annualLossL = state.slippedPerMonth * 12 * state.lossPerCallL;
    const annualCostL = (annualCalls * state.price) / 100000;
    const monthlyCostL = annualCostL / 12;
    const netSavedL = Math.max(0, annualLossL - annualCostL);
    const multiple = annualCostL > 0 ? annualLossL / annualCostL : 0;
    const breakEvenCalls = state.lossPerCallL > 0 ? annualCostL / state.lossPerCallL : 0;
    const monthsCoveredByOneCall = monthlyCostL > 0 ? Math.floor(state.lossPerCallL / monthlyCostL) : 12;

    return {
      annualCalls,
      annualLossL,
      annualCostL,
      monthlyCostL,
      netSavedL,
      multiple,
      breakEvenCalls,
      monthsCoveredByOneCall
    };
  }

  function render() {
    container.innerHTML = `
      <div class="flex flex-col gap-5">
        <!-- App Hero Focal Headline (First thing user eyes lock onto) -->
        <section class="bg-midnight-navy text-on-midnight-navy rounded-lg p-5 sm:p-6 md:p-8 border border-navy-border shadow-md">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div class="max-w-3xl">
              <span class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cobalt-accent bg-navy-elevated border border-navy-border px-2.5 py-1 rounded-xs mb-3">
                <span class="inline-block w-2 h-2 rounded-full bg-signal-crimson"></span>
                <span>NEUROGUARD SAVINGS WORKSPACE · LOSS VS. COST</span>
              </span>
              <h1 class="font-display text-[34px] sm:text-[46px] lg:text-[54px] font-bold text-on-midnight-navy leading-[1.06] tracking-tight">
                Lose <span id="hero-loss-amt" class="text-red-400">₹1.80 Cr</span> to Fake Voice Calls —
                <span class="block mt-1 text-cobalt-accent"><span class="sec-hl">Or Save <span id="hero-save-amt">₹1.72 Cr</span>/Yr.</span></span>
              </h1>
              <p class="font-body text-[15px] md:text-[17px] text-on-navy-muted mt-3 max-w-2xl leading-relaxed">
                Stopping just <strong class="text-on-midnight-navy">1 synthetic SIM-swap call</strong> pays for NeuroCall all year. Pick a desk scale or move the 4 sliders below.
              </p>
            </div>
            <button type="button" id="goto-live-btn" class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-cobalt-accent text-on-cobalt-accent font-label text-[14px] font-bold hover:bg-cobalt-hover cursor-pointer shrink-0">
              <span class="material-symbols-outlined text-[20px]" aria-hidden="true">graphic_eq</span>
              <span>Test Live Call Catch →</span>
            </button>
          </div>
        </section>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <!-- Left: Controls -->
          <div class="lg:col-span-6 bg-light-surface border border-border-crisp rounded-md p-5 flex flex-col gap-4 shadow-sm">
            <div class="flex items-center justify-between">
              <h2 class="font-headline text-[18px] font-bold text-light-on-surface">1. Choose Desk &amp; Numbers</h2>
              <span class="font-mono text-[11px] px-2 py-0.5 rounded-xs bg-emerald-tint text-on-emerald-tint">INTERACTIVE</span>
            </div>

            <div class="flex flex-wrap gap-2">
              ${ROI_PRESETS.map((p) => `
                <button type="button" data-preset="${p.id}" class="px-3 py-1.5 rounded-xs border font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                  p.id === activePreset
                    ? 'bg-midnight-navy text-on-midnight-navy border-midnight-navy'
                    : 'bg-light-surface-slate text-light-on-surface border-border-crisp hover:border-midnight-navy'
                }">${p.label}</button>
              `).join('')}
            </div>

            <div class="bg-light-surface-slate border-l-4 border-cobalt-accent px-3 py-2 rounded-r-xs font-body text-[13px] text-light-on-surface">
              ${state.companyFact}
            </div>

            <div class="flex flex-col gap-3.5">
              <div>
                <div class="flex justify-between font-body text-[13px] mb-1">
                  <label for="roi-calls" class="font-semibold">Risky calls/day (lost SIM, card unblock, wire change)</label>
                  <span id="val-calls" class="font-mono text-midnight-navy font-bold tabular-nums"></span>
                </div>
                <input id="roi-calls" type="range" min="100" max="3000" step="50" value="${state.calls}" class="w-full cursor-pointer" />
              </div>

              <div>
                <div class="flex justify-between font-body text-[13px] mb-1">
                  <label for="roi-loss" class="font-semibold">Money lost from 1 fake call (₹ Lakh)</label>
                  <span id="val-loss" class="font-mono text-midnight-navy font-bold tabular-nums"></span>
                </div>
                <input id="roi-loss" type="range" min="3" max="25" step="0.5" value="${state.lossPerCallL}" class="w-full cursor-pointer" />
              </div>

              <div>
                <div class="flex justify-between font-body text-[13px] mb-1">
                  <label for="roi-slipped" class="font-semibold">Fake calls slipping past agents / month</label>
                  <span id="val-slipped" class="font-mono text-midnight-navy font-bold tabular-nums"></span>
                </div>
                <input id="roi-slipped" type="range" min="0.5" max="10" step="0.5" value="${state.slippedPerMonth}" class="w-full cursor-pointer" />
              </div>

              <div>
                <div class="flex justify-between font-body text-[13px] mb-1">
                  <label for="roi-price" class="font-semibold">NeuroCall target fee / check (₹)*</label>
                  <span id="val-price" class="font-mono text-midnight-navy font-bold tabular-nums"></span>
                </div>
                <input id="roi-price" type="range" min="2" max="12" step="0.5" value="${state.price}" class="w-full cursor-pointer" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <button type="button" id="copy-cfo-btn" class="py-2.5 px-3 rounded-sm border border-midnight-navy bg-light-surface text-midnight-navy font-label text-[13px] font-bold hover:bg-light-surface-slate cursor-pointer">
                Copy CFO Summary
              </button>
              <button type="button" id="roi-pilot-btn" class="py-2.5 px-3 rounded-sm bg-cobalt-accent text-on-cobalt-accent font-label text-[13px] font-bold hover:bg-cobalt-hover cursor-pointer">
                Book 24-Hr Pilot →
              </button>
            </div>
            <div id="copy-cfo-toast" hidden class="font-mono text-[11px] text-emerald-verify bg-emerald-tint px-3 py-1.5 rounded-xs border border-emerald-verify/20">
              Copied 1-year Loss vs. NeuroCall Savings summary to clipboard.
            </div>
          </div>

          <!-- Right: Big Visual Comparison -->
          <div class="lg:col-span-6 flex flex-col gap-4">
            <div class="bg-light-surface border-2 border-midnight-navy rounded-md p-5 flex flex-col gap-4 shadow-sm">
              <div class="flex items-center justify-between">
                <span class="font-mono text-[11px] uppercase text-light-on-surface-muted">2. 1-YEAR MONEY COMPARISON</span>
                <span id="out-ratio-pill" class="font-mono text-[11px] px-2.5 py-0.5 rounded-xs bg-emerald-tint text-on-emerald-tint font-bold"></span>
              </div>

              <div>
                <div class="flex justify-between font-body text-[14px] mb-1">
                  <span class="font-bold text-signal-crimson">Money Lost Without NeuroCall</span>
                  <span id="out-exposure" class="font-mono text-[17px] text-signal-crimson font-bold tabular-nums"></span>
                </div>
                <div class="w-full h-5 bg-light-surface-slate border border-border-crisp rounded-xs overflow-hidden">
                  <div id="bar-loss-fill" class="h-full bg-signal-crimson" style="width: 100%;"></div>
                </div>
              </div>

              <div>
                <div class="flex justify-between font-body text-[14px] mb-1">
                  <span class="font-bold text-midnight-navy">Price of NeuroCall</span>
                  <span id="out-cost" class="font-mono text-[17px] text-midnight-navy font-bold tabular-nums"></span>
                </div>
                <div class="w-full h-5 bg-light-surface-slate border border-border-crisp rounded-xs overflow-hidden">
                  <div id="bar-price-fill" class="h-full bg-cobalt-accent transition-all" style="width: 10%;"></div>
                </div>
              </div>

              <div class="bg-emerald-tint border-2 border-emerald-verify rounded-sm p-4 flex items-center justify-between gap-3">
                <div>
                  <span class="font-mono text-[11px] uppercase text-on-emerald-tint block">NET MONEY YOU SAVE / YEAR</span>
                  <span id="out-breakeven" class="font-body text-[13px] text-on-emerald-tint"></span>
                </div>
                <span id="out-savings" class="font-mono text-[24px] text-emerald-verify font-bold tabular-nums shrink-0"></span>
              </div>

              <div class="bg-midnight-navy text-on-midnight-navy rounded-sm p-4">
                <p id="cfo-headline" class="font-headline text-[17px] font-bold text-on-midnight-navy"></p>
                <p id="cfo-sub" class="font-body text-[13px] text-on-navy-muted mt-1"></p>
              </div>
            </div>

            <div class="bg-light-surface border border-border-crisp rounded-md p-4 shadow-sm">
              <div class="flex items-center justify-between mb-2">
                <span class="font-headline text-[15px] font-bold text-light-on-surface">Podonos Accuracy (#1 of 28)</span>
                <span class="font-mono text-[11px] px-2 py-0.5 rounded-xs bg-emerald-tint text-on-emerald-tint">99.93%</span>
              </div>
              <div class="flex flex-col gap-2">
                ${PODONOS_DATA.map((b) => `
                  <div>
                    <div class="flex justify-between font-body text-[12px] mb-0.5">
                      <span class="${b.textClass}">${b.name}</span>
                      <span class="font-mono ${b.textClass} tabular-nums">${b.pctLabel}</span>
                    </div>
                    <div class="w-full h-2 bg-light-surface-slate rounded-xs overflow-hidden">
                      <div class="h-full ${b.barClass}" style="width: ${b.width};"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <p class="font-mono text-[11px] text-light-on-surface-subtle">
          *Sources: RBI FY25 ($29.56B LRS, $16.96B travel), BookMyForex/Niyo/Thomas Cook FY25 filings, Podonos (99.93%, 3/4,524), Pindrop 2025 (1,300%). Desk call counts &amp; target ₹/check fee are editable estimates.
        </p>
      </div>
    `;

    bindEvents();
    updateOutputs();
  }

  function updateOutputs() {
    const m = compute();
    container.querySelector('#val-calls').textContent = `${state.calls.toLocaleString('en-IN')}/day`;
    container.querySelector('#val-loss').textContent = `₹${state.lossPerCallL.toFixed(1)}L`;
    container.querySelector('#val-slipped').textContent = `${state.slippedPerMonth.toFixed(1)}/mo`;
    container.querySelector('#val-price').textContent = `₹${Number.isInteger(state.price) ? state.price : state.price.toFixed(1)}`;

    container.querySelector('#hero-loss-amt').textContent = formatINR(m.annualLossL);
    container.querySelector('#hero-save-amt').textContent = formatINR(m.netSavedL);
    container.querySelector('#out-exposure').textContent = `${formatINR(m.annualLossL)} / yr`;
    container.querySelector('#out-cost').textContent = `${formatINR(m.annualCostL)} / yr`;
    container.querySelector('#out-savings').textContent = `${formatINR(m.netSavedL)}`;
    container.querySelector('#out-breakeven').textContent = `Stopping ${m.breakEvenCalls.toFixed(1)} fake calls/yr pays 100% of NeuroCall.`;
    container.querySelector('#out-ratio-pill').textContent = `${m.multiple.toFixed(1)}× RETURN`;

    const maxBar = Math.max(m.annualLossL, m.annualCostL, 1);
    container.querySelector('#bar-loss-fill').style.width = `${Math.max(5, (m.annualLossL / maxBar) * 100)}%`;
    container.querySelector('#bar-price-fill').style.width = `${Math.max(4, (m.annualCostL / maxBar) * 100)}%`;

    container.querySelector('#cfo-headline').textContent =
      `1 fake call (₹${state.lossPerCallL.toFixed(1)}L) = ${m.monthsCoveredByOneCall} months of NeuroCall`;
    container.querySelector('#cfo-sub').textContent =
      `Monthly cost (${formatINR(m.monthlyCostL)}/mo) is only ${((m.monthlyCostL / state.lossPerCallL) * 100).toFixed(0)}% of a single fake call loss.`;
  }

  function bindEvents() {
    container.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = ROI_PRESETS.find((p) => p.id === btn.dataset.preset);
        if (!preset) return;
        activePreset = preset.id;
        state = { ...preset };
        onPresetChange(preset.label);
        render();
        document.dispatchEvent(new CustomEvent('neuroguard:animate-view', { detail: container }));
      });
    });

    const wire = (id, key) => {
      container.querySelector(id).addEventListener('input', (e) => {
        state[key] = parseFloat(e.target.value);
        updateOutputs();
      });
    };
    wire('#roi-calls', 'calls');
    wire('#roi-loss', 'lossPerCallL');
    wire('#roi-slipped', 'slippedPerMonth');
    wire('#roi-price', 'price');

    container.querySelector('#roi-pilot-btn').addEventListener('click', openPilotModal);
    container.querySelector('#goto-live-btn').addEventListener('click', goToCalls);
    container.querySelector('#copy-cfo-btn').addEventListener('click', () => {
      const m = compute();
      const summary = `NeuroGuard ROI (${state.label}): Annual Loss Exposure = ${formatINR(m.annualLossL)} | NeuroCall Target Cost = ${formatINR(m.annualCostL)} | Net Annual Savings = ${formatINR(m.netSavedL)} (${m.multiple.toFixed(1)}x return; 1 stopped call covers ${m.monthsCoveredByOneCall} months).`;
      if (navigator.clipboard) navigator.clipboard.writeText(summary).catch(() => {});
      const toast = container.querySelector('#copy-cfo-toast');
      toast.removeAttribute('hidden');
      setTimeout(() => toast.setAttribute('hidden', ''), 2200);
    });
  }

  render();
}
