const weddingDate = new Date('2026-12-28T13:00:00+05:30').getTime();
const $ = (selector) => document.querySelector(selector);

function updateCountdown() {
  const remaining = Math.max(0, weddingDate - Date.now());
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  $('#days').textContent = String(days).padStart(2, '0');
  $('#hours').textContent = String(hours).padStart(2, '0');
  $('#minutes').textContent = String(minutes).padStart(2, '0');
  $('#seconds').textContent = String(seconds).padStart(2, '0');
}

function openBook() {
  if (document.body.classList.contains('invitation-open')) return;
  $('#book').classList.add('is-open');
  document.body.classList.add('invitation-open');
  startMusic();
  window.setTimeout(() => $('#bookCover').classList.add('is-open'), 420);
}

const music = $('#backgroundMusic');
const soundToggle = $('#soundToggle');
let musicFade;

function startMusic() {
  music.volume = 0;
  music.play().then(() => {
    window.clearInterval(musicFade);
    musicFade = window.setInterval(() => {
      music.volume = Math.min(0.72, music.volume + 0.04);
      if (music.volume >= 0.72) window.clearInterval(musicFade);
    }, 140);
    soundToggle.textContent = '♫ Music';
    soundToggle.setAttribute('aria-label', 'Mute background music');
    soundToggle.title = 'Mute background music';
  }).catch(() => {
    soundToggle.textContent = '♫ Music';
    soundToggle.setAttribute('aria-label', 'Play background music');
    soundToggle.title = 'Tap to play background music';
  });
}

soundToggle.addEventListener('click', () => {
  if (music.paused) {
    startMusic();
    return;
  }
  music.pause();
  soundToggle.textContent = '♫ Music';
  soundToggle.setAttribute('aria-label', 'Play background music');
  soundToggle.title = 'Play background music';
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) music.pause();
  else if (document.body.classList.contains('invitation-open') && soundToggle.textContent.startsWith('♫')) music.play().catch(() => {});
});

const cover = $('#bookCover');
cover.addEventListener('click', openBook);
cover.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openBook();
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.section-shell > .eyebrow, .section-shell > h2, .section-shell > .section-intro, .event-card, .pull-card, .blessing-frame, .map-art, .venue-name, .venue-address, .button-link, .rsvp-list, .special-invite, .closing').forEach((element) => {
  element.classList.add('reveal');
  observer.observe(element);
});

updateCountdown();
window.setInterval(updateCountdown, 1000);

