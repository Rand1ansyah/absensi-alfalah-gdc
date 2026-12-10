const SUPABASE_URL = "https://hthqbbdghgntvlypmslh.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh0aHFiYmRnaGdudHZseXBtc2xoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMTg0NzksImV4cCI6MjExMTU5NDQ3OX0.oF9LXnGh2wNKtG795GSKoKyDCQtzalembr2_BAWvUNQ";

const ADMIN_PIN = "Admin123"; // PIN khusus Admin (Kontrol Penuh)
const IMAM_PIN = "Imam123"; // PIN khusus Imam untuk mengisi absensi
const MARBOT_PIN = "Marbot123"; // PIN khusus Marbot untuk mengisi ceklis kerja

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

const DEFAULT_ZONES = [
  {
    id: "ZONA_A",
    code: "Zona A",
    title: "Lantai 1 Dalam",
    dailyBase: [
      { name: "Membersihkan Kamar Mandi", freq: "daily" },
      {
        name: "Membersihkan Lantai 1, Mukenah, Sarung & Al-Qur'an",
        freq: "daily",
      },
      { name: "Membersihkan Lantai 1 Bagian Selatan", freq: "daily" },
      { name: "Membersihkan Lantai 1 Setengah Bagian Timur", freq: "daily" },
    ],
    extraByDay: {
      1: [
        { name: "Vacuum Lantai 1", freq: "weekly" },
        { name: "Membersihkan Kaca Lantai 1", freq: "weekly" },
      ],
      2: [{ name: "Membersihkan Kaca Pintu Lantai 2", freq: "weekly" }],
      3: [
        { name: "Vacuum Lantai 1", freq: "weekly" },
        { name: "Membersihkan Gudang", freq: "biweekly" },
      ],
      4: [{ name: "Membersihkan Ornamen Lantai 1", freq: "biweekly" }],
      5: [{ name: "Vacuum Lantai 1", freq: "weekly" }],
      6: [{ name: "Membersihkan Kipas Angin", freq: "biweekly" }],
      0: [
        { name: "Menyiapkan Kajian Subuh Ikhwan", freq: "weekly" },
        { name: "Menyiapkan Kajian Magrib Ikhwan", freq: "weekly" },
        { name: "Membersihkan dan Memangkas Tanaman Hias", freq: "weekly" },
        { name: "Membersihkan Mihrab Imam", freq: "weekly" },
      ],
    },
  },
  {
    id: "ZONA_B",
    code: "Zona B",
    title: "Lantai 2 Dalam",
    dailyBase: [
      { name: "Membersihkan Kamar Mandi", freq: "daily" },
      { name: "Membersihkan Lantai 2", freq: "daily" },
      { name: "Membersihkan Lantai 1 Bagian Teras Utara", freq: "daily" },
      { name: "Membersihkan Lantai 1 Setengah Bagian Timur", freq: "daily" },
    ],
    extraByDay: {
      1: [{ name: "Membersihkan Kaca Lantai 1", freq: "weekly" }],
      2: [
        { name: "Membersihkan Kaca Pintu Lantai 2", freq: "weekly" },
        { name: "Membersihkan Kaca Depan Pembatas", freq: "weekly" },
      ],
      3: [{ name: "Membersihkan Gudang", freq: "biweekly" }],
      4: [
        { name: "Membersihkan Ornamen Lantai 1", freq: "biweekly" },
        { name: "Membersihkan Kaca Depan Pembatas", freq: "weekly" },
      ],
      5: [{ name: "Membersihkan Kaca Depan Pembatas", freq: "weekly" }],
      6: [{ name: "Membersihkan Kipas Angin", freq: "biweekly" }],
      0: [
        { name: "Membersihkan Kaca Depan Pembatas", freq: "weekly" },
        { name: "Menyiapkan Kajian Subuh Ikhwan", freq: "weekly" },
        { name: "Menyiapkan Kajian Magrib Ikhwan", freq: "weekly" },
        { name: "Membersihkan dan Memangkas Tanaman Hias", freq: "weekly" },
        { name: "Membersihkan Mihrab Imam", freq: "weekly" },
      ],
    },
  },
  {
    id: "ZONA_C",
    code: "Zona C",
    title: "Taman (Utara, Selatan, Timur), Halaman Luar",
    dailyBase: [
      { name: "Membersihkan Kamar Mandi", freq: "daily" },
      { name: "Membersihkan Taman Bagian Utara", freq: "daily" },
      { name: "Membersihkan Taman Bagian Selatan", freq: "daily" },
      { name: "Membersihkan Taman Bagian Timur", freq: "daily" },
      {
        name: "Membersihkan Halaman / Taman Luar Bagian Utara",
        freq: "daily",
      },
    ],
    extraByDay: {
      1: [{ name: "Membersihkan Kaca Lantai 1", freq: "weekly" }],
      2: [{ name: "Membersihkan Kaca Pintu Lantai 2", freq: "weekly" }],
      3: [{ name: "Membersihkan Gudang", freq: "biweekly" }],
      4: [{ name: "Membersihkan Ornamen Lantai 1", freq: "biweekly" }],
      5: [],
      6: [{ name: "Membersihkan Kipas Angin", freq: "biweekly" }],
      0: [
        { name: "Menyiapkan Kajian Subuh Ikhwan", freq: "weekly" },
        { name: "Menyiapkan Kajian Magrib Ikhwan", freq: "weekly" },
        { name: "Membersihkan dan Memangkas Tanaman Hias", freq: "weekly" },
        { name: "Membersihkan Mihrab Imam", freq: "weekly" },
      ],
    },
  },
];

const DEFAULT_AREA_CHECKLISTS = {
  lantai1: {
    title: "Lantai 1 Bagian Dalam",
    zoneId: "ZONA_A",
    tasks: [
      { name: "Membersihkan Mihrab Imam", freq: "daily" },
      { name: "Menyapu Mihrab Imam", freq: "daily" },
      { name: "Mengepel Mihrab Imam", freq: "daily" },
      { name: "Merapihkan Bagian Belakang Mihrab Imam", freq: "daily" },
      { name: "Membersihkan Mimbar Khatib", freq: "weekly" },
      { name: "Membersihkan Debu-debu di sekitar Mic Wireless", freq: "daily" },
      { name: "Menyapu Bagian Dalam Lantai 1", freq: "daily" },
      { name: "Mengepel Bagian Dalam Lantai 1", freq: "daily" },
      { name: "Vacuum Karpet", freq: "weekly" },
      { name: "Merapihkan Mukenah", freq: "daily" },
      { name: "Merapihkan Sarung", freq: "daily" },
      { name: "Merapihkan Lemari Buku Bacaan", freq: "weekly" },
      { name: "Merapihkan Al-Qur'an", freq: "daily" },
      { name: "Merapihkan Buku Bacaan", freq: "daily" },
      { name: "Merapihkan Sutrah", freq: "daily" },
      { name: "Menyapu Lantai Teras Kiri (Selatan) Luar", freq: "daily" },
      { name: "Mengepel Lantai Teras Kiri (Selatan) Luar", freq: "daily" },
      { name: "Membersihkan Sampah di Sela-sela Pilar Luar", freq: "daily" },
    ],
  },
  lantai2: {
    title: "Lantai 2 Bagian Dalam",
    zoneId: "ZONA_B",
    tasks: [
      { name: "Menyapu Lantai", freq: "daily" },
      { name: "Mengepel Lantai", freq: "daily" },
      { name: "Membersihkan Stainless Pembatas Lantai 2", freq: "weekly" },
      { name: "Membersihkan Kaca Pembatas", freq: "weekly" },
      { name: "Membersihkan Debu-debu di sekitar Jendela", freq: "weekly" },
      { name: "Menyapu Bagian Tangga Lantai 2", freq: "daily" },
      { name: "Mengepel Bagian Tangga Lantai 2", freq: "daily" },
      { name: "Merapihkan Al-Qur'an", freq: "daily" },
      { name: "Merapihkan Buku Bacaan", freq: "daily" },
      { name: "Menyapu Lantai Teras Kanan (Utara) Luar", freq: "daily" },
      { name: "Mengepel Lantai Teras Kanan (Utara) Luar", freq: "daily" },
      { name: "Membersihkan Sampah di Sela-sela Pilar Luar", freq: "daily" },
      { name: "Menyapu Bagian Luar Lantai 2", freq: "daily" },
    ],
  },
  taman: {
    title: "Bagian Taman",
    zoneId: "ZONA_C",
    tasks: [
      { name: "Menyapu Halaman Bagian Dalam Masjid", freq: "daily" },
      { name: "Mencabuti Rumput Liar di Sekitar Parkir", freq: "weekly" },
      { name: "Membersihkan Tempat Sampah", freq: "daily" },
      {
        name: "Mencabuti Rumput Liar di Sekitar Tanaman Pagar dan Hias",
        freq: "weekly",
      },
      { name: "Merapihkan Tempat Sampah", freq: "daily" },
      { name: "Menyiram Tanaman Hias dan Pagar", freq: "daily" },
      { name: "Menyapu Halaman Bagian Luar Masjid", freq: "daily" },
      { name: "Membersihkan Tempat Wudhu Luar", freq: "daily" },
    ],
  },
  km_akhwat: {
    title: "Bagian Kamar Mandi Akhwat (PR)",
    zoneId: "ZONA_B",
    tasks: [
      { name: "Membuang Sampah", freq: "daily" },
      { name: "Membersihkan Kaca / Cermin", freq: "daily" },
      { name: "Membersihkan Kloset (Tempat Buang Air Besar)", freq: "daily" },
      { name: "Mengisi Sabun (Apabila Habis)", freq: "daily" },
      { name: "Membersihkan Dinding WC", freq: "weekly" },
      { name: "Menyikat Lantai WC dan Tempat Wudhu", freq: "daily" },
      { name: "Membersihkan Kipas dalam Kamar Mandi", freq: "biweekly" },
    ],
  },
  km_ikhwan: {
    title: "Bagian Kamar Mandi Ikhwan (LK)",
    zoneId: "ZONA_A",
    tasks: [
      { name: "Membuang Sampah", freq: "daily" },
      { name: "Membersihkan Kaca / Cermin", freq: "daily" },
      { name: "Membersihkan Kloset (Tempat Buang Air Besar)", freq: "daily" },
      { name: "Mengisi Sabun (Apabila Habis)", freq: "daily" },
      { name: "Membersihkan Dinding WC", freq: "weekly" },
      { name: "Menyikat Lantai WC dan Tempat Wudhu", freq: "daily" },
      { name: "Membersihkan / Menyikat Urinoir", freq: "daily" },
      { name: "Mengganti Air Tanaman Air", freq: "weekly" },
      { name: "Membersihkan Kipas dalam Kamar Mandi", freq: "biweekly" },
      {
        name: "Membersihkan Jendela / Ventilasi Tempat Wudhu",
        freq: "biweekly",
      },
    ],
  },
};

function normalizeTaskItem(item, fallbackFreq = "daily") {
  if (typeof item === "string") {
    return { name: item, freq: fallbackFreq };
  }
  return {
    name: item?.name || "",
    freq: item?.freq || fallbackFreq,
  };
}

function getZonesConfig() {
  const source =
    state.customZones && Array.isArray(state.customZones)
      ? state.customZones
      : DEFAULT_ZONES;
  return source.map((z) => {
    const extra = {};
    for (let d = 0; d <= 6; d++) {
      extra[d] = (z.extraByDay?.[d] || []).map((t) =>
        normalizeTaskItem(t, "weekly"),
      );
    }
    return {
      ...z,
      dailyBase: (z.dailyBase || []).map((t) => normalizeTaskItem(t, "daily")),
      extraByDay: extra,
    };
  });
}

function getAreaChecklistsConfig() {
  const source = state.customAreas || DEFAULT_AREA_CHECKLISTS;
  const result = {};
  Object.keys(DEFAULT_AREA_CHECKLISTS).forEach((key) => {
    const base = source[key] || DEFAULT_AREA_CHECKLISTS[key];
    result[key] = {
      ...base,
      tasks: (base.tasks || []).map((t) => normalizeTaskItem(t, "daily")),
    };
  });
  return result;
}

function getFreqBadgeHtml(freq) {
  if (freq === "weekly") {
    return `<span class="freq-badge freq-weekly">Per 1 Pekan</span>`;
  }
  if (freq === "biweekly") {
    return `<span class="freq-badge freq-biweekly">Per 2 Pekan (Pekan 1 &amp; 3)</span>`;
  }
  if (freq === "biweekly_even") {
    return `<span class="freq-badge freq-biweekly">Per 2 Pekan (Pekan 2 &amp; 4)</span>`;
  }
  return `<span class="freq-badge freq-daily">Harian</span>`;
}

function isDateActiveForFreq(dayNum, freq, weekMode = "auto") {
  if (!freq || freq === "daily") return true;
  const weekOfMonth = Math.ceil(dayNum / 7); // 1..5

  // Jika admin memilih pekan manual (1, 2, 3, 4, atau 5)
  if (weekMode && weekMode !== "auto") {
    return weekOfMonth === parseInt(weekMode, 10);
  }

  // Jika mode Otomatis
  if (freq === "biweekly") {
    return weekOfMonth % 2 === 1; // Pekan 1, 3, 5
  }
  if (freq === "biweekly_even") {
    return weekOfMonth % 2 === 0; // Pekan 2, 4
  }
  return true; // weekly
}
const STORAGE_KEY = "alfalah_ops_gdc_v2";
const DEFAULT_STATE = {
  roleMode: "viewer", // Default: Pengurus / Jama'ah (Lihat Saja)
  adminUnlocked: false,
  imamUnlocked: false,
  marbotUnlocked: false,
  selectedMonth: new Date().getMonth(),
  selectedYear: new Date().getFullYear(),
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
      id: 4,
      role: "marbot",
      name: "Rifki Alfiansyah",
      whatsapp: "083872815902",
      default_off_day: null,
      sort_order: 1,
    },
    {
      id: 3,
      role: "marbot",
      name: "Fatah Al-Hariry",
      whatsapp: "08551997380",
      default_off_day: null,
      sort_order: 2,
    },
    {
      id: 2,
      role: "marbot",
      name: "Saiful Anwar",
      whatsapp: "085216241674",
      default_off_day: null,
      sort_order: 3,
    },
  ],
  imamRecords: {},
  imamNotes: {},
  imamIzinReasons: {},
  marbotChecks: {},
  areaChecks: {},
  customRotations: {},
  customZones: null,
  customAreas: null,
  feedbackLogs: [],
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.roleMode === "pengurus") {
        parsed.roleMode = "viewer";
        parsed.adminUnlocked = false;
      }
      return {
        ...DEFAULT_STATE,
        ...parsed,
        selectedMonth: new Date().getMonth(),
        selectedYear: new Date().getFullYear(),
      };
    }
  } catch (e) {
    console.error(e);
  }
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  scheduleAdminConfigSync();
}
function canEditImamAttendance() {
  return (
    (state.roleMode === "imam" && state.imamUnlocked) ||
    (state.roleMode === "admin" && state.adminUnlocked)
  );
}

function canEditMarbotChecklist() {
  return (
    (state.roleMode === "marbot" && state.marbotUnlocked) ||
    (state.roleMode === "admin" && state.adminUnlocked)
  );
}

function isAdminActive() {
  return state.roleMode === "admin" && state.adminUnlocked;
}

function getChecklistDateLockMessage(year, month, day) {
  if (isAdminActive()) return "";

  const selectedDate = new Date(year, month, day);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (selectedDate > today) return "Belum bisa diisi sebelum tanggal berlangsung";
  if (selectedDate < today) return "Tidak bisa diisi karena tanggal sudah lewat";
  return "";
}

function setSyncStatus(text) {
  // Tidak menimpa subjudul header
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
  const zones = getZonesConfig();
  const rot = getRotationForMonth(year, month);
  if (rot.ZONA_A === marbotId) return zones[0];
  if (rot.ZONA_B === marbotId) return zones[1];
  if (rot.ZONA_C === marbotId) return zones[2];
  return zones[0];
}

// =========================================================================
// SINKRONISASI SUPABASE
// =========================================================================
async function pushAdminConfigToSupabase() {
  if (!sb || !isAdminActive()) return;
  try {
    const configPayload = JSON.stringify({
      rollingOffset: state.rollingOffset || 0,
      customZones: state.customZones || null,
      customAreas: state.customAreas || null,
      imamLiburDays: state.imamLiburDays || {},
      updatedAt: new Date().toISOString(),
    });
    await sb
      .from("ops_feedback_logs")
      .delete()
      .eq("category", "__APP_CONFIG__");
    await sb.from("ops_feedback_logs").insert([
      {
        recipient_name: "SYSTEM_CONFIG",
        recipient_role: "admin",
        recipient_wa: "-",
        sender_role: "admin",
        category: "__APP_CONFIG__",
        message: configPayload,
      },
    ]);
  } catch (e) {
    console.warn("Gagal sinkron konfigurasi admin ke cloud:", e);
  }
}

let adminConfigSyncTimer = null;
function scheduleAdminConfigSync() {
  if (!isAdminActive()) return;
  clearTimeout(adminConfigSyncTimer);
  adminConfigSyncTimer = setTimeout(() => {
    pushAdminConfigToSupabase();
  }, 600);
}

const pendingMarbotChecks = new Map();
const pendingAreaChecks = new Map();
const pendingMarbotLibur = new Map();

async function flushPendingAreaChecks() {
  if (!sb || pendingAreaChecks.size === 0) return;

  const areaKeys = Object.keys(getAreaChecklistsConfig());
  for (const [key, value] of pendingAreaChecks.entries()) {
    const monthKey = key.slice(0, 7);
    let matched = null;

    for (const areaKey of areaKeys) {
      for (const shift of ["P", "S"]) {
        const prefix = `${monthKey}_${areaKey}_${shift}_`;
        if (!key.startsWith(prefix)) continue;
        const parts = key.slice(prefix.length).split("_");
        if (parts.length !== 2) continue;
        matched = {
          areaKey,
          shift,
          taskIndex: parseInt(parts[0], 10),
          dayNum: parseInt(parts[1], 10),
        };
        break;
      }
      if (matched) break;
    }
    if (!matched) continue;

    const [year, monthNum] = monthKey.split("-").map(Number);
    const area = getAreaChecklistsConfig()[matched.areaKey];
    const picId = getRotationForMonth(year, monthNum - 1)[area.zoneId] || null;
    const taskRef =
      value === "cross"
        ? `CROSS__area_${matched.taskIndex}`
        : value === "libur"
          ? `LIBUR__area_${matched.taskIndex}`
          : `area_${matched.taskIndex}`;

    try {
      const { error: delErr } = await sb
        .from("ops_marbot_checklists")
        .delete()
        .eq("checklist_type", "area_monthly")
        .eq("month_key", monthKey)
        .eq("area_key", matched.areaKey)
        .eq("day_num", matched.dayNum)
        .eq("shift_code", matched.shift)
        .in("task_ref", [
          `area_${matched.taskIndex}`,
          `CROSS__area_${matched.taskIndex}`,
          `LIBUR__area_${matched.taskIndex}`,
        ]);
      if (delErr) throw delErr;

      if (value === true || value === "cross" || value === "libur") {
        const { error: upsertErr } = await sb
          .from("ops_marbot_checklists")
          .insert([
            {
              checklist_type: "area_monthly",
              month_key: monthKey,
              marbot_id: picId || null,
              area_key: matched.areaKey,
              day_num: matched.dayNum,
              shift_code: matched.shift,
              task_ref: taskRef,
              is_checked: value === true,
              updated_at: new Date().toISOString(),
            },
          ]);
        if (upsertErr) throw upsertErr;
      }
      pendingAreaChecks.delete(key);
    } catch (error) {
      console.warn("Gagal mengirim ulang ceklis bagian:", error);
    }
  }
}

async function syncFromSupabase() {
  if (!sb) {
    setSyncStatus("Mode Lokal / Offline");
    return;
  }
  if (isUserCurrentlyTyping()) {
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
  Object.keys(state.imamRecords).forEach((k) => {
    if (k.startsWith(mKey + "_")) delete state.imamRecords[k];
  });
  if (att) {
    att.forEach((r) => {
      const k = `${r.month_key}_${r.imam_id}_${r.day_num}_${r.prayer_code}`;
      state.imamRecords[k] = r.status || "";
      if (r.status === "izin" && r.note) {
        state.imamIzinReasons[k] = r.note;
      } else if (r.note) {
        state.imamNotes[`${r.month_key}_${r.imam_id}_${r.prayer_code}`] =
          r.note;
      }
    });
  }

  let chk = [];
  let chkFrom = 0;
  while (true) {
    const { data: chkPage, error: chkPageErr } = await sb
      .from("ops_marbot_checklists")
      .select("*")
      .eq("month_key", mKey)
      .order("id", { ascending: true })
      .range(chkFrom, chkFrom + 999);
    if (chkPageErr || !chkPage || chkPage.length === 0) break;
    chk = chk.concat(chkPage);
    if (chkPage.length < 1000) break;
    chkFrom += 1000;
  }
  if (!state.marbotLiburDays) state.marbotLiburDays = {};
  Object.keys(state.marbotLiburDays).forEach((k) => {
    if (k.startsWith(mKey + "_")) delete state.marbotLiburDays[k];
  });
  Object.keys(state.marbotChecks).forEach((k) => {
    if (k.startsWith(mKey + "_")) delete state.marbotChecks[k];
  });
  Object.keys(state.areaChecks).forEach((k) => {
    if (k.startsWith(mKey + "_")) delete state.areaChecks[k];
  });
  if (chk) {
    const cloudAreaValues = new Map();
    chk.forEach((r) => {
      if (r.checklist_type === "marbot_daily") {
        const rawRef = String(r.task_ref || "");
        if (r.shift_code === "L" || rawRef.startsWith("LIBUR_D_")) {
          if (r.is_checked) {
            state.marbotLiburDays[
              `${r.month_key}_${r.marbot_id}_${r.day_num}`
            ] = true;
          }
          return;
        }
        const isLiburRef = rawRef.startsWith("LIBUR__t_");
        const isLiburChecked = isLiburRef && r.is_checked;
        const isCrossRef = rawRef.startsWith("CROSS__");
        const idxStr = rawRef
          .replace(/^LIBUR__/, "")
          .replace(/^CROSS__/, "")
          .replace(/^t_/, "");
        const k = `${r.month_key}_${r.marbot_id}_${r.day_num}_${idxStr}_${r.shift_code}`;
        if (isLiburChecked) {
          state.marbotChecks[k] = "libur";
        } else if (isCrossRef) {
          state.marbotChecks[k] = "cross";
        } else if (r.is_checked) {
          state.marbotChecks[k] = true;
        }
      } else if (r.checklist_type === "area_monthly") {
        const rawRef = String(r.task_ref || "");
        const isLiburRef = rawRef.startsWith("LIBUR__area_");
        const isCrossRef = rawRef.startsWith("CROSS__");
        const idxStr = rawRef
          .replace(/^LIBUR__/, "")
          .replace(/^CROSS__/, "")
          .replace(/^area_/, "");
        const k = `${r.month_key}_${r.area_key}_${r.shift_code}_${idxStr}_${r.day_num}`;
        if (pendingAreaChecks.has(k)) return;
        if (isLiburRef && r.is_checked) {
          state.areaChecks[k] = "libur";
        } else if (isCrossRef) {
          state.areaChecks[k] = "cross";
        } else if (r.is_checked) {
          state.areaChecks[k] = true;
        }
      }
    });
    pendingAreaChecks.forEach((localValue, k) => {
      if (localValue) state.areaChecks[k] = localValue;
      else delete state.areaChecks[k];
    });
  }
  if (typeof pendingMarbotChecks !== "undefined") {
    pendingMarbotChecks.forEach((val, key) => {
      if (val === true || val === "cross" || val === "libur")
        state.marbotChecks[key] = val;
      else delete state.marbotChecks[key];
    });
  }
  if (typeof pendingAreaChecks !== "undefined") {
    pendingAreaChecks.forEach((val, key) => {
      if (val === true || val === "cross" || val === "libur")
        state.areaChecks[key] = val;
      else delete state.areaChecks[key];
    });
  }
  const { data: logs } = await sb
    .from("ops_feedback_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(20);
  if (logs) {
    const cfgRow = logs.find((l) => l.category === "__APP_CONFIG__");
    if (cfgRow && cfgRow.message) {
      try {
        const parsed = JSON.parse(cfgRow.message);
        if (typeof parsed.rollingOffset === "number") {
          state.rollingOffset = parsed.rollingOffset;
        }
        if (parsed.customZones) {
          state.customZones = parsed.customZones;
        }
        if (parsed.customAreas) {
          state.customAreas = parsed.customAreas;
        }
        if (parsed.imamLiburDays) {
          state.imamLiburDays = parsed.imamLiburDays;
        }
      } catch (e) {
        console.warn("Gagal membaca konfigurasi admin:", e);
      }
    }

    state.feedbackLogs = logs
      .filter((l) => l.category !== "__APP_CONFIG__")
      .map((l) => ({
        recipientName: l.recipient_name,
        recipientRole: l.recipient_role,
        waNumber: l.recipient_wa,
        senderRole: l.sender_role,
        category: l.category,
        message: l.message,
        createdAt: l.created_at,
      }));
  }
  if (isUserCurrentlyTyping()) {
    return;
  }
  const mKeyPrefix = mKey + "_";
  pendingMarbotChecks.forEach((value, k) => {
    if (!k.startsWith(mKeyPrefix)) return;
    if (value) state.marbotChecks[k] = value;
    else delete state.marbotChecks[k];
  });
  pendingAreaChecks.forEach((value, k) => {
    if (!k.startsWith(mKeyPrefix)) return;
    if (value) state.areaChecks[k] = value;
    else delete state.areaChecks[k];
  });
  pendingMarbotLibur.forEach((value, k) => {
    if (!k.startsWith(mKeyPrefix)) return;
    if (value) state.marbotLiburDays[k] = true;
    else delete state.marbotLiburDays[k];
  });
  saveState();
  setSyncStatus("Terhubung ke Supabase — Masjid Al-Falah Operasional");
  renderAll();
}
// =========================================================================
// INISIALISASI & EVENT LISTENERS
// =========================================================================
function updateStickyNavOffset() {
  const headerEl = document.querySelector(".app-header");
  if (headerEl) {
    document.documentElement.style.setProperty(
      "--sticky-header-height",
      `${headerEl.offsetHeight}px`,
    );
  }
}

window.addEventListener("resize", updateStickyNavOffset);

document.addEventListener("DOMContentLoaded", () => {
  updateStickyNavOffset();
  const yearSelect = document.getElementById("yearSelect");
  for (let y = 2025; y <= 2030; y++) {
    const o = document.createElement("option");
    o.value = y;
    o.textContent = y;
    yearSelect.appendChild(o);
  }
  document.getElementById("monthSelect").value = state.selectedMonth;
  yearSelect.value = state.selectedYear;
  const deleteMonthSelect = document.getElementById(
    "deleteChecklistMonthSelect",
  );
  MONTH_NAMES.forEach((name, month) => {
    const option = document.createElement("option");
    option.value = month;
    option.textContent = name[0] + name.slice(1).toLowerCase();
    deleteMonthSelect.appendChild(option);
  });
  deleteMonthSelect.value = String(state.selectedMonth);
  const deleteYearInput = document.getElementById("deleteChecklistYearInput");
  deleteYearInput.value = String(state.selectedYear);
  deleteMonthSelect.addEventListener("change", updateChecklistDeleteLabel);
  deleteYearInput.addEventListener("change", updateChecklistDeleteLabel);
  updateChecklistDeleteLabel();

  const roleSelect = document.getElementById("roleModeSelect");
  roleSelect.value = state.roleMode;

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

  roleSelect.addEventListener("change", (e) => {
    const chosenRole = e.target.value;

    if (chosenRole === "imam") {
      if (!state.imamUnlocked) {
        const pin = prompt("Masukkan PIN Imam untuk mengisi absensi:");
        if (pin !== IMAM_PIN) {
          alert("PIN Imam salah. Kembali ke mode Pengurus / Jama'ah.");
          roleSelect.value = state.roleMode;
          return;
        }
        state.imamUnlocked = true;
      }
      state.roleMode = "imam";
      state.adminUnlocked = false;
      state.marbotUnlocked = false;
    } else if (chosenRole === "marbot") {
      if (!state.marbotUnlocked) {
        const pin = prompt("Masukkan PIN Marbot untuk mengisi ceklis kerja:");
        if (pin !== MARBOT_PIN) {
          alert("PIN Marbot salah. Kembali ke mode Pengurus / Jama'ah.");
          roleSelect.value = state.roleMode;
          return;
        }
        state.marbotUnlocked = true;
      }
      state.roleMode = "marbot";
      state.adminUnlocked = false;
      state.imamUnlocked = false;
    } else if (chosenRole === "admin") {
      if (!state.adminUnlocked) {
        const pin = prompt("Masukkan PIN Admin (Kontrol Penuh):");
        if (pin !== ADMIN_PIN) {
          alert("PIN Admin salah. Kembali ke mode Pengurus / Jama'ah.");
          roleSelect.value = state.roleMode;
          return;
        }
        state.adminUnlocked = true;
      }
      state.roleMode = "admin";
      state.imamUnlocked = false;
      state.marbotUnlocked = false;
    } else {
      state.roleMode = "viewer";
      state.adminUnlocked = false;
      state.imamUnlocked = false;
      state.marbotUnlocked = false;
      const settingsTab = document.getElementById("tab-settings");
      if (settingsTab && settingsTab.classList.contains("active")) {
        document.querySelector('.nav-tab[data-tab="tab-imam"]')?.click();
      }
    }

    saveState();
    applyRoleMode();
    renderAll();
    updateStickyNavOffset();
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

  const btnSync = document.getElementById("btnRefreshCloud");
  if (btnSync) {
    btnSync.addEventListener("click", async () => {
      btnSync.textContent = "Menyinkronkan...";
      btnSync.disabled = true;
      try {
        await syncFromSupabase();
        alert("✅ Data berhasil disinkronkan dengan Cloud!");
      } catch (err) {
        alert("❌ Gagal sinkron ke Cloud: " + (err?.message || err));
      } finally {
        btnSync.textContent = "Sinkron Cloud";
        btnSync.disabled = false;
      }
    });
  }
  document
    .getElementById("imamSelect")
    .addEventListener("change", renderImamTab);
  document
    .getElementById("imamOffDaySelect")
    ?.addEventListener("change", (e) => {
      const imamId = parseInt(document.getElementById("imamSelect").value, 10);
      if (isAdminActive() && !isNaN(imamId)) {
        if (!state.imamLiburDays) state.imamLiburDays = {};
        state.imamLiburDays[imamId] = parseInt(e.target.value, 10);
        saveState();
      }
      renderImamTab();
    });
  document
    .getElementById("btnFillImamDefault")
    .addEventListener("click", () => {
      if (!isAdminActive()) return;
      autoFillImamMonth();
    });
  document
    .getElementById("btnClearImamMonth")
    ?.addEventListener("click", async () => {
      if (!isAdminActive()) return;
      const mKey = getMonthKey();
      const imamId = parseInt(
        document.getElementById("imamSelect").value || "1",
        10,
      );
      if (!confirm("Hapus semua absensi Imam di bulan ini?")) return;

      Object.keys(state.imamRecords).forEach((k) => {
        if (k.startsWith(`${mKey}_${imamId}_`)) delete state.imamRecords[k];
      });
      Object.keys(state.imamIzinReasons).forEach((k) => {
        if (k.startsWith(`${mKey}_${imamId}_`)) delete state.imamIzinReasons[k];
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
    .getElementById("btnClearChecklistMonth")
    ?.addEventListener("click", async (event) => {
      if (!isAdminActive()) return;
      const month = Number(
        document.getElementById("deleteChecklistMonthSelect").value,
      );
      const year = Number(
        document.getElementById("deleteChecklistYearInput").value,
      );
      if (
        !Number.isInteger(month) ||
        month < 0 ||
        month > 11 ||
        !Number.isInteger(year) ||
        year < 2000 ||
        year > 2100
      ) {
        alert("Pilih bulan dan masukkan tahun yang valid (2000–2100).");
        return;
      }
      const mKey = getMonthKey(year, month);
      const period = `${MONTH_NAMES[month]} ${year}`;
      if (
        !confirm(
          `Hapus permanen dari Supabase semua data Ceklis Marbot Roling dan Per Bagian bulan ${period}? Absensi Imam tidak terhapus. Tindakan ini tidak dapat dibatalkan.`,
        )
      ) {
        return;
      }

      const button = event.currentTarget;
      button.disabled = true;
      button.textContent = "Menghapus...";
      try {
        if (!sb)
          throw new Error(
            "Supabase tidak terhubung. Data lokal tidak diubah; sambungkan aplikasi ke Supabase lalu coba lagi.",
          );
        const { error } = await sb
          .from("ops_marbot_checklists")
          .delete()
          .eq("month_key", mKey)
          .in("checklist_type", ["marbot_daily", "area_monthly"]);
        if (error)
          throw new Error(error.message || "Gagal menghapus data ceklis.");

        [state.marbotChecks, state.areaChecks, state.marbotLiburDays].forEach(
          (records) => {
            Object.keys(records || {}).forEach((key) => {
              if (key.startsWith(`${mKey}_`)) delete records[key];
            });
          },
        );
        [pendingMarbotChecks, pendingAreaChecks, pendingMarbotLibur].forEach(
          (pending) => {
            pending.forEach((_, key) => {
              if (key.startsWith(`${mKey}_`)) pending.delete(key);
            });
          },
        );
        saveState();
        renderAll();
        alert(
          `Data ceklis Marbot bulan ${period} berhasil dihapus dari Supabase.`,
        );
      } catch (error) {
        alert("Gagal menghapus data ceklis: " + error.message);
      } finally {
        button.disabled = false;
        button.textContent = "Hapus dari Supabase";
      }
    });
  document
    .getElementById("btnDownloadMonthlyReport")
    ?.addEventListener("click", downloadMonthlyReport);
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
    if (document.getElementById("pinInput").value === ADMIN_PIN) {
      state.roleMode = "admin";
      state.adminUnlocked = true;
      document.getElementById("roleModeSelect").value = "admin";
      saveState();
      applyRoleMode();
      renderAll();
    } else {
      alert("PIN Admin salah.");
    }
  });

  document
    .getElementById("btnAddPerson")
    .addEventListener("click", async () => {
      if (!isAdminActive()) return;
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
    if (!isAdminActive()) return;
    state.customRotations = {};
    saveState();
    renderAll();
  });

  document
    .getElementById("btnClearFeedbackHistory")
    .addEventListener("click", async () => {
      if (!isAdminActive()) return;
      if (
        !confirm(
          "Hapus seluruh riwayat saran terkirim? Tindakan ini tidak dapat dibatalkan.",
        )
      )
        return;

      if (sb) {
        try {
          const { error } = await sb
            .from("ops_feedback_logs")
            .delete()
            .neq("category", "__APP_CONFIG__");
          if (error) throw error;
        } catch (err) {
          alert(
            "Gagal menghapus riwayat saran dari Cloud: " +
              (err?.message || err),
          );
          return;
        }
      }

      state.feedbackLogs = [];
      saveState();
      renderWaTab();
      alert("Riwayat saran terkirim berhasil dihapus.");
    });

  // Admin: Kelola Tugas Zona & Frekuensi Pekanan
  document
    .getElementById("adminZoneSelect")
    ?.addEventListener("change", renderAdminZoneTasks);
  document
    .getElementById("adminZoneDaySelect")
    ?.addEventListener("change", renderAdminZoneTasks);

  document.getElementById("btnAddZoneTask")?.addEventListener("click", () => {
    if (!isAdminActive()) return;
    const zId = document.getElementById("adminZoneSelect").value;
    const dayKey = document.getElementById("adminZoneDaySelect").value;
    const name = document.getElementById("newZoneTaskName").value.trim();
    const freq = document.getElementById("newZoneTaskFreq").value;
    if (!name) return;

    const zones = getZonesConfig();
    const zObj = zones.find((z) => z.id === zId);
    if (!zObj) return;

    if (dayKey === "daily") {
      zObj.dailyBase.push({ name, freq });
    } else {
      const dow = parseInt(dayKey, 10);
      if (!zObj.extraByDay[dow]) zObj.extraByDay[dow] = [];
      zObj.extraByDay[dow].push({ name, freq });
    }

    state.customZones = zones;
    saveState();
    document.getElementById("newZoneTaskName").value = "";
    renderAll();
  });

  document
    .getElementById("btnResetZoneTasks")
    ?.addEventListener("click", () => {
      if (!isAdminActive()) return;
      if (!confirm("Kembalikan daftar tugas Zona ke pengaturan awal?")) return;
      state.customZones = null;
      saveState();
      renderAll();
    });

  // Admin: Kelola Bagian yang Dibersihkan (Tab 3)
  document
    .getElementById("adminAreaSelect")
    ?.addEventListener("change", renderAdminAreaTasks);

  document.getElementById("btnAddAreaTask")?.addEventListener("click", () => {
    if (!isAdminActive()) return;
    const areaKey = document.getElementById("adminAreaSelect").value;
    const name = document.getElementById("newAreaTaskName").value.trim();
    const freq = document.getElementById("newAreaTaskFreq").value;
    if (!name) return;

    const areas = getAreaChecklistsConfig();
    if (!areas[areaKey]) return;
    areas[areaKey].tasks.push({ name, freq });

    state.customAreas = areas;
    saveState();
    document.getElementById("newAreaTaskName").value = "";
    renderAll();
  });

  document
    .getElementById("btnResetAreaTasks")
    ?.addEventListener("click", () => {
      if (!isAdminActive()) return;
      if (
        !confirm(
          "Kembalikan daftar bagian yang dibersihkan ke pengaturan awal?",
        )
      )
        return;
      state.customAreas = null;
      saveState();
      renderAll();
    });

  applyRoleMode();
  renderAll();
  updateStickyNavOffset();
  syncFromSupabase();
});

function applyRoleMode() {
  document.body.classList.remove(
    "role-imam-mode",
    "role-marbot-mode",
    "role-viewer-mode",
    "role-admin-mode",
    "role-restricted",
  );

  if (state.roleMode === "admin" && state.adminUnlocked) {
    document.body.classList.add("role-admin-mode");
  } else if (state.roleMode === "imam" && state.imamUnlocked) {
    document.body.classList.add("role-imam-mode", "role-restricted");
  } else if (state.roleMode === "marbot" && state.marbotUnlocked) {
    document.body.classList.add("role-marbot-mode", "role-restricted");
  } else {
    document.body.classList.add("role-viewer-mode", "role-restricted");
  }

  document.querySelectorAll(".admin-only").forEach((el) => {
    el.style.display = isAdminActive() ? "" : "none";
  });
  if (!isAdminActive() && marbotClickMode === "cross") {
    marbotClickMode = "check";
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
  const savedOff =
    state.imamLiburDays && state.imamLiburDays[imamId] !== undefined
      ? state.imamLiburDays[imamId]
      : (imamObj?.default_off_day ?? 3);
  const offDayEl = document.getElementById("imamOffDaySelect");
  if (offDayEl) offDayEl.value = String(savedOff);
  const offDay = parseInt(savedOff, 10);
  const editable = canEditImamAttendance();

  const accessHintEl = document.getElementById("imamAccessHint");
  if (accessHintEl) {
    accessHintEl.innerHTML = editable
      ? `<strong>Mode Isi Aktif (${state.roleMode === "admin" ? "Admin" : "Imam"}) — Klik sel:</strong>`
      : `<strong>Mode Lihat Saja (Pengurus / Jama'ah):</strong>`;
  }

  document.getElementById("imamOffDayText").textContent = DAY_FULL[offDay];
  document.getElementById("imamPeriodLabel").textContent =
    `BULAN : ${MONTH_NAMES[month]} ${year} — ${imamObj ? imamObj.name : "Imam"}`;

  let hadir = 0,
    badal = 0,
    izin = 0,
    libur = 0,
    jumatHadir = new Set(),
    totalJumat = 0;
  const izinItems = [];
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
      if (st === "libur") libur++;
      if (st === "izin") {
        izin++;
        izinItems.push({
          key,
          day: d,
          dow,
          prayerCode: p.code,
          prayerName: p.name,
          reason: state.imamIzinReasons[key] || "",
        });
      }

      const sym =
        st === "hadir"
          ? "✓"
          : st === "badal"
            ? "A"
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
      const cursorStyle = editable ? "" : "cursor: default;";
      html += `<td class="imam-cell ${cls}" style="${cursorStyle}" data-key="${key}" data-day="${d}" data-prayer="${p.code}">${sym}</td>`;
    }
    const nKey = `${mKey}_${imamId}_${p.code}`;
    const noteVal = (state.imamNotes[nKey] || "").replace(/"/g, "&quot;");
    html += `<td><input type="text" class="note-input" data-nkey="${nKey}" data-prayer="${p.code}" value="${noteVal}" placeholder="${editable ? "Catatan..." : "-"}" ${editable ? "" : "readonly"} /></td></tr>`;
  });
  html += `</tbody>`;
  document.getElementById("imamTable").innerHTML = html;

  const izinBox = document.getElementById("imamIzinBox");
  if (izinBox) {
    if (izinItems.length === 0) {
      izinBox.style.display = "none";
      izinBox.innerHTML = "";
    } else {
      izinItems.sort((a, b) => a.day - b.day);
      izinBox.style.display = "block";
      izinBox.innerHTML = `
        <h4 style="color:#991b1b;margin-bottom:8px;">Daftar &amp; Keterangan Izin Imam (${MONTH_NAMES[month]} ${year}):</h4>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${izinItems
            .map((item) => {
              const safeReason = item.reason.replace(/"/g, "&quot;");
              const labelText = `${DAY_FULL[item.dow]}, ${item.day} ${MONTH_NAMES[month]} — Shalat ${item.prayerName}`;
              if (editable) {
                return `
                  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#ffffff;padding:8px 10px;border:1px solid #fecaca;border-radius:8px;">
                    <span style="font-size:12.5px;font-weight:600;color:#7f1d1d;min-width:230px;">${labelText}:</span>
                    <input
                      type="text"
                      class="izin-reason-input"
                      data-key="${item.key}"
                      data-day="${item.day}"
                      data-prayer="${item.prayerCode}"
                      value="${safeReason}"
                      placeholder="Tulis alasan / keterangan izin di sini..."
                      style="flex:1;min-width:220px;padding:6px 10px;border:1px solid #fca5a5;border-radius:6px;font-size:13px;"
                    />
                  </div>
                `;
              }
              return `
                <div style="background:#ffffff;padding:8px 10px;border:1px solid #fecaca;border-radius:8px;font-size:13px;">
                  <strong style="color:#7f1d1d;">${labelText}:</strong>
                  <span>${safeReason || "<em>(Belum ada keterangan izin)</em>"}</span>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    }
  }

  const jOk = jumatHadir.size >= 3;
  const sesiAktif = Math.max(days * PRAYER_TIMES.length - libur, 0);
  const persentaseIzin =
    sesiAktif > 0 ? Math.round((izin / sesiAktif) * 100) : 0;
  document.getElementById("imamKpiGrid").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Hadir Utama</div><div class="kpi-value">${hadir}</div><div class="kpi-sub">Sesi shalat</div></div>
    <div class="kpi-card"><div class="kpi-label">Tidak Hadir</div><div class="kpi-value">${badal}</div><div class="kpi-sub">Senin-Kamis Dzuhur/Asar</div></div>
    <div class="kpi-card"><div class="kpi-label">Izin</div><div class="kpi-value">${izin} (${persentaseIzin}%)</div><div class="kpi-sub">dari ${sesiAktif} sesi aktif</div></div>
    <div class="kpi-card ${jOk ? "" : "warn"}"><div class="kpi-label">Jum'at</div><div class="kpi-value">${jumatHadir.size}/${totalJumat}</div><div class="kpi-sub">Min. 3x Jum'at</div></div>
  `;

  if (editable) {
    document.querySelectorAll(".imam-cell").forEach((cell) => {
      cell.addEventListener("click", async () => {
        if (!canEditImamAttendance()) return;
        const k = cell.dataset.key;
        const order = ["", "hadir", "badal", "libur", "izin"];
        const next =
          order[(order.indexOf(state.imamRecords[k] || "") + 1) % order.length];
        state.imamRecords[k] = next;
        if (next !== "izin") {
          delete state.imamIzinReasons[k];
        }
        saveState();
        renderImamTab();
        if (sb) {
          const noteToSave =
            next === "izin"
              ? state.imamIzinReasons[k] || ""
              : state.imamNotes[`${mKey}_${imamId}_${cell.dataset.prayer}`] ||
                "";
          await sb.from("ops_imam_attendance").upsert(
            {
              month_key: mKey,
              imam_id: imamId,
              day_num: parseInt(cell.dataset.day, 10),
              prayer_code: cell.dataset.prayer,
              status: next,
              note: noteToSave,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "month_key,imam_id,day_num,prayer_code" },
          );
        }
      });
    });

    document.querySelectorAll(".izin-reason-input").forEach((inp) => {
      inp.addEventListener("change", async () => {
        if (!canEditImamAttendance()) return;
        const k = inp.dataset.key;
        const dNum = parseInt(inp.dataset.day, 10);
        const pCode = inp.dataset.prayer;
        const val = inp.value.trim();
        state.imamIzinReasons[k] = val;
        saveState();

        if (sb) {
          await sb.from("ops_imam_attendance").upsert(
            {
              month_key: mKey,
              imam_id: imamId,
              day_num: dNum,
              prayer_code: pCode,
              status: "izin",
              note: val,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "month_key,imam_id,day_num,prayer_code" },
          );
        }
      });
    });

    document.querySelectorAll(".note-input").forEach((inp) => {
      inp.addEventListener("change", async () => {
        if (!canEditImamAttendance()) return;
        const nk = inp.dataset.nkey;
        const pCode = inp.dataset.prayer;
        const val = inp.value.trim();
        state.imamNotes[nk] = val;
        saveState();

        if (sb) {
          await sb
            .from("ops_imam_attendance")
            .update({ note: val, updated_at: new Date().toISOString() })
            .eq("month_key", mKey)
            .eq("imam_id", imamId)
            .eq("prayer_code", pCode);
        }
      });
    });
  }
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
let marbotClickMode = "check"; // "check" atau "libur"

function renderMarbotModeSwitcherHtml(editable) {
  if (!editable) return "";
  const crossBtnHtml = isAdminActive()
    ? `<button type="button" class="marbot-mode-btn ${marbotClickMode === "cross" ? "active-cross" : ""}" data-set-mb-mode="cross">✗ Silang Merah (Tidak Dikerjakan)</button>`
    : "";
  return `
    <div class="marbot-mode-bar">
      <span style="font-size:12px;color:#475569;font-weight:600;">Mode Isi:</span>
      <button type="button" class="marbot-mode-btn ${marbotClickMode === "check" ? "active-check" : ""}" data-set-mb-mode="check">✓ Ceklis Tugas</button>
      <button type="button" class="marbot-mode-btn ${marbotClickMode === "libur" ? "active-libur" : ""}" data-set-mb-mode="libur">L Tandai Libur (1 Sel)</button>
      ${crossBtnHtml}
    </div>
  `;
}
function bindMarbotModeSwitcher(containerEl, rerenderFn) {
  if (!containerEl) return;
  containerEl.querySelectorAll("[data-set-mb-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      marbotClickMode = btn.dataset.setMbMode;
      rerenderFn();
    });
  });
}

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
  const editable = canEditMarbotChecklist();

  const nextM = (month + 1) % 12;
  const nextY = month === 11 ? year + 1 : year;
  const nextZone = getZoneForMarbotId(mbId, nextY, nextM);

  const accessBadge = editable
    ? `<span style="color:#065f46;font-weight:600;">Mode Isi Aktif (${state.roleMode === "admin" ? "Admin" : "Marbot"})</span>`
    : `<span style="color:#64748b;">Mode Lihat Saja</span>`;

  document.getElementById("marbotPeriodLabel").textContent =
    `BULAN ${MONTH_NAMES[month]} ${year} — ${mbObj ? mbObj.name.toUpperCase() : ""}`;
  const bannerEl = document.getElementById("marbotRotationBanner");
  bannerEl.innerHTML = `
    <div>Zona Bulan Ini: <strong>${zone.code} — ${zone.title}</strong></div>
    <div>Bulan Depan (${MONTH_NAMES[nextM]}): <strong>${nextZone.code}</strong> • ${accessBadge}</div>
    ${renderMarbotModeSwitcherHtml(editable)}
  `;
  bindMarbotModeSwitcher(bannerEl, renderMarbotTab);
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

    tasks.forEach((taskObj, tIdx) => {
      const tName = taskObj.name;
      const tFreq = taskObj.freq || "daily";
      const tWeekMode = taskObj.weekMode || "auto";
      const rowHighlight =
        tFreq === "weekly"
          ? "row-weekly-task"
          : tFreq === "biweekly" || tFreq === "biweekly_even"
            ? "row-biweekly-task"
            : "";
      const manualBadge =
        tFreq !== "daily" && tWeekMode !== "auto"
          ? ` <span class="freq-badge" style="background:#fee2e2;color:#b91c1c;">Pekan ${tWeekMode}</span>`
          : "";
      const badgeHtml =
        tFreq !== "daily" ? ` ${getFreqBadgeHtml(tFreq)}${manualBadge}` : "";

      html += `<tr class="${rowHighlight}"><td class="task-name-cell sticky-col">${tName}${badgeHtml}</td>`;
      dates.forEach((d) => {
        const isScheduled = isDateActiveForFreq(d, tFreq, tWeekMode);
        const dateLockMessage = editable
          ? getChecklistDateLockMessage(year, month, d)
          : "";
        const dateLockClass = dateLockMessage ? " date-locked" : "";
        ["P", "S"].forEach((sh) => {
          if (!isScheduled) {
            html += `<td class="chk-cell off-schedule" title="Tidak dijadwalkan pada pekan ini">-</td>`;
            return;
          }
          const k = `${mKey}_${mbId}_${d}_${tIdx}_${sh}`;
          const cellVal = state.marbotChecks[k];
          const isCross = cellVal === "cross";
          const isLibur = cellVal === "libur";
          const checked = cellVal === true;
          total++;
          if (checked) done++;

          if (isLibur) {
            const cursorStyle = editable ? "" : "cursor: default;";
            html += `<td class="chk-cell is-libur${dateLockClass}" style="${cursorStyle}" data-k="${k}" data-day="${d}" data-shift="${sh}" data-task="${tIdx}" title="${dateLockMessage || "Libur (klik sel ini untuk membatalkan)"}">L</td>`;
          } else if (isCross) {
            const lockTitle = dateLockMessage || (isAdminActive()
              ? "Silang Merah Admin (Klik saat Mode Silang Merah untuk batalkan)"
              : "Terkunci oleh Admin (Tidak dikerjakan)");
            const cursorStyle = isAdminActive() ? "" : "cursor: not-allowed;";
            html += `<td class="chk-cell is-cross${dateLockClass}" style="${cursorStyle}" data-k="${k}" data-day="${d}" data-shift="${sh}" data-task="${tIdx}" title="${lockTitle}">✗</td>`;
          } else {
            const cursorStyle = editable ? "" : "cursor: default;";
            const activeColor =
              tFreq === "weekly"
                ? "weekly"
                : tFreq === "biweekly" || tFreq === "biweekly_even"
                  ? "biweekly"
                  : "";
            html += `<td class="chk-cell${dateLockClass}" style="${cursorStyle}" data-k="${k}" data-day="${d}" data-shift="${sh}" data-task="${tIdx}"${dateLockMessage ? ` title="${dateLockMessage}"` : ""}><span class="chk-box ${activeColor} ${checked ? "checked" : ""}"></span></td>`;
          }
        });
      });
      html += `</tr>`;
    });
    // ... existing code ...
    html += `</tbody>`;
  });

  document.getElementById("marbotTable").innerHTML = html;
  const pct = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("marbotKpiGrid").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Zona Aktif</div><div class="kpi-value" style="font-size:15px;">${zone.code}</div><div class="kpi-sub">${mbObj?.name || ""}</div></div>
    <div class="kpi-card"><div class="kpi-label">Selesai</div><div class="kpi-value">${done}/${total}</div><div class="kpi-sub">Sesi Terjadwal</div></div>
    <div class="kpi-card"><div class="kpi-label">Capaian</div><div class="kpi-value">${pct}%</div><div class="kpi-sub">Bulan ${MONTH_NAMES[month]}</div></div>
  `;

  if (editable) {
    document
      .querySelectorAll("#marbotTable .chk-cell:not(.off-schedule)")
      .forEach((cell) => {
        cell.addEventListener("click", async () => {
          if (!canEditMarbotChecklist()) return;
          const dNum = parseInt(cell.dataset.day, 10);
          if (getChecklistDateLockMessage(year, month, dNum)) return;
          const k = cell.dataset.k;
          const shCode = cell.dataset.shift;
          const tIdxStr = cell.dataset.task;
          if (state.marbotChecks[k] === "cross" && !isAdminActive()) {
            alert(
              "Bagian pekerjaan ini telah dikunci (Silang Merah) oleh Admin dan tidak dapat diubah.",
            );
            return;
          }
          if (marbotClickMode === "libur") {
            const nextValue = state.marbotChecks[k] === "libur" ? false : "libur";
            if (nextValue) state.marbotChecks[k] = nextValue;
            else delete state.marbotChecks[k];
            pendingMarbotChecks.set(k, nextValue);
            saveState();
            renderMarbotTab();
            if (sb) {
              try {
                const { error: delErr } = await sb
                  .from("ops_marbot_checklists")
                  .delete()
                  .eq("checklist_type", "marbot_daily")
                  .eq("month_key", mKey)
                  .eq("marbot_id", mbId)
                  .eq("day_num", dNum)
                  .eq("shift_code", shCode)
                  .in("task_ref", [
                    `t_${tIdxStr}`,
                    `CROSS__t_${tIdxStr}`,
                    `LIBUR__t_${tIdxStr}`,
                  ]);
                if (delErr) throw delErr;
                if (nextValue === "libur") {
                  const { error: insErr } = await sb
                    .from("ops_marbot_checklists")
                    .insert([
                      {
                        checklist_type: "marbot_daily",
                        month_key: mKey,
                        marbot_id: mbId,
                        area_key: zone.id || "roling",
                        day_num: dNum,
                        shift_code: shCode,
                        task_ref: `LIBUR__t_${tIdxStr}`,
                        is_checked: true,
                        updated_at: new Date().toISOString(),
                      },
                    ]);
                  if (insErr) throw insErr;
                }
                pendingMarbotChecks.delete(k);
              } catch (error) {
                alert("Gagal menyimpan status libur: " + error.message);
              }
            }
            return;
          }

          let nextVal;
          if (isAdminActive() && marbotClickMode === "cross") {
            nextVal = state.marbotChecks[k] === "cross" ? false : "cross";
          } else {
            nextVal = state.marbotChecks[k] === true ? false : true;
          }

          if (nextVal) {
            state.marbotChecks[k] = nextVal;
          } else {
            delete state.marbotChecks[k];
          }
          pendingMarbotChecks.set(k, nextVal);
          saveState();
          renderMarbotTab();
          if (sb) {
            try {
              const dNum = parseInt(cell.dataset.day, 10);
              const isCrossVal = nextVal === "cross";

              const { error: delErr } = await sb
                .from("ops_marbot_checklists")
                .delete()
                .eq("checklist_type", "marbot_daily")
                .eq("month_key", mKey)
                .eq("marbot_id", mbId)
                .eq("day_num", dNum)
                .eq("shift_code", shCode)
                .in("task_ref", [
                  `t_${tIdxStr}`,
                  `CROSS__t_${tIdxStr}`,
                  `LIBUR__t_${tIdxStr}`,
                ]);

              if (delErr) throw delErr;

              if (nextVal === true || isCrossVal) {
                const { error: insErr } = await sb
                  .from("ops_marbot_checklists")
                  .insert([
                    {
                      checklist_type: "marbot_daily",
                      month_key: mKey,
                      marbot_id: mbId,
                      area_key: zone.id || "roling",
                      day_num: dNum,
                      shift_code: shCode,
                      task_ref: isCrossVal
                        ? `CROSS__t_${tIdxStr}`
                        : `t_${tIdxStr}`,
                      is_checked: nextVal === true,
                      updated_at: new Date().toISOString(),
                    },
                  ]);

                if (insErr) throw insErr;
              }
            } catch (error) {
              alert("Gagal menyimpan ceklis: " + (error.message || error));
            } finally {
              pendingMarbotChecks.delete(k);
            }
          }
        });
      });
  }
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
  const allAreas = getAreaChecklistsConfig();
  const area = allAreas[areaKey];
  const rot = getRotationForMonth(year, month);
  const picId = rot[area.zoneId];
  const pic = state.personnel.find((p) => p.id === picId);
  const editable = canEditMarbotChecklist();

  const accessBadge = editable
    ? `<span style="color:#065f46;font-weight:600;">Mode Isi Aktif</span>`
    : `<span style="color:#64748b;">Mode Lihat Saja</span>`;

  document.getElementById("areaPeriodLabel").textContent =
    `MASJID AL FALAH GRAND DEPOK CITY — BULAN ${MONTH_NAMES[month]} ${year}`;
  const areaPicEl = document.getElementById("areaPicBox");
  areaPicEl.innerHTML = `
    <div><strong>${area.title}</strong> | Penanggung Jawab Bulan Ini: <strong>${pic ? pic.name : "-"}</strong></div>
    <div>Shift: <strong>${shift === "P" ? "Pagi (P)" : "Sore (S)"}</strong> • ${accessBadge}</div>
    ${renderMarbotModeSwitcherHtml(editable)}
  `;
  bindMarbotModeSwitcher(areaPicEl, renderAreaTab);
  let html = `<thead><tr><th rowspan="2">No</th><th rowspan="2" class="sticky-col">BAGIAN YANG DIBERSIHKAN</th><th colspan="${days}">Tanggal</th></tr><tr>`;
  for (let d = 1; d <= days; d++) html += `<th>${d}</th>`;
  html += `</tr></thead><tbody>`;

  area.tasks.forEach((taskObj, idx) => {
    const tName = taskObj.name;
    html += `<tr><td>${idx + 1}</td><td class="sticky-col">${tName}</td>`;
    for (let d = 1; d <= days; d++) {
      const cursorStyle = editable ? "" : "cursor: default;";
      const dateLockMessage = editable
        ? getChecklistDateLockMessage(year, month, d)
        : "";
      const dateLockClass = dateLockMessage ? " date-locked" : "";
      const k = `${mKey}_${areaKey}_${shift}_${idx}_${d}`;
      const cellVal = state.areaChecks[k];
      const isCross = cellVal === "cross";
      const isLibur = cellVal === "libur";
      const ch = cellVal === true;

      if (isLibur) {
        html += `<td class="chk-cell is-libur${dateLockClass}" style="${cursorStyle}" data-k="${k}" data-day="${d}" data-task="${idx}" title="${dateLockMessage || "Libur (klik sel ini untuk membatalkan)"}">L</td>`;
      } else if (isCross) {
        const lockTitle = dateLockMessage || (isAdminActive()
          ? "Silang Merah Admin (Klik saat Mode Silang Merah untuk batalkan)"
          : "Terkunci oleh Admin (Tidak dikerjakan)");
        const lockCursor = isAdminActive() ? "" : "cursor: not-allowed;";
        html += `<td class="chk-cell is-cross${dateLockClass}" style="${lockCursor}" data-k="${k}" data-day="${d}" data-task="${idx}" title="${lockTitle}">✗</td>`;
      } else {
        html += `<td class="chk-cell${dateLockClass}" style="${cursorStyle}" data-k="${k}" data-day="${d}" data-task="${idx}"${dateLockMessage ? ` title="${dateLockMessage}"` : ""}><span class="chk-box ${ch ? "checked" : ""}"></span></td>`;
      }
    }
    html += `</tr>`;
  });
  html += `</tbody>`;
  document.getElementById("areaTable").innerHTML = html;

  if (editable) {
    document.querySelectorAll("#areaTable .chk-cell").forEach((cell) => {
      cell.addEventListener("click", async () => {
        if (!canEditMarbotChecklist()) return;
        const dNum = parseInt(cell.dataset.day, 10);
        if (getChecklistDateLockMessage(year, month, dNum)) return;
        const k = cell.dataset.k;
        const tIdxStr = cell.dataset.task;
        if (state.areaChecks[k] === "cross" && !isAdminActive()) {
          alert(
            "Bagian pekerjaan ini telah dikunci (Silang Merah) oleh Admin dan tidak dapat diubah.",
          );
          return;
        }
        if (marbotClickMode === "libur") {
          const nextValue = state.areaChecks[k] === "libur" ? false : "libur";
          if (nextValue) state.areaChecks[k] = nextValue;
          else delete state.areaChecks[k];
          pendingAreaChecks.set(k, nextValue);
          saveState();
          renderAreaTab();
          if (sb) {
            try {
              const { error: delErr } = await sb
                .from("ops_marbot_checklists")
                .delete()
                .eq("checklist_type", "area_monthly")
                .eq("month_key", mKey)
                .eq("area_key", areaKey)
                .eq("day_num", dNum)
                .eq("shift_code", shift)
                .in("task_ref", [
                  `area_${tIdxStr}`,
                  `CROSS__area_${tIdxStr}`,
                  `LIBUR__area_${tIdxStr}`,
                ]);
              if (delErr) throw delErr;
              if (nextValue === "libur") {
                const { error: insErr } = await sb
                  .from("ops_marbot_checklists")
                  .insert([
                    {
                      checklist_type: "area_monthly",
                      month_key: mKey,
                      marbot_id: picId || null,
                      area_key: areaKey,
                      day_num: dNum,
                      shift_code: shift,
                      task_ref: `LIBUR__area_${tIdxStr}`,
                      is_checked: true,
                      updated_at: new Date().toISOString(),
                    },
                  ]);
                if (insErr) throw insErr;
              }
              pendingAreaChecks.delete(k);
            } catch (error) {
              alert("Gagal menyimpan status libur: " + error.message);
            }
          }
          return;
        }

        let nextVal;
        if (isAdminActive() && marbotClickMode === "cross") {
          nextVal = state.areaChecks[k] === "cross" ? false : "cross";
        } else {
          nextVal = state.areaChecks[k] === true ? false : true;
        }

        if (nextVal) {
          state.areaChecks[k] = nextVal;
        } else {
          delete state.areaChecks[k];
        }
        pendingAreaChecks.set(k, nextVal);
        saveState();
        renderAreaTab();
        if (sb) {
          try {
            const dNum = parseInt(cell.dataset.day, 10);
            const tIdxStr = cell.dataset.task;
            const isCrossVal = nextVal === "cross";

            const oppositeTaskRefs = [
              `area_${tIdxStr}`,
              `CROSS__area_${tIdxStr}`,
              `LIBUR__area_${tIdxStr}`,
            ];
            const { error: delErr } = await sb
              .from("ops_marbot_checklists")
              .delete()
              .eq("checklist_type", "area_monthly")
              .eq("month_key", mKey)
              .eq("area_key", areaKey)
              .eq("day_num", dNum)
              .eq("shift_code", shift)
              .in("task_ref", oppositeTaskRefs);

            if (delErr) throw delErr;

            if (nextVal === true || isCrossVal) {
              const { error: upsertErr } = await sb
                .from("ops_marbot_checklists")
                .insert([
                  {
                    checklist_type: "area_monthly",
                    month_key: mKey,
                    marbot_id: picId || null,
                    area_key: areaKey,
                    day_num: dNum,
                    shift_code: shift,
                    task_ref: isCrossVal
                      ? `CROSS__area_${tIdxStr}`
                      : `area_${tIdxStr}`,
                    is_checked: nextVal === true,
                    updated_at: new Date().toISOString(),
                  },
                ]);

              if (upsertErr) throw upsertErr;
            }
            pendingAreaChecks.delete(k);
          } catch (error) {
            alert("Gagal menyimpan ceklis bagian: " + (error.message || error));
            // Jangan buang antrian ketika gagal, agar sinkronisasi berikutnya
            // tidak menimpa perubahan lokal dengan data lama dari cloud.
          }
        }
      });
    });
  }
}

function escapeReportHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });
}

function renderImamPrintSection(imam, year, month, days, mKey) {
  const imamId = imam.id;
  const statusSymbols = {
    hadir: "✓",
    badal: "A",
    libur: "L",
    izin: "I",
  };
  let hadir = 0;
  let badal = 0;
  let izinCount = 0;
  const izinRows = [];

  const rows = Array.from({ length: days }, (_, index) => {
    const day = index + 1;
    const dow = getDayOfWeek(year, month, day);
    const cells = PRAYER_TIMES.map((prayer) => {
      const key = `${mKey}_${imamId}_${day}_${prayer.code}`;
      const status = state.imamRecords[key] || "";
      if (status === "hadir") hadir++;
      if (status === "badal") badal++;
      if (status === "izin") {
        izinCount++;
        izinRows.push({
          day,
          dow,
          prayer: prayer.name,
          reason: state.imamIzinReasons[key] || "",
        });
      }
      return `<td class="print-status ${escapeReportHtml(status)}">${statusSymbols[status] || "·"}</td>`;
    }).join("");
    return `<tr><th>${DAY_FULL[dow]}, ${day}</th>${cells}</tr>`;
  }).join("");

  const notes = PRAYER_TIMES.map((prayer) => {
    const note = state.imamNotes[`${mKey}_${imamId}_${prayer.code}`];
    return note
      ? `<li><strong>${escapeReportHtml(prayer.name)}:</strong> ${escapeReportHtml(note)}</li>`
      : "";
  })
    .filter(Boolean)
    .join("");
  const izinReport = izinRows.length
    ? `<table class="print-table print-detail-table">
        <thead><tr><th>Tanggal</th><th>Waktu Shalat</th><th>Keterangan Izin</th></tr></thead>
        <tbody>${izinRows.map((item) => `<tr><td>${DAY_FULL[item.dow]}, ${item.day} ${MONTH_NAMES[month]}</td><td>${escapeReportHtml(item.prayer)}</td><td>${escapeReportHtml(item.reason || "Belum ada keterangan")}</td></tr>`).join("")}</tbody>
      </table>`
    : `<p class="print-muted">Tidak ada catatan izin pada bulan ini.</p>`;

  return `<section class="print-section">
    <h2>Absensi Imam — ${escapeReportHtml(imam.name)}</h2>
    <p class="print-summary">Hadir: <strong>${hadir}</strong> sesi &nbsp; | &nbsp; Badal: <strong>${badal}</strong> sesi &nbsp; | &nbsp; Izin: <strong>${izinCount}</strong> sesi</p>
    <table class="print-table print-imam-table">
      <thead><tr><th>Tanggal</th>${PRAYER_TIMES.map((prayer) => `<th>${escapeReportHtml(prayer.name)}</th>`).join("")}</tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <h3>Keterangan Izin</h3>
    ${izinReport}
    ${notes ? `<h3>Catatan Imam</h3><ul class="print-notes">${notes}</ul>` : ""}
  </section>`;
}

function getPrintWeekRanges(days) {
  const ranges = [];
  for (let start = 1; start <= days; start += 7) {
    ranges.push([start, Math.min(start + 6, days)]);
  }
  return ranges;
}

function renderMarbotRollingPrint(marbot, zone, year, month, days, mKey) {
  const weekReports = getPrintWeekRanges(days)
    .map(([start, end], weekIndex) => {
      const dates = [];
      for (let day = start; day <= end; day++) {
        dates.push({ day, dow: getDayOfWeek(year, month, day) });
      }

      const taskNames = [];
      dates.forEach(({ dow }) => {
        [...zone.dailyBase, ...(zone.extraByDay[dow] || [])].forEach((task) => {
          if (!taskNames.includes(task.name)) taskNames.push(task.name);
        });
      });

      const taskRows = taskNames
        .map((taskName) => {
          const cells = dates
            .map(({ day, dow }) => {
              const tasks = [
                ...zone.dailyBase,
                ...(zone.extraByDay[dow] || []),
              ];
              const taskIndex = tasks.findIndex(
                (task) => task.name === taskName,
              );
              if (taskIndex < 0)
                return `<td colspan="2" class="print-empty">-</td>`;
              const task = tasks[taskIndex];
              const active = isDateActiveForFreq(
                day,
                task.freq || "daily",
                task.weekMode || "auto",
              );
              return ["P", "S"]
                .map((shift) => {
                  let symbol = "·";
                  let status = "empty";
                  const key = `${mKey}_${marbot.id}_${day}_${taskIndex}_${shift}`;
                  const value = state.marbotChecks[key];
                  if (value === "libur") {
                    symbol = "L";
                    status = "libur";
                  } else if (!active) {
                    symbol = "-";
                    status = "empty";
                  } else {
                    if (value === true) {
                      symbol = "✓";
                      status = "done";
                    } else if (value === "cross") {
                      symbol = "✗";
                      status = "cross";
                    }
                  }
                  return `<td class="print-status ${status}">${symbol}</td>`;
                })
                .join("");
            })
            .join("");
          return `<tr><th>${escapeReportHtml(taskName)}</th>${cells}</tr>`;
        })
        .join("");

      return `<div class="print-week">
      <h4>Pekan ${weekIndex + 1} — Tanggal ${start}–${end}</h4>
      <table class="print-table print-checklist-table">
        <thead>
          <tr><th rowspan="2">Tugas</th>${dates.map(({ day }) => `<th colspan="2">${day} ${MONTH_NAMES[month].slice(0, 3)}</th>`).join("")}</tr>
          <tr>${dates.map(() => "<th>P</th><th>S</th>").join("")}</tr>
        </thead>
        <tbody>${taskRows}</tbody>
      </table>
    </div>`;
    })
    .join("");

  return `<section class="print-section">
    <h2>Ceklis Marbot Roling — ${escapeReportHtml(marbot.name)}</h2>
    <p class="print-summary">${escapeReportHtml(zone.code)} — ${escapeReportHtml(zone.title)}</p>
    ${weekReports}
  </section>`;
}

function renderAreaPrintSection(
  areaKey,
  area,
  rotation,
  year,
  month,
  days,
  mKey,
) {
  const picId = rotation[area.zoneId];
  const pic = state.personnel.find((person) => person.id === picId);
  const shiftReports = ["P", "S"]
    .map((shift) => {
      const weekReports = getPrintWeekRanges(days)
        .map(([start, end], weekIndex) => {
          const dates = [];
          for (let day = start; day <= end; day++) dates.push(day);
          const rows = area.tasks
            .map((task, taskIndex) => {
              const cells = dates
                .map((day) => {
                  let symbol = "·";
                  let status = "empty";
                  const key = `${mKey}_${areaKey}_${shift}_${taskIndex}_${day}`;
                  const value = state.areaChecks[key];
                  if (value === "libur") {
                    symbol = "L";
                    status = "libur";
                  } else {
                    if (value === true) {
                      symbol = "✓";
                      status = "done";
                    } else if (value === "cross") {
                      symbol = "✗";
                      status = "cross";
                    }
                  }
                  return `<td class="print-status ${status}">${symbol}</td>`;
                })
                .join("");
              return `<tr><th>${escapeReportHtml(task.name)}</th>${cells}</tr>`;
            })
            .join("");

          return `<div class="print-week">
        <h4>Pekan ${weekIndex + 1} — Tanggal ${start}–${end}</h4>
        <table class="print-table print-checklist-table">
          <thead><tr><th>Tugas</th>${dates.map((day) => `<th>${day} ${MONTH_NAMES[month].slice(0, 3)}</th>`).join("")}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
        })
        .join("");

      return `<h4 class="print-shift-title">Shift ${shift === "P" ? "Pagi" : "Sore"}</h4>${weekReports}`;
    })
    .join("");

  return `<section class="print-section">
    <h2>Ceklis Per Bagian — ${escapeReportHtml(area.title)}</h2>
    <p class="print-summary">Penanggung jawab: <strong>${escapeReportHtml(pic?.name || "-")}</strong></p>
    ${shiftReports}
  </section>`;
}

function downloadMonthlyReport() {
  const report = document.getElementById("printReport");
  if (!report) return;
  const jsPDF = window.jspdf?.jsPDF;
  if (!jsPDF) {
    alert(
      "Fitur PDF belum siap. Periksa koneksi internet lalu muat ulang aplikasi.",
    );
    return;
  }

  const year = state.selectedYear;
  const month = state.selectedMonth;
  const days = getDaysInMonth(year, month);
  const mKey = getMonthKey(year, month);
  const imams = getImams();
  const marbots = getMarbots();
  const rotation = getRotationForMonth(year, month);
  const areas = getAreaChecklistsConfig();
  const areaReports = Object.entries(areas)
    .map(([areaKey, area]) =>
      renderAreaPrintSection(areaKey, area, rotation, year, month, days, mKey),
    )
    .join("");

  report.innerHTML = `<header class="print-header">
    <h1>MASJID AL-FALAH GRAND DEPOK CITY</h1>
    <p>Laporan Absensi Imam &amp; Ceklis Marbot — ${MONTH_NAMES[month]} ${year}</p>
    <p class="print-legend">H Hadir Imam | Ceklis = tugas selesai | B Badal | I Izin | L Libur | X Tidak dikerjakan | . Belum diisi | - Tidak dijadwalkan</p>
  </header>
  ${imams.map((imam) => renderImamPrintSection(imam, year, month, days, mKey)).join("")}
  ${marbots
    .map((marbot) => {
      const zone = getZoneForMarbotId(marbot.id, year, month);
      return renderMarbotRollingPrint(marbot, zone, year, month, days, mKey);
    })
    .join("")}
  ${areaReports}`;

  const originalStyle = report.getAttribute("style");
  Object.assign(report.style, {
    display: "block",
    position: "fixed",
    left: "-10000px",
    top: "0",
    width: "1200px",
  });

  try {
    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });
    if (typeof doc.autoTable !== "function") {
      throw new Error("Komponen tabel PDF belum berhasil dimuat.");
    }

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 10;
    const bottomMargin = 15;
    let y = margin;
    doc.setProperties({
      title: `Laporan Absensi Imam dan Ceklis Marbot ${MONTH_NAMES[month]} ${year}`,
      subject: "Laporan bulanan Masjid Al-Falah Grand Depok City",
    });

    const addText = (text, size, bold, reservedSpace = 0) => {
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(size);
      const lines = doc.splitTextToSize(
        String(text || ""),
        pageWidth - margin * 2,
      );
      const height = lines.length * (size * 0.42 + 1);
      if (y + Math.max(height, reservedSpace) > pageHeight - bottomMargin) {
        doc.addPage();
        y = margin;
      }
      doc.text(lines, margin, y);
      y += height + 2;
    };

    const addTable = (table) => {
      doc.autoTable({
        html: table,
        startY: y,
        margin: {
          top: margin,
          right: margin,
          bottom: bottomMargin,
          left: margin,
        },
        theme: "grid",
        styles: {
          font: "helvetica",
          fontSize: 7,
          cellPadding: 1.5,
          overflow: "linebreak",
          valign: "middle",
        },
        headStyles: {
          fillColor: [30, 64, 175],
          textColor: 255,
          fontStyle: "bold",
        },
        alternateRowStyles: { fillColor: [248, 250, 252] },
        didParseCell: (data) => {
          const raw = data.cell.raw;
          if (
            data.section !== "body" ||
            !raw?.classList?.contains("print-status")
          )
            return;

          const marker = data.cell.text.join("");
          const markers = { "✓": "H", "✗": "X", "·": ".", A: "B" };
          const checklistDone =
            marker === "✓" && raw.classList.contains("done");
          data.cell.text = [checklistDone ? "" : markers[marker] || marker];
          data.cell.styles.fontStyle = "bold";
          if (marker === "✓") {
            data.cell.styles.textColor = [22, 101, 52];
            data.cell.styles.fillColor = [220, 252, 231];
          } else if (marker === "✗") {
            data.cell.styles.textColor = [185, 28, 28];
            data.cell.styles.fillColor = [254, 226, 226];
          } else if (marker === "I") {
            data.cell.styles.textColor = [29, 78, 216];
            data.cell.styles.fillColor = [219, 234, 254];
          } else if (marker === "L") {
            data.cell.styles.textColor = [146, 64, 14];
            data.cell.styles.fillColor = [254, 243, 199];
          }
        },
        didDrawCell: (data) => {
          const raw = data.cell.raw;
          if (
            data.section !== "body" ||
            !raw?.classList?.contains("done") ||
            raw.textContent.trim() !== "✓"
          ) {
            return;
          }

          const { x, y, width, height } = data.cell;
          doc.setDrawColor(22, 101, 52);
          doc.setLineWidth(0.7);
          doc.line(
            x + width * 0.28,
            y + height * 0.52,
            x + width * 0.43,
            y + height * 0.68,
          );
          doc.line(
            x + width * 0.43,
            y + height * 0.68,
            x + width * 0.74,
            y + height * 0.34,
          );
        },
      });
      y = doc.lastAutoTable.finalY + 4;
    };

    const renderNode = (node) => {
      if (node.classList?.contains("print-week")) {
        const heading = node.querySelector("h4");
        if (heading) addText(heading.innerText, 9, true, 28);
        const table = node.querySelector("table");
        if (table) addTable(table);
        return;
      }
      if (node.tagName === "TABLE") {
        addTable(node);
      } else if (/^H[234]$/.test(node.tagName)) {
        const size =
          node.tagName === "H2" ? 14 : node.tagName === "H3" ? 11 : 9;
        addText(node.innerText, size, true, node.tagName === "H4" ? 28 : 0);
      } else if (node.tagName === "P") {
        addText(node.innerText, 9, false);
      } else if (node.tagName === "UL") {
        [...node.querySelectorAll("li")].forEach((item) =>
          addText(`- ${item.innerText}`, 9, false),
        );
      }
    };

    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("MASJID AL-FALAH GRAND DEPOK CITY", pageWidth / 2, y, {
      align: "center",
    });
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(
      `Laporan Absensi Imam & Ceklis Marbot — ${MONTH_NAMES[month]} ${year}`,
      pageWidth / 2,
      y,
      { align: "center" },
    );
    y += 6;
    addText(
      "Keterangan: H = Hadir Imam | Ceklis = tugas selesai | B = Badal | I = Izin | L = Libur | X = tidak dikerjakan | . = belum diisi | - = tidak dijadwalkan",
      8,
      false,
    );

    const sections = [...report.querySelectorAll(":scope > .print-section")];
    sections.forEach((section, index) => {
      if (index > 0) {
        doc.addPage();
        y = margin;
      }
      [...section.children].forEach(renderNode);
    });

    const pageCount = doc.getNumberOfPages();
    for (let page = 1; page <= pageCount; page++) {
      doc.setPage(page);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.text(
        `Halaman ${page} dari ${pageCount}`,
        pageWidth - margin,
        pageHeight - 6,
        { align: "right" },
      );
    }

    const filename = `laporan-absensi-marbot-${year}-${String(month + 1).padStart(2, "0")}.pdf`;
    doc.save(filename);
  } catch (error) {
    console.error("Gagal membuat PDF laporan bulanan:", error);
    alert("Gagal membuat PDF: " + error.message);
  } finally {
    if (originalStyle === null) report.removeAttribute("style");
    else report.setAttribute("style", originalStyle);
  }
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
      <div class="contact-card-info"><strong>${p.name}</strong><br/><span style="font-size:11.5px;color:#64748b;">${roleLabel} • ${p.whatsapp}</span></div>
      <a class="btn btn-sm btn-secondary" href="${quickUrl}" target="_blank" rel="noopener">WA</a>
    </div>`;
    })
    .join("");

  document.getElementById("feedbackHistoryList").innerHTML =
    (state.feedbackLogs || [])
      .slice(0, 10)
      .map(
        (item) => `
    <li class="history-item">
      <div class="history-content">
        <strong>Ke: ${item.recipientName}</strong> (${item.category})<br/>
        <span class="history-message">${item.message}</span>
      </div>
      <span class="history-sender" style="font-size:11px;color:#64748b;">${item.senderRole}</span>
    </li>
  `,
      )
      .join("") || `<li>Belum ada riwayat saran tercatat.</li>`;
}

// =========================================================================
// TAB 5: KONTROL ADMIN
// =========================================================================
function updateChecklistDeleteLabel() {
  const label = document.getElementById("checklistMonthLabel");
  const month = Number(
    document.getElementById("deleteChecklistMonthSelect")?.value,
  );
  const year = Number(
    document.getElementById("deleteChecklistYearInput")?.value,
  );
  if (!label) return;
  label.textContent =
    Number.isInteger(month) && month >= 0 && month < MONTH_NAMES.length && year
      ? `Periode penghapusan: ${MONTH_NAMES[month]} ${year}`
      : "Pilih bulan dan tahun yang akan dihapus";
}

function renderSettingsTab() {
  const gate = document.getElementById("pinGateCard");
  const panel = document.getElementById("pengurusPanel");
  if (!isAdminActive()) {
    gate.style.display = "block";
    panel.style.display = "none";
    return;
  }
  gate.style.display = "none";
  panel.style.display = "block";
  updateChecklistDeleteLabel();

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
      if (!isAdminActive()) return;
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

  renderAdminZoneTasks();
  renderAdminAreaTasks();
}

function renderAdminZoneTasks() {
  const listEl = document.getElementById("adminZoneTaskList");
  const zSel = document.getElementById("adminZoneSelect");
  const dSel = document.getElementById("adminZoneDaySelect");
  if (!listEl || !zSel || !dSel) return;

  const zId = zSel.value;
  const dayKey = dSel.value;
  const zones = getZonesConfig();
  const zObj = zones.find((z) => z.id === zId);
  if (!zObj) return;

  const tasks =
    dayKey === "daily"
      ? zObj.dailyBase
      : zObj.extraByDay[parseInt(dayKey, 10)] || [];

  if (!tasks.length) {
    listEl.innerHTML = `<li style="color:#64748b;">Belum ada daftar tugas pada hari/zona ini.</li>`;
    return;
  }

  listEl.innerHTML = tasks
    .map((t, idx) => {
      const wMode = t.weekMode || "auto";
      const weekSelectHtml =
        t.freq && t.freq !== "daily"
          ? `
        <select class="zone-weekmode-select" data-idx="${idx}" title="Pilih Pekan Otomatis atau Manual" style="padding:4px 8px;font-size:12px;border-radius:6px;border:1px solid #93c5fd;background:#eff6ff;color:#1e40af;">
          <option value="auto" ${wMode === "auto" ? "selected" : ""}>Pekan: Otomatis</option>
          <option value="1" ${wMode === "1" ? "selected" : ""}>Manual: Pekan 1</option>
          <option value="2" ${wMode === "2" ? "selected" : ""}>Manual: Pekan 2</option>
          <option value="3" ${wMode === "3" ? "selected" : ""}>Manual: Pekan 3</option>
          <option value="4" ${wMode === "4" ? "selected" : ""}>Manual: Pekan 4</option>
          <option value="5" ${wMode === "5" ? "selected" : ""}>Manual: Pekan 5</option>
        </select>
      `
          : "";
      return `
        <li style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div style="flex:1;min-width:180px;">
            <strong>${idx + 1}. ${t.name}</strong>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <select class="zone-freq-select" data-idx="${idx}" style="padding:4px 8px;font-size:12px;border-radius:6px;border:1px solid #cbd5e1;">
              <option value="daily" ${t.freq === "daily" ? "selected" : ""}>Harian</option>
              <option value="weekly" ${t.freq === "weekly" ? "selected" : ""}>Per 1 Pekan</option>
              <option value="biweekly" ${t.freq === "biweekly" ? "selected" : ""}>Per 2 Pekan (1 &amp; 3)</option>
              <option value="biweekly_even" ${t.freq === "biweekly_even" ? "selected" : ""}>Per 2 Pekan (2 &amp; 4)</option>
            </select>
            ${weekSelectHtml}
            <button type="button" class="btn btn-sm btn-outline btn-edit-zone-task" data-idx="${idx}">Edit</button>
            <button type="button" class="btn btn-sm btn-danger btn-del-zone-task" data-idx="${idx}">Hapus</button>
          </div>
        </li>
      `;
    })
    .join("");

  listEl.querySelectorAll(".zone-freq-select").forEach((sel) => {
    sel.addEventListener("change", () => {
      if (!isAdminActive()) return;
      const idx = parseInt(sel.dataset.idx, 10);
      tasks[idx].freq = sel.value;
      if (sel.value === "daily") {
        delete tasks[idx].weekMode;
      }
      state.customZones = zones;
      saveState();
      renderAll();
    });
  });
  listEl.querySelectorAll(".btn-edit-zone-task").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!isAdminActive()) return;
      const idx = parseInt(btn.dataset.idx, 10);
      const updated = prompt("Ubah nama pekerjaan:", tasks[idx].name);
      if (updated && updated.trim()) {
        tasks[idx].name = updated.trim();
        state.customZones = zones;
        saveState();
        renderAll();
      }
    });
  });

  listEl.querySelectorAll(".btn-del-zone-task").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!isAdminActive()) return;
      const idx = parseInt(btn.dataset.idx, 10);
      if (!confirm(`Hapus tugas "${tasks[idx].name}"?`)) return;
      tasks.splice(idx, 1);
      state.customZones = zones;
      saveState();
      renderAll();
    });
  });
}

function renderAdminAreaTasks() {
  const listEl = document.getElementById("adminAreaTaskList");
  const aSel = document.getElementById("adminAreaSelect");
  if (!listEl || !aSel) return;

  const areaKey = aSel.value;
  const areas = getAreaChecklistsConfig();
  const area = areas[areaKey];
  if (!area) return;

  listEl.innerHTML =
    area.tasks
      .map(
        (t, idx) => `
    <li style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
      <div style="flex:1;min-width:180px;">
        <strong>${idx + 1}. ${t.name}</strong>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <button type="button" class="btn btn-sm btn-outline btn-edit-area-task" data-idx="${idx}">Edit</button>
        <button type="button" class="btn btn-sm btn-danger btn-del-area-task" data-idx="${idx}">Hapus</button>
      </div>
    </li>
  `,
      )
      .join("") || `<li style="color:#64748b;">Belum ada item pekerjaan.</li>`;

  listEl.querySelectorAll(".btn-edit-area-task").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!isAdminActive()) return;
      const idx = parseInt(btn.dataset.idx, 10);
      const updated = prompt(
        "Ubah nama bagian yang dibersihkan:",
        area.tasks[idx].name,
      );
      if (updated && updated.trim()) {
        area.tasks[idx].name = updated.trim();
        state.customAreas = areas;
        saveState();
        renderAll();
      }
    });
  });

  listEl.querySelectorAll(".btn-del-area-task").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!isAdminActive()) return;
      const idx = parseInt(btn.dataset.idx, 10);
      if (!confirm(`Hapus item "${area.tasks[idx].name}"?`)) return;
      area.tasks.splice(idx, 1);
      state.customAreas = areas;
      saveState();
      renderAll();
    });
  });
}
// Auto-sinkronisasi dari Supabase setiap 4 detik agar monitor Admin selalu live
let lastUserTypingAt = 0;
document.addEventListener(
  "input",
  () => {
    lastUserTypingAt = Date.now();
  },
  true,
);
document.addEventListener(
  "focusin",
  (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
      lastUserTypingAt = Date.now();
    }
  },
  true,
);
let lastUserActionAt = 0;
document.addEventListener(
  "click",
  (e) => {
    if (
      e.target &&
      e.target.closest(".chk-cell, .imam-cell, .marbot-mode-btn")
    ) {
      lastUserActionAt = Date.now();
    }
  },
  true,
);
function isUserCurrentlyTyping() {
  const active = document.activeElement;
  const tag = (active && active.tagName) || "";
  const isFormFocused =
    tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
  const recentlyTyped = Date.now() - lastUserTypingAt < 4000;
  const recentlyClicked = Date.now() - lastUserActionAt < 6000;
  return isFormFocused || recentlyTyped || recentlyClicked;
}

let checklistRealtimeChannel = null;
let checklistRealtimeTimer = null;

function scheduleRealtimeChecklistSync() {
  clearTimeout(checklistRealtimeTimer);
  checklistRealtimeTimer = setTimeout(() => {
    flushPendingAreaChecks();
    syncFromSupabase();
  }, 250);
}

function setupChecklistRealtimeSync() {
  if (!sb || checklistRealtimeChannel) return;
  checklistRealtimeChannel = sb
    .channel("ops_marbot_checklists_live")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "ops_marbot_checklists",
      },
      scheduleRealtimeChecklistSync,
    )
    .subscribe();
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) scheduleRealtimeChecklistSync();
});

window.addEventListener("focus", scheduleRealtimeChecklistSync);

setupChecklistRealtimeSync();

setInterval(() => {
  if (!sb || document.hidden) return;
  if (isUserCurrentlyTyping()) return;
  flushPendingAreaChecks();
  syncFromSupabase();
}, 4000);
