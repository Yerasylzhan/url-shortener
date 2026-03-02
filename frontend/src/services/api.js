const API_BASE = '/api/links';

/**
 * @param {string} url
 * @returns {Promise<object>}
 */
export async function shortenUrl(url) {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.errors?.join(', ') || json.error || 'Ошибка сервера');
  }
  return json.data;
}

/**
 * @returns {Promise<object[]>}
 */
export async function fetchRecentLinks() {
  const res = await fetch(API_BASE);
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Ошибка сервера');
  return json.data;
}
