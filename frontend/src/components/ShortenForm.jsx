import { useState } from 'react';

export default function ShortenForm({ onSubmit, loading }) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const validate = (value) => {
    if (!value.trim()) return 'Введите URL';
    try {
      const parsed = new URL(value);
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        return 'URL должен начинаться с http:// или https://';
      }
    } catch {
      return 'Некорректный формат URL';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate(url);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    onSubmit(url.trim());
  };

  return (
    <>
      <form className="shorten-form" onSubmit={handleSubmit}>
        <input
          className={`shorten-form__input ${error ? 'shorten-form__input--error' : ''}`}
          type="text"
          placeholder="https://example.com/very-long-url..."
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            if (error) setError('');
          }}
        />
        <button className="shorten-form__btn" disabled={loading} type="submit">
          {loading ? (
            <>
              <span className="spinner" />
              Обработка…
            </>
          ) : (
            'Сократить'
          )}
        </button>
      </form>
      {error && <p className="error-msg">{error}</p>}
    </>
  );
}
