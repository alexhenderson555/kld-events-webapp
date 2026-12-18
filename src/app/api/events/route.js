import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const VENUES = [
  { kw: ["собор", "канта", "орган"], place: "Кафедральный собор, остров Канта", lat: 54.7064, lon: 20.5119 },
  { kw: ["заря", "zarya"], place: "Кинотеатр «Заря», пр. Мира 41", lat: 54.7204, lon: 20.4914 },
  { kw: ["ворот", "закхайм"], place: "Арт-пространство «Ворота»", lat: 54.7124, lon: 20.5382 },
  { kw: ["верхн", "озер"], place: "Набережная Верхнего озера", lat: 54.7282, lon: 20.5256 },
  { kw: ["амалиенау", "кирх"], place: "Амалиенау, пр. Победы", lat: 54.7206, lon: 20.4682 },
  { kw: ["филармон"], place: "Калининградская филармония", lat: 54.6968, lon: 20.5067 },
  { kw: ["музей", "мирового океана"], place: "Музей Мирового океана", lat: 54.7069, lon: 20.4998 },
  { kw: ["понарт", "ponarth"], place: "Квартал Понарт", lat: 54.6828, lon: 20.4879 },
];

const FALLBACK_COORDS = [
  { place: "Центр Калининграда", lat: 54.7104, lon: 20.5108 },
  { place: "Проспект Мира", lat: 54.7195, lon: 20.4922 },
  { place: "Рыбная деревня", lat: 54.7051, lon: 20.5159 },
  { place: "Остров Канта", lat: 54.7069, lon: 20.5102 },
  { place: "Нижний пруд", lat: 54.7165, lon: 20.5186 },
];

function parsePostToEvent(post, idx) {
  const raw = String(post.text || "").trim();
  const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const title = (lines[0] || `Событие #${post.id}`).slice(0, 110);
  const lower = raw.toLowerCase();

  const venue = VENUES.find((v) => v.kw.some((k) => lower.includes(k)));
  const fb = FALLBACK_COORDS[idx % FALLBACK_COORDS.length];
  const jitterLat = ((idx % 3) - 1) * 0.0018;
  const jitterLon = (((idx + 1) % 3) - 1) * 0.0024;

  const timeMatch = raw.match(/\b([01]?\d|2[0-3]):([0-5]\d)\b/);
  const priceMatch = raw.match(/(\d[\d\s]{1,6}\s?(?:₽|руб\.?)|бесплатно|вход свободный)/i);
  const isoDate = post.date ? String(post.date).slice(0, 10) : "";

  return {
    id: String(post.id),
    title,
    text: raw,
    photo: post.photo || "",
    views: post.views || "",
    date: isoDate,
    time: timeMatch ? timeMatch[0] : "",
    place: venue ? venue.place : fb.place,
    price: priceMatch ? priceMatch[0].trim() : "",
    lat: String((venue ? venue.lat : fb.lat) + jitterLat),
    lon: String((venue ? venue.lon : fb.lon) + jitterLon),
    url: post.url || `https://t.me/niche_kld/${post.id}`,
  };
}

export async function GET() {
  try {
    const res = await fetch("https://alexeyfeskov.cv/live/niche_kld.json", {
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Upstream status ${res.status}`);
    const feed = await res.json();
    const posts = Array.isArray(feed.posts) ? feed.posts : [];
    const events = posts.map(parsePostToEvent);

    return NextResponse.json(events, {
      headers: { "Access-Control-Allow-Origin": "*" },
    });
  } catch (error) {
    console.error("Error fetching live @niche_kld feed:", error);
    return NextResponse.json({ error: "Failed to fetch live events" }, { status: 500 });
  }
}
