// Language Switcher (EN / 中文)
const langBtn = document.getElementById('lang-toggle');
let currentLang = 'en';

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-en][data-zh]').forEach((el) => {
    el.textContent = el.getAttribute(lang === 'zh' ? 'data-zh' : 'data-en');
  });
  langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
}

langBtn.addEventListener('click', () => {
  applyLanguage(currentLang === 'en' ? 'zh' : 'en');
});

// Demo Video Tabs
document.querySelectorAll('[data-demo]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-demo');
    document.querySelectorAll('[data-demo]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.demo-panel').forEach((panel) => {
      const video = panel.querySelector('video');
      if (panel.id === `demo-${target}`) {
        panel.classList.add('active');
      } else {
        panel.classList.remove('active');
        if (video) video.pause();
      }
    });
  });
});

// Skill Case Tabs
document.querySelectorAll('[data-case]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-case');
    document.querySelectorAll('[data-case]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.case-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `case-${target}`);
    });
  });
});

// Copy BibTeX
const copyBtn = document.getElementById('copy-bibtex');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const text = document.getElementById('bibtex-code').innerText;
    try {
      await navigator.clipboard.writeText(text);
      const prev = copyBtn.textContent;
      copyBtn.textContent = currentLang === 'zh' ? '已复制 ✓' : 'Copied ✓';
      setTimeout(() => {
        copyBtn.textContent = prev;
      }, 1800);
    } catch {
      copyBtn.textContent = 'Copy manually';
    }
  });
}

// Lightbox for Figures
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');

document.querySelectorAll('.zoomable').forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
});
