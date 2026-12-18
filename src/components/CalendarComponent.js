"use client";
import { useMemo, useState } from "react";
import { format, parseISO, isValid } from "date-fns";
import { ru } from "date-fns/locale";

export default function CalendarComponent({ events }) {
  const [query, setQuery] = useState("");
  const [onlyFree, setOnlyFree] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((ev) => {
      if (onlyFree) {
        const txt = `${ev.price || ""} ${ev.title || ""}`.toLowerCase();
        if (!txt.includes("бесплат") && !txt.includes("свободн")) return false;
      }
      if (!q) return true;
      return `${ev.title || ""} ${ev.place || ""} ${ev.price || ""}`.toLowerCase().includes(q);
    });
  }, [events, query, onlyFree]);

  const groupedEvents = useMemo(() => {
    const groups = {};
    filtered.forEach((ev) => {
      const dateKey = ev.date || "Уточняется";
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(ev);
    });
    return Object.keys(groups)
      .sort((a, b) => (a === "Уточняется" ? 1 : b === "Уточняется" ? -1 : a.localeCompare(b)))
      .map((key) => ({ date: key, events: groups[key] }));
  }, [filtered]);

  const formatDate = (dateStr) => {
    try {
      if (dateStr.match(/^\d{4}-\d{2}-\d{2}$/)) {
        const d = parseISO(dateStr);
        if (isValid(d)) return format(d, "d MMMM, EEEE", { locale: ru });
      }
      return dateStr;
    } catch {
      return dateStr;
    }
  };

  if (events.length === 0) {
    return <div className="nk-empty-state">Нет предстоящих событий</div>;
  }

  return (
    <div className="nk-scroll-view">
      <div className="nk-container">
        <div className="nk-filter-bar">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск событий, мест, концертов…"
            className="nk-search-input"
          />
          <button
            type="button"
            onClick={() => setOnlyFree((v) => !v)}
            className={`nk-filter-chip${onlyFree ? " active" : ""}`}
          >
            Бесплатно
          </button>
          <span className="nk-count-badge">
            {filtered.length} из {events.length}
          </span>
        </div>

        {groupedEvents.length === 0 && (
          <div className="nk-empty-state">По фильтру ничего не найдено</div>
        )}

        {groupedEvents.map((group, idx) => (
          <section key={idx} className="nk-date-group">
            <h2 className="nk-date-heading">{formatDate(group.date)}</h2>
            {group.events.map((ev) => (
              <div key={ev.id} className="nk-event-card">
                <div className="nk-event-top">
                  <h3 className="nk-event-title">{ev.title}</h3>
                  {ev.time && <span className="nk-event-time">{ev.time}</span>}
                </div>
                <div className="nk-event-meta">
                  <span className="nk-event-place">
                    {ev.place}
                    {ev.price ? ` · ${ev.price}` : ""}
                  </span>
                  <a
                    href={ev.url || "https://t.me/niche_kld"}
                    target="_blank"
                    rel="noreferrer"
                    className="nk-link"
                  >
                    В канал →
                  </a>
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
