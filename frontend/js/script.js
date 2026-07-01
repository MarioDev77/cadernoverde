'use strict';

/**
 * Caderno Verde – Projeto Crisoverde
 * Lógica das abas, acordeões e mini-desafios.
 * Sem handlers inline (onclick) no HTML — tudo via delegação de eventos,
 * para permitir uma Content-Security-Policy estrita (sem 'unsafe-inline').
 */

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initAccordions();
  initChallenges();
});

// ── ABAS ──────────────────────────────────────────────
function initTabs() {
  document.querySelectorAll('[data-tab]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showTab(el.dataset.tab);
    });
  });
}

function showTab(id) {
  const section = document.getElementById('sec-' + id);
  const tabBtn = document.getElementById('tab-' + id);
  if (!section || !tabBtn) return;

  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected', 'false');
  });

  section.classList.add('active');
  tabBtn.classList.add('active');
  tabBtn.setAttribute('aria-selected', 'true');

  const tabsBar = document.querySelector('.tabs-bar');
  if (tabsBar) {
    window.scrollTo({ top: tabsBar.offsetTop - 2, behavior: 'smooth' });
  }
}

// ── ACORDEÃO ──────────────────────────────────────────
function initAccordions() {
  document.querySelectorAll('.acc-head').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.acc-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
}

// ── MINI-DESAFIOS ─────────────────────────────────────
function initChallenges() {
  document.querySelectorAll('.ch-opt').forEach(btn => {
    btn.addEventListener('click', () => handleChallengeClick(btn));
  });
}

function handleChallengeClick(clickedBtn) {
  const group = clickedBtn.closest('.ch-options');
  if (!group) return;

  // Evita reprocessar se o grupo já foi respondido
  if (group.dataset.answered === 'true') return;
  group.dataset.answered = 'true';

  const correctIdx = Number(clickedBtn.dataset.correct);
  const clickedIdx = Number(clickedBtn.dataset.idx);
  const fbId = clickedBtn.dataset.fb;
  const msg = clickedBtn.dataset.msg || '';

  const opts = group.querySelectorAll('.ch-opt');
  opts.forEach((o, i) => {
    o.classList.add('locked');
    o.disabled = true;
    if (i === correctIdx) o.classList.add('correct');
    if (i === clickedIdx && clickedIdx !== correctIdx) o.classList.add('wrong');
  });

  const fb = document.getElementById(fbId);
  if (fb) {
    fb.textContent = msg;
    fb.className = 'ch-feedback ' + (clickedIdx === correctIdx ? 'ok' : 'fail');
  }
}
