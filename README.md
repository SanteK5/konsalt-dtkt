# Сайт «Консалт Дт Кт»

Статичний односторінковий сайт: `index.html` + `styles.css` + `script.js`. Без збірки й фреймворків.

## Що заповнити перед запуском

1. **Контакти** — на початку `script.js`, об’єкт `CONFIG`: `phone`, `telegram`, `viber`, `whatsapp`, `address`, `hours`.
   Порожнє поле на сайті показується як «уточнюється»; заповнене — стає посиланням.
2. **Ціни** — в `index.html`, секція `#prices`: замініть `___` і приберіть рядки «уточнюється».
3. **Фото** — блоки з класом `photo` (Андрій + 3 колеги) і відгуки в `#reviews`.
4. **Адреса сайту** — у `<head>` замініть `https://example.com/` (canonical, og:url, og:image, JSON-LD).
5. **ЄДРПОУ** — у футері.

## Заявки в Telegram

Форма шле `POST` з JSON на `CONFIG.endpoint`:

```json
{ "name": "...", "phone": "...", "phoneNormalized": "+380...", "who": "ФОП 3 група",
  "via": "Telegram", "message": "...", "page": "...", "sentAt": "2026-..." }
```

Поки `endpoint` порожній — демо-режим (дані лише в консолі браузера).
Токен бота не можна вписувати в `script.js` — його видно всім. Потрібен посередник
(Cloudflare Worker або Google Apps Script), який приймає цей JSON і викликає `sendMessage` бота.

## GitHub Pages

Залийте файли в репозиторій → Settings → Pages → Branch: `main`, папка `/ (root)`.
