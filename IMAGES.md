# Картинки і відео сайту

Стиль один для всього: **чорне глянцеве скло на чистому чорному тлі (#000)**, м'яке студійне світло, тонкі світлі відблиски на ребрах, ледь фіолетовий промінь згори. Без людей, без паперу, без тексту на зображенні.

Усе кладемо в `images/`.

## Стан

| Файл | Розмір | Де на сайті | Стан |
|---|---|---|---|
| `hero.mp4` | 1280×720, 20 с, 1.7 МБ, H.264, без звуку | Hero, «Монети»: стос розлітається і складається назад (Safari) | ✅ цикл туди-назад; спокійні місця 0.8x, сам розліт (≈1 с) пришвидшено до 2.4x з плавним розгоном |
| `hero.webm` | 1280×720, 20 с, 1.2 МБ, VP9, без звуку | Те саме, легше (Chrome, Firefox, Edge) | ✅ |
| `hero-poster.webp` | 1280×720 | Перший кадр — рівний стос; при «зменшеному русі» і повільному інтернеті — замість відео | ✅ |
| `stamp.webp` | 1000×1000 | Печатка біля форми заявки | тимчасовий рендер, бажано замінити |
| `office.webp` | 1200×900 | Контакти, «Шукайте бізнес-центр IDM» | заглушка — потрібне **справжнє фото** будівлі |
| `og-image.jpg` | 1200×630 | Прев'ю посилання в месенджерах | ✅ заголовок + стос монет |
| `apple-touch-icon.png`, `../favicon.svg` | 180×180 / SVG | Іконки | ✅ знак «терези» |

Якщо колись заміните відео: у `styles.css` змінна `--media-x` — де по горизонталі стоїть об'єкт у кадрі (зараз 72% — центр стосу монет). Нове відео з об'єктом в іншому місці — підправте її, інакше маска країв і промені розійдуться з об'єктом. Без відео (якщо видалити `<video>`) у hero повертається CSS-заглушка — контур терезів.

---

## 1. hero-poster.webp — стартовий кадр (Nano Banana)

Кадр 16:9, 1920×1080. Об'єкт трохи праворуч від центру (≈ 62–66% ширини), ліворуч — порожній чорний простір під текст. Низ об'єкта — приблизно на 75–80% висоти кадру.

```
Wide cinematic 16:9 studio shot, 1920x1080. A minimal sculptural balance: two thin rectangular plates of glossy black glass resting on a slim horizontal beam, the beam balanced on a single thin black stand with a small round pivot. The plates are perfectly level. The object stands slightly right of center (about 64% of the frame width), its base at about 78% of the frame height, with a lot of empty pure black space on the left. Background is pure black (#000000), no gradient, no vignette, no visible floor texture, no horizon line. A single soft beam of light falls from directly above the object, very subtly violet-tinted (#9281f7), fading into black before it reaches the frame edges. Thin crisp white highlights trace the edges of the glass plates and the beam; faint reflections on the glass. Very slight soft reflection directly under the stand. Calm, premium, minimal, photorealistic 3D render, sharp focus, no text, no logos, no people.
```

Перевірте перед тим, як надсилати: кути кадру мають бути **чисто чорними** — сайт розчиняє краї маскою, але сірий фон дасть видимий прямокутник.

## 2. hero.mp4 — відео з цього кадру (image-to-video)

Завантажте `hero-poster` як перший кадр (start frame) **і** як останній кадр (end frame), якщо генератор це вміє (Kling, Runway, Veo, Luma — режим «first & last frame»). Так цикл буде безшовним.

```
Using the provided image as both the first and the last frame. 7 seconds, 24 fps, seamless loop. The two glass plates on the balance slowly tip: the left side dips a little, then the beam sways gently back and forth with decreasing amplitude, like a precise scale settling, and comes to rest perfectly level by the 5th second, then holds completely still until the end so the last frame matches the first. Movement is slow, smooth and physically believable, small angles only (a few degrees). The camera is almost static, with at most a barely noticeable slow push-in that returns to the start position. The light beam from above stays soft and constant, maybe a very slight breathing of intensity. Background stays pure black (#000000) for the whole clip. No new objects, no particles, no text, no camera shake, no flicker, no cuts.
```

Якщо генератор не вміє «last frame»: зробіть 8 с, де об'єкт **завмирає рівно з 5-ї секунди** — я обріжу так, щоб кінець збігався з початком.

## 3. Стиснення відео (ціль — до 3 МБ)

**Простіше: скиньте мені сирий файл — стисну сам.** ffmpeg на комп'ютері вже встановлений.

Якщо хочете самі — ffmpeg, з папки сайту:

```powershell
# WebM (VP9) — основний, найлегший. Звуку немає (-an).
ffmpeg -i raw.mp4 -t 7 -vf "scale=1920:-2,fps=24" -c:v libvpx-vp9 -b:v 0 -crf 40 -row-mt 1 -pix_fmt yuv420p -an images/hero.webm

# MP4 (H.264) — для Safari / старих браузерів
ffmpeg -i raw.mp4 -t 7 -vf "scale=1920:-2,fps=24" -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart -an images/hero.mp4

# Постер = перший кадр, якщо окремого постера немає
ffmpeg -i images/hero.mp4 -frames:v 1 -c:v libwebp -quality 85 images/hero-poster.webp
```

Якщо файл більший за 3 МБ — збільшіть `-crf` на 2–4 (якість трохи падає, розмір помітно менший) або зменшіть до `scale=1600:-2`.


## 4. stamp.webp — печатка (Nano Banana)

Квадрат 1000×1000, печатка по центру з полями ~15%, основа — на ~75–80% висоти (там CSS малює фіолетове кільце «відбитка»).

```
A classic office rubber stamp with a rounded mushroom-shaped handle and a round base, made of glossy black glass and black lacquer, three-quarter view from slightly above, centered in the frame with generous empty space around it, base at about 78% of the frame height. Pure black background (#000000), no gradient, no floor, no shadow plane. Soft studio light from above with a faint violet tint, thin crisp white rim highlights along the silhouette and the edge of the base, subtle reflections. No text, no ink, no paper, no hands. Minimal, premium, photorealistic 3D render, square 1:1.
```

## 5. office.webp — фото БЦ IDM *(обов'язково, але не генерувати)*

Ваше справжнє фото будівлі, 1200×900 (4:3), WebP, до ~200 КБ. На сайті воно трохи знебарвлене (CSS), щоб не вибивалось зі стилю. Адреса поки `// TEMP`: `script.js` → `CONFIG.address` і JSON-LD в `index.html` (вулиця, номер, поверх).

## Правила для будь-якої нової картинки

- Тло — **чистий чорний #000**, без градієнта і віньєтки.
- Без людей, облич, рук, паперу.
- Без тексту на зображенні.
- Картинки — WebP, якість ~85, до 200 КБ; відео — до 3 МБ.
