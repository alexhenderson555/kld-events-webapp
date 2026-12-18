"use client";
import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const pinIcon = L.divIcon({
  className: "",
  html: '<div class="nk-map-pin"></div>',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -10],
});

export default function MapComponent({ events }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    if (!mapInstance.current && mapRef.current) {
      mapInstance.current = L.map(mapRef.current, { zoomControl: false }).setView([54.7104, 20.4522], 12);

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(mapInstance.current);
    }

    const map = mapInstance.current;
    if (!map) return;

    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) map.removeLayer(layer);
    });

    events.forEach((ev) => {
      if (ev.lat && ev.lon && ev.lat !== "none") {
        const popupContent = `
          <div style="font-family: -apple-system, sans-serif; min-width: 210px; max-width: 240px;">
            <div style="font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #4aa3ff; margin-bottom: 4px;">
              ${ev.date || "Уточняется"}${ev.time ? " · " + ev.time : ""}
            </div>
            <b style="font-size: 14px; display: block; margin-bottom: 6px; color: #edf2fb; line-height: 1.3;">${ev.title}</b>
            <div style="font-size: 12px; color: #94a3b8; line-height: 1.45;">
              ${ev.place ? `<div>${ev.place}</div>` : ""}
              ${ev.price ? `<div style="color: #cbd5e1; margin-top: 2px;">${ev.price}</div>` : ""}
            </div>
            <a href="tg://resolve?domain=niche_kld" target="_blank" style="display: block; margin-top: 10px; background: #4aa3ff; color: #07111d; font-weight: 700; text-align: center; padding: 7px 10px; border-radius: 8px; text-decoration: none; font-size: 12px;">Открыть в @niche_kld →</a>
          </div>
        `;

        L.marker([parseFloat(ev.lat), parseFloat(ev.lon)], { icon: pinIcon })
          .addTo(map)
          .bindPopup(popupContent);
      }
    });
  }, [events]);

  return <div ref={mapRef} style={{ width: "100%", height: "100%", zIndex: 1, background: "#0b111b" }} />;
}
