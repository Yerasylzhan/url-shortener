import { useState } from 'react';

export default function LinkCard({ link }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link.shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = link.shortUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const date = new Date(link.createdAt).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="link-card">
      <div className="link-card__image-wrap">
        {link.image ? (
          <img src={link.image} alt={link.title || 'Preview'} loading="lazy" />
        ) : (
          <span className="link-card__image-placeholder">Нет изображения</span>
        )}
      </div>

      <div className="link-card__body">
        {link.title && <h3 className="link-card__title">{link.title}</h3>}
        {link.description && (
          <p className="link-card__desc">{link.description}</p>
        )}

        <div className="link-card__urls">
          <div className="link-card__short-row">
            <span className="link-card__short-url">{link.shortUrl}</span>
            <button
              className={`link-card__copy-btn ${copied ? 'link-card__copy-btn--copied' : ''}`}
              onClick={handleCopy}
            >
              {copied ? '✓ Скопировано' : 'Копировать'}
            </button>
          </div>
          <span className="link-card__original">↳ {link.originalUrl}</span>
        </div>

        <div className="link-card__meta">
          <span>🔗 {link.clicks ?? 0} переходов</span>
          <span>📅 {date}</span>
        </div>
      </div>
    </div>
  );
}
