// =====================================================================
// DATABASE PORTAL UJIAN ONLINE — SMAN 1 CIDAHU (AUTO HARI & JAM WIB)
//
// Mode `status`:
// - 'auto'     : Otomatis ikut Hari & Jam WIB sekarang
//                * Belum masuk hari/jam mulai -> Terkunci
//                * Di hari & rentang jam (misal 07.00–08.30) -> Aktif
//                * Sudah lewat jam selesai -> Selesai
// - 'active'   : Dipaksa Aktif (bisa diakses sesuai kunci kelas)
// - 'locked'   : Dipaksa Terkunci
// - 'finished' : Dipaksa Selesai
// =====================================================================

const EXAM_SCHEDULES = [
  {
    id: 'x3-selasa',
    day: 'Selasa',
    className: 'X3',
    time: '07.00–08.30',
    subject: 'Matematika',
    teacherName: 'Guru Matematika SMAN 1 Cidahu',
    teacherPhoto: 'https://ui-avatars.com/api/?name=Guru+X3&background=0F172A&color=22D3EE&bold=true',
    notes: 'Sesi otomatis terbuka pada hari Selasa pukul 07.00–08.30 WIB. Masukkan kunci khusus kelas X3.',
    accessCode: 'KUNCIX3',
    status: 'auto',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x2-rabu',
    day: 'Rabu',
    className: 'X2',
    time: '07.00–08.30',
    subject: 'Matematika',
    teacherName: 'Guru Matematika SMAN 1 Cidahu',
    teacherPhoto: 'https://ui-avatars.com/api/?name=Guru+X2&background=0F172A&color=22D3EE&bold=true',
    notes: 'Sesi otomatis terbuka pada hari Rabu pukul 07.00–08.30 WIB. Masukkan kunci khusus kelas X2.',
    accessCode: 'KUNCIX2',
    status: 'auto',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x10-rabu',
    day: 'Rabu',
    className: 'X10',
    time: '08.30–10.00',
    subject: 'Matematika',
    teacherName: 'Guru Matematika SMAN 1 Cidahu',
    teacherPhoto: 'https://ui-avatars.com/api/?name=Guru+X10&background=0F172A&color=22D3EE&bold=true',
    notes: 'Sesi otomatis terbuka pada hari Rabu pukul 08.30–10.00 WIB. Masukkan kunci khusus kelas X10.',
    accessCode: 'KUNCIX10',
    status: 'auto',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x9-kamis',
    day: 'Kamis',
    className: 'X9',
    time: '07.00–08.30',
    subject: 'Matematika',
    teacherName: 'Guru Matematika SMAN 1 Cidahu',
    teacherPhoto: 'https://ui-avatars.com/api/?name=Guru+X9&background=0F172A&color=22D3EE&bold=true',
    notes: 'Sesi otomatis terbuka pada hari Kamis pukul 07.00–08.30 WIB. Masukkan kunci khusus kelas X9.',
    accessCode: 'KUNCIX9',
    status: 'auto',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x7-kamis',
    day: 'Kamis',
    className: 'X7',
    time: '08.30–10.00',
    subject: 'Matematika',
    teacherName: 'Guru Matematika SMAN 1 Cidahu',
    teacherPhoto: 'https://ui-avatars.com/api/?name=Guru+X7&background=0F172A&color=22D3EE&bold=true',
    notes: 'Sesi otomatis terbuka pada hari Kamis pukul 08.30–10.00 WIB. Masukkan kunci khusus kelas X7.',
    accessCode: 'KUNCIX7',
    status: 'auto',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x5-kamis',
    day: 'Kamis',
    className: 'X5',
    time: '10.45–12.25',
    subject: 'Matematika',
    teacherName: 'Guru Matematika SMAN 1 Cidahu',
    teacherPhoto: 'https://ui-avatars.com/api/?name=Guru+X5&background=0F172A&color=22D3EE&bold=true',
    notes: 'Sesi otomatis terbuka pada hari Kamis pukul 10.45–12.25 WIB. Masukkan kunci khusus kelas X5.',
    accessCode: 'KUNCIX5',
    status: 'auto',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x11-jumat',
    day: 'Jumat',
    className: 'X11',
    time: '08.30–10.00',
    subject: 'Matematika',
    teacherName: 'Guru Matematika SMAN 1 Cidahu',
    teacherPhoto: 'https://ui-avatars.com/api/?name=Guru+X11&background=0F172A&color=22D3EE&bold=true',
    notes: 'Sesi otomatis terbuka pada hari Jumat pukul 08.30–10.00 WIB. Masukkan kunci khusus kelas X11.',
    accessCode: 'KUNCIX11',
    status: 'auto',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  }
];

// =====================================================================
// HELPER WAKTU WIB & STATUS OTOMATIS
// =====================================================================
const DAY_INDEX_MAP = {
  Minggu: 0,
  Senin: 1,
  Selasa: 2,
  Rabu: 3,
  Kamis: 4,
  Jumat: 5,
  Sabtu: 6
};

function getWIBNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).formatToParts(new Date());

  const map = {};
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = p.value;
  }

  const weekdayMap = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6
  };

  const hour = parseInt(map.hour === '24' ? '0' : map.hour, 10) || 0;
  const minute = parseInt(map.minute, 10) || 0;
  const second = parseInt(map.second, 10) || 0;

  return {
    dayIndex: weekdayMap[map.weekday] ?? 0,
    minutesOfDay: hour * 60 + minute,
    timeStr: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`,
    shortTime: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
  };
}

function parseTimeRangeToMinutes(timeRangeStr) {
  if (!timeRangeStr || typeof timeRangeStr !== 'string') return null;
  const normalized = timeRangeStr.replace(/\s+/g, '').replace(/[–—-]/g, '-');
  const parts = normalized.split('-');
  if (parts.length !== 2) return null;

  const toMin = (raw) => {
    const clean = raw.replace('.', ':');
    const [h, m] = clean.split(':').map((n) => parseInt(n, 10));
    if (Number.isNaN(h) || Number.isNaN(m)) return null;
    return h * 60 + m;
  };

  const startMin = toMin(parts[0]);
  const endMin = toMin(parts[1]);
  if (startMin === null || endMin === null) return null;
  return { startMin, endMin };
}

function resolveScheduleStatus(item) {
  const manual = (item.status || 'auto').toLowerCase();
  if (manual === 'active' || manual === 'locked' || manual === 'finished') {
    return manual;
  }

  const now = getWIBNow();
  const targetDay = DAY_INDEX_MAP[item.day];
  const range = parseTimeRangeToMinutes(item.time);

  if (targetDay === undefined || !range) return 'locked';

  if (now.dayIndex < targetDay) return 'locked';
  if (now.dayIndex > targetDay) return 'finished';

  // Hari yang sama: cek jam mulai & jam selesai
  if (now.minutesOfDay < range.startMin) return 'locked';
  if (now.minutesOfDay > range.endMin) return 'finished';
  return 'active';
}

// =====================================================================
// LOGIKA HALAMAN & VERIFIKASI KUNCI PER KELAS
// =====================================================================
let selectedDay = 'Semua';
let searchQuery = '';
let activeSchedule = null;
let failedAttempts = 0;

const gridEl = document.getElementById('schedule-grid');
const emptyStateEl = document.getElementById('empty-state');
const modalEl = document.getElementById('verify-modal');

function getStatusBadge(status) {
  if (status === 'active') {
    return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
      <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Aktif
    </span>`;
  }
  if (status === 'finished') {
    return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
      Selesai
    </span>`;
  }
  return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
    Terkunci
  </span>`;
}

function renderSchedules() {
  if (!gridEl || !emptyStateEl) return;

  const filtered = EXAM_SCHEDULES.filter((item) => {
    const matchDay = selectedDay === 'Semua' || item.day === selectedDay;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.className.toLowerCase().includes(q) ||
      item.subject.toLowerCase().includes(q) ||
      item.teacherName.toLowerCase().includes(q);
    return matchDay && matchQuery;
  });

  if (filtered.length === 0) {
    gridEl.innerHTML = '';
    emptyStateEl.classList.remove('hidden');
    return;
  }

  emptyStateEl.classList.add('hidden');
  gridEl.innerHTML = filtered.map((item) => {
    const currentStatus = resolveScheduleStatus(item);
    return `
      <article class="exam-card bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4 shadow-2xs">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-lg bg-[#070c18] text-cyan-300 text-xs font-extrabold tracking-wide">
                Kelas ${item.className}
              </span>
              <span class="text-xs font-semibold text-slate-500">${item.day}</span>
            </div>
            ${getStatusBadge(currentStatus)}
          </div>

          <h3 class="text-lg font-extrabold text-slate-900">${item.subject}</h3>
          <p class="text-xs font-semibold text-blue-600 mt-1 flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>${item.time} WIB</span>
          </p>
        </div>

        <div class="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 min-w-0">
            <img
              src="${item.teacherPhoto}"
              alt="${item.teacherName}"
              onerror="this.src='https://ui-avatars.com/api/?name=Guru&background=0F172A&color=22D3EE&bold=true'"
              class="w-9 h-9 rounded-full object-cover bg-slate-100 shrink-0"
            />
            <div class="min-w-0">
              <p class="text-[11px] text-slate-400 font-medium">Guru Pengampu</p>
              <p class="text-xs font-bold text-slate-700 truncate">${item.teacherName}</p>
            </div>
          </div>

          <button
            type="button"
            onclick="openVerifyModal('${item.id}')"
            class="px-3.5 py-2 rounded-xl bg-[#070c18] hover:bg-blue-600 text-white text-xs font-bold transition shrink-0 cursor-pointer"
          >
            Masuk Sesi
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function openVerifyModal(id) {
  const schedule = EXAM_SCHEDULES.find((s) => s.id === id);
  if (!schedule || !modalEl) return;

  activeSchedule = schedule;
  failedAttempts = 0;

  document.getElementById('modal-badge').textContent = `Kelas ${schedule.className} • ${schedule.day}`;
  document.getElementById('modal-title').textContent = `Ujian ${schedule.subject}`;

  const photoEl = document.getElementById('modal-teacher-photo');
  photoEl.onerror = () => {
    photoEl.src = 'https://ui-avatars.com/api/?name=Guru&background=0F172A&color=22D3EE&bold=true';
  };
  photoEl.src = schedule.teacherPhoto;

  document.getElementById('modal-subject').textContent = `${schedule.subject} — Kelas ${schedule.className}`;
  document.getElementById('modal-teacher').textContent = schedule.teacherName;
  document.getElementById('modal-time').textContent = `${schedule.day}, ${schedule.time} WIB`;
  document.getElementById('modal-notes').textContent = schedule.notes || `Masukkan kunci akses khusus kelas ${schedule.className}.`;

  const codeInput = document.getElementById('access-code-input');
  const feedbackEl = document.getElementById('verify-feedback');
  const gformBox = document.getElementById('gform-action-box');
  const submitBtn = document.getElementById('verify-submit-btn');

  codeInput.value = '';
  codeInput.disabled = false;
  submitBtn.disabled = false;
  feedbackEl.className = 'hidden';
  feedbackEl.textContent = '';
  gformBox.classList.add('hidden');

  modalEl.classList.remove('hidden');
  modalEl.classList.add('flex');
  setTimeout(() => codeInput.focus(), 50);
}

function closeVerifyModal() {
  if (!modalEl) return;
  modalEl.classList.add('hidden');
  modalEl.classList.remove('flex');
  activeSchedule = null;
}

document.querySelectorAll('.day-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedDay = btn.dataset.day;
    document.querySelectorAll('.day-tab').forEach((b) => {
      b.className = 'day-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition whitespace-nowrap bg-white text-slate-700 hover:bg-slate-50 border border-slate-300 cursor-pointer';
    });
    btn.className = 'day-tab active px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap bg-[#070c18] text-white shadow-sm cursor-pointer';
    renderSchedules();
  });
});

const searchInput = document.getElementById('search-class');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderSchedules();
  });
}

const closeModalBtn = document.getElementById('close-modal');
if (closeModalBtn) closeModalBtn.addEventListener('click', closeVerifyModal);

if (modalEl) {
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) closeVerifyModal();
  });
}

const verifyForm = document.getElementById('verify-form');
if (verifyForm) {
  verifyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!activeSchedule) return;

    const feedbackEl = document.getElementById('verify-feedback');
    const gformBox = document.getElementById('gform-action-box');
    const gformBtn = document.getElementById('gform-link-btn');
    const inputVal = document.getElementById('access-code-input').value.trim().toUpperCase();
    const expectedCode = String(activeSchedule.accessCode || '').trim().toUpperCase();
    const liveStatus = resolveScheduleStatus(activeSchedule);

    gformBox.classList.add('hidden');

    if (liveStatus === 'locked') {
      feedbackEl.className = 'p-3.5 rounded-xl text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200';
      feedbackEl.textContent = `Sesi ujian kelas ${activeSchedule.className} belum dibuka (jadwal: ${activeSchedule.day}, ${activeSchedule.time} WIB).`;
      return;
    }

    if (liveStatus === 'finished') {
      feedbackEl.className = 'p-3.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200';
      feedbackEl.textContent = `Sesi ujian kelas ${activeSchedule.className} sudah berakhir (${activeSchedule.day}, ${activeSchedule.time} WIB).`;
      return;
    }

    if (!inputVal) {
      feedbackEl.className = 'p-3.5 rounded-xl text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200';
      feedbackEl.textContent = `Masukkan kunci akses khusus untuk kelas ${activeSchedule.className}.`;
      return;
    }

    if (inputVal === expectedCode) {
      failedAttempts = 0;
      feedbackEl.className = 'p-3.5 rounded-xl text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200';
      feedbackEl.textContent = `Kunci akses kelas ${activeSchedule.className} benar! Klik tombol di bawah untuk masuk ke soal.`;
      gformBtn.href = activeSchedule.gformUrl;
      gformBox.classList.remove('hidden');
    } else {
      failedAttempts++;
      feedbackEl.className = 'p-3.5 rounded-xl text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200';
      feedbackEl.textContent = `Kunci salah untuk kelas ${activeSchedule.className} (gagal ${failedAttempts}x). Gunakan kunci khusus kelas ${activeSchedule.className}.`;
    }
  });
}

let lastMinuteSeen = -1;

function updateClockAndAutoStatus() {
  const now = getWIBNow();
  const liveClockEl = document.getElementById('live-clock');
  const heroClockEl = document.getElementById('hero-clock');
  if (liveClockEl) liveClockEl.textContent = `${now.timeStr} WIB`;
  if (heroClockEl) heroClockEl.textContent = `${now.shortTime} WIB`;

  // Refresh kartu otomatis setiap pergantian menit agar status Terkunci -> Aktif -> Selesai update sendiri
  if (now.minutesOfDay !== lastMinuteSeen) {
    lastMinuteSeen = now.minutesOfDay;
    renderSchedules();
  }
}

const footerYearEl = document.getElementById('footer-year');
if (footerYearEl) footerYearEl.textContent = new Date().getFullYear();

updateClockAndAutoStatus();
setInterval(updateClockAndAutoStatus, 1000);
