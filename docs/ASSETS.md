# Asset register

## Status (2026-11-28)
No image-generation capability was available in this environment, so **no images were generated**. All site photography is **openly licensed** and sourced from **Wikimedia Commons**, where each file's licence and author are machine-readable. Each photo was visually reviewed: no visible faces or identifiable people, no signage, logos or text. Photos are resized and converted to WebP in `public/images/`; `next/image` serves responsive AVIF/WebP at runtime. Attribution is published on **/credits** (linked in the footer) and defined in `src/content/media.ts`.

Sourcing notes:
- Unsplash and Openverse were tried first. Unsplash served a bot-check page and Openverse rate-limited (HTTP 429), so neither was used. StockSnap preview files exist, but the full-size originals are no longer available; the previews were too small for full-width use.
- Rejected candidates: city skylines with corporate signage (Singapore CBD), crowds (Rotterdam Centraal), and a meeting room with wall lettering.

## Files

| File (`public/images/`) | Source (Wikimedia Commons) | Creator | Licence | Changes | Used in |
|---|---|---|---|---|---|
| `hero-skyway-blue-hour.webp` (2560×1750) | [Office bridge (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Office_bridge_(Unsplash).jpg) | Sandro Katalina | CC0 1.0 † | Resized, WebP | Homepage hero; Certification readiness card/page; Contact header |
| `approach-studio-panorama.webp` (2560×878) | [Vandkunsten panorama, november 2009](https://commons.wikimedia.org/wiki/File:Vandkunsten_panorama,_november_2009_(4546400252).jpg) | seier+seier | **CC BY 2.0** | Cropped (left 7%, removes a poster with text), brightened, resized, WebP | Homepage approach band; Services header |
| `cta-atrium-gallery.webp` (2400×1800) | [Hyatt Regency Embarcadero Atrium, San Francisco](https://commons.wikimedia.org/wiki/File:Hyatt_Regency_Embarcadero_Atrium,_San_Francisco,_US.jpg) | Dale Cruse | **CC BY 2.0** | Resized, WebP | Closing CTA band; About header |
| `editorial-tower-atrium.webp` (1400×1867) | [85 Sky Tower atrium, Kaohsiung](https://commons.wikimedia.org/wiki/File:85_Sky_Tower_atrium_Kaohsiung_Taiwan_2025_12_09_114617.jpg) | The Nature Box | CC0 1.0 | Resized, WebP | Homepage context figure; Standards/hub headers; About figure |
| `pillar-meeting-room.webp` (1600×1384) | [Meeting Room, Oulu City Hall](https://commons.wikimedia.org/wiki/File:Meeting_Room_Oulu_City_Hall_20110319.JPG) | Estormiz | CC0 1.0 | Resized, WebP | Advisory card/page; Services delivery figure |
| `pillar-lecture-hall.webp` (1600×1205) | [Empty Lecture Room Interior](https://commons.wikimedia.org/wiki/File:Empty_Lecture_Room_Interior.jpg) | Paul The Writer | CC0 1.0 | Resized, WebP | Training card/page |
| `pillar-arcade-corridor.webp` (1600×1067) | [Office Corridor of St Andrew's Basilica](https://commons.wikimedia.org/wiki/File:Office_Corridor_of_St_Andrew%E2%80%99s_Basilica.jpg) | 9kb | CC0 1.0 | Resized, WebP | Audits card/page; Insights headers |

† Published on Unsplash on 2017-01-20 and archived on 2017-04-29, i.e. under Unsplash's former CC0 terms (CC0 applied until June 2017). The Commons file is still in "Images from Unsplash (review needed)". Low risk, but replace it if a reviewed or commissioned hero image becomes available.

**CC BY 2.0 obligations** (two files): credit the creator, link the licence, and indicate changes. All three are shown on /credits. Keep the footer link to /credits.

## Contrast method
Text over photographs was verified in the browser, not estimated. The test hides text, screenshots each page at 1440×900 and 390×844, and compares each text node's glyph area against the 98th-percentile-lightest pixel behind it, using the text's actual colour. Every hero, page header, approach band and CTA band passes WCAG AA: 4.5:1 for small text, 3:1 for large text.

## Replacing a photo
1. Add the file to `public/images/` (WebP/AVIF, ≥ 2400px wide for full-bleed slots).
2. Add it to `PHOTOS` in `src/content/media.ts` with its source, creator, licence and changes, and point the slot in `MEDIA` at it.
3. /credits updates automatically. Re-run the contrast suite, because scrims are tuned to the current photos.
