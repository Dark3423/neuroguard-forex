import { initLiveConsole } from './liveConsole.js';
import { initSimulator } from './simulator.js';
import { initRoiCalculator } from './roiCalculator.js';

const views = {
  savings: document.getElementById('view-savings'),
  calls: document.getElementById('view-calls'),
  quiz: document.getElementById('view-quiz'),
  proof: document.getElementById('view-proof')
};

const navButtons = document.querySelectorAll('[data-view-btn]');
let activeViewKey = 'savings';

function animateSectionContent(container) {
  if (!container) return;
  const targets = Array.from(
    container.querySelectorAll('h1, h2, h3, p, article, pre, .sec-anim, .grid > div')
  );
  targets.forEach((el) => {
    el.classList.remove('sec-anim-item');
    el.style.removeProperty('--stagger');
  });
  void container.offsetWidth;
  targets.forEach((el, idx) => {
    el.style.setProperty('--stagger', `${Math.min(idx, 9) * 55}ms`);
    el.classList.add('sec-anim-item');
  });

  // Restart highlight sweeps inside the newly active section
  container.querySelectorAll('.sec-hl, .hl-mark').forEach((hl) => {
    hl.classList.remove('sec-hl', 'hl-mark');
    void hl.offsetWidth;
    hl.classList.add(hl.dataset.hlClass || 'sec-hl');
  });
}

document.addEventListener('neuroguard:animate-view', (e) => {
  animateSectionContent(e.detail);
});

function switchView(target) {
  if (target !== 'calls') {
    document.dispatchEvent(new CustomEvent('neuroguard:stop-calls'));
  }
  activeViewKey = target;
  Object.entries(views).forEach(([key, el]) => {
    if (key === target) el.removeAttribute('hidden');
    else el.setAttribute('hidden', '');
  });

  navButtons.forEach((btn) => {
    const active = btn.dataset.viewBtn === target;
    const isMobileDock = btn.closest('nav[aria-label="Mobile app tabs"]') !== null;
    if (isMobileDock) {
      btn.className = active
        ? 'app-nav-btn flex flex-col items-center justify-center gap-0.5 text-gold-ink font-label text-[11px] font-bold border-t-2 border-cobalt-accent bg-light-surface-slate cursor-pointer'
        : 'app-nav-btn flex flex-col items-center justify-center gap-0.5 text-light-on-surface-muted font-label text-[11px] font-semibold border-t-2 border-transparent cursor-pointer';
    } else {
      btn.className = active
        ? 'app-nav-btn w-full text-left px-3 py-2.5 rounded-sm flex items-center gap-3 font-label text-[14px] font-semibold bg-cobalt-accent text-on-cobalt-accent cursor-pointer'
        : 'app-nav-btn w-full text-left px-3 py-2.5 rounded-sm flex items-center gap-3 font-label text-[14px] font-semibold text-on-navy-muted hover:bg-navy-elevated cursor-pointer';
    }
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  animateSectionContent(views[target]);
}

// Portal-Peel Transition between Clean Landing Curtain <-> Interactive App Workspace
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo({ top: 0, behavior: 'instant' });

const homeSection = document.getElementById('home-landing');
const appWorkspace = document.getElementById('app-workspace');
const mobileDockBar = document.getElementById('mobile-dock-bar');

let isHomeActive = true;
let isTransitioning = false;
let isUnlockingScroll = false;
let wheelIdleTimer = null;
let maxUnlockTimer = null;
let animDone = false;
let touchStartY = 0;

function lockPageScroll() {
  document.documentElement.classList.add('scroll-locked');
  document.body.classList.add('scroll-locked');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function unlockPageScroll() {
  if (!isUnlockingScroll) return;
  isUnlockingScroll = false;
  isTransitioning = false;
  clearTimeout(wheelIdleTimer);
  clearTimeout(maxUnlockTimer);
  wheelIdleTimer = null;
  maxUnlockTimer = null;
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.documentElement.classList.remove('scroll-locked');
  document.body.classList.remove('scroll-locked');
}

lockPageScroll();

function enterApp() {
  if (!isHomeActive || isTransitioning) return;
  isHomeActive = false;
  isTransitioning = true;
  isUnlockingScroll = true;
  animDone = false;

  lockPageScroll();
  homeSection?.classList.add('is-dismissed');
  appWorkspace?.classList.add('is-emerged');
  mobileDockBar?.classList.add('is-visible');
  animateSectionContent(views[activeViewKey]);

  setTimeout(() => {
    animDone = true;
    // Wait briefly so any trackpad inertial wheel tail finishes cleanly while page stays locked at y=0
    clearTimeout(wheelIdleTimer);
    wheelIdleTimer = setTimeout(unlockPageScroll, 180);
  }, 860);

  // Absolute safety unlock cap in case user holds steady finger/wheel stream
  maxUnlockTimer = setTimeout(unlockPageScroll, 1550);
}

function returnToHome() {
  if (isHomeActive || isTransitioning) return;
  document.dispatchEvent(new CustomEvent('neuroguard:stop-calls'));
  isHomeActive = true;
  isTransitioning = true;
  isUnlockingScroll = false;
  clearTimeout(wheelIdleTimer);
  clearTimeout(maxUnlockTimer);

  lockPageScroll();
  homeSection?.classList.remove('is-dismissed');
  appWorkspace?.classList.remove('is-emerged');
  mobileDockBar?.classList.remove('is-visible');

  // Replay clean Home text + highlighter entrance
  homeSection?.querySelectorAll('.anim-up').forEach((el) => {
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
  });
  homeSection?.querySelectorAll('.hl-mark').forEach((hl) => {
    const cls = hl.className;
    hl.className = '';
    void hl.offsetWidth;
    hl.className = cls;
  });

  setTimeout(() => {
    isTransitioning = false;
  }, 860);
}

window.addEventListener(
  'wheel',
  (e) => {
    if (isTransitioning || isUnlockingScroll) {
      e.preventDefault();
      if (animDone && isUnlockingScroll) {
        clearTimeout(wheelIdleTimer);
        wheelIdleTimer = setTimeout(unlockPageScroll, 180);
      }
      return;
    }
    if (isHomeActive && e.deltaY > 6) {
      e.preventDefault();
      enterApp();
    }
  },
  { passive: false }
);

window.addEventListener(
  'touchstart',
  (e) => {
    if (e.touches.length > 0) touchStartY = e.touches[0].clientY;
  },
  { passive: true }
);

window.addEventListener(
  'touchmove',
  (e) => {
    if (!isHomeActive && !isTransitioning && !isUnlockingScroll) return;
    if (isTransitioning || isUnlockingScroll) {
      e.preventDefault();
      return;
    }
    if (e.touches.length > 0 && touchStartY - e.touches[0].clientY > 18) {
      e.preventDefault();
      enterApp();
    }
  },
  { passive: false }
);

window.addEventListener('keydown', (e) => {
  if (!isHomeActive && !isTransitioning) return;
  if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
  if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
    e.preventDefault();
    if (isHomeActive) enterApp();
  }
});

document.getElementById('home-scroll-cue')?.addEventListener('click', enterApp);
document.getElementById('sidebar-home-btn')?.addEventListener('click', returnToHome);
document.getElementById('topbar-home-btn')?.addEventListener('click', returnToHome);

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.viewBtn));
});

// Session Savings State
const savedScenarioIds = new Set();
let totalSaved = 0;

function handleCallResolved(scenarioId, savedAmt) {
  if (savedAmt > 0 && !savedScenarioIds.has(scenarioId)) {
    savedScenarioIds.add(scenarioId);
    totalSaved += savedAmt;
  }
  const formatted = '₹' + totalSaved.toLocaleString('en-IN');
  document.getElementById('topbar-saved-amt').textContent = formatted;
  document.getElementById('sidebar-saved-amt').textContent = formatted;
  document.getElementById('sidebar-saved-count').textContent =
    `${savedScenarioIds.size} fake ${savedScenarioIds.size === 1 ? 'call' : 'calls'} stopped in demo`;
}

// Render View 4: Helpline Proof + Interactive 2-Line SDK Tester + FAQ
function renderProofView(container, openPilotModal) {
  container.innerHTML = `
    <div class="flex flex-col gap-5">
      <div>
        <span class="font-mono text-[11px] uppercase tracking-wider text-gold-ink">FIELD PROOF &amp; 24-HR SETUP</span>
        <h1 class="font-display text-[26px] md:text-[32px] font-bold text-light-on-surface leading-tight mt-0.5">
          Real Helpline Audits &amp; <span class="sec-hl">2-Line Setup Tester</span>
        </h1>
        <p class="font-body text-[14px] text-light-on-surface-muted mt-1">
          Why Indian forex helplines lose money today—and how fast NeuroCall plugs in without changing your servers.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <article class="card-lift bg-light-surface border border-border-crisp rounded-md p-4 flex flex-col justify-between gap-3 shadow-sm">
          <div>
            <span class="font-mono text-[11px] uppercase text-signal-crimson font-bold">CALL #1 · THOMAS COOK</span>
            <h2 class="font-headline text-[17px] font-bold text-light-on-surface mt-1">Passport &amp; card digits only</h2>
            <p class="font-body text-[13px] text-light-on-surface-muted mt-1">
              Confirmed Forex teams check <em>"passport details, card number, and security questions."</em> Zero live voice check when OTP fails.
            </p>
          </div>
          <div class="pt-2 border-t border-border-crisp font-mono text-[11px] text-signal-crimson">GAP: Static data leaks pass</div>
        </article>

        <article class="bg-light-surface border border-border-crisp rounded-md p-4 flex flex-col justify-between gap-3 shadow-sm">
          <div>
            <span class="font-mono text-[11px] uppercase text-signal-crimson font-bold">CALL #2 · BOOKMYFOREX / INSTAREM</span>
            <h2 class="font-headline text-[17px] font-bold text-light-on-surface mt-1">Phone call unlocks email swap</h2>
            <p class="font-body text-[13px] text-light-on-surface-muted mt-1">
              Live agent (<code>022-69456311</code>) told us: <em>"Verification is done by us on the call"</em> before issuing the email to swap phone/email.
            </p>
          </div>
          <div class="pt-2 border-t border-border-crisp font-mono text-[11px] text-amber-warn">GAP: 1 fake call changes account</div>
        </article>

        <article class="bg-midnight-navy text-on-midnight-navy border border-navy-border rounded-md p-4 flex flex-col justify-between gap-3 shadow-sm">
          <div>
            <span class="font-mono text-[11px] uppercase text-on-navy-muted font-bold">WHY BUYERS TRUST IT</span>
            <h2 class="font-headline text-[17px] font-bold text-on-midnight-navy mt-1">Privacy + Zero Auto-Blocking</h2>
            <ul class="font-body text-[13px] text-on-navy-muted mt-1 flex flex-col gap-1">
              <li>• Runs on your India cloud or office servers</li>
              <li>• Zero audio stored after the call check</li>
              <li>• 99.93% accurate (3 errors vs Pindrop 224)</li>
            </ul>
          </div>
          <button type="button" id="proof-pilot-btn" class="w-full py-2 rounded-sm bg-cobalt-accent text-on-cobalt-accent font-label text-[13px] font-bold hover:bg-cobalt-hover cursor-pointer">
            Book 24-Hr Pilot →
          </button>
        </article>
      </div>

      <!-- Interactive 2-Line SDK Webhook Tester -->
      <div class="bg-midnight-navy text-on-midnight-navy border border-navy-border rounded-md p-5 flex flex-col gap-3 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="font-mono text-[11px] uppercase text-on-navy-muted">2-LINE SDK INTEGRATION TESTER</span>
            <h3 class="font-headline text-[17px] font-bold text-on-midnight-navy">See the exact JSON signal NeuroCall sends your agent screen</h3>
          </div>
          <button type="button" id="sdk-test-btn" class="px-3.5 py-2 rounded-sm bg-cobalt-accent text-on-cobalt-accent font-label text-[13px] font-bold hover:bg-cobalt-hover cursor-pointer">
            ▶ Run Sample API Check
          </button>
        </div>
        <pre class="bg-navy-elevated border border-navy-border rounded-sm p-3 font-mono text-[12px] text-on-midnight-navy overflow-x-auto"><code>const signal = await neurocall.checkAudio(callStream, { mode: 'advisory' });
if (signal.risk >= 0.80) crm.promptStepUp('video_selfie_or_callback');</code></pre>
        <pre id="sdk-response-box" hidden class="bg-black/40 border border-emerald-verify/40 rounded-sm p-3 font-mono text-[12px] text-emerald-300 overflow-x-auto"></pre>
      </div>
    </div>
  `;

  container.querySelector('#proof-pilot-btn').addEventListener('click', openPilotModal);
  container.querySelector('#sdk-test-btn').addEventListener('click', () => {
    const out = container.querySelector('#sdk-response-box');
    out.removeAttribute('hidden');
    out.textContent = JSON.stringify({
      status: 'simulated_response',
      model: 'ARCAS-290M',
      voice_type: 'synthetic_clone',
      risk_score: 0.94,
      auto_blocked: false,
      recommended_action: 'video_selfie_or_callback',
      data_retained: false
    }, null, 2);
  });
}

// Pilot Modal Controls
const pilotModal = document.getElementById('pilot-modal');
const pilotForm = document.getElementById('pilot-form');
const pilotSuccess = document.getElementById('pilot-success');

function openPilotModal() {
  pilotSuccess.setAttribute('hidden', '');
  pilotModal.showModal();
}

function closePilotModal() {
  pilotModal.close();
}

document.getElementById('topbar-pilot-btn').addEventListener('click', openPilotModal);
document.getElementById('sidebar-pilot-btn').addEventListener('click', openPilotModal);
document.getElementById('home-pilot-top-btn')?.addEventListener('click', openPilotModal);
document.getElementById('home-pilot-cta-btn')?.addEventListener('click', openPilotModal);
document.getElementById('close-pilot-btn').addEventListener('click', closePilotModal);
document.getElementById('cancel-pilot-btn').addEventListener('click', closePilotModal);

pilotForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const company = document.getElementById('pilot-company').value.trim();
  const email = document.getElementById('pilot-email').value.trim();
  const corridor = document.getElementById('pilot-corridor').value;
  const deploy = document.getElementById('pilot-deploy').value;

  pilotSuccess.removeAttribute('hidden');
  pilotSuccess.innerHTML = `
    <strong>24-Hr Pilot Queued (Simulated App Demo)</strong><br />
    Desk: <strong>${company}</strong> (${corridor})<br />
    Environment: <strong>${deploy}</strong> · Contact: <code>${email}</code>
  `;
});

// Initialize All 4 App Views
initRoiCalculator(views.savings, {
  openPilotModal,
  onPresetChange: (label) => {
    document.getElementById('topbar-desk-label').textContent = label;
  },
  goToCalls: () => switchView('calls')
});
initLiveConsole(views.calls, { onCallResolved: handleCallResolved });
initSimulator(views.quiz);
renderProofView(views.proof, openPilotModal);
