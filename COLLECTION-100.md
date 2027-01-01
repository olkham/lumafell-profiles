# Lumafell — 100 original looks

50 native presets and 50 creative sRGB 3D LUTs. All looks are original and made for this collection; intended for contribution under the repository’s CC0 1.0 terms.

## Installation

Extract into the root of a checkout of olkham/lumafell-profiles. Category folders match the Community browser. This archive adds files only; it contains no replacements for the existing looks or format files.

Each name has two independent alternatives: a .lumafell preset (editable adjustments, with optional effects or adaptive masks) and a .cube profile (RGB transform only). They aim for related aesthetics, but are not pixel-identical. Try one at a time rather than stacking both. Start at lower amounts for strongly stylised looks.

The profiles are 33×33×33 sRGB-to-sRGB creative LUTs, not camera calibration profiles. Presets intentionally leave global exposure, white balance, noise reduction, sharpening and lens corrections unchanged. Six presets optionally target adaptive animal, sky, foliage or skin masks; their global adjustments work without the mask models.

## Catalogue

| Category | Look | Intended rendering | Optional adaptive layer |
| --- | --- | --- | --- |
| Wildlife | Feather Detail | Crisp microcontrast with restrained plumage colour and soft highlights | animal |
| Wildlife | Raptor Country | Earthy grass, clear amber eyes and slightly brooding shadows | — |
| Wildlife | Winter Plumage | Neutral whites, subdued warm foliage and cold, open shadows | — |
| Wildlife | Woodland Creature | Lifted detail in deep shade with subdued olive backgrounds | animal |
| Wildlife | Wetland Observer | Soft reed greens, cool water and subtle warm plumage separation | — |
| Wildlife | Coastal Wings | Clean seabird whites, luminous sea blues and crisp neutral detail | sky |
| Wildlife | Amber Eyes | Isolate warm coats, eyes and feathers against quiet cool backgrounds | — |
| Wildlife | Meadow Light | Airy spring colours, gentle contrast and vivid but natural subjects | — |
| Nature | Highland Mist | Low contrast heather, grey-blue atmosphere and open dark tones | — |
| Nature | Autumn Canopy | Deep copper leaves and golden accents with quiet evergreen tones | — |
| Nature | Rainwashed Forest | Cool emerald foliage, dark saturated bark and clean water | plants |
| Nature | Sea Glass | Pale turquoise, luminous surf and softer coastal contrast | — |
| Nature | Alpine Clarity | Defined mountain texture, clean snow and restrained cobalt skies | sky |
| Nature | Heather Moor | Muted greens contrasted with rosy heather and warm low sun | — |
| Nature | Desert Mineral | Mineral ochres, soft clay reds and desaturated blue skies | — |
| Portrait | True Complexion | Gentle skin transitions, balanced complexion and nearly neutral colour | skin |
| Portrait | Ivory Window | Airy natural-light skin, smooth shadows and delicate highlights | — |
| Portrait | Editorial Neutral | Defined blacks and restrained colours without excessive orange skin | — |
| Portrait | Rose Veil | Soft rose undertones and muted cool colours, without a harsh cast | — |
| Portrait | Sunlit Linen | Warm highlights, open skin tones and muted pastel backgrounds | — |
| Portrait | Sculpted Studio | Rich blacks, controlled skin saturation and dimensional studio contrast | — |
| B&W | Silver Birch | Luminous greens and foliage with clean whites and smooth midtones | — |
| B&W | Red Glass | Dramatic dark skies and brighter reds, inspired by a red contrast filter | — |
| B&W | Blue Emulsion | Blue-sensitive monochrome with dark warm subjects and a vintage tonal response | — |
| B&W | Newsprint Grit | Hard-edged monochrome contrast with coarse, gritty black and white | — |
| B&W | Platinum Wash | Soft paper-like toe, compressed highlights and a very faint warm tint | — |
| B&W | Moonlit Silver | Cool silver midtones with deep shadows and strong separation | — |
| Film | Cream Negative | Gentle print-like black lift, pastel colours and warm cream highlights | — |
| Film | Chrome Daylight | Saturated slide-like colours with strong but controlled contrast | — |
| Film | Faded Holiday | Faded holiday prints: soft blacks, orange sunlight and faded cyan-blue | — |
| Film | Indigo Print | Deep indigo shadows and balanced beige highlights, low chroma midtones | — |
| Film | Copper Negative | Red-copper warmth with subdued green and blue dyes | — |
| Film | Pale Reversal | Crisp light with pale pastels, airy highlights and gentle colour separation | — |
| Cinematic | Arctic Copper | Cool cyan shadows balanced by warm copper skin and highlights | — |
| Cinematic | Smoke and Gold | Muted smoky midtones with rich gold highlights and charcoal blacks | — |
| Cinematic | Nordic Dusk | Sparse saturation, steel-blue shadows and cool neutral highlights | — |
| Cinematic | Verdigris | Weathered green-aqua shadows with warm, low-saturation highlights | — |
| Cinematic | Crimson Horizon | Red-magenta shadow accents, peach highlights and restrained cyan | — |
| Street | Concrete Hours | Grey architecture, warm brick accents and neutral skin | — |
| Street | Rain on Glass | Cool rain-soaked asphalt, blue reflections and vivid warm signage | — |
| Street | Market Colours | Vibrant market details, natural skin and gentle bright tones | — |
| Street | Brick and Brass | Warm reds and golds, muted foliage and weathered contrast | — |
| Warm | Late September | Mellow warm highlights, subtle autumn reds and balanced greens | — |
| Warm | Peach Haze | Pastel peach highlights and open low-contrast shadows | — |
| Warm | Toasted Umber | Brownish shadow warmth, rich terracotta and earthy quiet colours | — |
| Cool | Frosted Azure | Pale cool cyan highlights, icy shadows and restrained warm hues | — |
| Cool | Storm Front | Dense blue-grey atmosphere, desaturated foliage and defined dark tones | — |
| Cool | Porcelain Blue | Soft, bright cool pastels with gently lifted greys | — |
| Night | City Afterglow | Controlled neon highlights, deep blues and glowing warm lights | — |
| Night | Starlit Indigo | Deep low-chroma night sky, gentle star colour and minimal tint in highlights | — |

## Validation

- Source format and JSON Schema: repository main at commit 2f1e753410dfb73f3fa30aba85a504e82cdd959d.
- 50/50 presets validated with Python jsonschema (Draft 2020-12). One preset per file, title and filename match, legal IDs and ranges, monotone ordered curves; all six adaptive mask payloads independently decoded and checked.
- 50/50 LUTs parsed as finite RGB values in [0,1], exactly 35,937 triplets each in red-fastest order (1,796,850 total). Neutral-axis luminance is monotone, black and white endpoints are neutral (with intentional tone shifts), and maximum adjacent grid per-channel change is 0.09851; every profile produced a distinct table.
- No collisions with repository paths, and every asset is under the 10 MB per-file limit.
- Generated mathematically using individually authored tone curves, hue-selective shifts, saturation and luminance weights, and luminance-dependent colour grading.
- Not visually reviewed inside Lumafell or on actual RAW photographs. Before merging, import and test on bright, dark, portrait and wildlife images. Some stylised results and adaptive masks may require refinement.
