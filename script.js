/* ================================================================
   ZHALD DESIGN - WEDDING INVITATION SCRIPT
   ================================================================ */

'use strict';

// ── JSONBin Config (ganti dengan bin ID & API Key Anda) ──────────
const JSONBIN_BIN_ID  = 'YOUR_BIN_ID_HERE';
const JSONBIN_API_KEY = '$2a$10$YOUR_ACCESS_KEY_HERE';
const JSONBIN_URL     = `https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}`;

// ── Wedding Date ─────────────────────────────────────────────────
const WEDDING_DATE = new Date('2025-08-17T08:00:00');

// ── State ────────────────────────────────────────────────────────
let musicPlaying  = false;
let lbCurrentIdx  = 0;
const TOTAL_PHOTOS = 20;

/* ================================================================
   INIT
   ================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initPetals();
  initGuestName();
  initCountdown();
  initGallery();
  initScrollReveal();
  loadUcapan();
});

/* ================================================================
   OPENING → MAIN TRANSITION
   ================================================================ */
function openInvitation() {
  const opening = document.getElementById('opening-screen');
  const main    = document.getElementById('main-inv');

  opening.classList.add('hidden');
  main.classList.remove('hidden');
  main.classList.add('visible');

  // Auto-play music
  setTimeout(() => {
    const music = document.getElementById('bg-music');
    music.play().then(() => {
      musicPlaying = true;
      document.getElementById('music-btn').classList.add('playing');
    }).catch(() => {});
  }, 800);

  // Reinit reveal after main is shown
  setTimeout(() => initScrollReveal(), 500);
}

/* ================================================================
   GUEST NAME from URL param
   ================================================================ */
function initGuestName() {
  const params = new URLSearchParams(window.location.search);
  const name   = params.get('to') || params.get('nama') || 'Bapak / Ibu / Saudara/i';
  document.getElementById('guest-name').textContent = decodeURIComponent(name);
}

/* ================================================================
   COUNTDOWN
   ================================================================ */
function initCountdown() {
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  const now  = new Date();
  const diff = WEDDING_DATE - now;

  if (diff <= 0) {
    document.getElementById('cd-days').textContent  = '00';
    document.getElementById('cd-hours').textContent = '00';
    document.getElementById('cd-mins').textContent  = '00';
    document.getElementById('cd-secs').textContent  = '00';
    return;
  }

  const days  = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins  = Math.floor((diff % 3600000)  / 60000);
  const secs  = Math.floor((diff % 60000)    / 1000);

  document.getElementById('cd-days').textContent  = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-mins').textContent  = String(mins).padStart(2, '0');
  document.getElementById('cd-secs').textContent  = String(secs).padStart(2, '0');
}

/* ================================================================
   MUSIC TOGGLE
   ================================================================ */
function toggleMusic() {
  const music = document.getElementById('bg-music');
  const icon  = document.getElementById('music-icon');
  const btn   = document.getElementById('music-btn');

  if (musicPlaying) {
    music.pause();
    icon.className = 'fas fa-pause';
    btn.classList.remove('playing');
  } else {
    music.play().catch(() => {});
    icon.className = 'fas fa-music';
    btn.classList.add('playing');
  }
  musicPlaying = !musicPlaying;
}

/* ================================================================
   SCROLL TO SECTION
   ================================================================ */
function goToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = 80;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
  updateActiveNav(id);
}

function updateActiveNav(activeId) {
  const ids = ['cover','mempelai','lovestory','acara','galeri','hadiah','ucapan'];
  document.querySelectorAll('.floating-nav .nav-btn').forEach((btn, i) => {
    btn.classList.toggle('active', ids[i] === activeId);
  });
}

// Auto-update nav on scroll
window.addEventListener('scroll', () => {
  const sections = ['cover','mempelai','lovestory','acara','galeri','hadiah','ucapan','penutup'];
  const scrollY  = window.scrollY + 200;
  let current = 'cover';

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollY) current = id;
  });

  updateActiveNav(current);
}, { passive: true });

/* ================================================================
   SCROLL REVEAL
   ================================================================ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ================================================================
   PARTICLES
   ================================================================ */
function initParticles() {
  const container = document.getElementById('particles-container');
  if (!container) return;

  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    const x    = Math.random() * 100;
    const dur  = Math.random() * 15 + 10;
    const del  = Math.random() * -20;
    const drift = (Math.random() - 0.5) * 100;

    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${x}%;
      animation-duration:${dur}s;
      animation-delay:${del}s;
      --drift:${drift}px;
      opacity:0.5;
    `;
    container.appendChild(p);
  }
}

/* ================================================================
   PETALS (Opening)
   ================================================================ */
function initPetals() {
  const container = document.getElementById('petals');
  if (!container) return;

  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    const size = Math.random() * 8 + 5;
    const left = Math.random() * 100;
    const dur  = Math.random() * 6 + 5;
    const del  = Math.random() * -10;

    p.style.cssText = `
      width:${size}px; height:${size * 1.4}px;
      left:${left}%;
      animation-duration:${dur}s;
      animation-delay:${del}s;
    `;
    container.appendChild(p);
  }
}

/* ================================================================
   GALLERY
   ================================================================ */
function initGallery() {
  const grid = document.getElementById('galeri-grid');
  if (!grid) return;

  for (let i = 1; i <= TOTAL_PHOTOS; i++) {
    const item = document.createElement('div');
    item.className = 'galeri-item reveal';
    item.onclick   = () => openLightbox(i - 1);

    // Try loading photo, fallback to placeholder
    const img = document.createElement('img');
    img.src   = `Foto${i}.jpg`;
    img.alt   = `Prewedding ${i}`;
    img.loading = 'lazy';
    img.onerror = function() {
      // Replace with placeholder on error
      this.closest('.galeri-item').innerHTML = `
        <div style="width:100%;height:100%;display:flex;flex-direction:column;
          align-items:center;justify-content:center;gap:6px;
          background:linear-gradient(135deg,#0d2554,#1a3a7c);
          color:rgba(201,168,76,0.5);font-size:0.68rem;">
          <i class="fas fa-image" style="font-size:1.8rem;"></i>
          <span>Foto ${i}</span>
        </div>
      `;
    };

    const overlay = document.createElement('div');
    overlay.className = 'galeri-overlay';
    overlay.innerHTML = `<span>Foto ${i}</span>`;

    item.appendChild(img);
    item.appendChild(overlay);
    grid.appendChild(item);
  }

  // Re-run reveal observer
  setTimeout(() => initScrollReveal(), 100);
}

// Lightbox
function openLightbox(idx) {
  lbCurrentIdx = idx;
  const lb = document.getElementById('lightbox');
  lb.classList.add('active');
  updateLightboxImg();
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

function lbPrev(e) {
  e.stopPropagation();
  lbCurrentIdx = (lbCurrentIdx - 1 + TOTAL_PHOTOS) % TOTAL_PHOTOS;
  updateLightboxImg();
}

function lbNext(e) {
  e.stopPropagation();
  lbCurrentIdx = (lbCurrentIdx + 1) % TOTAL_PHOTOS;
  updateLightboxImg();
}

function updateLightboxImg() {
  const img     = document.getElementById('lb-img');
  const caption = document.getElementById('lb-caption');
  img.src = `Foto${lbCurrentIdx + 1}.jpg`;
  img.onerror = () => { img.src = ''; };
  caption.textContent = `Foto ${lbCurrentIdx + 1} / ${TOTAL_PHOTOS}`;
}

// Keyboard nav for lightbox
document.addEventListener('keydown', e => {
  const lb = document.getElementById('lightbox');
  if (!lb || !lb.classList.contains('active')) return;
  if (e.key === 'ArrowLeft')  { lbCurrentIdx = (lbCurrentIdx - 1 + TOTAL_PHOTOS) % TOTAL_PHOTOS; updateLightboxImg(); }
  if (e.key === 'ArrowRight') { lbCurrentIdx = (lbCurrentIdx + 1) % TOTAL_PHOTOS; updateLightboxImg(); }
  if (e.key === 'Escape')     closeLightbox();
});

/* ================================================================
   BANK CARD
   ================================================================ */
function changeBank(owner, value) {
  document.getElementById(`bank-${owner}-display`).textContent = value;
}

function copyRek(elemId) {
  const el  = document.getElementById(elemId);
  if (!el) return;
  const txt = el.textContent.replace(/\s/g, '');
  navigator.clipboard.writeText(txt).then(() => {
    showToast('✓ Nomor rekening berhasil disalin!');
  }).catch(() => {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = txt;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('✓ Nomor rekening berhasil disalin!');
  });
}

/* ================================================================
   UCAPAN — JSONBin.io
   ================================================================ */
async function loadUcapan() {
  const list = document.getElementById('ucapan-list');
  if (!list) return;

  // Skip if not configured
  if (JSONBIN_BIN_ID === 'YOUR_BIN_ID_HERE') {
    list.innerHTML = renderDemoUcapan();
    return;
  }

  try {
    const res  = await fetch(`${JSONBIN_URL}/latest`, {
      headers: {
        'X-Access-Key': JSONBIN_API_KEY,
        'X-Bin-Meta': 'false'
      }
    });
    const data = await res.json();
    const ucapanArr = Array.isArray(data) ? data : (data.ucapan || []);
    renderUcapanList(ucapanArr.reverse());
  } catch (err) {
    list.innerHTML = renderDemoUcapan();
    console.warn('Gagal memuat ucapan:', err);
  }
}

function renderDemoUcapan() {
  const demos = [
    { nama: 'Budi Santoso', pesan: 'Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Bahagia selalu!', hadir: 'Hadir', waktu: new Date().toISOString() },
    { nama: 'Dewi Rahayu', pesan: 'Semoga pernikahan kalian dipenuhi cinta, kebahagiaan, dan keberkahan. Langgeng sampai kakek nenek! 💑', hadir: 'Hadir', waktu: new Date().toISOString() },
    { nama: 'Ahmad Fauzi', pesan: 'Barakallahu lakuma wa baraka alaykuma wa jama\'a baynakuma fi khoir. Selamat ya! 🎊', hadir: 'Tidak Hadir', waktu: new Date().toISOString() },
  ];
  return demos.map(item => buildUcapanCard(item)).join('');
}

function renderUcapanList(arr) {
  const list = document.getElementById('ucapan-list');
  if (!arr.length) {
    list.innerHTML = '<p style="text-align:center;color:var(--silver);padding:2rem;">Belum ada ucapan. Jadilah yang pertama!</p>';
    return;
  }
  list.innerHTML = arr.map(item => buildUcapanCard(item)).join('');
}

function buildUcapanCard(item) {
  const date = item.waktu ? new Date(item.waktu).toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit' }) : '';
  return `
    <div class="uc-item">
      <div class="uc-item-top">
        <span class="uc-name">✨ ${escHtml(item.nama)}</span>
        <span class="uc-hadir">${escHtml(item.hadir || '')}</span>
      </div>
      <p class="uc-pesan">${escHtml(item.pesan)}</p>
      ${date ? `<p class="uc-time">🕐 ${date}</p>` : ''}
    </div>
  `;
}

async function submitUcapan() {
  const nama   = document.getElementById('uc-nama').value.trim();
  const pesan  = document.getElementById('uc-pesan').value.trim();
  const hadir  = document.querySelector('input[name="hadir"]:checked');
  const btn    = document.querySelector('.uf-submit');

  if (!nama)   { showToast('⚠ Masukkan nama Anda'); return; }
  if (!pesan)  { showToast('⚠ Tulis ucapan Anda'); return; }
  if (!hadir)  { showToast('⚠ Pilih kehadiran'); return; }

  const newEntry = {
    nama,
    pesan,
    hadir: hadir.value,
    waktu: new Date().toISOString()
  };

  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';

  // Demo mode if not configured
  if (JSONBIN_BIN_ID === 'YOUR_BIN_ID_HERE') {
    await sleep(1000);
    prependUcapan(newEntry);
    resetForm();
    showToast('💌 Ucapan berhasil dikirim!');
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Kirim Ucapan';
    return;
  }

  try {
    // Get current data
    const getRes = await fetch(`${JSONBIN_URL}/latest`, {
      headers: { 'X-Access-Key': JSONBIN_API_KEY, 'X-Bin-Meta': 'false' }
    });
    let current = await getRes.json();
    let arr = Array.isArray(current) ? current : (current.ucapan || []);
    arr.push(newEntry);

    // Update bin
    await fetch(JSONBIN_URL, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'X-Access-Key': JSONBIN_API_KEY
      },
      body: JSON.stringify(arr)
    });

    prependUcapan(newEntry);
    resetForm();
    showToast('💌 Ucapan berhasil dikirim!');
  } catch (err) {
    showToast('❌ Gagal mengirim, coba lagi.');
    console.error(err);
  }

  btn.disabled = false;
  btn.innerHTML = '<i class="fas fa-paper-plane"></i> Kirim Ucapan';
}

function prependUcapan(item) {
  const list = document.getElementById('ucapan-list');
  const card = document.createElement('div');
  card.innerHTML = buildUcapanCard(item);
  const el = card.firstElementChild;
  el.style.opacity = '0';
  list.insertBefore(el, list.firstChild);
  // Remove loading placeholder
  list.querySelectorAll('.uc-loading').forEach(e => e.remove());
  requestAnimationFrame(() => { el.style.transition = 'opacity 0.5s'; el.style.opacity = '1'; });
}

function resetForm() {
  document.getElementById('uc-nama').value  = '';
  document.getElementById('uc-pesan').value = '';
  const checked = document.querySelector('input[name="hadir"]:checked');
  if (checked) checked.checked = false;
}

/* ================================================================
   HELPERS
   ================================================================ */
function showToast(msg, duration = 3000) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
