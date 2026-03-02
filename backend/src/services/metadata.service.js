const fetch = require('node-fetch');
const cheerio = require('cheerio');

/**
 * @param {string} url — the target URL to parse
 * @returns {Promise<{title: string|null, description: string|null, image: string|null}>}
 */
async function fetchMetadata(url) {
  const defaults = { title: null, description: null, image: null };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; URLShortenerBot/1.0; +http://localhost)',
        Accept: 'text/html',
      },
      signal: controller.signal,
      redirect: 'follow',
    });

    clearTimeout(timeout);

    if (!response.ok) {
      console.warn(`Metadata fetch failed: ${response.status} for ${url}`);
      return defaults;
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) {
      return defaults;
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const title =
      $('meta[property="og:title"]').attr('content') ||
      $('meta[name="twitter:title"]').attr('content') ||
      $('title').text() ||
      null;

    const description =
      $('meta[property="og:description"]').attr('content') ||
      $('meta[name="twitter:description"]').attr('content') ||
      $('meta[name="description"]').attr('content') ||
      null;

    let image =
      $('meta[property="og:image"]').attr('content') ||
      $('meta[name="twitter:image"]').attr('content') ||
      null;

    // If image path is relative, resolve it against the original URL
    if (image && !image.startsWith('http')) {
      const base = new URL(url);
      image = new URL(image, base.origin).href;
    }

    return {
      title: title ? title.trim() : null,
      description: description ? description.trim() : null,
      image,
    };
  } catch (error) {
    console.error(`Error fetching metadata for ${url}:`, error.message);
    return defaults;
  }
}

module.exports = { fetchMetadata };
