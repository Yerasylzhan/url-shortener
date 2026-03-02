import { useState, useEffect } from 'react';
import ShortenForm from './components/ShortenForm';
import LinkCard from './components/LinkCard';
import { shortenUrl, fetchRecentLinks } from './services/api';

export default function App() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    fetchRecentLinks()
      .then(setLinks)
      .catch(() => {});
  }, []);

  const handleSubmit = async (url) => {
    setLoading(true);
    setServerError('');
    try {
      const data = await shortenUrl(url);
      // Добавляем новую ссылку в начало, убираем дубликат если есть
      setLinks((prev) => [data, ...prev.filter((l) => l.id !== data.id)]);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header__logo">⚡ shortener</div>
        <h1 className="header__title">URL Shortener & Preview</h1>
        <p className="header__subtitle">
          Вставьте длинную ссылку — получите короткую с предпросмотром
        </p>
      </header>

      <ShortenForm onSubmit={handleSubmit} loading={loading} />

      {serverError && <p className="error-msg">{serverError}</p>}

      {links.length > 0 && (
        <section>
          <h2 className="section-title">Сокращённые ссылки</h2>
          {links.map((link) => (
            <LinkCard key={link.id} link={link} />
          ))}
        </section>
      )}
    </div>
  );
}
