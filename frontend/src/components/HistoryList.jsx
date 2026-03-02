export default function HistoryList({ items, onSelect }) {
  if (!items || items.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon">🔗</div>
        <p>No shortened links yet. Paste a URL above to get started.</p>
      </div>
    );
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="history">
      <div className="history__header">
        <h3 className="history__title">Recent Links</h3>
        <span className="history__count">{items.length} links</span>
      </div>

      <div className="history__list">
        {items.map((item) => (
          <div
            key={item.id}
            className="history__item"
            onClick={() => onSelect(item)}
          >
            <div className="history__item-info">
              <div className="history__item-title">
                {item.metadata?.title || item.originalUrl}
              </div>
              <div className="history__item-url">{item.shortUrl}</div>
            </div>

            <div className="history__item-stats">
              <span className="history__item-clicks">
                {item.clicks} {item.clicks === 1 ? 'click' : 'clicks'}
              </span>
              <span className="history__item-date">
                {formatDate(item.createdAt)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
