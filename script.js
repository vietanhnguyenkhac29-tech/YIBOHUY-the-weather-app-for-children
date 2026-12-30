/* ============================================================
   YIBOHUY v1.0.2 — Weather & Education App JS
   - Real Open-Meteo API with timezone-accurate timestamps
   - Complete 34 Vietnam provinces/cities (Nghị quyết 202/2025/QH15)
   - 18 international cities + instant search autocomplete
   - 16 weather lessons + 4 weather instruments + 16-question quiz
   ============================================================ */

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

// ===== 1. COMPLETE 34 VIETNAM PROVINCES & CITIES (Resolution 202/2025/QH15) =====
// 6 Centrally-governed cities + 28 Provinces = 34 total
// Region breakdown: Miền Bắc (15), Miền Trung & Tây Nguyên (11), Miền Nam (8)
const VN_PROVINCES_34 = [
  // --- Miền Bắc (15) ---
  { name: 'TP. Hà Nội', type: 'TP TW', region: 'north', lat: 21.0245, lon: 105.8412, note: 'Thủ đô · Giữ nguyên', aliases: ['ha noi', 'hanoi', 'hn'] },
  { name: 'TP. Hải Phòng', type: 'TP TW', region: 'north', lat: 20.8449, lon: 106.6881, note: 'Hải Phòng + Hải Dương', aliases: ['hai phong', 'haiphong', 'hai duong'] },
  { name: 'Cao Bằng', type: 'Tỉnh', region: 'north', lat: 22.6657, lon: 106.2579, note: 'Giữ nguyên', aliases: ['cao bang'] },
  { name: 'Lạng Sơn', type: 'Tỉnh', region: 'north', lat: 21.8537, lon: 106.7615, note: 'Giữ nguyên', aliases: ['lang son'] },
  { name: 'Quảng Ninh', type: 'Tỉnh', region: 'north', lat: 20.9599, lon: 107.0425, note: 'Trung tâm: Hạ Long', aliases: ['quang ninh', 'ha long', 'halong'] },
  { name: 'Lai Châu', type: 'Tỉnh', region: 'north', lat: 22.3864, lon: 103.4703, note: 'Giữ nguyên', aliases: ['lai chau'] },
  { name: 'Điện Biên', type: 'Tỉnh', region: 'north', lat: 21.3860, lon: 103.0230, note: 'Giữ nguyên', aliases: ['dien bien', 'dien bien phu'] },
  { name: 'Sơn La', type: 'Tỉnh', region: 'north', lat: 21.3270, lon: 103.9144, note: 'Giữ nguyên', aliases: ['son la', 'moc chau'] },
  { name: 'Tuyên Quang', type: 'Tỉnh', region: 'north', lat: 21.8236, lon: 105.2142, note: 'Tuyên Quang + Hà Giang', aliases: ['tuyen quang', 'ha giang'] },
  { name: 'Lào Cai', type: 'Tỉnh', region: 'north', lat: 21.7229, lon: 104.9113, note: 'Lào Cai + Yên Bái', aliases: ['lao cai', 'yen bai', 'sa pa', 'sapa'] },
  { name: 'Thái Nguyên', type: 'Tỉnh', region: 'north', lat: 21.5942, lon: 105.8482, note: 'Thái Nguyên + Bắc Kạn', aliases: ['thai nguyen', 'bac kan', 'bac can'] },
  { name: 'Phú Thọ', type: 'Tỉnh', region: 'north', lat: 21.3227, lon: 105.4020, note: 'Phú Thọ + Vĩnh Phúc + Hòa Bình', aliases: ['phu tho', 'viet tri', 'vinh phuc', 'hoa binh'] },
  { name: 'Bắc Ninh', type: 'Tỉnh', region: 'north', lat: 21.2731, lon: 106.1946, note: 'Bắc Ninh + Bắc Giang', aliases: ['bac ninh', 'bac giang'] },
  { name: 'Hưng Yên', type: 'Tỉnh', region: 'north', lat: 20.6464, lon: 106.0511, note: 'Hưng Yên + Thái Bình', aliases: ['hung yen', 'thai binh'] },
  { name: 'Ninh Bình', type: 'Tỉnh', region: 'north', lat: 20.2506, lon: 105.9745, note: 'Ninh Bình + Hà Nam + Nam Định', aliases: ['ninh binh', 'ha nam', 'nam dinh', 'hoa lu'] },

  // --- Miền Trung & Tây Nguyên (11) ---
  { name: 'Thanh Hóa', type: 'Tỉnh', region: 'central', lat: 19.8067, lon: 105.7852, note: 'Giữ nguyên', aliases: ['thanh hoa', 'sam son'] },
  { name: 'Nghệ An', type: 'Tỉnh', region: 'central', lat: 18.6796, lon: 105.6813, note: 'Trung tâm: Vinh', aliases: ['nghe an', 'vinh'] },
  { name: 'Hà Tĩnh', type: 'Tỉnh', region: 'central', lat: 18.3428, lon: 105.9057, note: 'Giữ nguyên', aliases: ['ha tinh'] },
  { name: 'Quảng Trị', type: 'Tỉnh', region: 'central', lat: 17.4689, lon: 106.6223, note: 'Quảng Trị + Quảng Bình', aliases: ['quang tri', 'quang binh', 'dong hoi', 'dong ha'] },
  { name: 'TP. Huế', type: 'TP TW', region: 'central', lat: 16.4637, lon: 107.5909, note: 'Giữ nguyên', aliases: ['hue', 'tp hue', 'thua thien hue'] },
  { name: 'TP. Đà Nẵng', type: 'TP TW', region: 'central', lat: 16.0544, lon: 108.2022, note: 'Đà Nẵng + Quảng Nam', aliases: ['da nang', 'danang', 'quang nam', 'hoi an', 'tam ky'] },
  { name: 'Quảng Ngãi', type: 'Tỉnh', region: 'central', lat: 15.1214, lon: 108.8044, note: 'Quảng Ngãi + Kon Tum', aliases: ['quang ngai', 'kon tum'] },
  { name: 'Gia Lai', type: 'Tỉnh', region: 'central', lat: 13.7829, lon: 109.2197, note: 'Gia Lai + Bình Định', aliases: ['gia lai', 'binh dinh', 'quy nhon', 'pleiku'] },
  { name: 'Đắk Lắk', type: 'Tỉnh', region: 'central', lat: 12.6667, lon: 108.0500, note: 'Đắk Lắk + Phú Yên', aliases: ['dak lak', 'dac lac', 'phu yen', 'buon ma thuot', 'tuy hoa'] },
  { name: 'Khánh Hòa', type: 'Tỉnh', region: 'central', lat: 12.2388, lon: 109.1967, note: 'Khánh Hòa + Ninh Thuận', aliases: ['khanh hoa', 'nha trang', 'ninh thuan', 'phan rang'] },
  { name: 'Lâm Đồng', type: 'Tỉnh', region: 'central', lat: 11.9404, lon: 108.4583, note: 'Lâm Đồng + Đắk Nông + Bình Thuận', aliases: ['lam dong', 'da lat', 'dalat', 'dak nong', 'binh thuan', 'phan thiet'] },

  // --- Miền Nam (8) ---
  { name: 'Đồng Nai', type: 'Tỉnh', region: 'south', lat: 10.9574, lon: 106.8427, note: 'Đồng Nai + Bình Phước', aliases: ['dong nai', 'bien hoa', 'binh phuoc'] },
  { name: 'TP. Hồ Chí Minh', type: 'TP TW', region: 'south', lat: 10.8231, lon: 106.6297, note: 'TP.HCM + Bình Dương + BR–VT', aliases: ['sai gon', 'saigon', 'sg', 'hcm', 'tphcm', 'tp hcm', 'ho chi minh', 'binh duong', 'vung tau', 'ba ria'] },
  { name: 'Tây Ninh', type: 'Tỉnh', region: 'south', lat: 10.5359, lon: 106.4136, note: 'Tây Ninh + Long An', aliases: ['tay ninh', 'long an', 'tan an'] },
  { name: 'Đồng Tháp', type: 'Tỉnh', region: 'south', lat: 10.3541, lon: 106.3652, note: 'Đồng Tháp + Tiền Giang', aliases: ['dong thap', 'tien giang', 'my tho', 'cao lanh'] },
  { name: 'Vĩnh Long', type: 'Tỉnh', region: 'south', lat: 10.2537, lon: 105.9722, note: 'Vĩnh Long + Bến Tre + Trà Vinh', aliases: ['vinh long', 'ben tre', 'tra vinh'] },
  { name: 'TP. Cần Thơ', type: 'TP TW', region: 'south', lat: 10.0452, lon: 105.7469, note: 'Cần Thơ + Hậu Giang + Sóc Trăng', aliases: ['can tho', 'hau giang', 'soc trang'] },
  { name: 'An Giang', type: 'Tỉnh', region: 'south', lat: 10.0125, lon: 105.0809, note: 'An Giang + Kiên Giang', aliases: ['an giang', 'kien giang', 'rach gia', 'long xuyen', 'phu quoc'] },
  { name: 'Cà Mau', type: 'Tỉnh', region: 'south', lat: 9.1769, lon: 105.1524, note: 'Cà Mau + Bạc Liêu', aliases: ['ca mau', 'bac lieu'] },
];

// ===== 2. INTERNATIONAL CITIES (18) =====
const WORLD_CITIES = [
  // Asia (8)
  { name: 'Tokyo', country: 'Nhật Bản', region: 'asia', lat: 35.6895, lon: 139.6917, note: 'Đông Á · GMT+9', aliases: ['tokyo', 'nhat ban'] },
  { name: 'Seoul', country: 'Hàn Quốc', region: 'asia', lat: 37.5665, lon: 126.9780, note: 'Đông Á · GMT+9', aliases: ['seoul', 'han quoc'] },
  { name: 'Bắc Kinh', country: 'Trung Quốc', region: 'asia', lat: 39.9042, lon: 116.4074, note: 'Đông Á · GMT+8', aliases: ['bac kinh', 'beijing'] },
  { name: 'Đài Bắc', country: 'Đài Loan', region: 'asia', lat: 25.0330, lon: 121.5654, note: 'Đông Á · GMT+8', aliases: ['dai bac', 'taipei'] },
  { name: 'Bangkok', country: 'Thái Lan', region: 'asia', lat: 13.7563, lon: 100.5018, note: 'Đông Nam Á · GMT+7', aliases: ['bangkok', 'thai lan'] },
  { name: 'Singapore', country: 'Singapore', region: 'asia', lat: 1.3521, lon: 103.8198, note: 'Đông Nam Á · GMT+8', aliases: ['singapore'] },
  { name: 'Mumbai', country: 'Ấn Độ', region: 'asia', lat: 19.0760, lon: 72.8777, note: 'Nam Á · GMT+5:30', aliases: ['mumbai', 'an do'] },
  { name: 'Dubai', country: 'UAE', region: 'asia', lat: 25.2048, lon: 55.2708, note: 'Trung Đông · GMT+4', aliases: ['dubai', 'uae'] },
  // Europe (6)
  { name: 'London', country: 'Anh', region: 'europe', lat: 51.5074, lon: -0.1278, note: 'Tây Âu · GMT/BST', aliases: ['london', 'luan don'] },
  { name: 'Paris', country: 'Pháp', region: 'europe', lat: 48.8566, lon: 2.3522, note: 'Tây Âu · CET/CEST', aliases: ['paris', 'phap'] },
  { name: 'Berlin', country: 'Đức', region: 'europe', lat: 52.5200, lon: 13.4050, note: 'Trung Âu · CET/CEST', aliases: ['berlin', 'duc'] },
  { name: 'Rome', country: 'Ý', region: 'europe', lat: 41.9028, lon: 12.4964, note: 'Nam Âu · CET/CEST', aliases: ['rome', 'roma', 'y'] },
  { name: 'Madrid', country: 'Tây Ban Nha', region: 'europe', lat: 40.4168, lon: -3.7038, note: 'Nam Âu · CET/CEST', aliases: ['madrid'] },
  { name: 'Moscow', country: 'Nga', region: 'europe', lat: 55.7558, lon: 37.6173, note: 'Đông Âu · MSK', aliases: ['moscow', 'matxcova', 'nga'] },
  // Americas (3)
  { name: 'New York', country: 'Hoa Kỳ', region: 'americas', lat: 40.7128, lon: -74.0060, note: 'Bờ Đông Mỹ · EST/EDT', aliases: ['new york', 'nyc'] },
  { name: 'Los Angeles', country: 'Hoa Kỳ', region: 'americas', lat: 34.0522, lon: -118.2437, note: 'Bờ Tây Mỹ · PST/PDT', aliases: ['los angeles', 'la'] },
  { name: 'Toronto', country: 'Canada', region: 'americas', lat: 43.6532, lon: -79.3832, note: 'Canada · EST/EDT', aliases: ['toronto', 'canada'] },
  // Oceania (1)
  { name: 'Sydney', country: 'Úc', region: 'oceania', lat: -33.8688, lon: 151.2093, note: 'Úc · AEST/AEDT', aliases: ['sydney', 'uc'] },
];

const REGION_STYLE = {
  north: { label: 'Miền Bắc', clr: '#0284C7', bg: '#E0F2FE' },
  central: { label: 'Miền Trung & TN', clr: '#D97706', bg: '#FEF3C7' },
  south: { label: 'Miền Nam', clr: '#059669', bg: '#D1FAE5' },
  asia: { label: 'Châu Á', clr: '#E11D48', bg: '#FFE4E6' },
  europe: { label: 'Châu Âu', clr: '#4F46E5', bg: '#E0E7FF' },
  americas: { label: 'Châu Mỹ', clr: '#0D9488', bg: '#CCFBF1' },
  oceania: { label: 'Châu Đại Dương', clr: '#7C3AED', bg: '#EDE9FE' },
};

// ===== 3. WMO WEATHER CODE MAPPING (DAY & NIGHT) =====
const WMO = {
  0:  { day: '☀️',  night: '🌙',  label: 'Trời quang đãng', theme: 'sunny' },
  1:  { day: '🌤️', night: '🌙',  label: 'Ít mây', theme: 'sunny' },
  2:  { day: '⛅',  night: '☁️',  label: 'Có mây rải rác', theme: 'cloudy' },
  3:  { day: '☁️',  night: '☁️',  label: 'Nhiều mây / U ám', theme: 'cloudy' },
  45: { day: '🌫️', night: '🌫️', label: 'Sương mù', theme: 'cloudy' },
  48: { day: '🌫️', night: '🌫️', label: 'Sương mù đóng băng', theme: 'cloudy' },
  51: { day: '🌦️', night: '🌧️', label: 'Mưa phùn nhẹ', theme: 'rainy' },
  53: { day: '🌦️', night: '🌧️', label: 'Mưa phùn vừa', theme: 'rainy' },
  55: { day: '🌧️', night: '🌧️', label: 'Mưa phùn dày', theme: 'rainy' },
  56: { day: '🌧️', night: '🌧️', label: 'Mưa phùn đóng băng nhẹ', theme: 'rainy' },
  57: { day: '🌧️', night: '🌧️', label: 'Mưa phùn đóng băng dày', theme: 'rainy' },
  61: { day: '🌧️', night: '🌧️', label: 'Mưa nhẹ', theme: 'rainy' },
  63: { day: '🌧️', night: '🌧️', label: 'Mưa vừa', theme: 'rainy' },
  65: { day: '🌧️', night: '🌧️', label: 'Mưa to', theme: 'rainy' },
  66: { day: '🌧️', night: '🌧️', label: 'Mưa đóng băng nhẹ', theme: 'rainy' },
  67: { day: '🌧️', night: '🌧️', label: 'Mưa đóng băng mạnh', theme: 'rainy' },
  71: { day: '🌨️', night: '🌨️', label: 'Tuyết nhẹ', theme: 'cloudy' },
  73: { day: '🌨️', night: '🌨️', label: 'Tuyết vừa', theme: 'cloudy' },
  75: { day: '🌨️', night: '🌨️', label: 'Tuyết dày', theme: 'cloudy' },
  77: { day: '🌨️', night: '🌨️', label: 'Hạt tuyết', theme: 'cloudy' },
  80: { day: '🌦️', night: '🌧️', label: 'Mưa rào nhẹ', theme: 'rainy' },
  81: { day: '🌦️', night: '🌧️', label: 'Mưa rào vừa', theme: 'rainy' },
  82: { day: '⛈️', night: '⛈️', label: 'Mưa rào mạnh', theme: 'storm' },
  85: { day: '🌨️', night: '🌨️', label: 'Tuyết rào nhẹ', theme: 'cloudy' },
  86: { day: '🌨️', night: '🌨️', label: 'Tuyết rào mạnh', theme: 'cloudy' },
  95: { day: '⛈️', night: '⛈️', label: 'Dông bão', theme: 'storm' },
  96: { day: '⛈️', night: '⛈️', label: 'Dông kèm mưa đá nhẹ', theme: 'storm' },
  99: { day: '⛈️', night: '⛈️', label: 'Dông kèm mưa đá mạnh', theme: 'storm' },
};

function getWMO(code, isDay = 1) {
  const entry = WMO[code];
  if (!entry) return { emoji: '🌡️', label: 'Không xác định', themeClass: 'wx-sunny' };
  const themeClass = isDay ? `wx-${entry.theme}` : 'wx-night';
  return { emoji: isDay ? entry.day : entry.night, label: entry.label, themeClass };
}

// ===== 4. HELPERS =====
function normalizeText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[.,–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRegionName(code, fallback) {
  if (fallback) return fallback;
  if (!code) return '';
  try {
    return new Intl.DisplayNames(['vi'], { type: 'region' }).of(code) || code;
  } catch {
    return code;
  }
}

function fmtNumber(val, decimals = 0) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) return '—';
  const num = Number(val);
  return decimals > 0 ? num.toFixed(decimals).replace(/\.0$/, '') : String(Math.round(num));
}

function getUVInfo(uv) {
  const n = Number(uv);
  if (Number.isNaN(n)) return { value: '—', level: '' };
  const value = fmtNumber(n, 1);
  if (n < 3) return { value, level: 'Thấp' };
  if (n < 6) return { value, level: 'Trung bình' };
  if (n < 8) return { value, level: 'Cao' };
  if (n < 11) return { value, level: 'Rất cao' };
  return { value, level: 'Cực cao' };
}

function fmtVisibility(meters) {
  if (meters === null || meters === undefined || Number.isNaN(Number(meters))) return '—';
  const m = Number(meters);
  return m >= 1000 ? `${fmtNumber(m / 1000, 1)} km` : `${Math.round(m)} m`;
}

function windDir(deg) {
  if (deg === null || deg === undefined || Number.isNaN(Number(deg))) return '—';
  const dirs = ['Bắc', 'Đông Bắc', 'Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc'];
  return dirs[Math.round(Number(deg) / 45) % 8];
}

function parseISODateParts(isoDate) {
  const [y, m, d] = isoDate.slice(0, 10).split('-').map(Number);
  return { y, m, d };
}

function formatDay(dateStr, refDateStr, short = false) {
  if (!dateStr) return '—';
  const target = parseISODateParts(dateStr);
  const ref = parseISODateParts(refDateStr || dateStr);
  const targetUTC = Date.UTC(target.y, target.m - 1, target.d);
  const refUTC = Date.UTC(ref.y, ref.m - 1, ref.d);
  const diffDays = Math.round((targetUTC - refUTC) / 86400000);

  if (diffDays === 0) return 'Hôm nay';
  if (diffDays === 1) return 'Ngày mai';

  const dow = new Date(targetUTC).getUTCDay();
  const daysShort = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const daysFull = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const dd = String(target.d).padStart(2, '0');
  const mm = String(target.m).padStart(2, '0');
  return short ? `${daysShort[dow]} (${dd}/${mm})` : `${daysFull[dow]}, ${dd}/${mm}`;
}

function formatObservationMeta(data) {
  const iso = data?.current?.time || '';
  const tzAbbr = data?.timezone_abbreviation || '';
  const intervalSec = Number(data?.current?.interval || 0);
  if (iso.length >= 16) {
    const [datePart, timePart] = iso.split('T');
    const [y, m, d] = datePart.split('-');
    const intervalText = intervalSec >= 60 ? ` · Chu kỳ cập nhật ${Math.round(intervalSec / 60)} phút` : '';
    const tzText = tzAbbr ? ` (${tzAbbr})` : '';
    return `🕒 Số liệu đo lúc ${timePart.slice(0, 5)}${tzText} · ${d}/${m}/${y}${intervalText}`;
  }
  return '🕒 Số liệu từ Open-Meteo';
}

function formatClockFromISO(isoStr) {
  return isoStr && isoStr.length >= 16 ? isoStr.slice(11, 16) : '—';
}

// ===== 5. NAVIGATION =====
const VALID_PAGES = new Set(['home', 'learn', 'search']);

window.navigateTo = function navigateTo(page, updateUrl = true) {
  const targetPage = VALID_PAGES.has(page) ? page : 'home';
  document.querySelectorAll('.page').forEach((p) => p.classList.remove('active'));
  document.getElementById(`page-${targetPage}`)?.classList.add('active');

  document.querySelectorAll('.nav-link, .bottom-nav-item').forEach((l) => {
    const isActive = l.dataset.page === targetPage;
    l.classList.toggle('active', isActive);
    if (isActive) l.setAttribute('aria-current', 'page');
    else l.removeAttribute('aria-current');
  });

  if (updateUrl && window.history?.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.delete('page');
    url.hash = targetPage;
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

document.querySelectorAll('.nav-link, .bottom-nav-item, .nav-logo').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    window.navigateTo(link.dataset.page || 'home');
    link.blur();
  });
});

document.getElementById('btn-search-hero')?.addEventListener('click', () => window.navigateTo('search'));
document.getElementById('btn-learn-hero')?.addEventListener('click', () => window.navigateTo('learn'));
document.getElementById('btn-home-explore')?.addEventListener('click', () => window.navigateTo('search'));
document.getElementById('btn-refresh-home')?.addEventListener('click', () => loadHomeWeather(true));

// ===== 6. LOCAL CATALOG MATCH & GEOCODING =====
function findLocalMatches(rawQuery, limit = 8) {
  const q = normalizeText(rawQuery);
  if (!q) return [];
  const results = [];

  const scoreItem = (item, isVN) => {
    const nName = normalizeText(item.name);
    const nNote = normalizeText(item.note || '');
    const nCountry = normalizeText(item.country || 'Việt Nam');
    const aliases = (item.aliases || []).map(normalizeText);

    if (nName === q || aliases.includes(q)) return isVN ? 100 : 95;
    if (nName.startsWith(q) || aliases.some((a) => a.startsWith(q))) return isVN ? 85 : 78;
    if (nName.includes(q) || aliases.some((a) => a.includes(q))) return isVN ? 70 : 62;
    if (nNote.includes(q) || nCountry.includes(q)) return isVN ? 52 : 45;
    return 0;
  };

  VN_PROVINCES_34.forEach((p) => {
    const s = scoreItem(p, true);
    if (s > 0) results.push({ ...p, isVN: true, country: 'Việt Nam', _score: s });
  });
  WORLD_CITIES.forEach((c) => {
    const s = scoreItem(c, false);
    if (s > 0) results.push({ ...c, isVN: false, _score: s });
  });

  return results
    .sort((a, b) => b._score - a._score)
    .slice(0, limit);
}

async function geocodeCity(rawCity, signal) {
  const cleaned = rawCity.trim();
  const localHits = findLocalMatches(cleaned, 1);
  if (localHits.length > 0 && localHits[0]._score >= 70) {
    const hit = localHits[0];
    return {
      name: hit.name,
      country: hit.country,
      admin1: hit.isVN ? REGION_STYLE[hit.region]?.label : '',
      mergedNote: hit.isVN && hit.note && !hit.note.startsWith('Giữ nguyên') && !hit.note.startsWith('Thủ đô') ? hit.note : '',
      latitude: hit.lat,
      longitude: hit.lon,
    };
  }

  const url = `${GEO_URL}?name=${encodeURIComponent(cleaned)}&count=8&language=vi&format=json`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Không thể kết nối dịch vụ tìm kiếm địa điểm.');
  const data = await res.json();
  if (data.error || !Array.isArray(data.results) || data.results.length === 0) {
    throw new Error('Không tìm thấy địa điểm này. Hãy thử chọn từ danh bạ 34 tỉnh thành bên dưới!');
  }

  const norm = normalizeText(cleaned);
  const ranked = [...data.results].sort((a, b) => {
    const rank = (item) => {
      let s = 0;
      if (item.feature_code === 'PPLC') s += 1_000_000_000;
      else if (item.feature_code === 'PPLA') s += 200_000_000;
      else if (item.feature_code === 'PPLA2') s += 50_000_000;
      if (normalizeText(item.name) === norm) s += 100_000_000;
      if (item.country_code === 'VN') s += 50_000_000;
      s += Number(item.population || 0);
      return s;
    };
    return rank(b) - rank(a);
  });

  const best = ranked[0];
  return {
    name: best.name,
    admin1: best.admin1 || '',
    country: formatRegionName(best.country_code, best.country),
    mergedNote: '',
    latitude: best.latitude,
    longitude: best.longitude,
  };
}

// ===== 7. FETCH WEATHER =====
async function fetchWeather(lat, lon, signal) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      'temperature_2m', 'relative_humidity_2m', 'apparent_temperature',
      'weather_code', 'wind_speed_10m', 'wind_direction_10m', 'wind_gusts_10m',
      'pressure_msl', 'visibility', 'uv_index', 'precipitation', 'cloud_cover', 'is_day',
    ].join(','),
    hourly: 'temperature_2m,weather_code,precipitation_probability,is_day',
    daily: [
      'weather_code', 'temperature_2m_max', 'temperature_2m_min',
      'sunrise', 'sunset', 'precipitation_probability_max', 'uv_index_max',
    ].join(','),
    timezone: 'auto',
    forecast_days: 6,
    wind_speed_unit: 'kmh',
  });

  const res = await fetch(`${WEATHER_URL}?${params}`, { signal });
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(data.reason || 'Không thể tải dữ liệu thời tiết từ Open-Meteo.');
  }
  return data;
}

// ===== 8. HOME WEATHER =====
let homeAbort = null;
const HOME_DEFAULT = VN_PROVINCES_34[0]; // TP. Hà Nội

async function loadHomeWeather(showLoader = false) {
  if (homeAbort) homeAbort.abort();
  homeAbort = new AbortController();

  const card = document.getElementById('home-weather-card');
  const note = document.getElementById('home-forecast-note');
  const refreshBtn = document.getElementById('btn-refresh-home');

  if (showLoader && card) {
    card.className = 'current-weather-card';
    card.innerHTML = `<div class="loading-anim"><div class="spinner" aria-hidden="true"></div><p>Đang cập nhật số liệu mới nhất...</p></div>`;
  }
  if (refreshBtn) refreshBtn.disabled = true;

  try {
    const data = await fetchWeather(HOME_DEFAULT.lat, HOME_DEFAULT.lon, homeAbort.signal);
    renderCurrentCard(data, HOME_DEFAULT.name, 'Việt Nam', 'home-weather-card');
    renderForecast(data, 'home-forecast');
    if (note) note.hidden = false;
  } catch (e) {
    if (e.name === 'AbortError') return;
    if (card) {
      card.className = 'current-weather-card';
      card.innerHTML = `
        <div class="error-inline">
          <div class="error-inline-icon" aria-hidden="true">📡</div>
          <p>${escapeHtml(e.message || 'Không thể tải dữ liệu thời tiết. Vui lòng kiểm tra kết nối mạng!')}</p>
          <button type="button" class="btn-retry" onclick="loadHomeWeather(true)">Thử lại</button>
        </div>`;
    }
    if (note) note.hidden = true;
  } finally {
    if (refreshBtn) refreshBtn.disabled = false;
  }
}

function renderCurrentCard(data, cityName, country, cardId) {
  const c = data.current;
  const units = data.current_units || {};
  const w = getWMO(c.weather_code, c.is_day);
  const uv = getUVInfo(c.uv_index);
  const obsMeta = formatObservationMeta(data);
  const card = document.getElementById(cardId);
  card.className = `current-weather-card ${w.themeClass}`;
  card.innerHTML = `
    <div class="weather-card-body">
      <div class="weather-main">
        <div class="weather-icon-big" aria-hidden="true">${w.emoji}</div>
        <div class="weather-info-main">
          <div class="city-name">📍 ${escapeHtml(cityName)}${country ? `<span class="city-country">, ${escapeHtml(country)}</span>` : ''}</div>
          <div class="weather-temp-row">
            <div class="weather-temp">${fmtNumber(c.temperature_2m)}${escapeHtml(units.temperature_2m || '°C')}</div>
            <div class="weather-desc">${escapeHtml(w.label)}</div>
          </div>
          <div class="weather-mini-stats">
            <div class="mini-stat">🌡️ Cảm giác ${fmtNumber(c.apparent_temperature)}${escapeHtml(units.temperature_2m || '°C')}</div>
            <div class="mini-stat">💧 Độ ẩm ${fmtNumber(c.relative_humidity_2m)}%</div>
            <div class="mini-stat">💨 Gió ${fmtNumber(c.wind_speed_10m)} ${escapeHtml(units.wind_speed_10m || 'km/h')} (${windDir(c.wind_direction_10m)})</div>
            <div class="mini-stat">☀️ UV ${uv.value}${uv.level ? ` (${uv.level})` : ''}</div>
            <div class="mini-stat">🔵 Áp suất ${fmtNumber(c.pressure_msl)} ${escapeHtml(units.pressure_msl || 'hPa')}</div>
          </div>
        </div>
      </div>
      <div class="observation-bar">
        <span>${escapeHtml(obsMeta)}</span>
        <span class="obs-source">Nguồn: Open-Meteo (${escapeHtml(data.timezone || 'UTC')})</span>
      </div>
    </div>`;
}

function renderForecast(data, containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const { daily } = data;
  const refDate = (data.current?.time || '').slice(0, 10);
  let html = '';

  for (let i = 0; i < Math.min(5, daily.time.length); i++) {
    const w = getWMO(daily.weather_code[i], 1);
    const rainProb = daily.precipitation_probability_max?.[i] ?? 0;
    const isToday = daily.time[i] === refDate;
    html += `
      <div class="forecast-card${isToday ? ' is-today' : ''}" style="animation-delay:${i * 0.045}s">
        <div class="forecast-day">${escapeHtml(formatDay(daily.time[i], refDate, true))}</div>
        <div class="forecast-icon" aria-hidden="true">${w.emoji}</div>
        <div class="forecast-label">${escapeHtml(w.label)}</div>
        <div class="forecast-temp-range">
          <span class="temp-high" title="Nhiệt độ cao nhất">↑${fmtNumber(daily.temperature_2m_max[i])}°</span>
          <span class="temp-low" title="Nhiệt độ thấp nhất">↓${fmtNumber(daily.temperature_2m_min[i])}°</span>
        </div>
        <div class="forecast-rain" title="Xác suất mưa cao nhất trong ngày">💧 ${fmtNumber(rainProb)}%</div>
      </div>`;
  }
  el.innerHTML = html;
}

// ===== 9. SEARCH & COMPLETE DIRECTORY (34 VN + 18 World) =====
let searchAbort = null;
let lastGeo = null;
let dirScope = 'vn';
let dirRegion = 'all';
let selectedPlaceName = '';

const cityInput = document.getElementById('city-input');
const suggestionsBox = document.getElementById('search-suggestions');

document.getElementById('search-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  hideSuggestions();
  doSearch();
});

cityInput?.addEventListener('input', () => {
  const q = cityInput.value.trim();
  if (!q) { hideSuggestions(); return; }
  const hits = findLocalMatches(q, 8);
  if (hits.length === 0) { hideSuggestions(); return; }

  suggestionsBox.innerHTML = hits.map((item) => `
    <button type="button" class="suggestion-item" role="option"
      data-name="${escapeHtml(item.name)}" data-lat="${item.lat}" data-lon="${item.lon}"
      data-country="${escapeHtml(item.country)}" data-note="${escapeHtml(item.isVN && item.note && !item.note.startsWith('Giữ nguyên') && !item.note.startsWith('Thủ đô') ? item.note : '')}"
      data-admin="${escapeHtml(item.isVN ? (REGION_STYLE[item.region]?.label || '') : '')}">
      <div>
        <div class="suggestion-main">${escapeHtml(item.name)}</div>
        <div class="suggestion-sub">${escapeHtml(item.isVN ? item.note : `${item.country} · ${item.note}`)}</div>
      </div>
      <span class="suggestion-tag">${escapeHtml(item.isVN ? item.type : item.country)}</span>
    </button>
  `).join('');
  suggestionsBox.hidden = false;

  suggestionsBox.querySelectorAll('.suggestion-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      cityInput.value = btn.dataset.name;
      hideSuggestions();
      searchByGeo({
        name: btn.dataset.name,
        country: btn.dataset.country,
        admin1: btn.dataset.admin,
        mergedNote: btn.dataset.note,
        latitude: Number(btn.dataset.lat),
        longitude: Number(btn.dataset.lon),
      });
    });
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-box-container')) hideSuggestions();
});

function hideSuggestions() {
  if (suggestionsBox) suggestionsBox.hidden = true;
}

async function searchByGeo(geo) {
  lastGeo = geo;
  selectedPlaceName = geo.name;
  updateSelectedCard();

  if (searchAbort) searchAbort.abort();
  searchAbort = new AbortController();

  const resultSection = document.getElementById('search-result-section');
  const subSections = document.getElementById('search-sub-sections');
  const errorDiv = document.getElementById('search-error');
  const errorMsg = document.getElementById('search-error-msg');
  const resultCard = document.getElementById('search-result-card');

  resultSection.style.display = 'block';
  subSections.style.display = 'none';
  errorDiv.style.display = 'none';
  resultCard.className = 'result-card';
  resultCard.innerHTML = `<div class="loading-anim loading-on-blue"><div class="spinner spinner-light" aria-hidden="true"></div><p>Đang lấy số liệu thực tế cho "${escapeHtml(geo.name)}"...</p></div>`;

  try {
    const data = await fetchWeather(geo.latitude, geo.longitude, searchAbort.signal);
    renderSearchResult(data, geo);
    subSections.style.display = 'block';
    setTimeout(() => resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  } catch (e) {
    if (e.name === 'AbortError') return;
    resultSection.style.display = 'none';
    subSections.style.display = 'none';
    errorMsg.textContent = e.message || 'Không thể tải dữ liệu thời tiết.';
    errorDiv.style.display = 'block';
  }
}

async function doSearch() {
  const city = (cityInput?.value || '').trim();
  if (!city) { cityInput?.focus(); return; }

  if (searchAbort) searchAbort.abort();
  searchAbort = new AbortController();

  const resultSection = document.getElementById('search-result-section');
  const subSections = document.getElementById('search-sub-sections');
  const errorDiv = document.getElementById('search-error');
  const errorMsg = document.getElementById('search-error-msg');
  const resultCard = document.getElementById('search-result-card');

  resultSection.style.display = 'block';
  subSections.style.display = 'none';
  errorDiv.style.display = 'none';
  resultCard.className = 'result-card';
  resultCard.innerHTML = `<div class="loading-anim loading-on-blue"><div class="spinner spinner-light" aria-hidden="true"></div><p>Đang tra cứu "${escapeHtml(city)}"...</p></div>`;

  try {
    const geo = await geocodeCity(city, searchAbort.signal);
    lastGeo = geo;
    selectedPlaceName = geo.name;
    updateSelectedCard();
    const data = await fetchWeather(geo.latitude, geo.longitude, searchAbort.signal);
    renderSearchResult(data, geo);
    subSections.style.display = 'block';
    setTimeout(() => resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  } catch (e) {
    if (e.name === 'AbortError') return;
    resultSection.style.display = 'none';
    subSections.style.display = 'none';
    errorMsg.textContent = e.message || 'Không tìm thấy địa điểm này. Hãy kiểm tra lại tên và thử lại!';
    errorDiv.style.display = 'block';
  }
}

window.refreshLastSearch = function () {
  if (lastGeo) searchByGeo(lastGeo);
  else doSearch();
};

function renderSearchResult(data, geo) {
  const c = data.current;
  const units = data.current_units || {};
  const w = getWMO(c.weather_code, c.is_day);
  const uv = getUVInfo(c.uv_index);
  const obsMeta = formatObservationMeta(data);

  const locationParts = [];
  if (geo.admin1 && normalizeText(geo.admin1) !== normalizeText(geo.name)) locationParts.push(geo.admin1);
  if (geo.country) locationParts.push(geo.country);

  const card = document.getElementById('search-result-card');
  card.className = `result-card ${w.themeClass}`;
  card.innerHTML = `
    <div class="result-top">
      <div>
        <div class="result-city">${escapeHtml(geo.name)}</div>
        <div class="result-country">📍 ${escapeHtml(locationParts.join(', ') || `${geo.latitude.toFixed(2)}, ${geo.longitude.toFixed(2)}`)}</div>
        ${geo.mergedNote ? `<span class="result-merged-note">Hợp nhất từ: ${escapeHtml(geo.mergedNote)}</span>` : ''}
      </div>
      <button type="button" class="btn-refresh btn-refresh-light" onclick="refreshLastSearch()" title="Cập nhật lại">↻ Làm mới</button>
    </div>
    <div class="result-main">
      <div class="result-icon" aria-hidden="true">${w.emoji}</div>
      <div>
        <div class="result-temp">${fmtNumber(c.temperature_2m)}${escapeHtml(units.temperature_2m || '°C')}</div>
        <div class="result-feels">Cảm giác như ${fmtNumber(c.apparent_temperature)}${escapeHtml(units.temperature_2m || '°C')}</div>
        <div class="result-desc">${escapeHtml(w.label)}</div>
      </div>
    </div>
    <div class="result-quick-stats">
      <div class="result-stat">💧 Độ ẩm ${fmtNumber(c.relative_humidity_2m)}%</div>
      <div class="result-stat">💨 ${fmtNumber(c.wind_speed_10m)} ${escapeHtml(units.wind_speed_10m || 'km/h')} (${windDir(c.wind_direction_10m)})</div>
      <div class="result-stat">☀️ UV ${uv.value}${uv.level ? ` (${uv.level})` : ''}</div>
      <div class="result-stat">🔵 ${fmtNumber(c.pressure_msl)} ${escapeHtml(units.pressure_msl || 'hPa')}</div>
    </div>
    <div class="observation-bar observation-bar-light">
      <span>${escapeHtml(obsMeta)}</span>
      <span>Nguồn: Open-Meteo (${escapeHtml(data.timezone || 'UTC')})</span>
    </div>`;

  const tzBadge = document.getElementById('search-tz-badge');
  if (tzBadge) tzBadge.textContent = `Giờ địa phương (${data.timezone_abbreviation || data.timezone || 'UTC'})`;

  const currentHourKey = (data.current?.time || '').slice(0, 13);
  const { hourly } = data;
  let startIdx = hourly.time.findIndex((t) => t.slice(0, 13) >= currentHourKey);
  if (startIdx < 0) startIdx = 0;

  let hourlyHtml = '';
  for (let i = startIdx; i < hourly.time.length && i < startIdx + 24; i++) {
    const tStr = hourly.time[i];
    const isNow = i === startIdx;
    const hw = getWMO(hourly.weather_code[i], hourly.is_day ? hourly.is_day[i] : 1);
    const rainProb = hourly.precipitation_probability?.[i] ?? 0;
    hourlyHtml += `
      <div class="hourly-card${isNow ? ' is-now' : ''}">
        <div class="hourly-time">${escapeHtml(isNow ? 'Bây giờ' : tStr.slice(11, 16))}</div>
        <div class="hourly-icon" aria-hidden="true">${hw.emoji}</div>
        <div class="hourly-temp">${fmtNumber(hourly.temperature_2m[i])}°</div>
        <div class="hourly-rain">${rainProb > 0 ? `💧 ${rainProb}%` : '&nbsp;'}</div>
      </div>`;
  }
  document.getElementById('hourly-scroll').innerHTML = hourlyHtml;

  renderForecast(data, 'search-forecast');

  const sunriseStr = formatClockFromISO(data.daily?.sunrise?.[0]);
  const sunsetStr = formatClockFromISO(data.daily?.sunset?.[0]);
  const rainMax = data.daily?.precipitation_probability_max?.[0] ?? 0;

  document.getElementById('details-grid').innerHTML = `
    <div class="detail-card"><div class="detail-icon" aria-hidden="true">💧</div><div class="detail-label">Độ ẩm</div><div class="detail-value">${fmtNumber(c.relative_humidity_2m)}%</div></div>
    <div class="detail-card"><div class="detail-icon" aria-hidden="true">🌧️</div><div class="detail-label">Lượng mưa hiện tại</div><div class="detail-value">${fmtNumber(c.precipitation, 1)} ${escapeHtml(units.precipitation || 'mm')}</div></div>
    <div class="detail-card"><div class="detail-icon" aria-hidden="true">💨</div><div class="detail-label">Tốc độ gió</div><div class="detail-value">${fmtNumber(c.wind_speed_10m)} km/h</div></div>
    <div class="detail-card"><div class="detail-icon" aria-hidden="true">🌬️</div><div class="detail-label">Gió giật</div><div class="detail-value">${fmtNumber(c.wind_gusts_10m)} km/h</div></div>
    <div class="detail-card"><div class="detail-icon" aria-hidden="true">🧭</div><div class="detail-label">Hướng gió</div><div class="detail-value">${windDir(c.wind_direction_10m)}</div></div>
    <div class="detail-card"><div class="detail-icon" aria-hidden="true">🔵</div><div class="detail-label">Áp suất mực biển</div><div class="detail-value">${fmtNumber(c.pressure_msl)} hPa</div></div>
    <div class="detail-card"><div class="detail-icon" aria-hidden="true">👁️</div><div class="detail-label">Tầm nhìn xa</div><div class="detail-value">${fmtVisibility(c.visibility)}</div></div>
    <div class="detail-card"><div class="detail-icon" aria-hidden="true">☁️</div><div class="detail-label">Độ phủ mây</div><div class="detail-value">${fmtNumber(c.cloud_cover)}%</div></div>
    <div class="detail-card"><div class="detail-icon" aria-hidden="true">☀️</div><div class="detail-label">Chỉ số UV</div><div class="detail-value">${uv.value}${uv.level ? ` <small>${uv.level}</small>` : ''}</div></div>
    <div class="detail-card"><div class="detail-icon" aria-hidden="true">🌅</div><div class="detail-label">Bình minh</div><div class="detail-value">${sunriseStr}</div></div>
    <div class="detail-card"><div class="detail-icon" aria-hidden="true">🌇</div><div class="detail-label">Hoàng hôn</div><div class="detail-value">${sunsetStr}</div></div>
    <div class="detail-card"><div class="detail-icon" aria-hidden="true">☂️</div><div class="detail-label">Khả năng mưa ngày</div><div class="detail-value">${fmtNumber(rainMax)}%</div></div>`;
}

function renderDirectoryFilters() {
  const wrap = document.getElementById('directory-filters');
  const note = document.getElementById('directory-note');
  if (!wrap) return;

  const filters = dirScope === 'vn'
    ? [
      { id: 'all', label: `Tất cả (${VN_PROVINCES_34.length})` },
      { id: 'north', label: '⛰️ Miền Bắc (15)' },
      { id: 'central', label: '🏖️ Miền Trung & TN (11)' },
      { id: 'south', label: '🌴 Miền Nam (8)' },
    ]
    : [
      { id: 'all', label: `Tất cả (${WORLD_CITIES.length})` },
      { id: 'asia', label: '🌏 Châu Á (8)' },
      { id: 'europe', label: '🌍 Châu Âu (6)' },
      { id: 'americas', label: '🌎 Châu Mỹ (3)' },
      { id: 'oceania', label: '🦘 Châu Đại Dương (1)' },
    ];

  wrap.innerHTML = filters.map((f) => `
    <button type="button" class="filter-pill${dirRegion === f.id ? ' active' : ''}" data-region="${f.id}">${f.label}</button>
  `).join('');

  wrap.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      dirRegion = btn.dataset.region;
      renderDirectoryFilters();
      renderDirectoryGrid();
    });
  });

  if (note) {
    note.innerHTML = dirScope === 'vn'
      ? 'Đầy đủ <strong>34 tỉnh, thành phố trực thuộc Trung ương</strong> theo Nghị quyết 202/2025/QH15 (6 thành phố TW và 28 tỉnh). Bấm vào từng địa phương để xem thời tiết ngay!'
      : 'Khám phá <strong>18 thành phố tiêu biểu trên thế giới</strong> — giờ dự báo tự động chuyển theo đúng múi giờ địa phương của từng thành phố.';
  }
}

function renderDirectoryGrid() {
  const grid = document.getElementById('directory-grid');
  if (!grid) return;
  const source = dirScope === 'vn' ? VN_PROVINCES_34 : WORLD_CITIES;
  const items = dirRegion === 'all' ? source : source.filter((item) => item.region === dirRegion);

  grid.innerHTML = items.map((item, idx) => {
    const st = REGION_STYLE[item.region] || REGION_STYLE.north;
    const isSelected = selectedPlaceName === item.name;
    const badgeText = dirScope === 'vn' ? item.type : st.label;
    return `
      <button type="button" class="place-card${isSelected ? ' is-selected' : ''}"
        style="--reg-clr:${st.clr}; --reg-bg:${st.bg}; animation-delay:${Math.min(idx * 18, 260)}ms"
        data-name="${escapeHtml(item.name)}" data-lat="${item.lat}" data-lon="${item.lon}"
        data-country="${escapeHtml(dirScope === 'vn' ? 'Việt Nam' : item.country)}"
        data-admin="${escapeHtml(dirScope === 'vn' ? st.label : '')}"
        data-note="${escapeHtml(dirScope === 'vn' && item.note && !item.note.startsWith('Giữ nguyên') && !item.note.startsWith('Thủ đô') ? item.note : '')}">
        <div class="place-top">
          <span class="place-name">${escapeHtml(item.name)}</span>
          <span class="place-badge">${escapeHtml(badgeText)}</span>
        </div>
        <span class="place-meta">${escapeHtml(dirScope === 'vn' ? item.note : `${item.country} · ${item.note}`)}</span>
      </button>`;
  }).join('');

  grid.querySelectorAll('.place-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (cityInput) cityInput.value = btn.dataset.name;
      searchByGeo({
        name: btn.dataset.name,
        country: btn.dataset.country,
        admin1: btn.dataset.admin,
        mergedNote: btn.dataset.note,
        latitude: Number(btn.dataset.lat),
        longitude: Number(btn.dataset.lon),
      });
    });
  });
}

function updateSelectedCard() {
  document.querySelectorAll('.place-card').forEach((card) => {
    card.classList.toggle('is-selected', card.dataset.name === selectedPlaceName);
  });
}

document.querySelectorAll('.scope-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    dirScope = tab.dataset.scope;
    dirRegion = 'all';
    document.querySelectorAll('.scope-tab').forEach((t) => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderDirectoryFilters();
    renderDirectoryGrid();
  });
});

// ===== 10. EXPANDED LEARN LIBRARY (16 TOPICS + 4 INSTRUMENTS) =====
const LEARN_CATEGORIES = {
  daily: { label: 'Hằng ngày', clr: '#0284C7', bg: '#E0F2FE', border: '#BAE6FD' },
  extreme: { label: 'Hiện tượng mạnh', clr: '#E11D48', bg: '#FFE4E6', border: '#FECDD3' },
  science: { label: 'Khí hậu & Khoa học', clr: '#7C3AED', bg: '#EDE9FE', border: '#DDD6FE' },
  safety: { label: 'An toàn cho bé', clr: '#059669', bg: '#D1FAE5', border: '#A7F3D0' },
};

const LEARN_TOPICS = [
  { key: 'sunny', cat: 'daily', icon: '☀️', title: 'Trời Nắng', short: 'Bầu trời sáng và ấm áp!', measure: 'Chỉ số UV & °C', body: '<p>Khi <strong>trời nắng</strong>, ánh sáng Mặt Trời chiếu trực tiếp xuống mặt đất vì bầu trời ít mây.</p><p>Mặt trời giúp cây xanh quang hợp, làm khô áo quần và sưởi ấm Trái Đất.</p>', fun: 'Buổi trưa từ 10h đến 14h là lúc tia UV mạnh nhất, bé nhớ đội mũ và uống đủ nước nhé!' },
  { key: 'cloudy', cat: 'daily', icon: '☁️', title: 'Có Mây', short: 'Hàng triệu giọt nước nhỏ bay trên trời!', measure: 'Độ phủ mây (%)', body: '<p><strong>Mây</strong> được tạo bởi vô số giọt nước cực nhỏ hoặc tinh thể băng lơ lửng trên cao.</p><p>3 nhóm mây quen thuộc: mây tích (bông tròn), mây tầng (phẳng rộng) và mây ti (mỏng như sợi tơ).</p>', fun: 'Một đám mây tích trung bình nặng tới 500 tấn nhưng vẫn trôi nhẹ nhờ giọt nước siêu nhỏ!' },
  { key: 'rainy', cat: 'daily', icon: '🌧️', title: 'Trời Mưa', short: 'Nước rơi xuống tưới mát cây xanh!', measure: 'Vũ kế (mm)', body: '<p>Khi các giọt nước trong mây kết hợp đủ lớn và nặng, trọng lực kéo chúng rơi xuống thành <strong>mưa</strong>.</p><p>Mưa cung cấp nước ngọt cho sông suối, ao hồ, ruộng đồng và mạch nước ngầm.</p>', fun: 'Đơn vị 1 mm mưa nghĩa là lớp nước dày 1 mm phủ đều trên 1 mét vuông mặt đất phẳng!' },
  { key: 'wind', cat: 'daily', icon: '💨', title: 'Gió & Gió Giật', short: 'Không khí luôn di chuyển quanh ta!', measure: 'Phong kế (km/h)', body: '<p><strong>Gió</strong> là không khí chuyển động từ nơi có áp suất cao sang nơi có áp suất thấp.</p><p>Gió giật là những đợt gió tăng tốc đột ngột trong thời gian ngắn, thường mạnh hơn gió trung bình.</p>', fun: 'Thang gió Beaufort chia sức gió từ cấp 0 (lặng gió) đến cấp 12 (bão lớn trên biển)!' },
  { key: 'fog', cat: 'daily', icon: '🌫️', title: 'Sương Mù', short: 'Đám mây nằm ngay sát mặt đất!', measure: 'Tầm nhìn xa (m / km)', body: '<p><strong>Sương mù</strong> hình thành khi không khí ẩm gặp lạnh và ngưng tụ thành các giọt nước li ti ngay gần mặt đất.</p><p>Sương mù dày làm giảm tầm nhìn xa nên xe cộ cần bật đèn và đi chậm.</p>', fun: 'Ở Sa Pa, Đà Lạt hay thung lũng miền núi phía Bắc, bé thường gặp biển mây sáng sớm tuyệt đẹp!' },
  { key: 'snow', cat: 'daily', icon: '❄️', title: 'Tuyết & Mưa Tuyết', short: 'Tinh thể băng sáu cạnh trắng xóa!', measure: 'Nhiệt độ ≤ 0°C', body: '<p><strong>Tuyết</strong> tạo thành khi hơi nước trong đám mây rất lạnh đóng băng thành tinh thể băng sáu cạnh.</p><p>Ở Việt Nam, tuyết rất hiếm và chỉ xuất hiện trên các đỉnh núi cao như Fansipan khi rét đậm.</p>', fun: 'Băng trong suốt, nhưng tuyết trông trắng muốt vì hàng triệu tinh thể phản xạ ánh sáng mọi hướng!' },
  { key: 'thunder', cat: 'extreme', icon: '⛈️', title: 'Dông Bão & Sấm Sét', short: 'Chớp sáng rực và sấm rền vang!', measure: 'Mây đối lưu & cảnh báo', body: '<p><strong>Dông</strong> xảy ra trong mây đối lưu lớn (Cumulonimbus) khi không khí nóng ẩm bốc lên cực nhanh.</p><p>Sét là tia điện nóng khoảng 30.000°C làm không khí giãn nở tức thì, tạo nên tiếng sấm.</p>', fun: 'Đếm số giây từ lúc thấy chớp đến khi nghe sấm rồi chia cho 3 sẽ ước tính được khoảng cách cơn dông (km)!' },
  { key: 'tornado', cat: 'extreme', icon: '🌪️', title: 'Lốc Xoáy & Vòi Rồng', short: 'Cột khí xoáy quay rất mạnh!', measure: 'Thang Enhanced Fujita', body: '<p><strong>Lốc xoáy</strong> là cột không khí quay tròn tốc độ cao nối từ đám mây dông xuống mặt đất.</p><p>Khi xảy ra trên mặt biển hoặc hồ lớn, hiện tượng tương tự gọi là vòi rồng nước.</p>', fun: 'Lốc xoáy thường chỉ tồn tại vài phút nhưng gió bên trong có thể mạnh hơn cả cơn bão lớn!' },
  { key: 'typhoon', cat: 'extreme', icon: '🌀', title: 'Bão Nhiệt Đới', short: 'Xoáy khí khổng lồ hình thành trên biển!', measure: 'Cấp gió & áp suất hPa', body: '<p><strong>Bão nhiệt đới</strong> sinh ra trên vùng biển ấm (≥ 26,5°C), có mây xoắn rộng hàng trăm km quanh vùng tâm bão êm dịu (mắt bão).</p><p>Việt Nam nằm cạnh Biển Đông nên thường đón mùa bão từ tháng 6 đến tháng 11.</p>', fun: 'Vùng trung tâm cơn bão (mắt bão) có thể lặng gió, nhưng thành mắt bão ngay cạnh lại có gió mạnh nhất!' },
  { key: 'hail', cat: 'extreme', icon: '🧊', title: 'Mưa Đá', short: 'Những viên băng rơi từ đám mây dông!', measure: 'Đường kính hạt (mm)', body: '<p><strong>Mưa đá</strong> xảy ra khi luồng gió đẩy lên mạnh trong mây dông thổi giọt nước lên cao nhiều lần cho tới khi đóng thành từng lớp băng dày.</p><p>Khi quá nặng, viên băng rơi nhanh xuống đất.</p>', fun: 'Nếu bổ đôi một viên mưa đá lớn, bé sẽ thấy các vòng băng đồng tâm giống như vòng tuổi của cây!' },
  { key: 'rainbow', cat: 'science', icon: '🌈', title: 'Cầu Vồng', short: 'Dải 7 sắc lung linh sau cơn mưa!', measure: 'Khúc xạ & tán sắc', body: '<p>Khi ánh sáng Mặt Trời đi xuyên qua giọt nước mưa, ánh sáng bị tách thành 7 màu quen thuộc: <strong>Đỏ, Cam, Vàng, Lục, Lam, Chàm, Tím</strong>.</p><p>Muốn thấy cầu vồng, bé đứng quay lưng lại phía Mặt Trời và nhìn về hướng đang có mưa.</p>', fun: 'Đôi khi xuất hiện cả cầu vồng kép bên ngoài có thứ tự màu đảo ngược hoàn toàn!' },
  { key: 'seasons', cat: 'science', icon: '🍂', title: '4 Mùa & Gió Mùa VN', short: 'Vì sao mỗi miền một kiểu thời tiết?', measure: 'Chu kỳ năm', body: '<p>Trái Đất nghiêng trục khi quay quanh Mặt Trời nên tạo ra các mùa. Việt Nam nằm trong vùng nhiệt đới gió mùa.</p><p>Miền Bắc có Xuân – Hạ – Thu – Đông rõ rệt; miền Nam chủ yếu có mùa mưa và mùa khô.</p>', fun: 'Dãy núi Bạch Mã góp phần tạo nên sự khác biệt khí hậu rất rõ giữa miền Bắc và miền Nam nước ta!' },
  { key: 'feelslike', cat: 'science', icon: '🌡️', title: 'Nhiệt Độ & Cảm Giác Thực', short: 'Vì sao 30°C có hôm nóng rát?', measure: '°C (Độ C)', body: '<p>Nhiệt độ đo thực tế của không khí khác với <strong>cảm giác thực</strong> trên da người.</p><p>Độ ẩm cao làm mồ hôi khó bay hơi khiến ta thấy oi nóng hơn; gió mạnh lại làm da mát/lạnh hơn.</p>', fun: 'Ở cùng 10°C, ngày có gió mạnh sẽ khiến bé cảm thấy lạnh buốt hơn ngày lặng gió rất nhiều!' },
  { key: 'pressure', cat: 'science', icon: '🔵', title: 'Áp Suất & Độ Ẩm', short: 'Không khí cũng có trọng lượng đấy!', measure: 'hPa & %', body: '<p><strong>Áp suất khí quyển</strong> là lực đè của lớp không khí lên bề mặt Trái Đất, thường chuẩn quanh ~1013 hPa ở mực biển.</p><p>Áp suất giảm mạnh thường báo hiệu trời sắp nhiều mây, mưa hoặc dông bão.</p>', fun: 'Độ ẩm 100% không có nghĩa ta đang bơi dưới nước, mà là không khí đã bão hòa hơi nước, dễ có mưa hoặc sương!' },
  { key: 'uv', cat: 'safety', icon: '🧴', title: 'Chỉ Số UV & Bảo Vệ Da', short: 'Bí kíp vui chơi an toàn dưới nắng!', measure: 'Thang UV 0 → 11+', body: '<p>Tia tử ngoại (<strong>UV</strong>) không nhìn thấy bằng mắt thường nhưng có thể gây sạm da, bỏng nắng hoặc mỏi mắt.</p><p>Mức 0–2: Thấp · 3–5: Trung bình · 6–7: Cao · 8–10: Rất cao · 11+: Cực cao.</p>', fun: 'Ngay cả ngày nhiều mây, một phần tia UV vẫn xuyên qua mây xuống mặt đất — hãy luôn kiểm tra chỉ số UV nhé!' },
  { key: 'safetyStorm', cat: 'safety', icon: '🛡️', title: 'An Toàn Khi Dông Bão', short: 'Quy tắc 30 giây bảo vệ bé!', measure: 'Kỹ năng an toàn', body: '<p>Khi có dông sét: vào trong nhà kiên cố, tránh xa cửa sổ, tuyệt đối <strong>không đứng dưới gốc cây to</strong> hay cột điện.</p><p>Tránh tắm bơi ở ao hồ, sông biển khi đang có cảnh báo dông sét.</p>', fun: 'Nhớ quy tắc “Khi sấm gầm, hãy vào trong nhà” và chờ ít nhất 30 phút sau tiếng sấm cuối cùng!' },
];

const INSTRUMENTS = [
  { icon: '🌡️', title: 'Nhiệt kế', unit: 'Độ C (°C)', bg: 'linear-gradient(135deg,#FFF7ED,#FFEDD5)', desc: 'Đo độ nóng lạnh của không khí. Trạm khí tượng luôn đặt nhiệt kế trong lều trắng râm mát để số đo chuẩn xác.' },
  { icon: '🫗', title: 'Vũ kế', unit: 'Milimét (mm)', bg: 'linear-gradient(135deg,#EFF6FF,#DBEAFE)', desc: 'Hứng nước mưa rơi vào ống chia vạch để biết trong 1 giờ hoặc 1 ngày trời đã mưa dày bao nhiêu mm.' },
  { icon: '🌀', title: 'Phong kế', unit: 'km/h hoặc m/s', bg: 'linear-gradient(135deg,#ECFDF5,#D1FAE5)', desc: 'Gồm các gáo nhỏ quay tròn khi gió thổi. Gió càng mạnh thì gáo quay càng nhanh, đi kèm chong chóng chỉ hướng gió.' },
  { icon: '⏱️', title: 'Khí áp kế', unit: 'hPa', bg: 'linear-gradient(135deg,#F5F3FF,#EDE9FE)', desc: 'Đo áp suất không khí mực biển. Áp suất tăng thường trời quang đẹp; áp suất giảm nhanh báo hiệu mưa hoặc bão tới.' },
];

let learnCategory = 'all';

function renderLearnCards() {
  const grid = document.getElementById('learn-cards-grid');
  const countEl = document.getElementById('learn-count');
  if (!grid) return;

  const list = learnCategory === 'all' ? LEARN_TOPICS : LEARN_TOPICS.filter((t) => t.cat === learnCategory);
  if (countEl) countEl.textContent = `${list.length} chủ đề`;

  grid.innerHTML = list.map((topic, idx) => {
    const cat = LEARN_CATEGORIES[topic.cat];
    return `
      <button type="button" class="learn-card"
        style="--accent:${cat.clr}; --accent-bg:${cat.bg}; --accent-border:${cat.border}; animation-delay:${Math.min(idx * 25, 250)}ms"
        onclick="openModal('${topic.key}')">
        <span class="learn-card-badge">${cat.label}</span>
        <div class="learn-card-icon-wrap" aria-hidden="true"><span class="learn-card-icon">${topic.icon}</span></div>
        <h3>${escapeHtml(topic.title)}</h3>
        <p>${escapeHtml(topic.short)}</p>
        <span class="learn-tap">Đọc thêm →</span>
      </button>`;
  }).join('');
}

function renderInstruments() {
  const grid = document.getElementById('instruments-grid');
  if (!grid) return;
  grid.innerHTML = INSTRUMENTS.map((inst) => `
    <div class="instrument-card" style="--inst-bg:${inst.bg}">
      <div class="instrument-icon" aria-hidden="true">${inst.icon}</div>
      <h3>${escapeHtml(inst.title)}</h3>
      <span class="instrument-unit">${escapeHtml(inst.unit)}</span>
      <p>${escapeHtml(inst.desc)}</p>
    </div>`).join('');
}

document.querySelectorAll('#learn-filters .filter-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    learnCategory = btn.dataset.cat;
    document.querySelectorAll('#learn-filters .filter-pill').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderLearnCards();
  });
});

window.openModal = function (key) {
  const d = LEARN_TOPICS.find((t) => t.key === key);
  if (!d) return;
  const overlay = document.getElementById('modal-overlay');
  document.getElementById('modal-content').innerHTML = `
    <span class="modal-icon" aria-hidden="true">${d.icon}</span>
    <h2 class="modal-title">${escapeHtml(d.title)}</h2>
    <div class="modal-measure"><span>📏 Đo lường / Khái niệm: ${escapeHtml(d.measure)}</span></div>
    <div class="modal-body">${d.body}</div>
    <div class="modal-fun">💡 <strong>Điều thú vị:</strong> ${escapeHtml(d.fun)}</div>`;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};

window.closeModal = function () {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.getElementById('modal-overlay')?.classList.contains('open')) {
    window.closeModal();
  }
});

// ===== 11. UPGRADED 16-QUESTION QUIZ (Mode + Progress + Streak) =====
const ALL_QUIZ_DATA = [
  { q: 'Tại sao bầu trời ban ngày có màu xanh?', options: ['Vì nước biển phản chiếu lên', 'Vì khí quyển tán xạ ánh sáng xanh mạnh hơn', 'Vì Trái Đất có màu xanh', 'Vì mây phản chiếu màu xanh'], answer: 1, explain: 'Khí quyển tán xạ ánh sáng bước sóng ngắn (màu xanh lam) mạnh hơn các màu khác (tán xạ Rayleigh).' },
  { q: 'Mưa được tạo thành từ đâu?', options: ['Từ nước máy', 'Từ hơi nước ngưng tụ thành giọt nặng trong mây', 'Từ đại dương phun thẳng lên', 'Từ sông bay lên trực tiếp'], answer: 1, explain: 'Hơi nước bay lên, ngưng tụ thành mây; khi giọt nước đủ nặng sẽ rơi xuống tạo thành mưa.' },
  { q: 'Ở áp suất chuẩn, bao nhiêu độ C thì nước đóng thành băng?', options: ['10°C', '5°C', '0°C', '-10°C'], answer: 2, explain: 'Nước tinh khiết đóng băng ở 0°C (tương đương 32°F) ở áp suất khí quyển tiêu chuẩn.' },
  { q: 'Cầu vồng thường được mô tả gồm bao nhiêu màu cơ bản?', options: ['5 màu', '6 màu', '7 màu', '8 màu'], answer: 2, explain: 'Cầu vồng có 7 màu quen thuộc: Đỏ, Cam, Vàng, Lục, Lam, Chàm, Tím.' },
  { q: 'Khi có dông, ta thường nhận thấy điều gì trước?', options: ['Tiếng sấm', 'Ánh chớp', 'Cả hai đến cùng lúc', 'Không xác định được'], answer: 1, explain: 'Ánh sáng truyền nhanh hơn âm thanh rất nhiều (~300.000 km/s so với ~343 m/s), nên ta thấy chớp trước.' },
  { q: 'Gió thực chất là gì?', options: ['Hơi nước bay ngang', 'Không khí chuyển động', 'Sự thay đổi nhiệt độ', 'Đám mây di chuyển'], answer: 1, explain: 'Gió là không khí chuyển động từ nơi có khí áp cao đến nơi có khí áp thấp.' },
  { q: 'Sương mù thực chất giống hiện tượng nào nhất?', options: ['Khói từ nhà máy', 'Một đám mây nằm sát mặt đất', 'Muối biển bay lên', 'Bụi mịn tích tụ'], answer: 1, explain: 'Sương mù là đám mây tầng thấp gồm các giọt nước li ti ngưng tụ sát mặt đất.' },
  { q: 'Đơn vị nào dùng để đo áp suất khí quyển trong bản tin thời tiết?', options: ['km/h', 'mm', 'hPa', '°C'], answer: 2, explain: 'Áp suất khí quyển mực biển thường được đo bằng hectopascal (hPa).' },
  { q: 'Dụng cụ nào dùng để đo lượng mưa?', options: ['Nhiệt kế', 'Vũ kế', 'Phong kế', 'La bàn'], answer: 1, explain: 'Vũ kế hứng nước mưa vào ống chia vạch để đo chiều dày nước mưa theo đơn vị mm.' },
  { q: 'Từ năm 2025, Việt Nam có bao nhiêu tỉnh và thành phố trực thuộc Trung ương?', options: ['58 tỉnh thành', '63 tỉnh thành', '34 tỉnh thành', '42 tỉnh thành'], answer: 2, explain: 'Theo Nghị quyết 202/2025/QH15, Việt Nam gồm 34 đơn vị cấp tỉnh (6 thành phố TW và 28 tỉnh).' },
  { q: 'Khi chỉ số UV đạt mức 6–7, tia cực tím được xếp ở mức nào?', options: ['Thấp', 'Trung bình', 'Cao', 'Không có tia UV'], answer: 2, explain: 'Thang UV: 0–2 Thấp, 3–5 Trung bình, 6–7 Cao, 8–10 Rất cao, 11+ Cực cao.' },
  { q: 'Đâu là nơi an toàn nhất khi ngoài trời có dông sét?', options: ['Dưới gốc cây cổ thụ', 'Bên trong ngôi nhà kiên cố', 'Giữa cánh đồng trống', 'Đang bơi ngoài hồ'], answer: 1, explain: 'Nhà kiên cố có tường mái bảo vệ giúp tránh nguy cơ bị sét đánh trúng khi có dông.' },
  { q: 'Vùng trung tâm của cơn bão nhiệt đới gọi là gì?', options: ['Chân bão', 'Mắt bão', 'Đuôi bão', 'Cánh bão'], answer: 1, explain: 'Mắt bão nằm ở giữa xoáy bão, thường ít gió hơn nhưng thành mắt bão ngay cạnh lại rất nguy hiểm.' },
  { q: 'Nếu thấy chớp rồi 6 giây sau mới nghe sấm, cơn dông cách khoảng bao xa?', options: ['Khoảng 2 km', 'Khoảng 6 km', 'Khoảng 18 km', 'Khoảng 10 km'], answer: 0, explain: 'Âm thanh đi khoảng 1 km mỗi 3 giây, nên 6 ÷ 3 ≈ 2 km.' },
  { q: 'Khi độ ẩm không khí rất cao vào ngày nóng, ta thường cảm thấy thế nào?', options: ['Mát lạnh hơn', 'Oi bức, khó thoát mồ hôi hơn', 'Khô nẻ da ngay', 'Không có sự khác biệt'], answer: 1, explain: 'Độ ẩm cao làm mồ hôi bay hơi chậm hơn nên cơ thể cảm giác oi nóng hơn nhiệt độ đo được.' },
  { q: 'Đơn vị nào dùng để đo tốc độ gió trên Yibohuy?', options: ['hPa', 'mm', 'km/h', '%'], answer: 2, explain: 'Tốc độ gió hiển thị bằng kilômét trên giờ (km/h) cùng hướng gió tương ứng.' },
];

let quizMode = 8;
let activeQuiz = [];
let currentQ = 0;
let score = 0;
let streak = 0;
let answered = false;

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuiz(mode = quizMode) {
  quizMode = mode;
  activeQuiz = mode === 16 ? shuffle(ALL_QUIZ_DATA) : shuffle(ALL_QUIZ_DATA).slice(0, 8);
  currentQ = 0;
  score = 0;
  streak = 0;
  renderQuiz();
}

function renderQuiz() {
  const q = activeQuiz[currentQ];
  const el = document.getElementById('quiz-box');
  if (!el || !q) return;
  const progressPct = Math.round(((currentQ) / activeQuiz.length) * 100);

  el.innerHTML = `
    <div class="quiz-progress-track" aria-hidden="true">
      <div class="quiz-progress-fill" id="quiz-progress-fill" style="width:${progressPct}%"></div>
    </div>
    <div class="quiz-meta" id="quiz-meta">
      <span>Câu ${currentQ + 1}/${activeQuiz.length}</span>
      <span>⭐ Điểm: <strong id="quiz-score">${score}</strong></span>
      <span class="streak-pill" id="quiz-streak"${streak >= 2 ? '' : ' hidden'}>🔥 Chuỗi đúng: ${streak}</span>
    </div>
    <div class="quiz-question">${escapeHtml(q.q)}</div>
    <div class="quiz-options">
      ${q.options.map((opt, i) => `<button type="button" class="quiz-option" onclick="checkAnswer(${i})">${escapeHtml(opt)}</button>`).join('')}
    </div>
    <div class="quiz-result" id="quiz-result" aria-live="polite"></div>`;
  answered = false;
}

window.checkAnswer = function (idx) {
  if (answered) return;
  answered = true;

  const q = activeQuiz[currentQ];
  const btns = document.querySelectorAll('.quiz-option');
  btns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    else if (i === idx) btn.classList.add('wrong');
    else btn.classList.add('dimmed');
  });

  const isCorrect = idx === q.answer;
  if (isCorrect) {
    score++;
    streak++;
    const scoreEl = document.getElementById('quiz-score');
    if (scoreEl) scoreEl.textContent = String(score);
  } else {
    streak = 0;
  }

  const streakEl = document.getElementById('quiz-streak');
  if (streakEl) {
    if (streak >= 2) {
      streakEl.hidden = false;
      streakEl.textContent = `🔥 Chuỗi đúng: ${streak}`;
    } else {
      streakEl.hidden = true;
    }
  }

  const fill = document.getElementById('quiz-progress-fill');
  if (fill) fill.style.width = `${Math.round(((currentQ + 1) / activeQuiz.length) * 100)}%`;

  const result = document.getElementById('quiz-result');
  result.className = `quiz-result ${isCorrect ? 'is-correct' : 'is-wrong'}`;
  result.innerHTML = `
    <p><strong>${isCorrect ? '✅ Chính xác!' : '❌ Chưa đúng!'}</strong> ${escapeHtml(q.explain)}</p>
    <button type="button" class="quiz-next-btn" onclick="nextQuestion()">
      ${currentQ + 1 < activeQuiz.length ? 'Câu tiếp theo →' : 'Xem kết quả 🎉'}
    </button>`;
};

window.nextQuestion = function () {
  currentQ++;
  if (currentQ >= activeQuiz.length) {
    const ratio = score / activeQuiz.length;
    const stars = ratio >= 0.85 ? '⭐⭐⭐' : ratio >= 0.6 ? '⭐⭐' : '⭐';
    const msg = ratio >= 0.85
      ? 'Xuất sắc quá! Bé đã là nhà khí tượng nhí thực thụ!'
      : ratio >= 0.6
        ? 'Làm tốt lắm! Đọc thêm vài thẻ học tập là đạt điểm tối đa ngay!'
        : 'Đừng ngại nhé! Xem lại 16 thẻ kiến thức rồi thử lại nào!';
    document.getElementById('quiz-box').innerHTML = `
      <div class="quiz-summary">
        <div class="quiz-summary-stars" aria-hidden="true">${stars}</div>
        <div class="quiz-summary-score">${score}/${activeQuiz.length}</div>
        <p class="quiz-summary-msg">${msg}</p>
        <button type="button" class="quiz-next-btn" onclick="restartQuiz()">↻ Chơi lại (đổi thứ tự câu)</button>
      </div>`;
    return;
  }
  renderQuiz();
};

window.restartQuiz = function () { startQuiz(quizMode); };

document.querySelectorAll('.mode-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-pill').forEach((b) => b.classList.toggle('active', b === btn));
    startQuiz(Number(btn.dataset.mode) === 16 ? 16 : 8);
  });
});

// ===== 12. INIT =====
const urlParams = new URLSearchParams(window.location.search);
const initialPage = urlParams.get('page') || window.location.hash.replace('#', '');
if (initialPage && VALID_PAGES.has(initialPage)) window.navigateTo(initialPage, false);

renderLearnCards();
renderInstruments();
renderDirectoryFilters();
renderDirectoryGrid();
startQuiz(8);
loadHomeWeather();
