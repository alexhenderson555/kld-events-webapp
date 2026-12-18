# Нишевый Калининград · Карта и календарь

Три способа выбрать событие. Можно найти площадку на карте, открыть свободный день в календаре или прочитать свежие анонсы.

[Проект в портфолио](https://alexeyfeskov.cv/#work/niche-kaliningrad) · [Канал](https://t.me/niche_kld) · [Обработка анонсов](https://github.com/alexhenderson555/kld-events)

<img src="https://alexeyfeskov.cv/images/shots/niche-kaliningrad-05-desktop-map-popup.webp" width="394" alt="Карточка события на карте Калининграда"> <img src="https://alexeyfeskov.cv/images/shots/niche-kaliningrad-02-desktop-calendar.webp" width="394" alt="Календарь с событиями">

## Как устроен клиент

[Маршрут Next.js](src/app/api/events/route.js) читает публичную ленту и сопоставляет площадки с координатами. [Главная страница](src/app/page.js) объединяет [карту](src/components/MapComponent.js), [календарь](src/components/CalendarComponent.js) и [ленту](src/components/ChannelFeedComponent.js).

## Локальный запуск

```sh
npm ci
npm run dev
```

Откройте http://localhost:3000. Для загрузки событий нужен доступ к источнику данных. Сборку можно проверить командой `npm run build`.
