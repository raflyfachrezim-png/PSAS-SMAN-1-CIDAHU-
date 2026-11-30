// =====================================================================
// DATABASE PORTAL PSAS MATEMATIKA — RAHAYU KARTINI | SMAN 1 CIDAHU
// Edit bagian `EXAM_SCHEDULES` di bawah ini untuk mengubah:
// - accessCode   : kunci masuk khusus per kelas
// - status       : 'active' (bisa dibuka) | 'locked' (terkunci) | 'finished' (selesai)
// - teacherPhoto : URL foto guru atau path file di repo (misal 'guru/rahayu.jpg')
//                  Kosongkan ('') jika ingin pakai avatar inisial 'RK'
// - gformUrl     : link Google Form soal
// =====================================================================

const TEACHER_NAME = 'Rahayu Kartini';
const TEACHER_PHOTO = ''; // Kosongkan = pakai avatar RK. Isi URL/path foto jika sudah ada foto asli.

// Avatar SVG inisial RK (langsung tampil tanpa nunggu server luar)
const RK_AVATAR_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="48" fill="#0f172a"/>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#22d3ee" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="34" font-weight="800">RK</text>
    </svg>`
  );

function getTeacherPhotoUrl(customPhoto) {
  const clean = typeof customPhoto === 'string' ? customPhoto.trim() : '';
  return clean ? clean : RK_AVATAR_SVG;
}

const EXAM_SCHEDULES = [
  {
    id: 'x3-selasa',
    day: 'Selasa',
    className: 'X3',
    time: '07.00–08.30',
    subject: 'Matematika',
    teacherName: TEACHER_NAME,
    teacherPhoto: TEACHER_PHOTO,
    notes: 'PSAS Matematika kelas X3. Masukkan kunci akses khusus kelas X3 dari pengawas.',
    accessCode: 'KUNCIX3',
    status: 'active',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x12-rabu',
    day: 'Rabu',
    className: 'X12',
    time: '07.00–08.30',
    subject: 'Matematika',
    teacherName: TEACHER_NAME,
    teacherPhoto: TEACHER_PHOTO,
    notes: 'PSAS Matematika kelas X12. Masukkan kunci akses khusus kelas X12 dari pengawas.',
    accessCode: 'KUNCIX12',
    status: 'active',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x10-rabu',
    day: 'Rabu',
    className: 'X10',
    time: '08.30–10.00',
    subject: 'Matematika',
    teacherName: TEACHER_NAME,
    teacherPhoto: TEACHER_PHOTO,
    notes: 'PSAS Matematika kelas X10. Masukkan kunci akses khusus kelas X10 dari pengawas.',
    accessCode: 'KUNCIX10',
    status: 'active',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x9-kamis',
    day: 'Kamis',
    className: 'X9',
    time: '07.00–08.30',
    subject: 'Matematika',
    teacherName: TEACHER_NAME,
    teacherPhoto: TEACHER_PHOTO,
    notes: 'PSAS Matematika kelas X9. Masukkan kunci akses khusus kelas X9 dari pengawas.',
    accessCode: 'KUNCIX9',
    status: 'active',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x7-kamis',
    day: 'Kamis',
    className: 'X7',
    time: '08.30–10.00',
    subject: 'Matematika',
    teacherName: TEACHER_NAME,
    teacherPhoto: TEACHER_PHOTO,
    notes: 'PSAS Matematika kelas X7. Masukkan kunci akses khusus kelas X7 dari pengawas.',
    accessCode: 'KUNCIX7',
    status: 'active',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x5-kamis',
    day: 'Kamis',
    className: 'X5',
    time: '10.45–12.15',
    subject: 'Matematika',
    teacherName: TEACHER_NAME,
    teacherPhoto: TEACHER_PHOTO,
    notes: 'PSAS Matematika kelas X5. Masukkan kunci akses khusus kelas X5 dari pengawas.',
    accessCode: 'KUNCIX5',
    status: 'active',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x11-jumat',
    day: 'Jumat',
    className: 'X11',
    time: '08.30–10.00',
    subject: 'Matematika',
    teacherName: TEACHER_NAME,
    teacherPhoto: TEACHER_PHOTO,
    notes: 'PSAS Matematika kelas X11. Masukkan kunci akses khusus kelas X11 dari pengawas.',
    accessCode: 'KUNCIX11',
    status: 'active',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x8-jumat',
    day: 'Jumat',
    className: 'X8',
    time: '10.00–11.30',
    subject: 'Matematika',
    teacherName: TEACHER_NAME,
    teacherPhoto: TEACHER_PHOTO,
    notes: 'PSAS Matematika kelas X8. Masukkan kunci akses khusus kelas X8 dari pengawas.',
    accessCode: 'KUNCIX8',
    status: 'active',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x4-senin',
    day: 'Senin',
    className: 'X4',
    time: '07.00–08.30',
    subject: 'Matematika',
    teacherName: TEACHER_NAME,
    teacherPhoto: TEACHER_PHOTO,
    notes: 'PSAS Matematika kelas X4. Masukkan kunci akses khusus kelas X4 dari pengawas.',
    accessCode: 'KUNCIX4',
    status: 'active',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  },
  {
    id: 'x6-senin',
    day: 'Senin',
    className: 'X6',
    time: '08.30–10.00',
    subject: 'Matematika',
    teacherName: TEACHER_NAME,
    teacherPhoto: TEACHER_PHOTO,
    notes: 'PSAS Matematika kelas X6. Masukkan kunci akses khusus kelas X6 dari pengawas.',
    accessCode: 'KUNCIX6',
    status: 'active',
    gformUrl: 'https://forms.gle/jPdvBJL2cNeRK4HF9'
  }
];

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
    const photoSrc = getTeacherPhotoUrl(item.teacherPhoto);
    return `
      <article class="exam-card bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4 shadow-2xs">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-cyan-300 text-xs font-extrabold tracking-wide">
                Kelas ${item.className}
              </span>
              <span class="text-xs font-semibold text-slate-500">${item.day}</span>
            </div>
            ${getStatusBadge(item.status)}
          </div>

          <h3 class="text-lg font-extrabold text-slate-900">${item.subject}</h3>
          <p class="text-xs font-semibold text-blue-700 mt-1 flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>${item.time} WIB</span>
          </p>
        </div>

        <div class="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 min-w-0">
            <img
              src="${photoSrc}"
              alt="${item.teacherName}"
              onerror="this.onerror=null;this.src='${RK_AVATAR_SVG}'"
              class="w-9 h-9 rounded-full object-cover bg-slate-900 shrink-0"
            />
            <div class="min-w-0">
              <p class="text-[11px] text-slate-400 font-medium">Guru Pengampu</p>
              <p class="text-xs font-bold text-slate-700 truncate">${item.teacherName}</p>
            </div>
          </div>

          <button
            type="button"
            onclick="openVerifyModal('${item.id}')"
            class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-xs font-bold transition shrink-0 cursor-pointer"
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
  document.getElementById('modal-title').textContent = `PSAS ${schedule.subject}`;

  const photoEl = document.getElementById('modal-teacher-photo');
  photoEl.onerror = () => {
    photoEl.onerror = null;
    photoEl.src = RK_AVATAR_SVG;
  };
  photoEl.src = getTeacherPhotoUrl(schedule.teacherPhoto);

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
    btn.className = 'day-tab active px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap bg-slate-900 text-white shadow-xs cursor-pointer';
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

    gformBox.classList.add('hidden');

    if (activeSchedule.status === 'locked') {
      feedbackEl.className = 'p-3.5 rounded-xl text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200';
      feedbackEl.textContent = `Sesi ujian kelas ${activeSchedule.className} masih terkunci. Tunggu sampai pengawas membuka sesi.`;
      return;
    }

    if (activeSchedule.status === 'finished') {
      feedbackEl.className = 'p-3.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200';
      feedbackEl.textContent = `Sesi ujian kelas ${activeSchedule.className} sudah selesai.`;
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

function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  const shortTime = timeStr.slice(0, 5);
  const liveClockEl = document.getElementById('live-clock');
  const heroClockEl = document.getElementById('hero-clock');
  if (liveClockEl) liveClockEl.textContent = `${timeStr} WIB`;
  if (heroClockEl) heroClockEl.textContent = `${shortTime} WIB`;
}

const footerYearEl = document.getElementById('footer-year');
if (footerYearEl) footerYearEl.textContent = new Date().getFullYear();

updateClock();
setInterval(updateClock, 1000);
renderSchedules();
