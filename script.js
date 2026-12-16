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

// Helper to pause all videos outside active panels
function pauseHiddenVideos() {
  document.querySelectorAll('video').forEach((v) => {
    if (!v.offsetParent) v.pause();
  });
}

// 3-Domain Results Deep-Dive Switcher
function activateResultDomain(target) {
  document.querySelectorAll('[data-res]').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-res') === target);
  });
  document.querySelectorAll('.res-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `res-${target}`);
  });
}

document.querySelectorAll('[data-res]').forEach((btn) => {
  btn.addEventListener('click', () => activateResultDomain(btn.getAttribute('data-res')));
});

// Hero Domain Jump Pills
document.querySelectorAll('[data-jump-res]').forEach((pill) => {
  pill.addEventListener('click', () => {
    activateResultDomain(pill.getAttribute('data-jump-res'));
  });
});

// 3-Domain Demo Group Switcher
document.querySelectorAll('[data-demodomain]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-demodomain');
    document.querySelectorAll('[data-demodomain]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.demodomain-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `demodomain-${target}`);
    });
    pauseHiddenVideos();
  });
});

// Sub-tabs: Driving Videos
document.querySelectorAll('[data-drivevid]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-drivevid');
    document.querySelectorAll('[data-drivevid]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#demodomain-drive .demo-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `drivevid-${target}`);
    });
    pauseHiddenVideos();
  });
});

// Sub-tabs: Embodied Robotics Videos
document.querySelectorAll('[data-robotvid]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-robotvid');
    document.querySelectorAll('[data-robotvid]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#demodomain-robot .demo-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `robotvid-${target}`);
    });
    pauseHiddenVideos();
  });
});

// Sub-tabs: General Agent Trajectory Cases
document.querySelectorAll('[data-agentcase]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-agentcase');
    document.querySelectorAll('[data-agentcase]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#demodomain-agent .case-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `agentcase-${target}`);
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
