import { useState } from 'react';

export default function ResultCard({ data }) {
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const { shortUrl, originalUrl, metadata } = data;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shortUrl;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const hasMetadata = metadata.title || metadata.description;

  return (
    <div className="result-card">
      <div className="result-card__image-wrapper">
        {metadata.image ? (
          <img
            className="result-card__image"
            src={metadata.image}
            alt={metadata.title || 'Preview'}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div
          className="result-card__image-placeholder"
          style={{ display: metadata.image ? 'none' : 'flex' }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
          No preview image available
        </div>
      </div>

      <div className="result-card__body">
        <span className="result-card__meta-tag">Preview</span>

        {hasMetadata ? (
          <>
            {metadata.title && (
              <h2 className="result-card__title">{metadata.title}</h2>
            )}
            {metadata.description && (
              <p className="result-card__description">{metadata.description}</p>
            )}
          </>
        ) : (
          <p className="result-card__description" style={{ color: 'var(--text-muted)' }}>
            No Open Graph metadata found for this page.
          </p>
        )}
        <div className="result-card__url-section">
          <span className="result-card__short-url">{shortUrl}</span>
          <button
            className={`result-card__copy-btn ${copied ? 'result-card__copy-btn--copied' : ''}`}
            onClick={handleCopy}
          >
            {copied ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>

        <div className="result-card__original">
          Original: <a href={originalUrl} target="_blank" rel="noopener noreferrer">{originalUrl}</a>
        </div>
      </div>
    </div>
  );
}
