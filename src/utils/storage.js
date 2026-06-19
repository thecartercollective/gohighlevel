const KEYS = {
  contacts: 'cc_contacts',
  closedDeals: 'cc_closed_deals',
  campaigns: 'cc_campaigns',
  userName: 'cc_user_name',
};

export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(KEYS[key]);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(KEYS[key], JSON.stringify(value));
  } catch {
    // localStorage unavailable or quota exceeded; data simply won't persist
  }
}

export function clearAllStorage() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
}

export { KEYS };
