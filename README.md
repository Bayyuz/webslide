# Slide Template

A tiny, dependency-free slide deck made of plain HTML, CSS and JavaScript.
Write slides in HTML, present in any browser, export to PDF. No build step, no framework, no install.

- **Click-by-click reveals**, typewriter text, wavy progress bars
- **Free image placement** on a simple grid
- **Material 3 theming** with dark and light modes (press `t`)
- **PDF export** with `Ctrl+P`
- About 150 lines of JavaScript in total

## Quick start

1. Download or clone this repo.
2. Open `index.html` in a browser (double-click is enough).
3. Edit `index.html`: each `<section class="s">` is one slide.

If your browser blocks anything when opening the file directly, serve the folder instead:

```bash
python -m http.server
```

## Controls

| Key | Action |
| --- | --- |
| `→` `↓` `Space` `Enter` `PageDown` | Next step / slide |
| `←` `↑` `Backspace` `PageUp` | Previous step / slide |
| `Home` / `End` | First / last slide |
| `f` | Fullscreen |
| `t` | Toggle dark / light |
| Click right 70% / left 30% | Next / previous (works on touch screens) |

The current slide is stored in the URL (`#3`), so you can link to or reload a slide.

## Writing slides

Copy any slide in `index.html` and edit it. Everything is configured with attributes.

### Animations

| Attribute | Effect |
| --- | --- |
| `data-i="2"` | Appears on click 2 |
| `data-out="4"` | Disappears on click 4 |
| `data-auto` | Appears when the slide opens |
| `data-anim="fade\|left\|right\|zoom"` | Entrance style (default slides up) |
| `style="--delay:.3s; --dur:1s"` | Delay and duration |

They combine: `data-i="1" data-out="3" data-anim="zoom"`.

**Typewriter:** `<span class="t" style="--n:12">hello world!</span>`
`--n` is the number of characters. Add class `auto` to type as soon as the slide opens; without it, the text types when its parent `data-i` step arrives.

### Components

| Class | Use |
| --- | --- |
| `h1`, `h2`, `h3` | Headings |
| `.card` | Rounded surface |
| `.cols` | Side-by-side layout (add `w` for full width) |
| `.big` + `.eq` | Highlighted pills, good for equations |
| `.chip` | Small outlined tag |
| `ul.l` | Large list |
| `.term` + `.mono` | Terminal box |
| `.m` | Small text |
| `.bar` | Wavy progress bar (`style="--v:60%"` for partial, `.slow` for a slow fill) |

Text is limited to 60% of the slide width so images have room. Add class `w` to any block that should use the full width.

### Images

Put `<img class="art">` directly inside a slide.

**Presets:** `art` (bottom right), `art left`, `art small`, `art big`, `art bg` (dimmed full-slide background).

**Free placement (images, text, cards, anything):**

```html
<img class="art" src="assets/images/photo.png" alt=""
     data-x="3/4" data-y="2/5" data-size="40" data-anim="zoom">

<p data-x="7%" data-y="30%" data-w="45">Placed text</p>
```

Think of the slide as a grid. The element's **top-left corner** lands on the **top-left corner** of the cell you pick.

- `data-x="3/4"`: left edge of column 3 on a 4-column grid (`"75%"` also works, `"1/4"` is the far left)
- `data-y="2/5"`: top edge of row 2 on a 5-row grid
- `data-size="40"`: image height as a percentage of the slide height
- `data-w="30"`: width as a percentage of the slide width (handy for text and cards)
- `class="art behind"` puts an image behind the text
- `style="rotate: 20deg; z-index: 5"` rotates or stacks it

Placed elements leave the normal flow, so they don't push other content around. Remember that the slide's padding is ignored: `data-x="1/12"` is the very edge of the slide, so use `"7%"` to match the default margin.

A missing image is removed automatically instead of showing a broken icon.

## Theming

Edit `css/theme.css`. The colors are Material 3 roles; generate your own palette with the
[Material Theme Builder](https://m3.material.io/theme-builder) or `matugen` and paste the values.
Both the dark (default) and light palettes are in that file.

To start in light mode, use `<html lang="en" data-theme="light">`.

## Export to PDF

Open the deck, press `Ctrl+P` (`Cmd+P` on Mac), choose **Save as PDF**, and enable **Background graphics**.
Each slide becomes one page with all steps visible. Use a Chromium-based browser for the best result.

## Project structure

```
index.html          your slides
css/theme.css       colors (dark + light)
css/base.css        layout and typography
css/animations.css  data-i / data-out / typewriter
css/components.css  cards, chips, bars, lists
css/images.css      image placement
css/print.css       PDF export
js/deck.js          navigation and click steps
js/placement.js     data-x / data-y / data-size
js/wave.js          wavy progress bars
assets/images/      your images
```

## Publish on GitHub Pages

Push the folder to a repo, then **Settings → Pages → Deploy from a branch → `main` / root**.
Your deck is live at `https://<user>.github.io/<repo>/`.

## License

MIT, see [LICENSE](LICENSE).
