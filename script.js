/* ============================================================
   YIBOHUY — Weather Website JS
   Uses Open-Meteo (free, open meteorological data: ECMWF, GFS, JMA, DWD/ICON)
   Timezone-accurate observation & forecast rendering
   ============================================================ */

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';
const HOME_DEFAULT_CITY = {
  name: 'Hà Nội',
  country: 'Việt Nam',
  latitude: 21.0245,
  longitude: 105.8412,
};

// ===== WMO WEATHER CODE MAPPING (DAY & NIGHT) =====
const WMO = {
  0:  { day: '☀️',  night: '🌙',  label: 'Trời quang đãng' },
  1:  { day: '🌤️', night: '🌙',  label: 'Ít mây' },
  2:  { day: '⛅',  night: '☁️',  label: 'Có mây rải rác' },
  3:  { day: '☁️',  night: '☁️',  label: 'Nhiều mây / U ám' },
  45: { day: '🌫️', night: '🌫️', label: 'Sương mù' },
  48: { day: '🌫️', night: '🌫️', label: 'Sương mù đóng băng' },
  51: { day: '🌦️', night: '🌧️', label: 'Mưa phùn nhẹ' },
  53: { day: '🌦️', night: '🌧️', label: 'Mưa phùn vừa' },
  55: { day: '🌧️', night: '🌧️', label: 'Mưa phùn dày' },
  56: { day: '🌧️', night: '🌧️', label: 'Mưa phùn đóng băng nhẹ' },
  57: { day: '🌧️', night: '🌧️', label: 'Mưa phùn đóng băng dày' },
  61: { day: '🌧️', night: '🌧️', label: 'Mưa nhẹ' },
  63: { day: '🌧️', night: '🌧️', label: 'Mưa vừa' },
  65: { day: '🌧️', night: '🌧️', label: 'Mưa to' },
  66: { day: '🌧️', night: '🌧️', label: 'Mưa đóng băng nhẹ' },
  67: { day: '🌧️', night: '🌧️', label: 'Mưa đóng băng mạnh' },
  71: { day: '🌨️', night: '🌨️', label: 'Tuyết nhẹ' },
  73: { day: '🌨️', night: '🌨️', label: 'Tuyết vừa' },
  75: { day: '🌨️', night: '🌨️', label: 'Tuyết dày' },
  77: { day: '🌨️', night: '🌨️', label: 'Hạt tuyết' },
  80: { day: '🌦️', night: '🌧️', label: 'Mưa rào nhẹ' },
  81: { day: '🌦️', night: '🌧️', label: 'Mưa rào vừa' },
  82: { day: '⛈️', night: '⛈️', label: 'Mưa rào mạnh' },
  85: { day: '🌨️', night: '🌨️', label: 'Tuyết rào nhẹ' },
  86: { day: '🌨️', night: '🌨️', label: 'Tuyết rào mạnh' },
  95: { day: '⛈️', night: '⛈️', label: 'Dông bão' },
  96: { day: '⛈️', night: '⛈️', label: 'Dông kèm mưa đá nhẹ' },
  99: { day: '⛈️', night: '⛈️', label: 'Dông kèm mưa đá mạnh' },
};

function getWMO(code, isDay = 1) {
  const entry = WMO[code];
  if (!entry) return { emoji: '🌡️', label: 'Không xác định' };
  return { emoji: isDay ? entry.day : entry.night, label: entry.label };
}

// ===== COMMON VIETNAMESE CITY ALIASES (fixes e.g. "Sài Gòn" -> Sai Kung, HK) =====
const CITY_ALIASES = {
  'sai gon': { query: 'Ho Chi Minh City', displayName: 'TP. Hồ Chí Minh', countryCode: 'VN' },
  'sg': { query: 'Ho Chi Minh City', displayName: 'TP. Hồ Chí Minh', countryCode: 'VN' },
  'hcm': { query: 'Ho Chi Minh City', displayName: 'TP. Hồ Chí Minh', countryCode: 'VN' },
  'tphcm': { query: 'Ho Chi Minh City', displayName: 'TP. Hồ Chí Minh', countryCode: 'VN' },
  'tp hcm': { query: 'Ho Chi Minh City', displayName: 'TP. Hồ Chí Minh', countryCode: 'VN' },
  'tp ho chi minh': { query: 'Ho Chi Minh City', displayName: 'TP. Hồ Chí Minh', countryCode: 'VN' },
  'ho chi minh': { query: 'Ho Chi Minh City', displayName: 'TP. Hồ Chí Minh', countryCode: 'VN' },
  'ha noi': { query: 'Hanoi', displayName: 'Hà Nội', countryCode: 'VN' },
  'hn': { query: 'Hanoi', displayName: 'Hà Nội', countryCode: 'VN' },
  'da nang': { query: 'Da Nang', displayName: 'Đà Nẵng', countryCode: 'VN' },
  'hue': { query: 'Hue', displayName: 'Huế', countryCode: 'VN' },
  'tp hue': { query: 'Hue', displayName: 'Huế', countryCode: 'VN' },
  'can tho': { query: 'Can Tho', displayName: 'Cần Thơ', countryCode: 'VN' },
  'hai phong': { query: 'Haiphong', displayName: 'Hải Phòng', countryCode: 'VN' },
  'nha trang': { query: 'Nha Trang', displayName: 'Nha Trang', countryCode: 'VN' },
  'da lat': { query: 'Da Lat', displayName: 'Đà Lạt', countryCode: 'VN' },
  'vung tau': { query: 'Vung Tau', displayName: 'Vũng Tàu', countryCode: 'VN' },
  'quy nhon': { query: 'Quy Nhon', displayName: 'Quy Nhơn', countryCode: 'VN' },
  'phu quoc': { query: 'Duong Dong', displayName: 'Phú Quốc', countryCode: 'VN' },
  'sa pa': { query: 'Sa Pa', displayName: 'Sa Pa', countryCode: 'VN' },
  'sapa': { query: 'Sa Pa', displayName: 'Sa Pa', countryCode: 'VN' },
  'ha long': { query: 'Ha Long', displayName: 'Hạ Long', countryCode: 'VN' },
  'phan thiet': { query: 'Phan Thiet', displayName: 'Phan Thiết', countryCode: 'VN' },
  'buon ma thuot': { query: 'Buon Ma Thuot', displayName: 'Buôn Ma Thuột', countryCode: 'VN' },
  'vinh': { query: 'Vinh', displayName: 'Vinh', countryCode: 'VN' },
  'thanh hoa': { query: 'Thanh Hoa', displayName: 'Thanh Hóa', countryCode: 'VN' },
  'bien hoa': { query: 'Bien Hoa', displayName: 'Biên Hòa', countryCode: 'VN' },
  'pleiku': { query: 'Pleiku', displayName: 'Pleiku', countryCode: 'VN' },
  'ca mau': { query: 'Ca Mau', displayName: 'Cà Mau', countryCode: 'VN' },
  'rach gia': { query: 'Rach Gia', displayName: 'Rạch Giá', countryCode: 'VN' },
  'my tho': { query: 'My Tho', displayName: 'Mỹ Tho', countryCode: 'VN' },
  'dong hoi': { query: 'Dong Hoi', displayName: 'Đồng Hới', countryCode: 'VN' },
  'tuy hoa': { query: 'Tuy Hoa', displayName: 'Tuy Hòa', countryCode: 'VN' },
};

function normalizeText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[.,]/g, ' ')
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

// ===== NUMBER & METEOROLOGICAL FORMATTERS =====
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
  if (m >= 1000) return `${fmtNumber(m / 1000, 1)} km`;
  return `${Math.round(m)} m`;
}

function windDir(deg) {
  if (deg === null || deg === undefined || Number.isNaN(Number(deg))) return '—';
  const dirs = ['Bắc', 'Đông Bắc', 'Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc'];
  return dirs[Math.round(Number(deg) / 45) % 8];
}

// ===== TIMEZONE-SAFE DATE & TIME FORMATTING (uses city local ISO strings directly) =====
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
  const label = short ? daysShort[dow] : daysFull[dow];
  const dd = String(target.d).padStart(2, '0');
  const mm = String(target.m).padStart(2, '0');
  return short ? `${label} (${dd}/${mm})` : `${label}, ${dd}/${mm}`;
}

function formatObservationMeta(data) {
  const iso = data?.current?.time || '';
  const tzAbbr = data?.timezone_abbreviation || '';
  const intervalSec = Number(data?.current?.interval || 0);

  if (iso.length >= 16) {
    const [datePart, timePart] = iso.split('T');
    const [y, m, d] = datePart.split('-');
    const hhmm = timePart.slice(0, 5);
    const intervalText = intervalSec >= 60 ? ` · Chu kỳ cập nhật ${Math.round(intervalSec / 60)} phút` : '';
    const tzText = tzAbbr ? ` (${tzAbbr})` : '';
    return `🕒 Số liệu đo lúc ${hhmm}${tzText} · ${d}/${m}/${y}${intervalText}`;
  }
  return '🕒 Số liệu từ Open-Meteo';
}

function formatClockFromISO(isoStr) {
  if (!isoStr || isoStr.length < 16) return '—';
  return isoStr.slice(11, 16);
}

// ===== PAGE NAVIGATION =====
const VALID_PAGES = new Set(['home', 'learn', 'search']);

function navigateTo(page, updateUrl = true) {
  const targetPage = VALID_PAGES.has(page) ? page : 'home';
  document.querySelectorAll('.page').forEach((p) => p.classList.remove('active'));
  document.getElementById(`page-${targetPage}`)?.classList.add('active');

  document.querySelectorAll('.nav-link, .bottom-nav-item').forEach((l) => {
    const isActive = l.dataset.page === targetPage;
    l.classList.toggle('active', isActive);
    if (isActive) {
      l.setAttribute('aria-current', 'page');
    } else {
      l.removeAttribute('aria-current');
    }
  });

  if (updateUrl && window.history?.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.delete('page');
    url.hash = targetPage;
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.nav-link, .bottom-nav-item, .nav-logo').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const page = link.dataset.page || 'home';
    navigateTo(page);
    link.blur();
  });
});

document.getElementById('btn-search-hero')?.addEventListener('click', () => navigateTo('search'));
document.getElementById('btn-learn-hero')?.addEventListener('click', () => navigateTo('learn'));
document.getElementById('btn-refresh-home')?.addEventListener('click', () => loadHomeWeather(true));

// ===== GEOCODING (ranked, Vietnamese-aware) =====
async function geocodeCity(rawCity, signal) {
  const cleaned = rawCity.trim();
  const norm = normalizeText(cleaned);
  const alias = CITY_ALIASES[norm];
  const searchQuery = alias ? alias.query : cleaned;

  const url = `${GEO_URL}?name=${encodeURIComponent(searchQuery)}&count=8&language=vi&format=json`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Không thể kết nối dịch vụ tìm kiếm địa điểm.');

  const data = await res.json();
  if (data.error || !Array.isArray(data.results) || data.results.length === 0) {
    throw new Error('Không tìm thấy thành phố này. Hãy kiểm tra lại tên và thử lại!');
  }

  let best = data.results[0];

  if (alias) {
    const matchInCountry = data.results.find((r) => r.country_code === alias.countryCode);
    if (matchInCountry) best = matchInCountry;
    return {
      ...best,
      name: alias.displayName,
      country: formatRegionName(best.country_code, best.country),
    };
  }

  // Prefer higher-level administrative / populated cities for ambiguous names
  const ranked = [...data.results].sort((a, b) => {
    const score = (item) => {
      let s = 0;
      if (item.feature_code === 'PPLC') s += 1_000_000_000;
      else if (item.feature_code === 'PPLA') s += 200_000_000;
      else if (item.feature_code === 'PPLA2') s += 50_000_000;
      if (normalizeText(item.name) === norm) s += 100_000_000;
      s += Number(item.population || 0);
      return s;
    };
    return score(b) - score(a);
  });

  best = ranked[0];
  return {
    ...best,
    country: formatRegionName(best.country_code, best.country),
  };
}

// ===== FETCH WEATHER =====
async function fetchWeather(lat, lon, signal) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
      'pressure_msl',
      'visibility',
      'uv_index',
      'precipitation',
      'cloud_cover',
      'is_day',
    ].join(','),
    hourly: 'temperature_2m,weather_code,precipitation_probability,is_day',
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'precipitation_probability_max',
      'uv_index_max',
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

// ===== RENDER HOME WEATHER =====
let homeAbort = null;

async function loadHomeWeather(showLoader = false) {
  if (homeAbort) homeAbort.abort();
  homeAbort = new AbortController();

  const card = document.getElementById('home-weather-card');
  const note = document.getElementById('home-forecast-note');
  const refreshBtn = document.getElementById('btn-refresh-home');

  if (showLoader && card) {
    card.innerHTML = `
      <div class="loading-anim">
        <div class="spinner" aria-hidden="true"></div>
        <p>Đang cập nhật số liệu mới nhất...</p>
      </div>`;
  }
  if (refreshBtn) refreshBtn.disabled = true;

  try {
    const data = await fetchWeather(HOME_DEFAULT_CITY.latitude, HOME_DEFAULT_CITY.longitude, homeAbort.signal);
    renderCurrentCard(data, HOME_DEFAULT_CITY.name, HOME_DEFAULT_CITY.country, 'home-weather-card');
    renderForecast(data, 'home-forecast');
    if (note) note.hidden = false;
  } catch (e) {
    if (e.name === 'AbortError') return;
    if (card) {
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
  const pressure = c.pressure_msl;
  const tempUnit = units.temperature_2m || '°C';
  const windUnit = units.wind_speed_10m || 'km/h';
  const pressureUnit = units.pressure_msl || 'hPa';

  document.getElementById(cardId).innerHTML = `
    <div class="weather-card-body">
      <div class="weather-main">
        <div class="weather-icon-big" aria-hidden="true">${w.emoji}</div>
        <div class="weather-info-main">
          <div class="city-name">📍 ${escapeHtml(cityName)}${country ? `<span class="city-country">, ${escapeHtml(country)}</span>` : ''}</div>
          <div class="weather-temp-row">
            <div class="weather-temp">${fmtNumber(c.temperature_2m)}${escapeHtml(tempUnit)}</div>
            <div class="weather-desc">${escapeHtml(w.label)}</div>
          </div>
          <div class="weather-mini-stats">
            <div class="mini-stat">🌡️ Cảm giác ${fmtNumber(c.apparent_temperature)}${escapeHtml(tempUnit)}</div>
            <div class="mini-stat">💧 Độ ẩm ${fmtNumber(c.relative_humidity_2m)}%</div>
            <div class="mini-stat">💨 Gió ${fmtNumber(c.wind_speed_10m)} ${escapeHtml(windUnit)} (${windDir(c.wind_direction_10m)})</div>
            <div class="mini-stat">☀️ UV ${uv.value}${uv.level ? ` (${uv.level})` : ''}</div>
            <div class="mini-stat">🔵 Áp suất ${fmtNumber(pressure)} ${escapeHtml(pressureUnit)}</div>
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
      <div class="forecast-card${isToday ? ' is-today' : ''}" style="animation-delay:${i * 0.05}s">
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

// ===== SEARCH =====
let searchAbort = null;

document.getElementById('search-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  doSearch();
});

document.querySelectorAll('.city-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const input = document.getElementById('city-input');
    if (input) input.value = chip.dataset.city;
    doSearch();
  });
});

async function doSearch() {
  const input = document.getElementById('city-input');
  const city = (input?.value || '').trim();
  if (!city) {
    input?.focus();
    return;
  }

  if (searchAbort) searchAbort.abort();
  searchAbort = new AbortController();

  const resultSection = document.getElementById('search-result-section');
  const subSections = document.getElementById('search-sub-sections');
  const errorDiv = document.getElementById('search-error');
  const errorMsg = document.getElementById('search-error-msg');
  const resultCard = document.getElementById('search-result-card');

  // Immediately hide stale previous city details while loading
  resultSection.style.display = 'block';
  subSections.style.display = 'none';
  errorDiv.style.display = 'none';
  resultCard.innerHTML = `
    <div class="loading-anim loading-on-blue">
      <div class="spinner spinner-light" aria-hidden="true"></div>
      <p>Đang tra cứu số liệu cho "${escapeHtml(city)}"...</p>
    </div>`;

  try {
    const geo = await geocodeCity(city, searchAbort.signal);
    const data = await fetchWeather(geo.latitude, geo.longitude, searchAbort.signal);
    renderSearchResult(data, geo);
    subSections.style.display = 'block';
    setTimeout(() => resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  } catch (e) {
    if (e.name === 'AbortError') return;
    resultSection.style.display = 'none';
    subSections.style.display = 'none';
    errorMsg.textContent = e.message || 'Không tìm thấy thành phố này. Hãy kiểm tra lại tên và thử lại!';
    errorDiv.style.display = 'block';
  }
}

function renderSearchResult(data, geo) {
  const c = data.current;
  const units = data.current_units || {};
  const w = getWMO(c.weather_code, c.is_day);
  const uv = getUVInfo(c.uv_index);
  const obsMeta = formatObservationMeta(data);
  const locationParts = [];
  if (geo.admin1 && normalizeText(geo.admin1) !== normalizeText(geo.name)) {
    locationParts.push(geo.admin1);
  }
  if (geo.country) locationParts.push(geo.country);
  const locationSub = locationParts.join(', ');

  document.getElementById('search-result-card').innerHTML = `
    <div class="result-top">
      <div>
        <div class="result-city">${escapeHtml(geo.name)}</div>
        <div class="result-country">📍 ${escapeHtml(locationSub || `${geo.latitude.toFixed(2)}, ${geo.longitude.toFixed(2)}`)}</div>
      </div>
      <button type="button" class="btn-refresh btn-refresh-light" onclick="doSearch()" title="Cập nhật lại">↻ Làm mới</button>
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

  // Timezone badge for hourly forecast
  const tzBadge = document.getElementById('search-tz-badge');
  if (tzBadge) {
    tzBadge.textContent = `Giờ địa phương (${data.timezone_abbreviation || data.timezone || 'UTC'})`;
  }

  // Hourly — next 24 hours aligned strictly to city's local current.time!
  const currentHourKey = (data.current?.time || '').slice(0, 13); // "YYYY-MM-DDTHH"
  const { hourly } = data;
  let startIdx = hourly.time.findIndex((t) => t.slice(0, 13) >= currentHourKey);
  if (startIdx < 0) startIdx = 0;

  let hourlyHtml = '';
  for (let i = startIdx; i < hourly.time.length && i < startIdx + 24; i++) {
    const tStr = hourly.time[i];
    const isNow = i === startIdx;
    const isDaySlot = hourly.is_day ? hourly.is_day[i] : 1;
    const hw = getWMO(hourly.weather_code[i], isDaySlot);
    const rainProb = hourly.precipitation_probability?.[i] ?? 0;
    const hourLabel = isNow ? 'Bây giờ' : tStr.slice(11, 16);

    hourlyHtml += `
      <div class="hourly-card${isNow ? ' is-now' : ''}">
        <div class="hourly-time">${escapeHtml(hourLabel)}</div>
        <div class="hourly-icon" aria-hidden="true">${hw.emoji}</div>
        <div class="hourly-temp">${fmtNumber(hourly.temperature_2m[i])}°</div>
        <div class="hourly-rain" aria-label="Xác suất mưa">${rainProb > 0 ? `💧 ${rainProb}%` : '&nbsp;'}</div>
      </div>`;
  }
  document.getElementById('hourly-scroll').innerHTML = hourlyHtml;

  // 5-Day Forecast
  renderForecast(data, 'search-forecast');

  // Detailed Meteorological Readings (uses city-local sunrise/sunset strings directly)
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

// ===== LEARN MODAL DATA =====
const learnData = {
  sunny: {
    icon: '☀️',
    title: 'Trời Nắng',
    body: `
      <p>Khi <strong>trời nắng</strong>, Mặt Trời chiếu sáng trực tiếp xuống mặt đất và bầu trời ít mây che khuất.</p>
      <p>Nhiệt độ thường cao vào buổi trưa đến đầu giờ chiều. Hãy chú ý chỉ số <strong>UV</strong> để bảo vệ da và mắt khi ra ngoài.</p>
      <p>Ánh sáng Mặt Trời cung cấp năng lượng cho cây xanh quang hợp và duy trì vòng tuần hoàn nước trên Trái Đất.</p>
    `,
    fun: 'Khi chỉ số UV từ 3 trở lên, bạn nên đội mũ, đeo kính râm và thoa kem chống nắng khi ở ngoài trời lâu!'
  },
  cloudy: {
    icon: '☁️',
    title: 'Có Mây',
    body: `
      <p><strong>Mây</strong> được tạo thành từ hàng triệu giọt nước cực nhỏ hoặc tinh thể băng lơ lửng trong không khí.</p>
      <p>Có 3 nhóm mây cơ bản: <strong>Cumulus</strong> (mây tích dạng bông), <strong>Stratus</strong> (mây tầng trải phẳng), và <strong>Cirrus</strong> (mây ti mỏng ở trên cao).</p>
      <p>Mây di chuyển theo gió ở độ cao tương ứng và giúp điều hòa nhiệt độ bề mặt Trái Đất.</p>
    `,
    fun: 'Một đám mây tích trung bình có thể nặng khoảng 500 tấn, nhưng vẫn nổi vì các giọt nước siêu nhỏ và phân tán rộng!'
  },
  rainy: {
    icon: '🌧️',
    title: 'Trời Mưa',
    body: `
      <p>Mưa xảy ra khi các giọt nước trong mây kết hợp đủ lớn, trở nên nặng và rơi xuống mặt đất nhờ trọng lực.</p>
      <p>Mưa bổ sung nước ngọt cho sông, hồ, mạch nước ngầm và giúp cây cối sinh trưởng.</p>
      <p>Cường độ mưa được đo bằng đơn vị <strong>mm</strong> (chiều dày lớp nước rơi trên bề mặt phẳng trong một khoảng thời gian).</p>
    `,
    fun: 'Mưa phùn có hạt nhỏ rơi chậm, còn mưa rào mùa hè thường rơi nhanh với hạt nước lớn hơn nhiều!'
  },
  thunder: {
    icon: '⛈️',
    title: 'Dông Bão',
    body: `
      <p><strong>Dông bão</strong> hình thành khi không khí nóng ẩm bốc lên mạnh tạo thành mây đối lưu cao (Cumulonimbus).</p>
      <p>Sét là sự phóng điện cực mạnh trong khí quyển, có thể đạt nhiệt độ khoảng 30.000°C.</p>
      <p>Sấm là sóng âm sinh ra do không khí xung quanh tia sét giãn nở đột ngột vì bị nung nóng.</p>
    `,
    fun: 'Bạn có thể ước lượng khoảng cách cơn dông: đếm số giây giữa lúc thấy chớp và nghe tiếng sấm rồi chia cho 3 để ra km!'
  },
  snow: {
    icon: '❄️',
    title: 'Tuyết Rơi',
    body: `
      <p><strong>Tuyết</strong> hình thành khi hơi nước trong đám mây lạnh kết tinh trực tiếp thành tinh thể băng sáu cạnh.</p>
      <p>Tuyết thường rơi khi nhiệt độ không khí từ mặt đất tới mây ở quanh hoặc dưới 0°C.</p>
      <p>Ở Việt Nam, tuyết hiếm khi xuất hiện, chỉ thỉnh thoảng xảy ra trên các đỉnh núi cao vào đợt rét đậm.</p>
    `,
    fun: 'Tuyết trông có màu trắng vì bề mặt nhiều tinh thể băng phản xạ và tán xạ đồng đều ánh sáng Mặt Trời!'
  },
  rainbow: {
    icon: '🌈',
    title: 'Cầu Vồng',
    body: `
      <p><strong>Cầu vồng</strong> xuất hiện khi ánh sáng Mặt Trời chiếu vào các giọt mưa và bị khúc xạ, phản xạ rồi tán sắc.</p>
      <p>Thứ tự dải màu từ ngoài vào trong gồm: Đỏ, Cam, Vàng, Lục, Lam, Chàm, Tím.</p>
      <p>Để nhìn thấy cầu vồng, bạn cần quay lưng về phía Mặt Trời và nhìn về phía có mưa.</p>
    `,
    fun: 'Từ trên máy bay hoặc đỉnh núi cao trong điều kiện phù hợp, bạn có thể quan sát cầu vồng dạng vòng tròn đầy đủ!'
  },
  wind: {
    icon: '💨',
    title: 'Gió Thổi',
    body: `
      <p><strong>Gió</strong> là sự chuyển động của không khí từ vùng khí áp cao sang vùng khí áp thấp.</p>
      <p>Nguyên nhân chính là Mặt Trời làm nóng không đều bề mặt Trái Đất giữa đất liền, đại dương và các vĩ độ.</p>
      <p>Các đài khí tượng đo cả tốc độ gió trung bình và <strong>gió giật</strong> (những cơn tăng tốc ngắn hạn).</p>
    `,
    fun: 'Thang gió Beaufort chia cường độ gió từ cấp 0 (lặng gió) đến cấp 12 (siêu bão/bão mạnh trên biển)!'
  },
  fog: {
    icon: '🌫️',
    title: 'Sương Mù',
    body: `
      <p><strong>Sương mù</strong> thực chất là một đám mây nằm sát mặt đất.</p>
      <p>Hiện tượng này xảy ra khi không khí ẩm nguội đi đến điểm sương, khiến hơi nước ngưng tụ thành vô số giọt li ti.</p>
      <p>Sương mù làm giảm đáng kể <strong>tầm nhìn xa</strong>, nhất là vào sáng sớm hoặc đêm lạnh.</p>
    `,
    fun: 'Khi trời nhiều sương mù, các phương tiện giao thông cần bật đèn chiếu gần và giảm tốc độ để đảm bảo an toàn!'
  }
};

window.openModal = function (key) {
  const d = learnData[key];
  if (!d) return;
  const overlay = document.getElementById('modal-overlay');
  document.getElementById('modal-content').innerHTML = `
    <span class="modal-icon" aria-hidden="true">${d.icon}</span>
    <h2 class="modal-title">${d.title}</h2>
    <div class="modal-body">${d.body}</div>
    <div class="modal-fun"><strong>Điều thú vị:</strong> ${d.fun}</div>`;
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

// ===== QUIZ (fixed explanation text & instant score update) =====
const quizData = [
  {
    q: 'Tại sao bầu trời ban ngày có màu xanh?',
    options: ['Vì nước biển phản chiếu lên', 'Vì khí quyển tán xạ ánh sáng xanh mạnh hơn', 'Vì Trái Đất có màu xanh', 'Vì mây phản chiếu màu xanh'],
    answer: 1,
    explain: 'Khí quyển tán xạ ánh sáng bước sóng ngắn (màu xanh lam) mạnh hơn các màu khác (tán xạ Rayleigh).'
  },
  {
    q: 'Mưa được tạo thành từ đâu?',
    options: ['Từ nước máy', 'Từ hơi nước ngưng tụ thành giọt nặng trong mây', 'Từ đại dương phun thẳng lên', 'Từ sông bay lên trực tiếp'],
    answer: 1,
    explain: 'Hơi nước bay lên, ngưng tụ thành mây; khi các giọt nước đủ nặng sẽ rơi xuống tạo thành mưa.'
  },
  {
    q: 'Ở áp suất chuẩn, bao nhiêu độ C thì nước đóng thành băng?',
    options: ['10°C', '5°C', '0°C', '-10°C'],
    answer: 2,
    explain: 'Nước tinh khiết đóng băng ở 0°C (tương đương 32°F) ở áp suất khí quyển tiêu chuẩn.'
  },
  {
    q: 'Cầu vồng thường được mô tả gồm bao nhiêu màu cơ bản?',
    options: ['5 màu', '6 màu', '7 màu', '8 màu'],
    answer: 2,
    explain: 'Cầu vồng có 7 màu quen thuộc: Đỏ, Cam, Vàng, Lục, Lam, Chàm, Tím.'
  },
  {
    q: 'Khi có dông, ta thường nhận thấy điều gì trước?',
    options: ['Tiếng sấm', 'Ánh chớp', 'Cả hai đến cùng lúc', 'Không xác định được'],
    answer: 1,
    explain: 'Ánh sáng truyền nhanh hơn âm thanh rất nhiều (~300.000 km/s so với ~343 m/s), nên ta luôn thấy chớp trước khi nghe sấm.'
  },
  {
    q: 'Gió thực chất là gì?',
    options: ['Hơi nước bay ngang', 'Không khí chuyển động', 'Sự thay đổi nhiệt độ', 'Đám mây di chuyển'],
    answer: 1,
    explain: 'Gió là không khí chuyển động từ nơi có khí áp cao đến nơi có khí áp thấp.'
  },
  {
    q: 'Sương mù thực chất giống hiện tượng nào nhất?',
    options: ['Khói từ nhà máy', 'Một đám mây nằm sát mặt đất', 'Muối biển bay lên', 'Bụi mịn tích tụ'],
    answer: 1,
    explain: 'Sương mù là đám mây tầng thấp gồm các giọt nước li ti ngưng tụ sát mặt đất.'
  },
  {
    q: 'Đơn vị nào dùng để đo áp suất khí quyển trong bản tin thời tiết?',
    options: ['km/h', 'mm', 'hPa', '°C'],
    answer: 2,
    explain: 'Áp suất khí quyển mực biển thường được đo bằng hectopascal (hPa).'
  }
];

let currentQ = 0;
let score = 0;
let answered = false;

function renderQuiz() {
  const q = quizData[currentQ];
  const el = document.getElementById('quiz-box');
  if (!el) return;

  el.innerHTML = `
    <div class="quiz-meta" id="quiz-meta">
      Câu ${currentQ + 1}/${quizData.length} · Điểm: <strong id="quiz-score">${score}</strong>
    </div>
    <div class="quiz-question">${escapeHtml(q.q)}</div>
    <div class="quiz-options">
      ${q.options.map((opt, i) => `
        <button type="button" class="quiz-option" onclick="checkAnswer(${i})">${escapeHtml(opt)}</button>
      `).join('')}
    </div>
    <div class="quiz-result" id="quiz-result" aria-live="polite"></div>`;
  answered = false;
}

window.checkAnswer = function (idx) {
  if (answered) return;
  answered = true;

  const q = quizData[currentQ];
  const btns = document.querySelectorAll('.quiz-option');
  btns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    else if (i === idx) btn.classList.add('wrong');
    else btn.classList.add('dimmed');
  });

  const result = document.getElementById('quiz-result');
  const scoreEl = document.getElementById('quiz-score');
  const isCorrect = idx === q.answer;

  if (isCorrect) {
    score++;
    if (scoreEl) scoreEl.textContent = String(score);
  }

  result.className = `quiz-result ${isCorrect ? 'is-correct' : 'is-wrong'}`;
  result.innerHTML = `
    <p><strong>${isCorrect ? '✅ Chính xác!' : '❌ Chưa đúng!'}</strong> ${escapeHtml(q.explain)}</p>
    <button type="button" class="quiz-next-btn" onclick="nextQuestion()">
      ${currentQ + 1 < quizData.length ? 'Câu tiếp theo →' : 'Xem kết quả'}
    </button>`;
};

window.nextQuestion = function () {
  currentQ++;
  if (currentQ >= quizData.length) {
    const msg = score >= 7 ? 'Xuất sắc! Bạn nắm rất vững kiến thức thời tiết.' :
      score >= 5 ? 'Làm tốt lắm! Bạn đã hiểu nhiều khái niệm khí tượng quan trọng.' :
        'Thử đọc lại các thẻ kiến thức rồi chơi lại để đạt điểm cao hơn nhé!';
    document.getElementById('quiz-box').innerHTML = `
      <div class="quiz-summary">
        <div class="quiz-summary-score">${score}/${quizData.length}</div>
        <p class="quiz-summary-msg">${msg}</p>
        <button type="button" class="quiz-next-btn" onclick="restartQuiz()">↻ Chơi lại</button>
      </div>`;
    return;
  }
  renderQuiz();
};

window.restartQuiz = function () {
  currentQ = 0;
  score = 0;
  renderQuiz();
};

// ===== INIT (URL query / hash routing) =====
const urlParams = new URLSearchParams(window.location.search);
const initialPage = urlParams.get('page') || window.location.hash.replace('#', '');
if (initialPage && VALID_PAGES.has(initialPage)) {
  navigateTo(initialPage, false);
}

loadHomeWeather();
renderQuiz();
