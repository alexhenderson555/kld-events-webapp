"use client";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Calendar, Map as MapIcon, Loader2, AlertCircle, Send } from "lucide-react";

import CalendarComponent from "../components/CalendarComponent";
import ChannelFeedComponent from "../components/ChannelFeedComponent";

const MapComponent = dynamic(() => import("../components/MapComponent"), {
  ssr: false,
  loading: () => (
    <div style={{ display: "flex", height: "100%", alignItems: "center", justifyContent: "center", background: "#0b111b" }}>
      <Loader2 className="h-8 w-8 animate-spin" style={{ color: "#4aa3ff" }} />
    </div>
  ),
});

export default function App() {
  const [activeTab, setActiveTab] = useState("map");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.Telegram && window.Telegram.WebApp) {
      window.Telegram.WebApp.ready();
      window.Telegram.WebApp.expand();
    }

    const fetchEvents = async () => {
      try {
        const res = await fetch("/api/events");
        if (!res.ok) throw new Error("Failed to fetch events");
        const data = await res.json();
        setEvents(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <h1>Нишевый Калининград</h1>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 11,
              color: "#4aa3ff",
              background: "rgba(74, 163, 255, 0.14)",
              padding: "3px 8px",
              borderRadius: 999,
            }}
          >
            @niche_kld
          </span>
        </div>
        <a
          href="https://t.me/niche_kld"
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: "#7bc0ff",
            textDecoration: "none",
          }}
        >
          Telegram ↗
        </a>
      </header>

      <main className="app-main">
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 10, color: "#7c8ca6" }}>
            <Loader2 className="h-7 w-7 animate-spin" style={{ color: "#4aa3ff" }} />
            <p style={{ fontSize: 13 }}>Загружаем события Калининграда…</p>
          </div>
        ) : error ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 10, color: "#f87171" }}>
            <AlertCircle className="h-9 w-9" />
            <p style={{ fontSize: 13 }}>Ошибка загрузки: {error}</p>
          </div>
        ) : (
          <>
            <div style={{ display: activeTab === "map" ? "block" : "none", height: "100%" }}>
              <MapComponent events={events} />
            </div>
            <div style={{ display: activeTab === "calendar" ? "block" : "none", height: "100%" }}>
              <CalendarComponent events={events} />
            </div>
            <div style={{ display: activeTab === "channel" ? "block" : "none", height: "100%" }}>
              <ChannelFeedComponent events={events} />
            </div>
          </>
        )}
      </main>

      <nav className="bottom-nav">
        <button className={`nav-btn ${activeTab === "map" ? "active" : ""}`} onClick={() => setActiveTab("map")}>
          <MapIcon size={20} />
          <span>Карта</span>
        </button>
        <button className={`nav-btn ${activeTab === "calendar" ? "active" : ""}`} onClick={() => setActiveTab("calendar")}>
          <Calendar size={20} />
          <span>Календарь</span>
        </button>
        <button className={`nav-btn ${activeTab === "channel" ? "active" : ""}`} onClick={() => setActiveTab("channel")}>
          <Send size={20} />
          <span>Канал</span>
        </button>
      </nav>
    </div>
  );
}
