// =============================================
// HESAPLAYICI - MERT | app.js
// =============================================

'use strict';

// =============================================
// DATA
// =============================================

const YASAL_FAIZ = [
  { start: new Date(2000,0,1),  rate: 60.0 },
  { start: new Date(2002,6,1),  rate: 55.0 },
  { start: new Date(2003,6,1),  rate: 50.0 },
  { start: new Date(2004,0,1),  rate: 43.0 },
  { start: new Date(2004,6,1),  rate: 38.0 },
  { start: new Date(2005,4,1),  rate: 12.0 },
  { start: new Date(2006,0,1),  rate: 9.0  },
  { start: new Date(2024,5,1),  rate: 24.0 },
];

const AVANS_FAIZ = [
  { start: new Date(2000,0,1),   rate: 70.0  },
  { start: new Date(2002,6,1),   rate: 64.0  },
  { start: new Date(2003,6,1),   rate: 57.0  },
  { start: new Date(2004,0,1),   rate: 48.0  },
  { start: new Date(2004,6,1),   rate: 42.0  },
  { start: new Date(2005,6,1),   rate: 30.0  },
  { start: new Date(2006,0,1),   rate: 25.0  },
  { start: new Date(2006,11,20), rate: 29.0  },
  { start: new Date(2007,11,28), rate: 27.0  },
  { start: new Date(2009,3,9),   rate: 20.0  },
  { start: new Date(2009,5,12),  rate: 19.0  },
  { start: new Date(2009,11,22), rate: 16.0  },
  { start: new Date(2010,11,30), rate: 15.0  },
  { start: new Date(2011,11,29), rate: 17.75 },
  { start: new Date(2012,5,19),  rate: 16.50 },
  { start: new Date(2012,11,20), rate: 13.75 },
  { start: new Date(2013,5,21),  rate: 11.00 },
  { start: new Date(2014,11,14), rate: 10.50 },
  { start: new Date(2016,11,31), rate: 9.75  },
  { start: new Date(2018,5,29),  rate: 19.50 },
  { start: new Date(2019,9,11),  rate: 18.25 },
  { start: new Date(2019,11,21), rate: 13.75 },
  { start: new Date(2020,5,13),  rate: 10.00 },
  { start: new Date(2020,11,19), rate: 16.75 },
  { start: new Date(2021,11,31), rate: 15.75 },
  { start: new Date(2022,11,31), rate: 10.75 },
  { start: new Date(2023,5,24),  rate: 16.75 },
  { start: new Date(2023,8,1),   rate: 26.75 },
  { start: new Date(2023,8,28),  rate: 31.75 },
  { start: new Date(2023,10,1),  rate: 36.75 },
  { start: new Date(2023,11,1),  rate: 41.75 },
  { start: new Date(2023,11,23), rate: 44.25 },
  { start: new Date(2024,3,1),   rate: 51.75 },
  { start: new Date(2024,11,28), rate: 49.25 },
  { start: new Date(2025,2,8),   rate: 44.25 },
  { start: new Date(2025,8,17),  rate: 42.25 },
  { start: new Date(2025,11,20), rate: 39.75 },
];

// TÜFE Kira artış verileri (yıllık değişim %)
const TUFE_DATA = {
  "12-2024": 44.38,
  "01-2025": 42.12,
  "02-2025": 39.05,
  "03-2025": 38.10,
  "04-2025": 37.86,
  "05-2025": 35.09,
  "06-2025": 33.14,
  "07-2025": 32.09,
  "08-2025": 31.18,
  "09-2025": 31.09,
  "10-2025": 30.89,
  "11-2025": 30.89,
  "12-2025": 30.89,
  "01-2026": 30.65,
  "02-2026": 31.53,
  "03-2026": 30.87,
  "04-2026": 32.37,
  "05-2026": 32.61,
};

// Enflasyon TÜFE (yıllık dönemler için)
let INFLATION_ANNUAL = {
  2003: 18.45, 2004: 9.32, 2005: 7.72, 2006: 9.65, 2007: 8.39,
  2008: 10.06, 2009: 6.53, 2010: 6.40, 2011: 10.45, 2012: 6.16,
  2013: 7.40, 2014: 8.17, 2015: 8.81, 2016: 8.53, 2017: 11.92,
  2018: 20.30, 2019: 11.84, 2020: 14.60, 2021: 36.08, 2022: 64.27,
  2023: 64.77, 2024: 44.38, 2025: 30.89, 2026: 32.00
};

// Yasal süreler
const LEGAL_PROCESSES = {
  savcilik: [
    {
      name: "KYOK (Takipsizlik) İtirazı",
      value: 2, unit: "week",
      lawReference: "CMK m. 173/1",
      description: "Cumhuriyet Savcısının kovuşturmaya yer olmadığı kararına (takipsizlik) itiraz süresi tebliğden itibaren 2 haftadır.",
      adliTatil: true
    }
  ],
  mahkeme: [
    { name: "Hukuk Mahkemeleri Cevap Dilekçesi",     value: 2,  unit: "week", lawReference: "HMK m. 127",       description: "Dava dilekçesinin tebliğinden itibaren cevap dilekçesi verme süresi 2 haftadır.", adliTatil: true },
    { name: "Hukuk Mahkemeleri İstinaf Başvurusu",   value: 2,  unit: "week", lawReference: "HMK m. 345",       description: "Hukuk mahkemesi kararlarına karşı istinaf yoluna başvuru süresi tebliğden itibaren 2 haftadır.", adliTatil: true },
    { name: "Yargıtay Temyiz Başvurusu (Hukuk)",     value: 2,  unit: "week", lawReference: "HMK m. 361",       description: "Bölge Adliye Mahkemesi hukuk dairelerinin kararlarına karşı temyiz süresi tebliğden itibaren 2 haftadır.", adliTatil: true },
    { name: "Ceza Mahkemeleri İstinaf Başvurusu",    value: 2,  unit: "week", lawReference: "CMK m. 273",       description: "Ceza mahkemesi kararlarına karşı istinaf yoluna başvuru süresi tebliğden itibaren 2 haftadır.", adliTatil: true },
    { name: "Yargıtay Temyiz Başvurusu (Ceza)",      value: 2,  unit: "week", lawReference: "CMK m. 291",       description: "Bölge Adliye Mahkemesi ceza dairelerinin kararlarına karşı temyiz süresi tebliğden itibaren 2 haftadır.", adliTatil: true },
    { name: "Ceza Mahkemeleri Kararlarına İtiraz",   value: 2,  unit: "week", lawReference: "CMK m. 268",       description: "Ceza mahkemelerinin itiraza tabi kararlarına karşı itiraz süresi tebliğ veya tefhimden itibaren 2 haftadır.", adliTatil: true },
    { name: "İdari Yargı Dava Açma / İstinaf",       value: 30, unit: "day",  lawReference: "İYUK m. 7 / m. 45", description: "İdare ve Vergi Mahkemesi kararlarına karşı dava açma ve istinaf süresi tebliğden itibaren 30 gündür.", adliTatil: true },
    { name: "Danıştay Temyiz Başvurusu",             value: 30, unit: "day",  lawReference: "İYUK m. 46",       description: "Bölge İdare Mahkemesi kararlarına karşı temyiz süresi tebliğ tarihini izleyen günden itibaren 30 gündür.", adliTatil: true },
  ],
  icra: [
    { name: "İlamsız İcra Takibine İtiraz (Ödeme Emri)", value: 7,  unit: "day", lawReference: "İİK m. 62/1",    description: "İlamsız icra takiplerinde ödeme emrine itiraz süresi tebliğden itibaren 7 gündür.", adliTatil: false },
    { name: "Kambiyo Senetlerine Özgü Takip İtirazı",    value: 5,  unit: "day", lawReference: "İİK m. 168/4",   description: "Kambiyo senetlerine (çek, poliçe, bono) mahsus haciz yolunda ödeme emrine itiraz süresi tebliğden itibaren 5 gündür.", adliTatil: false },
    { name: "İcra Dairesi İşlemlerine Şikayet",          value: 7,  unit: "day", lawReference: "İİK m. 16",      description: "İcra dairesi işlemlerinin kanuna aykırı olması veya hadiseye uygun olmaması nedeniyle icra mahkemesine şikayet süresi 7 gündür.", adliTatil: false },
    { name: "İcra Mahkemesi Nihai Kararlarına İstinaf",  value: 10, unit: "day", lawReference: "İİK m. 363/1",   description: "İcra mahkemesince verilmiş bulunan nihai kararlara karşı istinaf süresi tebliğden itibaren 10 gündür.", adliTatil: false },
    { name: "İlamsız Tahliye Emrine İtiraz",              value: 7,  unit: "day", lawReference: "İİK m. 272",     description: "Kira süresinin bitmesi sebebiyle ilamsız tahliye takibinde tahliye emrine itiraz süresi tebliğden itibaren 7 gündür.", adliTatil: false },
  ],
  trafik: [
    {
      name: "Trafik Cezasına İtiraz",
      value: 15, unit: "day",
      lawReference: "Kabahatler Kanunu m. 27/1",
      description: "5326 S.K Md. 27 uyarınca hesaplanmıştır, Sulh Ceza Hakimliği'ne itiraz edilmelidir.",
      adliTatil: false
    }
  ]
};

const INSTITUTIONS = [
  { key: "savcilik", label: "Savcılık" },
  { key: "mahkeme",  label: "Mahkeme" },
  { key: "icra",     label: "İcra Dairesi" },
  { key: "trafik",   label: "Trafik Cezası-Emniyet" },
];

// =============================================
// UTILITY FUNCTIONS
// =============================================

function formatTL(v) {
  return new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v) + ' TL';
}

function formatDate(d) {
  return new Intl.DateTimeFormat('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(d);
}

function startOfDay(d) {
  const r = new Date(d);
  r.setHours(0, 0, 0, 0);
  return r;
}

function addDays(d, n) {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

function addWeeks(d, n) {
  return addDays(d, n * 7);
}

function daysBetween(a, b) {
  return Math.round((startOfDay(b) - startOfDay(a)) / 86400000);
}

function isHoliday(date) {
  const d = startOfDay(date);
  const dow = d.getDay(); // 0=Sun, 6=Sat
  if (dow === 0 || dow === 6) return true;

  const y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();

  // Sabit resmi tatiller
  if (m === 1  && day === 1)  return true; // Yılbaşı
  if (m === 4  && day === 23) return true; // 23 Nisan
  if (m === 5  && day === 1)  return true; // 1 Mayıs
  if (m === 5  && day === 19) return true; // 19 Mayıs
  if (m === 7  && day === 15) return true; // 15 Temmuz
  if (m === 8  && day === 30) return true; // 30 Ağustos
  if (m === 10 && day === 29) return true; // 29 Ekim

  // Dini bayramlar 2026-2030
  const bayram = {
    2026: { ramazan: [[3,19],[3,22]], kurban: [[5,26],[5,30]] },
    2027: { ramazan: [[3,8],[3,11]],  kurban: [[5,15],[5,19]] },
    2028: { ramazan: [[2,25],[2,28]], kurban: [[5,4],[5,8]]   },
    2029: { ramazan: [[2,14],[2,17]], kurban: [[4,23],[4,27]] },
    2030: { ramazan: [[2,3],[2,6]],   kurban: [[4,12],[4,16]] },
  };

  if (bayram[y]) {
    const [r1, r2] = bayram[y].ramazan;
    const [k1, k2] = bayram[y].kurban;
    if (m === r1[0] && day >= r1[1] && day <= r2[1]) return true;
    if (m === k1[0] && day >= k1[1] && day <= k2[1]) return true;
  }

  return false;
}

function nextWorkday(date) {
  let d = startOfDay(date);
  while (isHoliday(d)) d = addDays(d, 1);
  return d;
}

function applyAdliTatil(date, lawReference) {
  const d = startOfDay(date);
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const y = d.getFullYear();

  const inAdli = (m === 7 && day >= 20) || m === 8;
  if (!inAdli) return { date: d, applied: false };

  const isCMK = lawReference.toUpperCase().includes('CMK');
  const targetDay = isCMK ? 3 : 7;
  const target = new Date(y, 8, targetDay); // September
  return { date: target, applied: true };
}

function calculateDeadline(notifDate, process) {
  let d = startOfDay(notifDate);

  // Süre hesabı (tebliğ günü sayılmaz)
  let deadline;
  if (process.unit === 'week') {
    deadline = addWeeks(d, process.value);
  } else {
    deadline = addDays(d, process.value);
  }

  const original = new Date(deadline);
  let adliApplied = false;

  // Adli tatil
  if (process.adliTatil) {
    const { date: adj, applied } = applyAdliTatil(deadline, process.lawReference);
    if (applied) { deadline = adj; adliApplied = true; }
  }

  // Hafta sonu / tatil
  deadline = nextWorkday(deadline);

  return { deadline, original, adliApplied };
}

// =============================================
// STATE
// =============================================

let state = {
  activeTab: 'kira',
  tebligat: { institution: 'savcilik', processIdx: 0 },
  faiz: { type: 0 }, // 0=yasal, 1=avans
  breakdown_open: false,
};

// =============================================
// TAB SWITCHING
// =============================================

function switchTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.tab-btn, .tebligat-btn').forEach(el => el.classList.remove('active'));

  const content = document.getElementById('tab-' + tab);
  if (content) content.classList.add('active');

  const btn = document.querySelector(`[data-tab="${tab}"]`);
  if (btn) btn.classList.add('active');
}

// =============================================
// MODULE: YÜZDE
// =============================================

function calcYuzde() {
  const v = parseFloat(document.getElementById('yuzde-sayi').value.replace(',', '.'));
  const p = parseFloat(document.getElementById('yuzde-oran').value.replace(',', '.'));
  const out = document.getElementById('yuzde-result');
  if (isNaN(v) || isNaN(p)) { out.innerHTML = ''; return; }
  const res = (v * p) / 100;
  out.innerHTML = `
    <div class="result-card">
      <div class="result-label">HESAPLANAN SONUÇ</div>
      <div class="result-main">${formatTL(res)}</div>
      <div class="result-sub">${v.toLocaleString('tr-TR')} sayısının %${p} değeri</div>
      <div class="result-divider"></div>
      <div class="result-footer">
        <span class="result-note"></span>
        <button class="btn-reset" onclick="resetYuzde()">Temizle</button>
      </div>
    </div>`;
}

function resetYuzde() {
  document.getElementById('yuzde-sayi').value = '';
  document.getElementById('yuzde-oran').value = '';
  document.getElementById('yuzde-result').innerHTML = '';
}

// =============================================
// MODULE: FAİZ
// =============================================

function calcFaiz() {
  const principal = parseFloat(document.getElementById('faiz-anapara').value.replace(',', '.'));
  const startVal  = document.getElementById('faiz-baslangic').value;
  const endVal    = document.getElementById('faiz-bitis').value;
  const out = document.getElementById('faiz-result');

  if (isNaN(principal) || !startVal || !endVal) { out.innerHTML = ''; return; }
  const start = new Date(startVal);
  const end   = new Date(endVal);
  if (start >= end) {
    out.innerHTML = '<p style="color:var(--pink);text-align:center;padding:16px">Başlangıç tarihi bitiş tarihinden küçük olmalı.</p>';
    return;
  }

  const periods = state.faiz.type === 0 ? YASAL_FAIZ : AVANS_FAIZ;
  let totalInterest = 0, totalDays = 0;
  const rows = [];

  for (let i = 0; i < periods.length; i++) {
    const pStart = startOfDay(periods[i].start);
    const pEnd   = i + 1 < periods.length ? startOfDay(periods[i + 1].start) : end;
    const sStart = start > pStart ? start : pStart;
    const sEnd   = end < pEnd ? end : pEnd;
    if (sStart >= sEnd) continue;
    const days = daysBetween(sStart, sEnd);
    if (days <= 0) continue;
    const interest = (principal * periods[i].rate * days) / 36500;
    totalInterest += interest;
    totalDays += days;
    rows.push({ sStart, sEnd, rate: periods[i].rate, days, interest });
  }

  const total = principal + totalInterest;
  const typeName = state.faiz.type === 0 ? 'Yasal Faiz' : 'Avans Faizi';
  const breakdownId = 'faiz-breakdown-' + Date.now();

  out.innerHTML = `
    <div class="result-card">
      <div class="result-label">FAİZ HESAPLAMA RAPORU • ${typeName.toUpperCase()}</div>
      <div class="result-row">
        <span class="rlabel">Biriken Toplam Faiz</span>
        <span class="rvalue cyan">${formatTL(totalInterest)}</span>
      </div>
      <div class="result-row">
        <span class="rlabel">Toplam Süre</span>
        <span class="rvalue">${totalDays} Gün</span>
      </div>
      <div class="result-row" style="background:rgba(255,255,255,0.06)">
        <span class="rlabel">Genel Toplam (Ana Para + Faiz)</span>
        <span class="rvalue" style="font-size:18px">${formatTL(total)}</span>
      </div>
      <div class="result-divider"></div>
      <button class="breakdown-toggle" id="${breakdownId}-btn" onclick="toggleBreakdown('${breakdownId}')">
        <span class="arrow">▶</span> Dönemsel Oran Dökümü
      </button>
      <div class="breakdown-list" id="${breakdownId}">
        ${rows.map(r => `
          <div class="breakdown-row">
            <div class="br-left">
              <div class="br-dates">${formatDate(r.sStart)} – ${formatDate(r.sEnd)}</div>
              <div class="br-meta">${r.days} Gün • Oran: %${r.rate.toFixed(2)}</div>
            </div>
            <div class="br-right">${formatTL(r.interest)}</div>
          </div>`).join('')}
      </div>
      <div class="result-divider"></div>
      <div class="result-footer">
        <span class="result-note">TCMB reeskont ve avans faiz tebliğleri ile 3095 Sayılı Kanun oranları baz alınmıştır.</span>
        <button class="btn-reset" onclick="resetFaiz()">Temizle</button>
      </div>
    </div>`;
}

function toggleBreakdown(id) {
  const list = document.getElementById(id);
  const btn  = document.getElementById(id + '-btn');
  list.classList.toggle('open');
  btn.classList.toggle('open');
}

function resetFaiz() {
  document.getElementById('faiz-anapara').value = '';
  document.getElementById('faiz-baslangic').value = '';
  document.getElementById('faiz-bitis').value = '';
  document.getElementById('faiz-result').innerHTML = '';
}

// =============================================
// MODULE: KİRA
// =============================================

function buildKiraOptions() {
  const sel = document.getElementById('kira-donem');
  sel.innerHTML = '';
  const sorted = Object.keys(TUFE_DATA).sort((a, b) => {
    const [ma, ya] = a.split('-').map(Number);
    const [mb, yb] = b.split('-').map(Number);
    return ya !== yb ? ya - yb : ma - mb;
  });
  sorted.forEach(key => {
    const [m, y] = key.split('-').map(Number);
    const months = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
    const rentMonth = m + 1 > 12 ? 1 : m + 1;
    const rentYear  = m + 1 > 12 ? y + 1 : y;
    const label = `${months[rentMonth - 1]} ${rentYear} (TÜFE: %${TUFE_DATA[key]})`;
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = label;
    sel.appendChild(opt);
  });
  sel.selectedIndex = sel.options.length - 1;
}

function calcKira() {
  const rent = parseFloat(document.getElementById('kira-tutar').value.replace(',', '.'));
  const key  = document.getElementById('kira-donem').value;
  const out  = document.getElementById('kira-result');

  if (isNaN(rent) || !key) { out.innerHTML = ''; return; }
  const rate = TUFE_DATA[key];
  const increase = (rent * rate) / 100;
  const newRent  = rent + increase;

  const [m, y] = key.split('-').map(Number);
  const months = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  const rentMonth = m + 1 > 12 ? 1 : m + 1;
  const rentYear  = m + 1 > 12 ? y + 1 : y;

  out.innerHTML = `
    <div class="result-card">
      <div class="result-label">KİRA ARTIŞ RAPORU • ${months[rentMonth - 1].toUpperCase()} ${rentYear}</div>
      <div class="result-main">${formatTL(newRent)}</div>
      <div class="result-sub">Yeni Aylık Kira Bedeli</div>
      <div class="result-row">
        <span class="rlabel">Uygulanan TÜFE Oranı</span>
        <span class="rvalue cyan">%${rate}</span>
      </div>
      <div class="result-row">
        <span class="rlabel">Artış Tutarı</span>
        <span class="rvalue">${formatTL(increase)}</span>
      </div>
      <div class="result-divider"></div>
      <div class="result-footer">
        <span class="result-note">TBK m. 344 uyarınca; kira artışı, bir önceki kira yılı için TÜFE'nin 12 aylık ortalamasını geçemez.</span>
        <button class="btn-reset" onclick="resetKira()">Temizle</button>
      </div>
    </div>`;
}

function resetKira() {
  document.getElementById('kira-tutar').value = '';
  document.getElementById('kira-result').innerHTML = '';
}

// =============================================
// MODULE: ENFLASYON
// =============================================

function buildEnflasyonYears() {
  const years = Object.keys(INFLATION_ANNUAL).map(Number).sort((a,b) => a-b);
  if (years.length === 0) return;

  const sel1 = document.getElementById('enf-yil1');
  const sel2 = document.getElementById('enf-yil2');

  const val1 = sel1 ? sel1.value : null;
  const val2 = sel2 ? sel2.value : null;

  ['enf-yil1', 'enf-yil2'].forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    sel.innerHTML = '';
    years.forEach(y => {
      const opt = document.createElement('option');
      opt.value = y; opt.textContent = y;
      sel.appendChild(opt);
    });
  });

  if (sel1 && val1 && years.includes(Number(val1))) {
    sel1.value = val1;
  } else if (sel1) {
    sel1.value = years[0];
  }

  if (sel2 && val2 && years.includes(Number(val2))) {
    sel2.value = val2;
  } else if (sel2) {
    sel2.value = years[years.length - 1];
  }
}

async function fetchInflationData() {
  const CONFIG_URL = 'https://raw.githubusercontent.com/MertAtis/legal-config/main/tufe.json';
  const CACHE_KEY = 'hesaplayici_tufe_annual';

  // 1. Önce localStorage'da varsa yükle
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && parsed.yillik) {
        INFLATION_ANNUAL = parsed.yillik;
        buildEnflasyonYears();
      }
    }
  } catch (e) {
    console.warn('LocalStorage okunamadı:', e);
  }

  // 2. Sunucudan en güncel halini çekmeye çalış
  try {
    const res = await fetch(CONFIG_URL);
    if (!res.ok) throw new Error(`HTTP Hata: ${res.status}`);
    const data = await res.json();
    if (data && data.yillik) {
      INFLATION_ANNUAL = data.yillik;
      // localStorage güncelle
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
      // Seçimleri yenile
      buildEnflasyonYears();
    }
  } catch (err) {
    console.error('Uzak TÜFE verileri çekilemedi, yerel önbellek/varsayılan kullanılacak:', err);
  }
}

function calcEnflasyon() {
  const amount = parseFloat(document.getElementById('enf-tutar').value.replace(',', '.'));
  const y1 = parseInt(document.getElementById('enf-yil1').value);
  const y2 = parseInt(document.getElementById('enf-yil2').value);
  const out = document.getElementById('enf-result');

  if (isNaN(amount) || y1 >= y2) {
    out.innerHTML = '<p style="color:var(--pink);text-align:center;padding:16px">Geçerli tutar ve yıl aralığı giriniz.</p>';
    return;
  }

  let currentAmount = amount;
  for (let y = y1; y < y2; y++) {
    const rate = INFLATION_ANNUAL[y] || 0;
    currentAmount *= (1 + rate / 100);
  }

  const loss = currentAmount - amount;
  const changeRatio = ((currentAmount / amount) - 1) * 100;

  out.innerHTML = `
    <div class="result-card">
      <div class="result-label">ENFLASYON ANALİZİ • ${y1} – ${y2}</div>
      <div class="result-main">${formatTL(currentAmount)}</div>
      <div class="result-sub">${y2} yılındaki eşdeğer değer</div>
      <div class="result-row">
        <span class="rlabel">Başlangıç Tutarı (${y1})</span>
        <span class="rvalue">${formatTL(amount)}</span>
      </div>
      <div class="result-row">
        <span class="rlabel">Alım Gücü Kaybınız</span>
        <span class="rvalue pink">${formatTL(loss)}</span>
      </div>
      <div class="result-row">
        <span class="rlabel">Toplam Değer Artışı</span>
        <span class="rvalue cyan">%${changeRatio.toFixed(1)}</span>
      </div>
      <div class="result-divider"></div>
      <div class="result-footer">
        <span class="result-note">TÜİK Aralık ayı yıllık TÜFE değişim oranlarına göre hesaplanmıştır.</span>
        <button class="btn-reset" onclick="resetEnflasyon()">Temizle</button>
      </div>
    </div>`;
}

function resetEnflasyon() {
  document.getElementById('enf-tutar').value = '';
  document.getElementById('enf-result').innerHTML = '';
}

// =============================================
// MODULE: TEBLİGAT
// =============================================

function updateProcessList() {
  const inst = state.tebligat.institution;
  const processes = LEGAL_PROCESSES[inst];
  const sel = document.getElementById('teb-process');
  sel.innerHTML = '';
  processes.forEach((p, i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = p.name;
    sel.appendChild(opt);
  });
  state.tebligat.processIdx = 0;
  sel.value = 0;
  updateAdliTatilInfo();
}

function updateAdliTatilInfo() {
  const inst = state.tebligat.institution;
  const idx  = parseInt(document.getElementById('teb-process').value);
  const proc = LEGAL_PROCESSES[inst][idx] || LEGAL_PROCESSES[inst][0];
  const box  = document.getElementById('teb-adli-box');

  if (proc.adliTatil) {
    const isCMK  = proc.lawReference.toUpperCase().includes('CMK');
    const isIYUK = proc.lawReference.toUpperCase().includes('İYUK');
    const law    = isCMK ? 'CMK m. 331' : (isIYUK ? 'İYUK m. 8/3' : 'HMK m. 104');
    box.className = 'info-box';
    box.innerHTML = `<span class="info-icon">ℹ️</span><span class="info-text">Adli tatil uzaması otomatik hesaplanır (${law}).</span>`;
  } else {
    const isTrafik = inst === 'trafik';
    const msg = isTrafik ? 'Trafik cezası itirazları / idari süreçler adli tatilde durmaz.' : 'İcra Dairesi / ivedi süreçler adli tatilde durmaz.';
    box.className = 'warn-box';
    box.innerHTML = `<span class="warn-icon">⚠️</span><span class="warn-text">${msg}</span>`;
  }
}

function calcTebligat() {
  const gn = document.getElementById('teb-gun').value;
  const ay = document.getElementById('teb-ay').value;
  const yl = document.getElementById('teb-yil').value;
  const out = document.getElementById('teb-result');

  if (!gn || !ay || !yl) { out.innerHTML = ''; return; }
  const notifDate = new Date(parseInt(yl), parseInt(ay) - 1, parseInt(gn));
  if (isNaN(notifDate.getTime())) { out.innerHTML = ''; return; }

  const inst = state.tebligat.institution;
  const idx  = parseInt(document.getElementById('teb-process').value);
  const proc = LEGAL_PROCESSES[inst][idx] || LEGAL_PROCESSES[inst][0];

  const { deadline, original, adliApplied } = calculateDeadline(notifDate, proc);

  const today     = startOfDay(new Date());
  const remaining = daysBetween(today, deadline);
  const overdue   = remaining < 0;

  const unitText = proc.unit === 'week' ? `${proc.value} Hafta` : `${proc.value} Gün`;

  let explanationHTML = '';
  if (adliApplied) {
    const isCMK = proc.lawReference.toUpperCase().includes('CMK');
    explanationHTML = `<div class="info-box" style="margin-top:10px;margin-bottom:0">
      <span class="info-icon">ℹ️</span>
      <span class="info-text">Süre sonu adli tatile (20 Temmuz – 31 Ağustos) denk geldiği için ${isCMK ? 'CMK m. 331/4 uyarınca 3 Eylül' : 'HMK m. 104 uyarınca 7 Eylül'} gününe uzatılmıştır.</span>
    </div>`;
  } else if (daysBetween(original, deadline) > 0 && !adliApplied) {
    const dow = original.getDay();
    const dayName = dow === 6 ? 'Cumartesi' : (dow === 0 ? 'Pazar' : 'resmi/dini tatil');
    explanationHTML = `<div class="info-box" style="margin-top:10px;margin-bottom:0">
      <span class="info-icon">ℹ️</span>
      <span class="info-text">Normal son gün (${formatDate(original)}) ${dayName} gününe denk gelmiştir. Takip eden ilk iş gününe ötelenmiştir.</span>
    </div>`;
  }

  let remainingHTML;
  if (remaining < 0) {
    remainingHTML = `<div class="remaining-label">Sürenin Geçtiği Gün Sayısı</div>
                     <div class="remaining-value late">${Math.abs(remaining)} Gün Önce Geçti</div>`;
  } else if (remaining === 0) {
    remainingHTML = `<div class="remaining-label">Kalan Süre</div>
                     <div class="remaining-value today">Bugün Son Gün!</div>`;
  } else {
    remainingHTML = `<div class="remaining-label">Kalan Gün Sayısı</div>
                     <div class="remaining-value ok">${remaining} Gün Kaldı</div>`;
  }

  out.innerHTML = `
    <div class="result-card">
      <div class="result-label">TEBLİGAT SÜRE RAPORU</div>
      <div class="deadline-date-box">
        <div class="dheader">
          <span class="dtitle">Son İtiraz / Cevap Günü</span>
          <span>${overdue ? '🔴' : '✅'}</span>
        </div>
        <span class="big-date ${overdue ? 'overdue' : ''}">${formatDate(deadline)}</span>
        <div class="period-info">Süre: ${unitText} (${proc.lawReference})</div>
        <div class="law-desc">${proc.description}</div>
      </div>
      <div class="remaining-box">${remainingHTML}</div>
      ${explanationHTML}
      <div class="result-divider" style="margin-top:12px"></div>
      <div class="result-footer">
        <span></span>
        <button class="btn-reset" onclick="resetTebligat()">Temizle</button>
      </div>
    </div>
    <p class="disclaimer">Bu uygulama bilgi amaçlıdır, kesin bilgi vermeyebilir. Lütfen bir avukata danışın.</p>`;
}

function resetTebligat() {
  document.getElementById('teb-gun').value = new Date().getDate();
  document.getElementById('teb-ay').value = new Date().getMonth() + 1;
  document.getElementById('teb-yil').value = new Date().getFullYear();
  document.getElementById('teb-result').innerHTML = '';
}

// =============================================
// INIT
// =============================================

document.addEventListener('DOMContentLoaded', function () {

  // Tab switching
  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Kira
  buildKiraOptions();

  // Enflasyon
  buildEnflasyonYears();
  fetchInflationData();

  // Faiz type selector
  document.querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.faiz.type = parseInt(btn.dataset.type);
    });
  });

  // Tebligat institution selector
  document.getElementById('teb-institution').addEventListener('change', function () {
    state.tebligat.institution = this.value;
    updateProcessList();
  });

  document.getElementById('teb-process').addEventListener('change', function () {
    state.tebligat.processIdx = parseInt(this.value);
    updateAdliTatilInfo();
  });

  // Init tebligat
  updateProcessList();

  // Set today in tebligat date pickers
  const today = new Date();
  const gSel = document.getElementById('teb-gun');
  const aSel = document.getElementById('teb-ay');
  const ySel = document.getElementById('teb-yil');

  // Populate day
  for (let i = 1; i <= 31; i++) {
    const o = document.createElement('option');
    o.value = i; o.textContent = i;
    gSel.appendChild(o);
  }
  // Populate month
  const monthNames = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  monthNames.forEach((m, i) => {
    const o = document.createElement('option');
    o.value = i + 1; o.textContent = m;
    aSel.appendChild(o);
  });
  // Populate year (2026 to current+5)
  const currentYear = today.getFullYear();
  const maxYear = Math.max(currentYear, 2026);
  for (let y = 2026; y <= maxYear; y++) {
    const o = document.createElement('option');
    o.value = y; o.textContent = y;
    ySel.appendChild(o);
  }

  gSel.value = today.getDate();
  aSel.value = today.getMonth() + 1;
  ySel.value = today.getFullYear();

  // Enter key support for inputs
  document.querySelectorAll('.glass-input').forEach(input => {
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const form = input.closest('.tab-content');
        const btn = form ? form.querySelector('.btn-primary') : null;
        if (btn) btn.click();
      }
    });
  });

  switchTab('kira');
});
