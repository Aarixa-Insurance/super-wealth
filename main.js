// Super Wealth — Interactive Scripts

document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => btn.parentElement.classList.toggle('open'));
  });

  // Hero Interactive Goal & SIP Widget
  const swGoalBtns = document.querySelectorAll('.goal-pill');
  const swAmt = document.getElementById('swSipAmt');
  const swYrs = document.getElementById('swSipYrs');
  if (swAmt && swYrs) {
    const updateSw = () => {
      const m = parseFloat(swAmt.value) || 0;
      const y = parseFloat(swYrs.value) || 1;
      const r = 0.12 / 12;
      const n = y * 12;
      const fv = m * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      document.getElementById('swSipAmtVal').textContent = '₹' + m.toLocaleString('en-IN') + '/mo';
      document.getElementById('swSipYrsVal').textContent = y + ' yrs';
      document.getElementById('swSipEst').textContent = '₹' + Math.round(fv).toLocaleString('en-IN');
    };
    swGoalBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        swGoalBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        swYrs.value = btn.getAttribute('data-years') || '15';
        updateSw();
      });
    });
    swAmt.addEventListener('input', updateSw);
    swYrs.addEventListener('input', updateSw);
    updateSw();
  }

  // Segmented Solutions Toggle
  document.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-seg');
      document.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.seg-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });

  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formStatus.textContent = 'Thank you. Super Wealth has received your distribution & servicing inquiry.';
      formStatus.style.color = '#14362B';
      contactForm.reset();
    });
  }

  const sipForm = document.getElementById('sipCalcForm');
  if (sipForm) {
    const updateSip = () => {
      const monthly = parseFloat(document.getElementById('sipAmount').value) || 0;
      const years = parseFloat(document.getElementById('sipYears').value) || 1;
      const rate = parseFloat(document.getElementById('sipRate').value) || 0;
      const months = years * 12;
      const r = rate / 12 / 100;
      const invested = monthly * months;
      const future = r > 0 ? monthly * ((Math.pow(1 + r, months) - 1) / r) * (1 + r) : invested;
      const gains = Math.max(0, future - invested);

      document.getElementById('resInvested').textContent = '₹' + Math.round(invested).toLocaleString('en-IN');
      document.getElementById('resGains').textContent = '₹' + Math.round(gains).toLocaleString('en-IN');
      document.getElementById('resTotal').textContent = '₹' + Math.round(future).toLocaleString('en-IN');
    };
    sipForm.addEventListener('input', updateSip);
    updateSip();
  }

  const riskForm = document.getElementById('riskProfileForm');
  if (riskForm) {
    riskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let score = 0;
      riskForm.querySelectorAll('select').forEach((s) => {
        score += parseInt(s.value, 10) || 0;
      });
      const out = document.getElementById('riskResult');
      let profile = 'Conservative';
      let note = 'Indicates preference for lower-volatility debt and liquid mutual fund categories.';
      if (score >= 12) {
        profile = 'Growth / Aggressive';
        note = 'Indicates comfort with long-term market volatility across equity mutual fund categories.';
      } else if (score >= 8) {
        profile = 'Moderate / Balanced';
        note = 'Indicates balanced comfort across hybrid and diversified large-cap mutual fund categories.';
      }
      out.innerHTML = `<strong>Indicative Profile: ${profile}</strong> (Score: ${score}/15)<br><span style="font-size:13.5px;">${note}</span><br><small style="color:#687770; display:block; margin-top:8px;">Educational self-evaluation only; not an investment recommendation.</small>`;
      out.style.display = 'block';
    });
  }
});
