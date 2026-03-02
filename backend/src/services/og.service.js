const ogs = require('open-graph-scraper');

/**
 * @param {string} url — полный HTTP(S) URL
 * @returns {Promise<{title: string|null, description: string|null, image: string|null}>}
 */
async function fetchMetadata(url) {
  const fallback = { title: null, description: null, image: null };

  try {
    const { result } = await ogs({
      url,
      timeout: 8000,
      fetchOptions: {
        headers: {
          'user-agent':
            'Mozilla/5.0 (compatible; URLShortener/1.0; +http://localhost)',
        },
      },
    });

    const image =
      result.ogImage?.[0]?.url ||
      result.ogImage?.url ||
      result.twitterImage?.[0]?.url ||
      null;

    return {
      title: result.ogTitle || result.dcTitle || null,
      description:
        result.ogDescription || result.dcDescription || null,
      image,
    };
  } catch (err) {
    console.warn(`[OG] Failed to fetch metadata for ${url}:`, err.message);
    return fallback;
  }
}

module.exports = { fetchMetadata };
