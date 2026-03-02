import { useState } from 'react';

export default function UrlForm({ onSubmit, isLoading }) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const validateUrl = (value) => {
    if (!value.trim()) {
      return 'Please enter a URL';
    }

    try {
      const parsed = new URL(value);
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        return 'URL must start with http:// or https://';
      }
    } catch {
      return 'Please enter a valid URL (e.g. https://example.com)';
    }

    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationError = validateUrl(url);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    onSubmit(url.trim());
  };

  const handleChange = (e) => {
    setUrl(e.target.value);
    if (error) setError('');
  };

  return (
    <form className="url-form" onSubmit={handleSubmit}>
      <div className="url-form__input-wrapper">
        <input
          type="text"
          className={`url-form__input ${error ? 'url-form__input--error' : ''}`}
          placeholder="https://example.com/very-long-url-to-shorten"
          value={url}
          onChange={handleChange}
          disabled={isLoading}
          autoFocus
        />
        {error && <div className="url-form__error">{error}</div>}
      </div>

      <button
        type="submit"
        className="url-form__btn"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <span className="spinner" />
            Processing…
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
            Shorten
          </>
        )}
      </button>
    </form>
  );
}
