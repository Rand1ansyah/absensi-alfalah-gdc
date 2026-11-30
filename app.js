// =========================================================================
// KONFIGURASI SUPABASE — ISI URL & ANON KEY PROJECT MASJID AL-FALAH OPERASIONAL
// =========================================================================
const SUPABASE_URL = "https://hthqbbdghgntvlypmslh.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_t-fLfs6IvFIzklwhGBOejw_MU69u312";
const PENGURUS_PIN = "1234";

const sb =
  window.supabase && SUPABASE_ANON_KEY !== "ISI_ANON_PUBLIC_KEY_ANDA_DI_SINI"
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

const MONTH_NAMES = [
  "JANUARI",
  "FEBRUARI",
  "MARET",
  "APRIL",
  "MEI",
  "JUNI",
  "JULI",
  "AGUSTUS",
  "SEPTEMBER",
  "OKTOBER",
  "NOVEMBER",
  "DESEMBER",
];
const DAY_SHORT = ["M", "S", "S", "R", "K", "J", "S"];
const DAY_FULL = [
  "Ahad",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jum'at",
  "Sabtu",
];
const PRAYER_TIMES = [
  { code: "S", name: "Subuh" },
  { code: "D", name: "Dzuhur" },
  { code: "A", name: "Asar" },
  { code: "M", name: "Magrib" },
  { code: "I", name: "Isya" },
];

const ZONES = [
  {
    id: "ZONA_A",
    code: "Zona A",
    title: "Lantai 1 Dalam, Karpet, Mukenah/Sarung & Kamar Mandi",
    dailyBase: [
      "Membersihkan Kamar Mandi",
      "Membersihkan Lantai 1, Mukenah, Sarung & Al-Qur'an",
      "Membersihkan Lantai 1 Bagian Selatan",
      "Membersihkan Lantai 1 Setengah Bagian Timur",
    ],
    extraByDay: {
      1: ["Vacuum Lantai 1", "Membersihkan Kaca Lantai 1"],
      2: ["Membersihkan Kaca Pintu Lantai 2"],
      3: ["Vacuum Lantai 1", "Membersihkan Gudang"],
      4: ["Membersihkan Ornamen Lantai 1"],
      5: ["Vacuum Lantai 1"],
      6: ["Membersihkan Kipas Angin"],
      0: [
        "Menyiapkan Kajian Subuh Ikhwan",
        "Menyiapkan Kajian Magrib Ikhwan",
        "Membersihkan dan Memangkas Tanaman Hias",
        "Membersihkan Mihrab Imam",
      ],
    },
  },
  {
    id: "ZONA_B",
    code: "Zona B",
    title: "Lantai 2, Teras Utara, Kaca Pembatas & Kamar Mandi",
    dailyBase: [
      "Membersihkan Kamar Mandi",
      "Membersihkan Lantai 2",
      "Membersihkan Lantai 1 Bagian Teras Utara",
      "Membersihkan Lantai 1 Setengah Bagian Timur",
    ],
    extraByDay: {
      1: ["Membersihkan Kaca Lantai 1"],
      2: [
        "Membersihkan Kaca Pintu Lantai 2",
        "Membersihkan Kaca Depan Pembatas",
      ],
      3: ["Membersihkan Gudang"],
      4: ["Membersihkan Ornamen Lantai 1", "Membersihkan Kaca Depan Pembatas"],
      5: ["Membersihkan Kaca Depan Pembatas"],
      6: ["Membersihkan Kipas Angin"],
      0: [
        "Membersihkan Kaca Depan Pembatas",
        "Menyiapkan Kajian Subuh Ikhwan",
        "Menyiapkan Kajian Magrib Ikhwan",
        "Membersihkan dan Memangkas Tanaman Hias",
        "Membersihkan Mihrab Imam",
      ],
    },
  },
  {
    id: "ZONA_C",
    code: "Zona C",
    title: "Taman (Utara, Selatan, Timur), Halaman Luar & Kamar Mandi",
    dailyBase: [
      "Membersihkan Kamar Mandi",
      "Membersihkan Taman Bagian Utara",
      "Membersihkan Taman Bagian Selatan",
      "Membersihkan Taman Bagian Timur",
      "Membersihkan Halaman / Taman Luar Bagian Utara",
    ],
    extraByDay: {
      1: ["Membersihkan Kaca Lantai 1"],
      2: ["Membersihkan Kaca Pintu Lantai 2"],
      3: ["Membersihkan Gudang"],
      4: ["Membersihkan Ornamen Lantai 1"],
      5: [],
      6: ["Membersihkan Kipas Angin"],
      0: [
        "Menyiapkan Kajian Subuh Ikhwan",
        "Menyiapkan Kajian Magrib Ikhwan",
        "Membersihkan dan Memangkas Tanaman Hias",
        "Membersihkan Mihrab Imam",
      ],
    },
  },
];

const AREA_CHECKLISTS = {
  lantai1: {
    title: "Lantai 1 Bagian Dalam",
    zoneId: "ZONA_A",
    tasks: [
      "Membersihkan Mihrab Imam",
      "Menyapu Mihrab Imam",
      "Mengepel Mihrab Imam",
      "Merapihkan Bagian Belakang Mihrab Imam",
      "Membersihkan Mimbar Khatib",
      "Membersihkan Debu-debu di sekitar Mic Wireless",
      "Menyapu Bagian Dalam Lantai 1",
      "Mengepel Bagian Dalam Lantai 1",
      "Vacuum Karpet",
      "Merapihkan Mukenah",
      "Merapihkan Sarung",
      "Merapihkan Lemari Buku Bacaan",
      "Merapihkan Al-Qur'an",
      "Merapihkan Buku Bacaan",
      "Merapihkan Sutrah",
      "Menyapu Lantai Teras Kiri (Selatan) Luar",
      "Mengepel Lantai Teras Kiri (Selatan) Luar",
      "Membersihkan Sampah di Sela-sela Pilar Luar",
    ],
  },
  lantai2: {
    title: "Lantai 2 Bagian Dalam",
    zoneId: "ZONA_B",
    tasks: [
      "Menyapu Lantai",
      "Mengepel Lantai",
      "Membersihkan Stainless Pembatas Lantai 2",
      "Membersihkan Kaca Pembatas",
      "Membersihkan Debu-debu di sekitar Jendela",
      "Menyapu Bagian Tangga Lantai 2",
      "Mengepel Bagian Tangga Lantai 2",
      "Merapihkan Al-Qur'an",
      "Merapihkan Buku Bacaan",
      "Menyapu Lantai Teras Kanan (Utara) Luar",
      "Mengepel Lantai Teras Kanan (Utara) Luar",
      "Membersihkan Sampah di Sela-sela Pilar Luar",
      "Menyapu Bagian Luar Lantai 2",
    ],
  },
  taman: {
    title: "Bagian Taman",
    zoneId: "ZONA_C",
    tasks: [
      "Menyapu Halaman Bagian Dalam Masjid",
      "Mencabuti Rumput Liar di Sekitar Parkir",
      "Membersihkan Tempat Sampah",
      "Mencabuti Rumput Liar di Sekitar Tanaman Pagar dan Hias",
      "Merapihkan Tempat Sampah",
      "Menyiram Tanaman Hias dan Pagar",
      "Menyapu Halaman Bagian Luar Masjid",
      "Membersihkan Tempat Wudhu Luar",
    ],
  },
  km_akhwat: {
    title: "Bagian Kamar Mandi Akhwat (PR)",
    zoneId: "ZONA_B",
    tasks: [
      "Membuang Sampah",
      "Membersihkan Kaca / Cermin",
      "Membersihkan Kloset (Tempat Buang Air Besar)",
      "Mengisi Sabun (Apabila Habis)",
      "Membersihkan Dinding WC",
      "Menyikat Lantai WC dan Tempat Wudhu",
      "Membersihkan Kipas dalam Kamar Mandi",
    ],
  },
  km_ikhwan: {
    title: "Bagian Kamar Mandi Ikhwan (LK)",
    zoneId: "ZONA_A",
    tasks: [
      "Membuang Sampah",
      "Membersihkan Kaca / Cermin",
      "Membersihkan Kloset (Tempat Buang Air Besar)",
      "Mengisi Sabun (Apabila Habis)",
      "Membersihkan Dinding WC",
      "Menyikat Lantai WC dan Tempat Wudhu",
      "Membersihkan / Menyikat Urinoir",
      "Mengganti Air Tanaman Air",
      "Membersihkan Kipas dalam Kamar Mandi",
      "Membersihkan Jendela / Ventilasi Tempat Wudhu",
    ],
  },
};

const STORAGE_KEY = "alfalah_ops_gdc_v2";
const DEFAULT_STATE = {
  roleMode: "pengurus",
  pengurusUnlocked: true,
  selectedMonth: 10, // November
  selectedYear: 2026,
  personnel: [
    {
      id: 1,
      role: "imam",
      name: "Ustadz Ayyub Muhammad",
      whatsapp: "087884001264",
      default_off_day: 3,
      sort_order: 1,
    },
    {
      id: 2,
      role: "marbot",
      name: "Saiful Anwar",
      whatsapp: "085216241674",
      default_off_day: null,
      sort_order: 1,
    },
    {
      id: 3,
      role: "marbot",
      name: "Fatah Al-Hariry",
      whatsapp: "08551997300",
      default_off_day: null,
      sort_order: 2,
    },
    {
      id: 4,
      role: "marbot",
      name: "Rifki Alfiansyah",
      whatsapp: "083872815902",
      default_off_day: null,
      sort_order: 3,
    },
  ],
  imamRecords: {},
  imamNotes: {},
  marbotChecks: {},
  areaChecks: {},
  customRotations: {},
  feedbackLogs: [],
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch (e) {
    console.error(e);
  }
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function setSyncStatus(text) {
  const el = document.getElementById("syncStatusText");
  if (el) el.textContent = text;
}

function getDaysInMonth(y, m) {
  return new Date(y, m + 1, 0).getDate();
}
function getDayOfWeek(y, m, d) {
  return new Date(y, m, d).getDay();
}
function getMonthKey(y = state.selectedYear, m = state.selectedMonth) {
  return `${y}-${String(m + 1).padStart(2, "0")}`;
}

function getImams() {
  return state.personnel.filter((p) => p.role === "imam");
}
function getMarbots() {
  return state.personnel.filter((p) => p.role === "marbot");
}

function formatWaNumber(raw) {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.startsWith("0")) d = "62" + d.slice(1);
  if (!d.startsWith("62")) d = "62" + d;
  return d;
}

function getRotationForMonth(
  year = state.selectedYear,
  month = state.selectedMonth,
) {
  const key = getMonthKey(year, month);
  if (state.customRotations[key]) return state.customRotations[key];
  const marbots = getMarbots();
  const count = marbots.length || 1;
  const totalMonths = (year - 2026) * 12 + month;
  const shift = ((totalMonths % count) + count) % count;
  return {
    ZONA_A: marbots[(0 + shift) % count]?.id ?? 2,
    ZONA_B: marbots[(1 + shift) % count]?.id ?? 3,
    ZONA_C: marbots[(2 + shift) % count]?.id ?? 4,
  };
}

function getZoneForMarbotId(
  marbotId,
  year = state.selectedYear,
  month = state.selectedMonth,
) {
  const rot = getRotationForMonth(year, month);
  if (rot.ZONA_A === marbotId) return ZONES[0];
  if (rot.ZONA_B === marbotId) return ZONES[1];
  if (rot.ZONA_C === marbotId) return ZONES[2];
  return ZONES[0];
}

// =========================================================================
// SINKRONISASI SUPABASE
// =========================================================================
async function syncFromSupabase() {
  if (!sb) {
    setSyncStatus(
      "Mode Lokal / Offline (Isi SUPABASE_ANON_KEY di app.js untuk sinkron cloud)",
    );
    return;
  }
  setSyncStatus("Menyinkronkan data dari Supabase...");
  const mKey = getMonthKey();

  const { data: persons } = await sb
    .from("ops_personnel")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");
  if (persons && persons.length > 0) {
    state.personnel = persons;
  }

  const { data: att } = await sb
    .from("ops_imam_attendance")
    .select("*")
    .eq("month_key", mKey);
  if (att) {
    att.forEach((r) => {
      const k = `${r.month_key}_${r.imam_id}_${r.day_num}_${r.prayer_code}`;
      state.imamRecords[k] = r.status || "";
      if (r.note)
        state.imamNotes[`${r.month_key}_${r.imam_id}_${r.prayer_code}`] =
          r.note;
    });
  }

  const { data: chk } = await sb
    .from("ops_marbot_checklists")
    .select("*")
    .eq("month_key", mKey);
  if (chk) {
    chk.forEach((r) => {
      if (r.checklist_type === "marbot_daily") {
        const k = `${r.month_key}_${r.marbot_id}_${r.day_num}_${r.task_ref}_${r.shift_code}`;
        state.marbotChecks[k] = !!r.is_checked;
      } else if (r.checklist_type === "area_monthly") {
        const k = `${r.month_key}_${r.area_key}_${r.shift_code}_${r.task_ref}_${r.day_num}`;
        state.areaChecks[k] = !!r.is_checked;
      }
    });
  }

  const { data: logs } = await sb
    .from("ops_feedback_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(20);
  if (logs) {
    state.feedbackLogs = logs.map((l) => ({
      recipientName: l.recipient_name,
      recipientRole: l.recipient_role,
      waNumber: l.recipient_wa,
      senderRole: l.sender_role,
      category: l.category,
      message: l.message,
      createdAt: l.created_at,
    }));
  }

  saveState();
  setSyncStatus("Terhubung ke Supabase — Masjid Al-Falah Operasional");
  renderAll();
}

// =========================================================================
// INISIALISASI & EVENT LISTENERS
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  const yearSelect = document.getElementById("yearSelect");
  for (let y = 2025; y <= 2030; y++) {
    const o = document.createElement("option");
    o.value = y;
    o.textContent = y;
    yearSelect.appendChild(o);
  }
  document.getElementById("monthSelect").value = state.selectedMonth;
  yearSelect.value = state.selectedYear;
  document.getElementById("roleModeSelect").value = state.roleMode;

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".nav-tab")
        .forEach((t) => t.classList.remove("active"));
      document
        .querySelectorAll(".tab-panel")
        .forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  document.getElementById("roleModeSelect").addEventListener("change", (e) => {
    state.roleMode = e.target.value;
    state.pengurusUnlocked = state.roleMode === "pengurus";
    saveState();
    applyRoleMode();
    renderAll();
  });

  document.getElementById("monthSelect").addEventListener("change", (e) => {
    state.selectedMonth = parseInt(e.target.value, 10);
    saveState();
    syncFromSupabase();
    renderAll();
  });

  document.getElementById("yearSelect").addEventListener("change", (e) => {
    state.selectedYear = parseInt(e.target.value, 10);
    saveState();
    syncFromSupabase();
    renderAll();
  });

  document
    .getElementById("btnRefreshCloud")
    .addEventListener("click", syncFromSupabase);
  document
    .getElementById("imamSelect")
    .addEventListener("change", renderImamTab);
  document
    .getElementById("imamOffDaySelect")
    .addEventListener("change", renderImamTab);
  document
    .getElementById("btnFillImamDefault")
    .addEventListener("click", autoFillImamMonth);
  document
    .getElementById("btnClearImamMonth")
    ?.addEventListener("click", async () => {
      const mKey = getMonthKey();
      const imamId = parseInt(
        document.getElementById("imamSelect").value || "1",
        10,
      );
      if (!confirm("Hapus semua absensi Imam di bulan ini?")) return;

      Object.keys(state.imamRecords).forEach((k) => {
        if (k.startsWith(`${mKey}_${imamId}_`)) delete state.imamRecords[k];
      });
      saveState();
      renderImamTab();

      if (sb) {
        await sb
          .from("ops_imam_attendance")
          .delete()
          .eq("month_key", mKey)
          .eq("imam_id", imamId);
      }
    });
  document
    .getElementById("marbotSelect")
    .addEventListener("change", renderMarbotTab);
  document
    .getElementById("marbotWeekFilter")
    .addEventListener("change", renderMarbotTab);
  document
    .getElementById("areaSelect")
    .addEventListener("change", renderAreaTab);
  document
    .getElementById("areaShiftSelect")
    .addEventListener("change", renderAreaTab);

  document
    .getElementById("waFeedbackForm")
    .addEventListener("submit", async (e) => {
      e.preventDefault();
      const sel = document.getElementById("waRecipientSelect");
      const opt = sel.options[sel.selectedIndex];
      const message = document.getElementById("waMessageInput").value.trim();
      if (!message) return;

      const item = {
        recipientId: parseInt(opt.dataset.id, 10),
        recipientName: opt.dataset.name,
        recipientRole: opt.dataset.role,
        waNumber: opt.dataset.wa,
        senderRole: document.getElementById("waSenderSelect").value,
        category: document.getElementById("waCategorySelect").value,
        message,
        createdAt: new Date().toISOString(),
      };

      state.feedbackLogs.unshift(item);
      saveState();
      renderWaTab();

      if (sb) {
        await sb.from("ops_feedback_logs").insert({
          recipient_id: item.recipientId || null,
          recipient_name: item.recipientName,
          recipient_role: item.recipientRole,
          recipient_wa: item.waNumber,
          sender_role: item.senderRole,
          category: item.category,
          message: item.message,
        });
      }

      const text =
        `Assalamu'alaikum *${item.recipientName}* (${item.recipientRole} Masjid Al-Falah GDC)\n` +
        `Kategori: *${item.category}*\nDari: *${item.senderRole}*\n\n${item.message}`;
      window.open(
        `https://wa.me/${formatWaNumber(item.waNumber)}?text=${encodeURIComponent(text)}`,
        "_blank",
      );
      document.getElementById("waMessageInput").value = "";
    });

  document.getElementById("btnUnlockPin").addEventListener("click", () => {
    if (document.getElementById("pinInput").value === PENGURUS_PIN) {
      state.pengurusUnlocked = true;
      saveState();
      renderSettingsTab();
    } else {
      alert("PIN salah.");
    }
  });

  document
    .getElementById("btnAddPerson")
    .addEventListener("click", async () => {
      const role = document.getElementById("newPersonRole").value;
      const name = document.getElementById("newPersonName").value.trim();
      const whatsapp = document.getElementById("newPersonWa").value.trim();
      if (!name || !whatsapp) return;

      const newPerson = {
        id: Date.now(),
        role,
        name,
        whatsapp,
        default_off_day: role === "imam" ? 3 : null,
        sort_order: state.personnel.length + 1,
      };
      state.personnel.push(newPerson);
      saveState();
      document.getElementById("newPersonName").value = "";
      document.getElementById("newPersonWa").value = "";
      renderAll();

      if (sb) {
        await sb.from("ops_personnel").insert({
          role,
          name,
          whatsapp,
          default_off_day: newPerson.default_off_day,
          sort_order: newPerson.sort_order,
        });
        await syncFromSupabase();
      }
    });

  document.getElementById("btnResetRotation").addEventListener("click", () => {
    state.customRotations = {};
    saveState();
    renderAll();
  });

  applyRoleMode();
  renderAll();
  syncFromSupabase();
});

function applyRoleMode() {
  document.body.classList.remove(
    "role-imam-mode",
    "role-marbot-mode",
    "role-restricted",
  );
  if (state.roleMode === "imam") {
    document.body.classList.add("role-imam-mode", "role-restricted");
  } else if (state.roleMode === "marbot") {
    document.body.classList.add("role-marbot-mode", "role-restricted");
  }
}

function renderAll() {
  const imams = getImams();
  const marbots = getMarbots();

  const imamSel = document.getElementById("imamSelect");
  const prevImam = imamSel.value;
  imamSel.innerHTML = imams
    .map((p) => `<option value="${p.id}">${p.name}</option>`)
    .join("");
  if (prevImam && imams.some((p) => String(p.id) === String(prevImam)))
    imamSel.value = prevImam;

  const mbSel = document.getElementById("marbotSelect");
  const prevMb = mbSel.value;
  mbSel.innerHTML = marbots
    .map((p) => {
      const z = getZoneForMarbotId(p.id);
      return `<option value="${p.id}">${p.name} (${z.code})</option>`;
    })
    .join("");
  if (prevMb && marbots.some((p) => String(p.id) === String(prevMb)))
    mbSel.value = prevMb;

  renderImamTab();
  renderMarbotTab();
  renderAreaTab();
  renderWaTab();
  renderSettingsTab();
}

// =========================================================================
// TAB 1: IMAM
// =========================================================================
function renderImamTab() {
  const year = state.selectedYear;
  const month = state.selectedMonth;
  const days = getDaysInMonth(year, month);
  const mKey = getMonthKey(year, month);
  const imams = getImams();
  const imamId = parseInt(
    document.getElementById("imamSelect").value || (imams[0]?.id ?? 1),
    10,
  );
  const imamObj = imams.find((p) => p.id === imamId) || imams[0];
  const offDay = parseInt(
    document.getElementById("imamOffDaySelect").value ||
      (imamObj?.default_off_day ?? 3),
    10,
  );

  document.getElementById("imamOffDayText").textContent = DAY_FULL[offDay];
  document.getElementById("imamPeriodLabel").textContent =
    `BULAN : ${MONTH_NAMES[month]} ${year} — ${imamObj ? imamObj.name : "Imam"}`;

  let hadir = 0,
    badal = 0,
    jumatHadir = new Set(),
    totalJumat = 0;
  for (let d = 1; d <= days; d++)
    if (getDayOfWeek(year, month, d) === 5) totalJumat++;

  let html = `<thead><tr><th rowspan="2" class="sticky-col">WAKTU</th>`;
  for (let d = 1; d <= days; d++) {
    const dow = getDayOfWeek(year, month, d);
    html += `<th class="${dow === 0 ? "col-sunday" : dow === 5 ? "col-friday" : ""}">${DAY_SHORT[dow]}</th>`;
  }
  html += `<th rowspan="2">KETERANGAN</th></tr><tr>`;
  for (let d = 1; d <= days; d++) {
    const dow = getDayOfWeek(year, month, d);
    html += `<th class="${dow === 0 ? "col-sunday" : dow === 5 ? "col-friday" : ""}">${d}</th>`;
  }
  html += `</tr></thead><tbody>`;

  PRAYER_TIMES.forEach((p) => {
    html += `<tr><td class="sticky-col"><strong>${p.code}</strong> ${p.name}</td>`;
    for (let d = 1; d <= days; d++) {
      const dow = getDayOfWeek(year, month, d);
      const key = `${mKey}_${imamId}_${d}_${p.code}`;
      const st = state.imamRecords[key] || "";
      if (st === "hadir") {
        hadir++;
        if (dow === 5 && p.code === "D") jumatHadir.add(d);
      }
      if (st === "badal") badal++;

      const sym =
        st === "hadir"
          ? "✓"
          : st === "badal"
            ? "B"
            : st === "libur"
              ? "L"
              : st === "izin"
                ? "I"
                : "·";
      const cls =
        st === "hadir"
          ? "status-hadir"
          : st === "badal"
            ? "status-badal"
            : st === "libur"
              ? "status-libur"
              : st === "izin"
                ? "status-izin"
                : "";
      html += `<td class="imam-cell ${cls}" data-key="${key}" data-day="${d}" data-prayer="${p.code}">${sym}</td>`;
    }
    const nKey = `${mKey}_${imamId}_${p.code}`;
    html += `<td><input type="text" class="note-input" data-nkey="${nKey}" data-prayer="${p.code}" value="${state.imamNotes[nKey] || ""}" placeholder="Catatan..." /></td></tr>`;
  });
  html += `</tbody>`;
  document.getElementById("imamTable").innerHTML = html;

  const jOk = jumatHadir.size >= 3;
  document.getElementById("imamKpiGrid").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Hadir Utama</div><div class="kpi-value">${hadir}</div><div class="kpi-sub">Sesi shalat</div></div>
    <div class="kpi-card"><div class="kpi-label">Badal</div><div class="kpi-value">${badal}</div><div class="kpi-sub">Senin-Kamis Dzuhur/Asar</div></div>
    <div class="kpi-card ${jOk ? "" : "warn"}"><div class="kpi-label">Jum'at</div><div class="kpi-value">${jumatHadir.size}/${totalJumat}</div><div class="kpi-sub">Min. 3x Jum'at</div></div>
  `;

  document.querySelectorAll(".imam-cell").forEach((cell) => {
    cell.addEventListener("click", async () => {
      const k = cell.dataset.key;
      const order = ["", "hadir", "badal", "libur", "izin"];
      const next =
        order[(order.indexOf(state.imamRecords[k] || "") + 1) % order.length];
      state.imamRecords[k] = next;
      saveState();
      renderImamTab();
      if (sb) {
        await sb.from("ops_imam_attendance").upsert(
          {
            month_key: mKey,
            imam_id: imamId,
            day_num: parseInt(cell.dataset.day, 10),
            prayer_code: cell.dataset.prayer,
            status: next,
            note:
              state.imamNotes[`${mKey}_${imamId}_${cell.dataset.prayer}`] || "",
            updated_at: new Date().toISOString(),
          },
          { onConflict: "month_key,imam_id,day_num,prayer_code" },
        );
      }
    });
  });
}

async function autoFillImamMonth() {
  const year = state.selectedYear,
    month = state.selectedMonth,
    days = getDaysInMonth(year, month);
  const mKey = getMonthKey(year, month);
  const imams = getImams();
  const imamId = parseInt(
    document.getElementById("imamSelect").value || (imams[0]?.id ?? 1),
    10,
  );
  const offDay = parseInt(
    document.getElementById("imamOffDaySelect").value,
    10,
  );
  const rows = [];

  for (let d = 1; d <= days; d++) {
    const dow = getDayOfWeek(year, month, d);
    PRAYER_TIMES.forEach((p) => {
      const st = dow === offDay ? "libur" : "hadir";
      state.imamRecords[`${mKey}_${imamId}_${d}_${p.code}`] = st;
      rows.push({
        month_key: mKey,
        imam_id: imamId,
        day_num: d,
        prayer_code: p.code,
        status: st,
      });
    });
  }
  saveState();
  renderImamTab();
  if (sb && rows.length) {
    await sb
      .from("ops_imam_attendance")
      .upsert(rows, { onConflict: "month_key,imam_id,day_num,prayer_code" });
  }
}

// =========================================================================
// TAB 2: CEKLIS MARBOT (ROLING BULANAN)
// =========================================================================
function renderMarbotTab() {
  const year = state.selectedYear,
    month = state.selectedMonth,
    days = getDaysInMonth(year, month);
  const mKey = getMonthKey(year, month);
  const marbots = getMarbots();
  const mbId = parseInt(
    document.getElementById("marbotSelect").value || (marbots[0]?.id ?? 2),
    10,
  );
  const mbObj = marbots.find((p) => p.id === mbId) || marbots[0];
  const zone = getZoneForMarbotId(mbId, year, month);

  const nextM = (month + 1) % 12;
  const nextY = month === 11 ? year + 1 : year;
  const nextZone = getZoneForMarbotId(mbId, nextY, nextM);

  document.getElementById("marbotPeriodLabel").textContent =
    `BULAN ${MONTH_NAMES[month]} ${year} — ${mbObj ? mbObj.name.toUpperCase() : ""}`;
  document.getElementById("marbotRotationBanner").innerHTML = `
    <div>Zona Bulan Ini: <strong>${zone.code} — ${zone.title}</strong></div>
    <div>Bulan Depan (${MONTH_NAMES[nextM]}): <strong>${nextZone.code}</strong></div>
  `;

  const wf = document.getElementById("marbotWeekFilter").value;
  let sDay = 1,
    eDay = days;
  if (wf === "w1") {
    sDay = 1;
    eDay = Math.min(7, days);
  }
  if (wf === "w2") {
    sDay = 8;
    eDay = Math.min(14, days);
  }
  if (wf === "w3") {
    sDay = 15;
    eDay = Math.min(21, days);
  }
  if (wf === "w4") {
    sDay = 22;
    eDay = Math.min(28, days);
  }
  if (wf === "w5") {
    sDay = 29;
    eDay = days;
  }

  let html = "",
    total = 0,
    done = 0;
  [1, 2, 3, 4, 5, 6, 0].forEach((dow) => {
    const dates = [];
    for (let d = sDay; d <= eDay; d++)
      if (getDayOfWeek(year, month, d) === dow) dates.push(d);
    if (!dates.length) return;

    const tasks = [...zone.dailyBase, ...(zone.extraByDay[dow] || [])];
    html += `<thead><tr><th rowspan="2" class="sticky-col">Hari ${DAY_FULL[dow]}</th>${dates.map((d) => `<th colspan="2">Tgl ${d}</th>`).join("")}</tr><tr>${dates.map(() => `<th>P</th><th>S</th>`).join("")}</tr></thead><tbody>`;

    tasks.forEach((tName, tIdx) => {
      html += `<tr><td class="task-name-cell sticky-col">${tName}</td>`;
      dates.forEach((d) => {
        ["P", "S"].forEach((sh) => {
          const k = `${mKey}_${mbId}_${d}_${tIdx}_${sh}`;
          const checked = !!state.marbotChecks[k];
          total++;
          if (checked) done++;
          html += `<td class="chk-cell" data-k="${k}" data-day="${d}" data-shift="${sh}" data-task="${tIdx}">
            <span class="chk-box ${checked ? "checked" : ""}">✓</span>
          </td>`;
        });
      });
      html += `</tr>`;
    });
    html += `</tbody>`;
  });

  document.getElementById("marbotTable").innerHTML = html;
  const pct = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("marbotKpiGrid").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Zona Aktif</div><div class="kpi-value" style="font-size:15px;">${zone.code}</div><div class="kpi-sub">${mbObj?.name || ""}</div></div>
    <div class="kpi-card"><div class="kpi-label">Selesai</div><div class="kpi-value">${done}/${total}</div><div class="kpi-sub">Sesi Pagi &amp; Sore</div></div>
    <div class="kpi-card"><div class="kpi-label">Capaian</div><div class="kpi-value">${pct}%</div><div class="kpi-sub">Bulan ${MONTH_NAMES[month]}</div></div>
  `;

  document.querySelectorAll("#marbotTable .chk-cell").forEach((cell) => {
    cell.addEventListener("click", async () => {
      const k = cell.dataset.k;
      const nextVal = !state.marbotChecks[k];
      state.marbotChecks[k] = nextVal;
      saveState();
      renderMarbotTab();
      if (sb) {
        await sb.from("ops_marbot_checklists").upsert(
          {
            checklist_type: "marbot_daily",
            month_key: mKey,
            marbot_id: mbId,
            area_key: zone.id,
            day_num: parseInt(cell.dataset.day, 10),
            shift_code: cell.dataset.shift,
            task_ref: `t_${cell.dataset.task}`,
            is_checked: nextVal,
            updated_at: new Date().toISOString(),
          },
          {
            onConflict:
              "checklist_type,month_key,marbot_id,area_key,day_num,shift_code,task_ref",
          },
        );
      }
    });
  });
}

// =========================================================================
// TAB 3: CEKLIS PER BAGIAN
// =========================================================================
function renderAreaTab() {
  const year = state.selectedYear,
    month = state.selectedMonth,
    days = getDaysInMonth(year, month);
  const mKey = getMonthKey(year, month);
  const areaKey = document.getElementById("areaSelect").value;
  const shift = document.getElementById("areaShiftSelect").value;
  const area = AREA_CHECKLISTS[areaKey];
  const rot = getRotationForMonth(year, month);
  const picId = rot[area.zoneId];
  const pic = state.personnel.find((p) => p.id === picId);

  document.getElementById("areaPeriodLabel").textContent =
    `MASJID AL FALAH GRAND DEPOK CITY — BULAN ${MONTH_NAMES[month]} ${year}`;
  document.getElementById("areaPicBox").innerHTML = `
    <div><strong>${area.title}</strong> | Penanggung Jawab Bulan Ini: <strong>${pic ? pic.name : "-"}</strong></div>
    <div>Shift: <strong>${shift === "P" ? "Pagi (P)" : "Sore (S)"}</strong></div>
  `;

  let html = `<thead><tr><th rowspan="2">No</th><th rowspan="2" class="sticky-col">BAGIAN YANG DIBERSIHKAN</th><th colspan="${days}">Tanggal</th></tr><tr>`;
  for (let d = 1; d <= days; d++) html += `<th>${d}</th>`;
  html += `</tr></thead><tbody>`;

  area.tasks.forEach((t, idx) => {
    html += `<tr><td>${idx + 1}</td><td class="sticky-col">${t}</td>`;
    for (let d = 1; d <= days; d++) {
      const k = `${mKey}_${areaKey}_${shift}_${idx}_${d}`;
      const ch = !!state.areaChecks[k];
      html += `<td class="chk-cell" data-k="${k}" data-day="${d}" data-task="${idx}"><span class="chk-box ${ch ? "checked" : ""}">✓</span></td>`;
    }
    html += `</tr>`;
  });
  html += `</tbody>`;
  document.getElementById("areaTable").innerHTML = html;

  document.querySelectorAll("#areaTable .chk-cell").forEach((cell) => {
    cell.addEventListener("click", async () => {
      const k = cell.dataset.k;
      const nextVal = !state.areaChecks[k];
      state.areaChecks[k] = nextVal;
      saveState();
      renderAreaTab();
      if (sb) {
        await sb.from("ops_marbot_checklists").upsert(
          {
            checklist_type: "area_monthly",
            month_key: mKey,
            marbot_id: picId || null,
            area_key: areaKey,
            day_num: parseInt(cell.dataset.day, 10),
            shift_code: shift,
            task_ref: `area_${cell.dataset.task}`,
            is_checked: nextVal,
            updated_at: new Date().toISOString(),
          },
          {
            onConflict:
              "checklist_type,month_key,marbot_id,area_key,day_num,shift_code,task_ref",
          },
        );
      }
    });
  });
}

// =========================================================================
// TAB 4: SARAN & MASUKAN VIA WHATSAPP
// =========================================================================
function renderWaTab() {
  const sel = document.getElementById("waRecipientSelect");
  sel.innerHTML = state.personnel
    .map((p) => {
      const roleLabel = p.role === "imam" ? "Imam" : "Marbot";
      return `<option data-id="${p.id}" data-name="${p.name}" data-role="${roleLabel}" data-wa="${p.whatsapp}">${roleLabel}: ${p.name} (${p.whatsapp})</option>`;
    })
    .join("");

  document.getElementById("quickContactsList").innerHTML = state.personnel
    .map((p) => {
      const roleLabel = p.role === "imam" ? "Imam" : "Marbot";
      const quickUrl = `https://wa.me/${formatWaNumber(p.whatsapp)}?text=${encodeURIComponent(`Assalamu'alaikum *${p.name}* (${roleLabel} Masjid Al-Falah GDC), `)}`;
      return `<div class="contact-card">
      <div><strong>${p.name}</strong><br/><span style="font-size:11.5px;color:#64748b;">${roleLabel} • ${p.whatsapp}</span></div>
      <a class="btn btn-sm btn-secondary" href="${quickUrl}" target="_blank" rel="noopener">WA</a>
    </div>`;
    })
    .join("");

  document.getElementById("feedbackHistoryList").innerHTML =
    (state.feedbackLogs || [])
      .slice(0, 10)
      .map(
        (item) => `
    <li>
      <div>
        <strong>Ke: ${item.recipientName}</strong> (${item.category})<br/>
        <span>${item.message}</span>
      </div>
      <span style="font-size:11px;color:#64748b;">${item.senderRole}</span>
    </li>
  `,
      )
      .join("") || `<li>Belum ada riwayat saran tercatat.</li>`;
}

// =========================================================================
// TAB 5: KONTROL PENGURUS
// =========================================================================
function renderSettingsTab() {
  const gate = document.getElementById("pinGateCard");
  const panel = document.getElementById("pengurusPanel");
  if (!state.pengurusUnlocked) {
    gate.style.display = "block";
    panel.style.display = "none";
    return;
  }
  gate.style.display = "none";
  panel.style.display = "grid";

  document.getElementById("personnelManageList").innerHTML = state.personnel
    .map(
      (p) => `
    <li>
      <span><strong>${p.name}</strong> (${p.role.toUpperCase()}) — WA: ${p.whatsapp}</span>
      <span style="font-size:11px;color:#64748b;">ID #${p.id}</span>
    </li>
  `,
    )
    .join("");

  const marbots = getMarbots();
  const year = state.selectedYear;
  let mHtml = `<thead><tr><th>Bulan</th><th>Zona A</th><th>Zona B</th><th>Zona C</th></tr></thead><tbody>`;
  for (let m = 0; m < 12; m++) {
    const rot = getRotationForMonth(year, m);
    const mKey = getMonthKey(year, m);
    mHtml += `<tr><td style="text-align:left;">${MONTH_NAMES[m]}</td>`;
    ["ZONA_A", "ZONA_B", "ZONA_C"].forEach((zKey) => {
      mHtml += `<td><select class="rot-sel" data-mkey="${mKey}" data-zkey="${zKey}">
        ${marbots.map((mb) => `<option value="${mb.id}" ${rot[zKey] === mb.id ? "selected" : ""}>${mb.name}</option>`).join("")}
      </select></td>`;
    });
    mHtml += `</tr>`;
  }
  mHtml += `</tbody>`;
  document.getElementById("rotationMatrixTable").innerHTML = mHtml;

  document.querySelectorAll(".rot-sel").forEach((s) => {
    s.addEventListener("change", () => {
      const mk = s.dataset.mkey;
      const [yStr, mStr] = mk.split("-");
      const cur = {
        ...getRotationForMonth(parseInt(yStr, 10), parseInt(mStr, 10) - 1),
      };
      cur[s.dataset.zkey] = parseInt(s.value, 10);
      state.customRotations[mk] = cur;
      saveState();
      renderAll();
    });
  });
}
