import { DATA_VERSION, STORAGE_KEY, certificateImages, defaultData, makeThumb, profileImage } from '../data/defaultData';

function normalizeImageDefaults(data) {
  if (!data || typeof data !== 'object') return data;

  if (data.profile && !data.profile.image) {
    data.profile.image = profileImage;
  }

  ['projects', 'certificates'].forEach((field) => {
    if (!Array.isArray(data[field])) return;

    data[field].forEach((item, index) => {
      if (!item || typeof item !== 'object') return;

      if (
        field === 'projects' &&
        item.title === 'Ravi Cric Stats'
      ) {
        item.title = 'CricketIQ';
        item.category = 'WEB DEVELOPMENT';
        item.description = 'Cricket Players Statistics Manager: a web app for managing and viewing cricket player statistics.';
        item.technologies = ['React', 'JavaScript', 'HTML', 'CSS'];
        item.live = 'https://cricket-iq-rho.vercel.app';
      }

      if (field === 'certificates') {
        const mappedImage = certificateImages[item.id];
        if (mappedImage) {
          item.image = mappedImage;
          return;
        }

        const normalizedTitle = String(item.title || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
        const matchedImage = Object.entries(certificateImages).find(([id, image]) => {
          const idTitle = String(id || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
          return idTitle && normalizedTitle && normalizedTitle.includes(idTitle);
        })?.[1];

        if (matchedImage) {
          item.image = matchedImage;
          return;
        }

        // Existing visitors may still have blank placeholder data cached in localStorage.
        // Rebuild the card preview from the current source data so the section never stays empty.
        const label = item.title || item.name || `${field.slice(0, -1)} ${index + 1}`;
        const isEven = index % 2 === 0;
        item.image = makeThumb(label, isEven ? '#ef4444' : '#06b6d4', '#0f172a');
        return;
      }

      if (!item.image) {
        const label = item.title || item.name || `${field.slice(0, -1)} ${index + 1}`;
        const isEven = index % 2 === 0;
        item.image = makeThumb(label, isEven ? '#ef4444' : '#06b6d4', '#0f172a');
      }
    });
  });

  return data;
}

// Deep-merge helper so that if we ship new default fields in a future
// version of the site, an existing visitor's saved localStorage data
// still picks them up instead of silently missing new sections.
function mergeDeep(base, saved) {
  if (Array.isArray(base)) {
    return Array.isArray(saved) ? saved : base;
  }
  if (base && typeof base === 'object') {
    const out = { ...base };
    if (saved && typeof saved === 'object') {
      Object.keys(saved).forEach((key) => {
        out[key] = key in base ? mergeDeep(base[key], saved[key]) : saved[key];
      });
    }
    return out;
  }
  return saved !== undefined ? saved : base;
}

export function loadData() {
  if (typeof window === 'undefined') return defaultData;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;

    if (!parsed || !parsed.version || parsed.version < DATA_VERSION) {
      window.localStorage.removeItem(STORAGE_KEY);
      const fresh = structuredCloneSafe(defaultData);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return normalizeImageDefaults(fresh);
    }

    return normalizeImageDefaults(mergeDeep(defaultData, parsed));
  } catch (err) {
    console.error('Portfolio data failed to load from localStorage, using defaults.', err);
    return normalizeImageDefaults(structuredCloneSafe(defaultData));
  }
}

export function saveData(data) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Portfolio data failed to save to localStorage.', err);
  }
}

export function resetData() {
  if (typeof window === 'undefined') return defaultData;
  window.localStorage.removeItem(STORAGE_KEY);
  return structuredCloneSafe(defaultData);
}

function structuredCloneSafe(obj) {
  return typeof structuredClone === 'function' ? structuredClone(obj) : JSON.parse(JSON.stringify(obj));
}

export function makeId(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
