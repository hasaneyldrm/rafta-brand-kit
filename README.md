# Rafta

A brand kit for a made-up app that finds used books in Istanbul bookshops. “Rafta” is Turkish for “on the shelf”.

[Brand kit](https://hasaneyldrm.github.io/rafta-brand-kit/kit.html) · [Landing page](https://hasaneyldrm.github.io/rafta-brand-kit/) · [App](https://hasaneyldrm.github.io/rafta-brand-kit/app/) · [Film](https://hasaneyldrm.github.io/rafta-brand-kit/img/film.mp4) · [Download the kit](https://github.com/hasaneyldrm/rafta-brand-kit/raw/main/kit/rafta-brand-kit.zip)

![Rafta logo versions, clear space and minimum sizes](kit/social/rafta-1-logo.png)
![Gabarito type scale](kit/social/rafta-2-type.png)
![Color palette, contrast, spacing and corner radius](kit/social/rafta-3-color-spacing.png)
![Characters and UI components](kit/social/rafta-4-characters-components.png)

## What's in the download

- `logo/`: shelf logo, horizontal logo, wordmark and app icon, as SVG and PNG
- `characters/`: 13 transparent PNGs of Defne, the cat and the booksellers
- `scenes/`: illustrations from the site and the film
- `screens/`: six app screens
- `templates/`: post, story, poster and cover
- `social/`: the four summary images above
- `tokens/`: colors, spacing, radius and type as CSS variables and W3C design tokens
- `fonts/`: Gabarito
- `film/`: 48 seconds, 1080p, 60 fps

## Run the pages

There is no build step. Open `kit.html` or `index.html` in a browser, or start a local server:

```sh
python3 -m http.server
```

| Path | What it is |
| --- | --- |
| `index.html`, `site.css`, `site.js` | landing page |
| `app/` | mobile app with search, shops, reservations and wanted books. Data stays in the browser |
| `kit.html`, `kit.css` | brand kit page |
| `sistem.css` | colors, spacing and shared components |
| `data.js` | sample books, shops and prices |
| `kit/build/` | scripts that write the kit page, logos, tokens, templates and images |
| `film/` | the film as an HTML canvas, rendered frame by frame. Audio is not included |

## License

[MIT](LICENSE). Keep the license notice when you redistribute the files. [Gabarito](https://github.com/naipefoundry/gabarito) is under the [SIL Open Font License](kit/fonts/OFL.txt).

Rafta is a concept project, not a real service. Shops, stock and prices are made up.
