# The .lumafell format

How to read, write and extend the looks in this collection, for developers and coding agents.

- **Presets** are `.lumafell` files: JSON with numbered settings. This page explains them.
- **Color profiles** are `.cube` files, see [Color profiles](#color-profiles).
- [`lumafell.schema.json`](lumafell.schema.json) is the same definition for programs: a JSON Schema with the name, meaning, limits and default of every setting. If you have both, check a preset against it.

Only format version 1 exists.

## A preset

```json
{
 "lumafell": 1,
 "presets": [
  {
   "name": "Evening walk",
   "settings": {
    "1": 12,
    "2": -24,
    "48": 215, "49": 20,
    "54": 40, "55": 24,
    "39": -10,
    "15": 12
   },
   "layers": []
  }
 ]
}
```

More contrast (1), softer highlights (2), blue shadows (48, 49), warm highlights (54, 55), blue turned a little toward aqua (39) and some grain (15).

| Key | Meaning |
| --- | --- |
| `lumafell` | Always `1` |
| `presets` | One preset for a file in this collection: the Community page only uses the first. A file that someone imports can hold more |
| `name` | 1 to 60 characters. The Community page shows the name of the file instead, so use the same |
| `settings` | The number of a setting, as text, and its value |
| `layers` | Changes to a part of the photo, see [Layers](#layers). `[]` for none, but the key has to be there |
| `profiles` | Only for a preset with its own color profile, see [Color profiles](#color-profiles) |

How the app reads it:

- **Only list what the preset changes.** A setting that is left out, or has its default value, leaves the photo as it is. So a preset can't set something back to its default.
- Values are the positions of the sliders in the app, not steps to add to what the photo has.
- Values outside the limits are moved to the nearest limit. Numbers that are not listed below are ignored.
- A key in `settings` that is not a whole number, or a missing `settings` or `layers`, makes the whole file unreadable.
- People can apply a preset at 0 to 150 percent. Most values scale with that. Curves, point colors, black and white and the noise method do not. In current versions of the app the **hue** of color grading scales too, so judge a look at 100 percent.

## Settings

The range is -100 to 100 and the default 0, unless the table says something else.

### Light

| No. | Setting | Range | Meaning |
| --- | --- | --- | --- |
| 0 | Exposure | -5 to 5 | In stops: 1 is twice as much light |
| 1 | Contrast | | |
| 2 | Highlights | | Below 0 brings back bright skies |
| 3 | Shadows | | Above 0 opens dark parts |
| 4 | Whites | | The brightest tones |
| 5 | Blacks | | The darkest tones. Above 0 gives a faded, matte black |

### White balance

| No. | Setting | Range | Default | Meaning |
| --- | --- | --- | --- | --- |
| 6 | Temperature | 2000 to 25000 | 0 | Kelvin, higher is warmer. 0 is as shot |
| 7 | Tint | -150 to 150 | 999 | Green to magenta. 999 is as shot |

These two replace the white balance of the photo with a fixed one, which only fits photos taken in the same light. Leave them out, and make a look warmer or cooler with color grading.

### Color

| No. | Setting | Range | Meaning |
| --- | --- | --- | --- |
| 8 | Vibrance | | Strength of weak colors, gentle with skin |
| 9 | Saturation | | Strength of all colors |
| 10 | Black and white | 0 or 1 | 1 for black and white. Mixer brightness then works like a color filter, and grading still tints |

### Effects

| No. | Setting | Range | Default | Meaning |
| --- | --- | --- | --- | --- |
| 11 | Texture | | 0 | Fine detail. Below 0 smooths skin |
| 12 | Clarity | | 0 | Local contrast. Below 0 looks soft |
| 13 | Dehaze | | 0 | Below 0 adds haze |
| 14 | Vignette | | 0 | Below 0 darkens the corners |
| 15 | Grain | 0 to 100 | 0 | |
| 287 | Glow | 0 to 100 | 0 | Light that spills from bright parts |
| 288 | Glow size | 0 to 100 | 40 | How far it spills |

### Mixer

Eight colors with three numbers each: hue, saturation, brightness.

| | Red | Orange | Yellow | Green | Aqua | Blue | Purple | Magenta |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hue | 24 | 27 | 30 | 33 | 36 | 39 | 42 | 45 |
| Saturation | 25 | 28 | 31 | 34 | 37 | 40 | 43 | 46 |
| Brightness | 26 | 29 | 32 | 35 | 38 | 41 | 44 | 47 |

Hue above 0 turns a color toward the next one in this row, below 0 toward the one before. After magenta comes red. Green at 30 gets more aqua, green at -30 more yellow. Skin is mostly orange, with some red.

### Color grading

Tints by brightness.

| | Shadows | Midtones | Highlights | All |
| --- | --- | --- | --- | --- |
| Hue, 0 to 360 | 48 | 51 | 54 | 57 |
| Strength, 0 to 100 | 49 | 52 | 55 | 58 |
| Brightness | 50 | 53 | 56 | 59 |

Hue is in degrees: 0 red, 30 orange, 60 yellow, 120 green, 180 cyan, 240 blue, 300 magenta. It does nothing without a strength. 10 to 40 is a usual strength.

| No. | Setting | Range | Default | Meaning |
| --- | --- | --- | --- | --- |
| 22 | Blending | 0 to 100 | 50 | How softly shadows, midtones and highlights overlap |
| 23 | Balance | | 0 | Above 0 counts more of the photo as highlights |

### Curves

Four curves with 25 numbers each. The first number is how many points there are, 2 to 12. The points follow as x, y, x, y, from left to right.

| Curve | Number of points | First point (x, y) | Last possible point |
| --- | --- | --- | --- |
| All colors | 71 | 72, 73 | 94, 95 |
| Red | 96 | 97, 98 | 119, 120 |
| Green | 121 | 122, 123 | 144, 145 |
| Blue | 146 | 147, 148 | 169, 170 |

x is the brightness that goes in and y what comes out, 0 (black) to 1 (white), as shown on the screen. The line through the points is smooth. Left of the first and right of the last point it is flat, so start at x = 0 and end at x = 1. A faded curve:

```json
"71": 4, "72": 0, "73": 0.07, "74": 0.25, "75": 0.25, "76": 0.75, "77": 0.77, "78": 1, "79": 0.96
```

The region curve comes on top and needs no points:

| No. | Setting | Range | Default |
| --- | --- | --- | --- |
| 280, 281, 282, 283 | Shadows, darks, lights, highlights | | 0 |
| 284, 285, 286 | Limits between those four, in percent of brightness | 5 to 97, each at least 5 above the one before | 25, 50, 75 |

### Point colors

Change one picked color and what is close to it. Up to 8, with 8 numbers each. The first starts at 216, the next at 224, 232, 240, 248, 256, 264 and 272.

| Place | Meaning | Range |
| --- | --- | --- |
| 0, 1, 2 | Red, green and blue of the picked color as shown on the screen (sRGB) | 0 to 1 |
| 3 | Hue | |
| 4 | Saturation | |
| 5 | Brightness | |
| 6 | How much around it changes too. The app starts with 50 | 0 to 100 |
| 7 | 1: in use | 0 or 1 |

A preset with point colors replaces all those of the photo.

### Color profile

| No. | Setting | Range | Default | Meaning |
| --- | --- | --- | --- | --- |
| 198 | Profile | | 0 | A number from the list below, or from 1000 on a profile [in the file](#a-profile-inside-a-preset) |
| 199 | Amount | 0 to 150 | 100 | Percent |

0 Standard, 1 Vivid, 2 Landscape, 3 Portrait, 4 Neutral, 5 Flat, 6 Soft film, 7 Rich film, 8 Cinema, 9 Black and white, 10 Strong B&W, 11 Red filter B&W, 12 Sepia.

### Detail and lens

These depend on the camera, the lens and the ISO of one photo. Leave them out of a shared look, unless they are the point of it.

| No. | Setting | Range | Default |
| --- | --- | --- | --- |
| 16 | Sharpening | 0 to 150 | 40 |
| 17 | Sharpening radius in pixels | 0.5 to 3 | 1 |
| 18 | Sharpen edges only | 0 to 100 | 0 |
| 19 | Noise reduction | 0 to 100 | 0 |
| 20 | Color noise reduction | 0 to 100 | 25 |
| 21 | Noise method: 0 fast, 1 detailed, 2 AI (slow, needs a model on the device) | 0, 1, 2 | 0 |
| 171 | Lens distortion correction, percent | 0 to 200 | 100 |
| 172 | Lens vignetting correction, percent | 0 to 200 | 100 |
| 173 | Lens color fringe correction | 0 or 1 | 1 |
| 174 | Manual distortion | | 0 |
| 289, 290 | Remove purple, green fringes | 0 to 100 | 0 |

All other numbers, such as those for crop and perspective, belong to one photo and are ignored in a preset.

### Order

What comes first changes what comes after: detail, white balance, glow, dehaze, light and clarity, vignette, contrast with whites and blacks, curves, color profile, mixer with vibrance, saturation and black and white, color grading, point colors, color changes of layers, grain.

## Layers

A layer changes only a part of the photo. The app finds that part again in every photo, so a preset can darken the sky or brighten a face. Layers whose part is not in the photo are left out, as are all layers that need a mask model when it is not on the device. So a look should also make sense without them.

The easiest way to make one is in the app: add a layer, choose Presets > + Create, and save it to a file. To write one yourself, a layer is:

| Key | Meaning |
| --- | --- |
| `name` | Up to 60 characters |
| `data` | Opacity, adjustments and masks: a list of 32-bit floats, little endian, in Base64 |
| `look` | Curves, mixer, grading and detail of the layer: 206 such floats. Leave it out if there are none |

At most 16 layers with 1 to 12 masks each. Curves, mixer, grading and point colors work in the first 8 layers that have them.

### data

17 numbers, then the masks.

| Place | Meaning |
| --- | --- |
| 0 | How many numbers this whole list has |
| 1 | Id: 1, 2, 3 and so on, different for every layer |
| 2 | 1: visible |
| 3 | Opacity, 0 to 1 |
| 4 | 1: everything except the masks |
| 5 | Exposure, -4 to 4 |
| 6 to 15 | Contrast, highlights, shadows, temperature, tint, saturation, clarity, dehaze, whites, blacks, each -100 to 100. Here temperature is a step to cooler or warmer, not kelvin |
| 16 | Lens blur, 0 to 100 |

Each mask has 18 numbers, and 2 more if the app has to find it (type 8 and 9):

| Place | Meaning |
| --- | --- |
| 0 | How many numbers this mask has: 18, or 20 for type 8 and 9 |
| 1 | Type, see below |
| 2 | How it joins the masks before it: 0 add, 1 subtract, 2 intersect, 3 exclude. If the first mask subtracts or intersects, it does so from the whole photo |
| 3 | 1: inverted |
| 4 | Soft edge, 0 to 1 |
| 5 to 10 | Shape, six numbers, see below |
| 11, 12 | From and to, 0 to 1, for brightness and depth |
| 13 to 15 | Color, for type 5 |
| 16 | Tolerance, 0 to 1, for type 5 |
| 17 | 0 |
| 18, 19 | 0, 0: nothing found yet |

| Mask | Type | Shape |
| --- | --- | --- |
| Whole photo | 0 | all 0 |
| Linear | 2 | From x, y (full effect) to x, y (no effect) |
| Radial | 3 | Middle x, y, radius across, radius down, angle in radians |
| Brightness | 4 | all 0. From 0.6 to 1 is the bright parts |
| Color | 5 | all 0. The color is the raw color of one camera, so make this one in the app |
| Subject | 8 | third number 0 |
| Sky | 9 | third number 0 |
| Scene | 8 | third number 1, fourth number the parts |
| People | 8 | third number 2, fourth number the parts |
| Depth | 8 | third number 100. From and to choose the distance, 0 near to 1 far |

- Positions are parts of the long side of the photo, from the top left corner before it is turned.
- For subject, sky, scene and people the first two numbers of the shape are a soft edge (0 to 1) and how far to move the edge (-1 to 1). The last two are 0.
- Parts of a scene, added up: 1 sky, 2 trees and plants, 4 grass, 8 water, 16 mountains and rocks, 32 buildings, 64 roads and paths, 128 bare ground, 256 people, 512 vehicles, 1024 animals, 2048 walls and ceiling, 4096 floor, 8192 fences.
- Parts of people, added up: 1 face, 2 hair, 4 body skin, 8 clothes, 16 other things worn.
- For a soft background, use an inverted depth mask with from 0.45, to 0.55 and lens blur. The app moves the range to where the camera focused.
- Layers with painted masks, tapped objects or the mask of another layer only fit one photo. The app leaves them out.

### look

| Place | Meaning | In `settings` at |
| --- | --- | --- |
| 0 to 3 | Sharpening, noise reduction, color noise reduction, texture, -100 to 100: added to those of the photo | |
| 4 to 103 | Curves | 71 to 170 |
| 104 to 127 | Mixer | 24 to 47 |
| 128 to 139 | Color grading | 48 to 59 |
| 140 | Grading blending, 50 if unchanged | 22 |
| 141 | Grading balance | 23 |
| 142 to 205 | Point colors | 216 to 279 |

### Example

This Python program writes a preset that darkens the sky and makes it bluer:

```python
import base64, json, struct

def pack(v):
    return base64.b64encode(struct.pack(f"<{len(v)}f", *v)).decode()

def unpack(text):
    data = base64.b64decode(text)
    return list(struct.unpack(f"<{len(data) // 4}f", data))

def mask(kind, join=0, invert=0, soft=0.5, shape=(0, 0, 0, 0, 0, 0), low=0, high=1):
    found = [0, 0] if kind >= 8 else []
    return [18 + len(found), kind, join, invert, soft, *shape, low, high, 0, 0, 0, 0.3, 0, *found]

ADJUST = ["exposure", "contrast", "highlights", "shadows", "temperature", "tint",
          "saturation", "clarity", "dehaze", "whites", "blacks", "blur"]

def layer(name, number, masks, look=None, opacity=1, **adjust):
    unknown = set(adjust) - set(ADJUST)
    if unknown:
        raise ValueError(unknown)
    rest = [number, 1, opacity, 0, *(adjust.get(a, 0) for a in ADJUST), *(x for m in masks for x in m)]
    made = {"name": name, "data": pack([len(rest) + 1, *rest])}
    return made | ({"look": pack(look)} if look else {})

SKY = mask(9)
PLANTS = mask(8, shape=(0, 0, 1, 2 + 4, 0, 0))   # scene: trees and plants, grass
SKIN = mask(8, shape=(0, 0, 2, 1 + 4, 0, 0))     # people: face, body skin

preset = {"name": "Deep sky", "settings": {"12": 8},
          "layers": [layer("Sky", 1, [SKY], exposure=-0.4, highlights=-30, temperature=-12, saturation=15)]}
with open("Deep sky.lumafell", "w", encoding="utf-8") as f:
    json.dump({"lumafell": 1, "presets": [preset]}, f, indent=1, ensure_ascii=False)
```

## Color profiles

A profile maps every color to another one. In this collection it is a `.cube` file:

```
TITLE "My profile"
LUT_3D_SIZE 33
0.00000 0.00000 0.00000
...
```

- A 3D table of 2 to 129 steps. The app keeps 33 steps, so more only makes the file larger. 1D tables are not supported.
- One line for each color: red, green, blue, 0 to 1. Red changes fastest, then green, then blue. All lines have to be there, 35,937 for 33 steps.
- Colors go in and come out as sRGB, as the screen shows them, after light and curves and before the mixer. Tables made for log footage don't fit.
- `DOMAIN_MIN` and `DOMAIN_MAX` may only be 0 0 0 and 1 1 1. Lines that start with `#` or other words are skipped.
- Keep black, white and gray neutral unless the tint is the look, and keep changes smooth, or skies show bands.

### A profile inside a preset

To use a profile of your own in a preset, put it into the same file, and its id into setting 198:

```python
import base64, struct, zlib

def profile(name, size, colors):
    """colors: size*size*size rows of red, green, blue from 0 to 1, red fastest. size: 2 to 33."""
    flat = [round(min(1, max(0, v)) * 65535) for row in colors for v in row]
    text = base64.b64encode(struct.pack(f"<{len(flat)}H", *flat)).decode()
    return {"name": name, "size": size, "colors": text}, 1000 + zlib.crc32(text.encode()) % 15_000_000
```

The first result goes into the list `profiles` beside `presets`, the second is the id. The id comes from the colors, so a wrong one counts as no profile.

## Before you send it

1. One preset in each file, in the folder of its category, such as `Warm/Golden hour.lumafell`. Files in the top folder are not shown in the app. A new folder is a new category.
2. The file is valid, at most 10 MB, and has the same name as the preset in it:

   ```
   pip install check-jsonschema
   check-jsonschema --schemafile lumafell.schema.json "Warm/Golden hour.lumafell"
   ```

   The schema does not look inside `data`, `look` and `colors`.
3. Leave out exposure, white balance, detail and lens settings, unless the look needs them.
4. Try it in Lumafell on a bright, a dark and a portrait photo: Presets > Import, or Color > Profile for a `.cube`. If you can't, as a coding agent, say so in the pull request.
5. The look is your own, has its own name and no brand in it, and you agree to [CC0 1.0](LICENSE).

Send it as a pull request, see [README.md](README.md#add-your-own). Please don't add settings of your own to the format: the app ignores them.
