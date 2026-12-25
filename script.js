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

function getSiteLang() {
  return document.documentElement.lang === 'en' ? 'en' : 'kn';
}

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
  const floatingWa = document.getElementById('floatingWhatsapp');
  const kalyanaWa = document.getElementById('kalyanaWaBtn');

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function updateWhatsAppLinks() {
    const lang = getSiteLang();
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
    if (floatingWa) {
      const enquiryText = lang === 'en'
        ? 'Namaskara, I have an enquiry about Hiriyuru Shri Banashankari Temple / Brahmarathotsava 2027.'
        : 'ನಮಸ್ಕಾರ, ಹಿರಿಯೂರು ಶ್ರೀ ಬನಶಂಕರಿ ದೇವಸ್ಥಾನ / ಬ್ರಹ್ಮರಥೋತ್ಸವ 2027 ಕುರಿತು ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ.';
      floatingWa.href = 'https://wa.me/917795181266?text=' + encodeURIComponent(enquiryText);
    }
    if (kalyanaWa) {
      const kmText = lang === 'en'
        ? 'Namaskara, I would like to enquire about Kalyana Mantapa availability and booking details at Hiriyuru Shri Banashankari Temple.'
        : 'ನಮಸ್ಕಾರ, ಹಿರಿಯೂರು ಶ್ರೀ ಬನಶಂಕರಿ ದೇವಸ್ಥಾನದ ಕಲ್ಯಾಣ ಮಂಟಪದ ಲಭ್ಯತೆ ಮತ್ತು ಬುಕಿಂಗ್ ವಿವರಗಳ ಕುರಿತು ತಿಳಿಯಲು ಇಚ್ಛಿಸುತ್ತೇನೆ.';
      kalyanaWa.href = 'https://wa.me/917795181266?text=' + encodeURIComponent(kmText);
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
    const lang = getSiteLang();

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

// Static UPI quick-amount selector + custom amount + Copy UPI ID (100% static GitHub Pages friendly)
(function initStaticUpiDonations() {
  const buttons = document.querySelectorAll('.donation-amount[data-amount]');
  const customInput = document.getElementById('customDonationAmount');
  const upiPrimary = document.getElementById('upiPayPrimaryBtn');
  const upiCardLink = document.getElementById('upiPayLink');
  const copyBtn = document.getElementById('copyUpiBtn');

  const baseHref = 'upi://pay?pa=hiriyurtempl%40indianbk&pn=HIRIYUR%20SRI%20BANASHANKARI%20TEMPLE%20TRUST&cu=INR';
  let selectedAmt = '';

  function formatInr(val) {
    const num = Number(val);
    return Number.isFinite(num) && num > 0 ? num.toLocaleString('en-IN') : '';
  }

  function applyAmount(amt) {
    selectedAmt = amt && Number(amt) > 0 ? String(Math.floor(Number(amt))) : '';
    const href = selectedAmt
      ? baseHref + '&am=' + encodeURIComponent(selectedAmt) + '&tn=' + encodeURIComponent('Temple Donation')
      : baseHref;
    const lang = getSiteLang();
    const fmt = formatInr(selectedAmt);

    if (upiPrimary) {
      upiPrimary.href = href;
      upiPrimary.textContent = fmt
        ? (lang === 'en' ? 'Pay ₹' + fmt + ' via UPI App ↗' : 'UPI ಮೂಲಕ ₹' + fmt + ' ಪಾವತಿಸಿ ↗')
        : (lang === 'en' ? 'Pay via UPI App ↗' : 'UPI ಮೂಲಕ ಪಾವತಿಸಿ ↗');
    }
    if (upiCardLink) {
      upiCardLink.href = href;
      upiCardLink.textContent = fmt
        ? (lang === 'en' ? 'Pay ₹' + fmt + ' using UPI app ↗' : 'UPI ಆಪ್ ಮೂಲಕ ₹' + fmt + ' ಪಾವತಿಸಿ ↗')
        : (lang === 'en' ? 'Pay using UPI app ↗' : 'UPI ಆಪ್ ಮೂಲಕ ಪಾವತಿಸಿ ↗');
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('is-active', 'active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active', 'active');
      btn.setAttribute('aria-pressed', 'true');
      const amt = btn.getAttribute('data-amount') || '';
      if (customInput) customInput.value = amt;
      applyAmount(amt);
    });
  });

  if (customInput) {
    customInput.addEventListener('input', () => {
      const val = customInput.value.trim();
      buttons.forEach((b) => {
        const match = b.getAttribute('data-amount') === val;
        b.classList.toggle('is-active', match);
        b.classList.toggle('active', match);
        b.setAttribute('aria-pressed', String(match));
      });
      applyAmount(val);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const upiId = 'hiriyurtempl@indianbk';
      try {
        await navigator.clipboard.writeText(upiId);
      } catch (e) {
        const tmp = document.createElement('input');
        tmp.value = upiId;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      const lang = getSiteLang();
      copyBtn.classList.add('is-copied');
      copyBtn.textContent = lang === 'en' ? 'Copied! ✓' : 'ಕಾಪಿ ಆಯಿತು ✓';
      setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        copyBtn.textContent = getSiteLang() === 'en' ? 'Copy UPI ID' : 'UPI ID ಕಾಪಿ ಮಾಡಿ';
      }, 2200);
    });
  }

  window.addEventListener('templeLanguageChange', () => applyAmount(selectedAmt));
})();

// Full-screen Gallery Photo Lightbox with keyboard & touch-swipe support
(function initGalleryLightbox() {
  const lightbox = document.getElementById('photoLightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const tiles = Array.from(document.querySelectorAll('.gallery-tile'));
  if (!lightbox || !lbImg || !tiles.length) return;

  let currentIndex = 0;
  let touchStartX = 0;

  function showAt(idx) {
    currentIndex = (idx + tiles.length) % tiles.length;
    const img = tiles[currentIndex].querySelector('img');
    const cap = tiles[currentIndex].querySelector('figcaption');
    if (img) {
      lbImg.src = img.getAttribute('src') || '';
      lbImg.alt = img.getAttribute('alt') || '';
    }
    if (lbCaption) {
      lbCaption.textContent = cap ? cap.textContent.trim() : (img ? img.alt : '');
    }
  }

  function openLightbox(idx) {
    showAt(idx);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  tiles.forEach((tile, idx) => {
    tile.addEventListener('click', () => openLightbox(idx));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => showAt(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showAt(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showAt(currentIndex - 1);
    if (e.key === 'ArrowRight') showAt(currentIndex + 1);
  });

  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 45) {
      showAt(dx > 0 ? currentIndex - 1 : currentIndex + 1);
    }
  }, { passive: true });
})();

// Devotional Donation Welcome Popup (appears once per session after 1.2s)
(function initDonationWelcomePopup() {
  const modal = document.getElementById('donateModal');
  const closeBtn = document.getElementById('donateModalClose');
  const laterBtn = document.getElementById('donateModalLater');
  const goDonate = document.getElementById('modalGoDonate');
  const modalAmtBtns = document.querySelectorAll('.modal-amt[data-modal-amount]');
  const modalPayBtn = document.getElementById('modalUpiPayBtn');
  if (!modal) return;

  const baseHref = 'upi://pay?pa=hiriyurtempl%40indianbk&pn=HIRIYUR%20SRI%20BANASHANKARI%20TEMPLE%20TRUST&cu=INR';
  let modalAmt = '501';

  function updateModalPay(amt) {
    modalAmt = amt || '501';
    const fmt = Number(modalAmt).toLocaleString('en-IN');
    const lang = getSiteLang();
    if (modalPayBtn) {
      modalPayBtn.href = baseHref + '&am=' + encodeURIComponent(modalAmt) + '&tn=' + encodeURIComponent('Temple Donation');
      modalPayBtn.textContent = lang === 'en'
        ? 'Pay ₹' + fmt + ' via UPI App ↗'
        : 'UPI ಮೂಲಕ ₹' + fmt + ' ಪಾವತಿಸಿ ↗';
    }
  }

  modalAmtBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      modalAmtBtns.forEach((b) => b.classList.remove('is-active', 'active'));
      btn.classList.add('is-active', 'active');
      updateModalPay(btn.getAttribute('data-modal-amount'));
    });
  });

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    try { sessionStorage.setItem('banashankariDonatePopupSeen', '1'); } catch (e) {}
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (laterBtn) laterBtn.addEventListener('click', closeModal);
  if (goDonate) goDonate.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (!modal.hidden && e.key === 'Escape') closeModal();
  });

  window.addEventListener('templeLanguageChange', () => updateModalPay(modalAmt));

  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem('banashankariDonatePopupSeen') === '1'; } catch (e) {}
  if (!alreadySeen) {
    setTimeout(() => {
      updateModalPay(modalAmt);
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    }, 1200);
  }
})();
