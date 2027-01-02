# Lumafell colour profile viewer

[Open the viewer](https://olkham.github.io/lumafell-profiles/) · [Browse the collection](https://github.com/olkham/lumafell-profiles/tree/main)

The viewer lives on the `gh-pages` branch. GitHub Pages serves its root as a static site. The site requires no build, credentials or external JavaScript. For local development, run `python3 -m http.server 8000` from this directory and visit `http://localhost:8000/`.

## Adding profiles

Add a file such as `Nature/Example.cube` to [the collection on main](https://github.com/olkham/lumafell-profiles/blob/main/FORMAT.md). Each page load reads the public repository tree and discovers profiles in category folders. A new or updated profile appears after GitHub refreshes its cache. No viewer edit is needed.

The small `catalogue.json` fallback contains only paths and blob IDs. Visitors see a notice when GitHub's tree API is unavailable and this snapshot is used. Run `npm run snapshot` on this branch to refresh the fallback after a large catalogue change. Run `npm test` with Node 20 or newer. Both commands work without installing dependencies.

## Rendering and privacy

The gallery requests visible profiles from the raw files on main. The browser applies each 3D table to sRGB pixels using trilinear interpolation. At 100% it shows the published table, including any softening already built into that file. The slider mixes this with the original. Downloads preserve the source file. Preset adjustments and RAW development are separate from the colour preview.

Preview photos are processed on the visitor's device. The viewer sends neither the selected file nor its name to GitHub. It has no analytics, tracking or persistent photo storage.

## Credits

The viewer code and profile collection are available under [CC0](LICENSE). The Lumafell wordmark and app icon identify the app and are excluded from the code licence. The sample photographs in `assets/` retain their [Unsplash licence](https://unsplash.com/license).

- [Hillside by Andrzej Machnik](https://unsplash.com/photos/a-green-field-with-mountains-in-the-background-12PqQ9nM4iI)
- [Portrait by Amin Naderloei](https://unsplash.com/photos/young-woman-with-long-brown-hair-outdoors-FJj9JnT-scY)
- [Kingfisher by Siegfried Poepperl](https://unsplash.com/photos/a-blue-and-orange-bird-sitting-on-a-tree-branch-M64yyaj39GA)
- [Tokyo by Pema G. Lama](https://unsplash.com/photos/995jo39qpI0)
