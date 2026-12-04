'use strict';
const $ = id => document.getElementById(id);

// Mobile navigation
const menuToggle = $('menuToggle');
const navLinks = $('navLinks');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.textContent = '☰';
}));

// Small, self-cleaning particle effects
function hearts(count = 20) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'float-heart'; el.textContent = ['♥', '❤', '♡', '💗'][Math.floor(Math.random() * 4)];
    el.style.left = `${Math.random() * 100}vw`; el.style.top = `${55 + Math.random() * 40}vh`;
    el.style.fontSize = `${14 + Math.random() * 25}px`; el.style.animationDuration = `${2.7 + Math.random() * 2}s`;
    document.body.append(el); window.setTimeout(() => el.remove(), 5200);
  }
}
function makePetal() {
  if (document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const el = document.createElement('span'); el.className = 'petal'; el.textContent = ['🌹', '🌸', '💗'][Math.floor(Math.random() * 3)];
  el.style.left = `${Math.random() * 100}vw`; el.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
  const duration = 7 + Math.random() * 5; el.style.animationDuration = `${duration}s`;
  document.body.append(el); window.setTimeout(() => el.remove(), duration * 1000 + 300);
}
const petalTimer = window.setInterval(makePetal, 1100);

// Love letter modal: scroll stays inside the letter on every screen size
const modal = $('modal');
function openLetter() { modal.classList.add('show'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; hearts(22); $('close').focus(); }
function closeLetter() { modal.classList.remove('show'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; $('openLetter').focus(); }
$('openLetter').addEventListener('click', openLetter);
$('close').addEventListener('click', closeLetter);
$('letterDone').addEventListener('click', closeLetter);
modal.addEventListener('click', e => { if (e.target === modal) closeLetter(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('show')) closeLetter(); });

// Theme toggle
$('night').addEventListener('click', () => {
  document.body.classList.toggle('night');
  $('night').textContent = document.body.classList.contains('night') ? '☀' : '☾';
  $('night').setAttribute('aria-label', document.body.classList.contains('night') ? 'Switch to romantic theme' : 'Toggle night mode');
});

// Typed love story
const lines = ['You are my favourite hello…', 'and the person I want to understand better.', 'Even on difficult days, I still care about us.', 'I love you, amr Lokkhi Bow. ❤️'];
let lineIndex = 0, charIndex = 0, deleting = false;
function typeStory() {
  const target = $('typed'); if (!target) return;
  const line = lines[lineIndex]; target.textContent = line.slice(0, charIndex);
  if (!deleting && charIndex < line.length) { charIndex++; window.setTimeout(typeStory, 72); }
  else if (!deleting) { deleting = true; window.setTimeout(typeStory, 1500); }
  else if (charIndex > 0) { charIndex--; window.setTimeout(typeStory, 32); }
  else { deleting = false; lineIndex = (lineIndex + 1) % lines.length; window.setTimeout(typeStory, 350); }
}
typeStory();

// Buttons and emotional moments
$('heartBtn').addEventListener('click', () => { hearts(28); showToast('A little love is on its way to you. ❤️'); });
$('burst').addEventListener('click', () => { hearts(65); showToast('Sending you a sky full of hearts!'); });
$('hug').addEventListener('click', () => {
  const card = $('hugCard'); card.classList.remove('hug-card-active'); void card.offsetWidth; card.classList.add('hug-card-active');
  $('hugText').textContent = 'A warm hug, whenever you want one. ❤️'; hearts(24);
});
$('surpriseBtn').addEventListener('click', () => {
  $('surpriseText').hidden = false; $('surpriseBtn').innerHTML = '<span>💝</span><b>Surprise opened</b>'; hearts(45);
  $('surpriseText').scrollIntoView({ behavior: 'smooth', block: 'center' });
});
function showToast(message) {
  const toast = $('toast'); toast.textContent = message; toast.classList.add('show');
  window.clearTimeout(showToast.timer); showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2500);
}

// Add personal photos locally; nothing is uploaded to a server
$('photoUpload').addEventListener('change', event => {
  const files = Array.from(event.target.files || []).filter(file => file.type.startsWith('image/')).slice(0, 12);
  if (!files.length) return;
  const grid = $('galleryGrid'); grid.innerHTML = '';
  files.forEach((file, index) => {
    const url = URL.createObjectURL(file); const card = document.createElement('div'); card.className = 'memory-photo';
    const img = document.createElement('img'); img.src = url; img.alt = `Memory ${index + 1}`;
    const label = document.createElement('span'); label.textContent = file.name.replace(/\.[^.]+$/, '').slice(0, 42) || `Memory ${index + 1}`;
    card.append(img, label); grid.append(card);
  });
  showToast(`${files.length} photo${files.length === 1 ? '' : 's'} added to your gallery.`);
});

// Soft synthesized melody. Audio starts only after the visitor taps Play.
let audioContext = null, musicOn = false, noteTimer = null, noteIndex = 0;
const melody = [392, 440, 523.25, 440, 349.23, 392, 440, 392];
function playNote() {
  if (!musicOn) return;
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === 'suspended') audioContext.resume();
  const oscillator = audioContext.createOscillator(), gain = audioContext.createGain();
  oscillator.type = 'sine'; oscillator.frequency.value = melody[noteIndex++ % melody.length];
  gain.gain.setValueAtTime(.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(.035, audioContext.currentTime + .05);
  gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + .48);
  oscillator.connect(gain); gain.connect(audioContext.destination); oscillator.start(); oscillator.stop(audioContext.currentTime + .5);
  noteTimer = window.setTimeout(playNote, 540);
}
function toggleMusic() {
  musicOn = !musicOn;
  if (musicOn) { playNote(); $('vinyl').classList.add('play'); $('musicStatus').textContent = 'Playing a gentle melody'; $('music').innerHTML = '♫ <span>Pause</span>'; }
  else { window.clearTimeout(noteTimer); $('vinyl').classList.remove('play'); $('musicStatus').textContent = 'Music is off'; $('music').innerHTML = '♫ <span>Music</span>'; }
}
$('play').addEventListener('click', toggleMusic); $('music').addEventListener('click', toggleMusic);

// Pause decorative effects when the tab is hidden to save mobile battery
 document.addEventListener('visibilitychange', () => { if (document.hidden) { window.clearInterval(petalTimer); } });
