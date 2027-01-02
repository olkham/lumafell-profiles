# Lumafell looks

Presets and color profiles for [Lumafell](https://github.com/olkham/lumafell), a raw photo editor for Android, shared by the people who use it.

[**Preview the color profiles**](https://olkham.github.io/lumafell-profiles/) on a sample photo or your own. Your photo stays on your device. Compare with the original, adjust the amount and download the `.cube` file.

**To use them**, open a photo in Lumafell and tap Presets, then Community. Color profiles are under Color > Profile > Community.
Tap one to try it on your photo, and + to keep it. A change here reaches the app within about 15 minutes.

## What is here

Every folder is a category in the app: `B&W`, `Cool`, `Warm`, `Cinematic`, `Film`, `Portrait`, `Nature`, `Fuji` and so on. A new folder makes a new category.

| File | What it is |
| --- | --- |
| `.lumafell` | A preset made in the app |
| `.xmp`, `.lrtemplate` | A preset of another raw editor. It looks similar in Lumafell, not identical |
| `.cube` | A color profile: a 3D table for sRGB colors, 2 to 129 steps. 33 steps are enough |

The name of the file is the name in the app. `_` is shown as a space. Files in the top folder, and files of other kinds, are not shown.

## Add your own

1. In Lumafell, edit a photo and tap Presets > + Create. Choose what belongs in the preset. Exposure and white balance are often better left out, as they depend on the photo.
2. Tap the button beside the preset and choose Save to file.
3. Here on GitHub, open the folder that fits, choose Add file > Upload files, and send the change as a pull request.

Please only add looks that are yours to give away, at most 10 MB for each file, with a name of your own rather than a brand or the name of someone else's product.

## For developers and coding agents

You can also write looks by hand or with a program. [FORMAT.md](FORMAT.md) explains every setting in a `.lumafell` file, layers and color profiles, with examples. [lumafell.schema.json](lumafell.schema.json) is the same as a JSON Schema, to check files with.

## License

Everything here is under [CC0 1.0](LICENSE): anyone may use, change and share it, for any purpose, without asking. By adding a look you agree to that.

The folder `Fuji` has looks in the spirit of that color style. They are made from scratch, and not made or approved by Fujifilm.
