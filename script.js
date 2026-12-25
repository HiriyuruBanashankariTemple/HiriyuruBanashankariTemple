const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Brahmarathotsava 2027 countdown & automatic expiry after the festival ends
(function initRathotsava2027() {
  const section = document.getElementById('rathotsava-2027');
  const expirableNodes = document.querySelectorAll('[data-event-end]');
  if (!section && !expirableNodes.length) return;

  const targetStr = (section && section.dataset.eventTarget) || '2027-02-20T12:10:00+05:30';
  const endStr = (section && section.dataset.eventEnd) || '2027-02-21T23:59:59+05:30';
  const targetTime = new Date(targetStr).getTime();
  const endTime = new Date(endStr).getTime();

  const countdownEl = document.getElementById('rathotsavaCountdown');
  const labelEl = document.getElementById('rathotsavaCdLabel');
  const daysEl = document.getElementById('rcd-days');
  const hoursEl = document.getElementById('rcd-hours');
  const minsEl = document.getElementById('rcd-mins');
  const secsEl = document.getElementById('rcd-secs');
  const waShare = document.getElementById('rathotsavaWaShare');
  const waDonate = document.getElementById('rathotsavaWaDonate');
  const waConfirm = document.getElementById('donateWaConfirm');

  function getLang() {
    return document.documentElement.lang === 'en' ? 'en' : 'kn';
  }

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function updateWhatsAppLinks() {
    const lang = getLang();
    const pageUrl = window.location.origin && window.location.origin !== 'null'
      ? window.location.origin + window.location.pathname + '#rathotsava-2027'
      : 'https://hiriyurubanashankaritemple.github.io/HiriyuruBanashankariTemple/#rathotsava-2027';

    if (waShare) {
      const shareText = lang === 'en'
        ? 'Shri Banashankari Devi Prasanna\n*Hiriyuru Shri Banashankari Amma Brahmarathotsava – 2027*\n19, 20 & 21 February 2027\nBrahmarathotsava: Saturday, 20 Feb 2027, 12:10–12:35 PM (Abhijit Lagna)\nInvitation & Details: ' + pageUrl
        : '॥ ಶ್ರೀ ಬನಶಂಕರಿದೇವಿ ಪ್ರಸನ್ನ ॥\n*ಹಿರಿಯೂರು ಶ್ರೀ ಬನಶಂಕರಿ ಅಮ್ಮನವರ ಬ್ರಹ್ಮರಥೋತ್ಸವ – 2027*\n19, 20, 21 ಫೆಬ್ರವರಿ 2027\nರಥೋತ್ಸವ: ಶನಿವಾರ 20-02-2027, ಮಧ್ಯಾಹ್ನ 12:10 – 12:35 (ಅಭಿಜಿತ್ ಲಗ್ನ)\nಆಹ್ವಾನ ಪತ್ರಿಕೆ ಮತ್ತು ವಿವರ: ' + pageUrl;
      waShare.href = 'https://wa.me/?text=' + encodeURIComponent(shareText);
    }
    if (waDonate) {
      const donateText = lang === 'en'
        ? 'Namaskara, I would like to contribute to Annadana for Shri Banashankari Amma Brahmarathotsava 2027. Please share details.'
        : 'ನಮಸ್ಕಾರ, ಶ್ರೀ ಬನಶಂಕರಿ ಅಮ್ಮನವರ ಬ್ರಹ್ಮರಥೋತ್ಸವ 2027 ಅನ್ನದಾನಕ್ಕೆ ಸಹಾಯ ಮಾಡಲು ಇಚ್ಛಿಸುತ್ತೇನೆ. ದಯವಿಟ್ಟು ವಿವರ ತಿಳಿಸಿ.';
      waDonate.href = 'https://wa.me/917795181266?text=' + encodeURIComponent(donateText);
    }
    if (waConfirm) {
      const confirmText = lang === 'en'
        ? 'Namaskara, I have made a UPI donation to Hiriyuru Shri Banashankari Temple Trust. Sharing my payment screenshot for confirmation.'
        : 'ನಮಸ್ಕಾರ, ಹಿರಿಯೂರು ಶ್ರೀ ಬನಶಂಕರಿ ದೇವಸ್ಥಾನದ ಟ್ರಸ್ಟ್‌ಗೆ UPI ಮೂಲಕ ಕಾಣಿಕೆ ಸಲ್ಲಿಸಿದ್ದೇನೆ. ದೃಢೀಕರಣಕ್ಕಾಗಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಹಂಚಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ.';
      waConfirm.href = 'https://wa.me/917795181266?text=' + encodeURIComponent(confirmText);
    }
  }

  function hideExpired() {
    expirableNodes.forEach((node) => {
      const nodeEnd = new Date(node.dataset.eventEnd || endStr).getTime();
      if (Date.now() > nodeEnd) {
        node.hidden = true;
        node.style.display = 'none';
      }
    });
  }

  let timerId = null;
  function tick() {
    const now = Date.now();
    if (now > endTime) {
      hideExpired();
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      return;
    }

    const diff = targetTime - now;
    const lang = getLang();

    if (diff <= 0) {
      if (countdownEl) countdownEl.style.display = 'none';
      if (labelEl) {
        labelEl.classList.add('is-live');
        labelEl.textContent = lang === 'en'
          ? 'Brahmarathotsava is underway — Warm welcome to all devotees'
          : 'ಬ್ರಹ್ಮರಥೋತ್ಸವ ನಡೆಯುತ್ತಿದೆ – ಎಲ್ಲರಿಗೂ ಸುಸ್ವಾಗತ';
      }
      return;
    }

    if (countdownEl) countdownEl.style.display = '';
    if (labelEl) {
      labelEl.classList.remove('is-live');
      labelEl.textContent = lang === 'en'
        ? 'Time remaining for Brahmarathotsava – Saturday, 20 Feb 2027, 12:10 PM IST (Abhijit Lagna)'
        : 'ಬ್ರಹ್ಮರಥೋತ್ಸವಕ್ಕೆ ಉಳಿದಿರುವ ಸಮಯ – ಶನಿವಾರ 20-02-2027, ಮಧ್ಯಾಹ್ನ 12:10 (ಅಭಿಜಿತ್ ಲಗ್ನ)';
    }

    const totalSec = Math.floor(diff / 1000);
    if (daysEl) daysEl.textContent = String(Math.floor(totalSec / 86400));
    if (hoursEl) hoursEl.textContent = pad(Math.floor((totalSec % 86400) / 3600));
    if (minsEl) minsEl.textContent = pad(Math.floor((totalSec % 3600) / 60));
    if (secsEl) secsEl.textContent = pad(totalSec % 60);
  }

  updateWhatsAppLinks();
  tick();
  if (Date.now() <= endTime) {
    timerId = setInterval(tick, 1000);
  }

  window.addEventListener('templeLanguageChange', () => {
    updateWhatsAppLinks();
    tick();
  });
})();

// Static UPI quick-amount selector (updates UPI deep link without requiring a backend)
(function initStaticUpiAmounts() {
  const buttons = document.querySelectorAll('.donation-amount[data-amount]');
  const upiLink = document.getElementById('upiPayLink');
  if (!buttons.length || !upiLink) return;

  const baseHref = 'upi://pay?pa=hiriyurtempl%40indianbk&pn=HIRIYUR%20SRI%20BANASHANKARI%20TEMPLE%20TRUST&cu=INR';
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const amt = btn.getAttribute('data-amount');
      upiLink.href = amt ? baseHref + '&am=' + encodeURIComponent(amt) : baseHref;
    });
  });
})();
