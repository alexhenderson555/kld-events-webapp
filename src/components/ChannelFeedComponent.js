"use client";

export default function ChannelFeedComponent({ events }) {
  if (!events || events.length === 0) {
    return (
      <div className="nk-empty-state">
        Посты канала @niche_kld загружаются…
      </div>
    );
  }

  return (
    <div className="nk-scroll-view">
      <div className="nk-container">
        <div className="nk-channel-banner">
          <div>
            <div className="nk-channel-title">@niche_kld · Живая лента</div>
            <div className="nk-channel-sub">
              Синхронизация с Telegram каждые 5 минут · {events.length} свежих постов
            </div>
          </div>
          <a
            href="https://t.me/niche_kld"
            target="_blank"
            rel="noreferrer"
            className="nk-primary-cta"
          >
            Открыть TG ↗
          </a>
        </div>

        {events.map((ev) => (
          <article key={ev.id} className="nk-post-card">
            {ev.photo && (
              <div className="nk-post-media">
                <img src={ev.photo} alt={ev.title} loading="lazy" />
              </div>
            )}
            <div className="nk-post-body">
              <div className="nk-post-meta">
                <span className="nk-post-id">POST #{ev.id}</span>
                <span className="nk-post-date">
                  {ev.date}
                  {ev.views ? ` · ${ev.views} просм.` : ""}
                </span>
              </div>
              <p className="nk-post-text">{ev.text || ev.title}</p>
              <div className="nk-post-footer">
                <span className="nk-event-place">{ev.place}</span>
                <a
                  href={ev.url || `https://t.me/niche_kld/${ev.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="nk-link"
                >
                  Читать в Telegram ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
