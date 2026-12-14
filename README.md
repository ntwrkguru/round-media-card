# Round Media Card

A Home Assistant Lovelace card that draws a **round media player** for a rooted Amazon Echo Spot (1st gen, 2017, codename `rook`) running LineageOS. The target browser is [Fully Kiosk Browser](https://www.fully-kiosk.com/), which uses the system WebView on that ROM.

The project starts from [custom-cards/boilerplate-card](https://github.com/custom-cards/boilerplate-card) (`master`). The boilerplate’s light-entity demo, visual editor, and localization are replaced by this player. The Rollup + TypeScript toolchain, `hacs.json`, MIT license, and `window.customCards` registration pattern come from that scaffold.

## Lit version

**This card depends on Lit 3.3.3.** That is the same version Home Assistant 2026.11+ ships, and it is the boilerplate’s Lit 3 line. There is no Lit 2 branch to start from, and this build does not need one.

| Source | What it pins |
| --- | --- |
| Home Assistant frontend `20261125.0` (the frontend release shipped with core 2026.11; that tag’s changelog pins actions to the `2026.11.0` core tag) | `lit` **3.3.3** and `lit-html` **3.3.3** in `package.json` |
| Frontend `dev` pnpm overrides (same generation) | `lit` 3.3.3, `lit-html` 3.3.3, `@lit/reactive-element` 2.1.2 |
| `custom-cards/boilerplate-card` `master` | `lit` `^3.3.2`, TypeScript `experimentalDecorators: true`, `target` ES2022 |

Home Assistant’s own docs tell custom cards to **bundle their own Lit**. The card does not import the frontend’s copy. Pinning 3.3.3 keeps the bundled API on the one the 2026.11 frontend is built with.

`master` is the only product branch on the boilerplate repo (plus Dependabot branches). A `lit-2` branch is not published. Lit 2 would also diverge from the Lit 3.3.3 API the current frontend uses.

**Why Lit 3 decorators still load on the Spot’s WebView.** Native TC39 decorators are not implemented in Chromium (unsupported through current Chrome; V8’s implementation has been stalled). The boilerplate does not emit native decorator syntax: `experimentalDecorators` is on, so TypeScript erases decorators. The failure mode people hit on older WebViews is different. TypeScript 5 turns `useDefineForClassFields` **on** when `target` is ES2022, and that emit overwrites Lit’s reactive accessors, so a class can look like it never registered or never updates. This card avoids that:

- `tsconfig.json` sets `useDefineForClassFields: false` and `target` **ES2021**. Lit 3’s own npm build is ES2021, which needs Chromium 85 or newer. The Spot’s LineageOS 18.1 WebView is in the Chromium 85–100 range (Lineage’s ARM WebView prebuilt is documented at Chromium 100.0.4896.127).
- The card does **not** use `@customElement`, `@property`, or `@state`. Reactive fields use Lit’s static `properties` map, which Lit 3.3 still supports.
- Registration is a direct `customElements.define('round-media-card', RoundMediaCard)` guarded by `customElements.get`, so the tag is defined even if a decorator helper never runs.

`experimentalDecorators` stays enabled so a later `@property` is not compiled with TypeScript’s standard-decorator emit by accident.

## Viewport

The 2017 Spot panel is a **2.5 inch circle, 480×480 physical pixels**. On LineageOS 18.1 the running display is reported as 480×480 at **160 dpi** with `FLAG_ROUND` (mdpi). At 160 dpi, `devicePixelRatio` is 1, so the CSS viewport is **480×480 CSS pixels**. Fully Kiosk does not pick a resolution; the WebView’s density does. If a build is set to a higher density, CSS pixels shrink (CSS px = physical px / (dpi / 160)) and the card follows `100vmin`.

The host is a square capped at that viewport:

```css
width: min(var(--rmc-size, 480px), 100vmin, 100%);
aspect-ratio: 1;
border-radius: 50%;
overflow: hidden;
```

Override the cap with `--rmc-size` (a length) if you want the circle smaller than the viewport. A panel view (`panel: true`) plus `?kiosk` on the dashboard URL keeps the Home Assistant header from eating the circle.

Layout: a conic-gradient pie (volume on top, next on the right, play/pause on the bottom, previous on the left) around a center album circle. A stroke ring just outside the art shows `volume_level`. Album art uses `entity_picture` with `object-fit: cover`. If that attribute is missing or the image fails, the center shows `ha-icon` `mdi:music` when that element is registered, otherwise an inline music-note SVG.

## Echo Spot / LineageOS testing

Test the dashboard in **Fully Kiosk Browser** on the LineageOS install. Do not use stock Amazon Silk. Silk is the Fire OS browser; it is a different engine and viewport, and it is not the system browser once the Spot is on LineageOS.

Fully Kiosk on this ROM uses the AOSP WebView (`com.android.webview`). Installing Chrome from a store does not replace that WebView unless something like a Magisk module switches the implementation. In Fully, open Device Info and confirm the WebView is **Chromium 85 or newer** before expecting this bundle to parse. Lit 3.3 is published as ES2021.

This ROM is the unofficial LineageOS 18.1 port for `rook` (Android 11). It is experimental, and apps are not laid out for a circular panel. The card clips itself to a circle so the corners of a square dashboard card are not drawn.

## Install with HACS

Home Assistant now calls this installer the Marketplace. It is the same custom-repository flow HACS used. The category is **Dashboard** in the UI and `plugin` in `hacs.json` and the HACS backend.

1. Open HACS or the Marketplace → ⋮ → **Custom repositories**.
2. Paste `https://github.com/ntwrkguru/round-media-card`.
3. Category: **Dashboard** (plugin).
4. Install **Round Media Card**.

Version `main` installs `dist/round-media-card.js` from the default branch. A release such as `v0.1.0` installs the `round-media-card.js` file attached to that GitHub release. `hacs.json` sets `"filename": "round-media-card.js"`.

Add this dashboard resource (type: JavaScript module):

```yaml
url: /hacsfiles/round-media-card/round-media-card.js
type: module
```

The Marketplace still serves `/hacsfiles/…`. When it adds the resource itself, the URL it writes is `/local/community/round-media-card/round-media-card.js`.

## Install without HACS

```bash
npm install
npm run build
```

Copy `dist/round-media-card.js` to `config/www/round-media-card/round-media-card.js` on the Home Assistant host.

```yaml
url: /local/round-media-card/round-media-card.js
type: module
```

Add the resource under **Settings → Dashboards → ⋮ → Resources** (type: JavaScript module), or in YAML dashboard mode. A full snippet is in [`examples/dashboard.yaml`](examples/dashboard.yaml).

### Resource

```yaml
resources:
  - url: /hacsfiles/round-media-card/round-media-card.js
    type: module
```

Use this URL instead when the file is in `config/www`:

```yaml
resources:
  - url: /local/round-media-card/round-media-card.js
    type: module
```

### Card

```yaml
type: custom:round-media-card
entity: media_player.echo_spot
```

`entity` is required and must be a `media_player.*` id. `setConfig` throws otherwise, and Lovelace shows the error on the card.

The card reads `hass.states[entity]` and uses `state`, `entity_picture`, `media_title`, `media_artist`, `volume_level`, and `friendly_name`. Controls call:

- `media_player.media_play` / `media_player.media_pause` (pause while state is `playing` or `buffering`)
- `media_player.media_previous_track`
- `media_player.media_next_track`
- `media_player.volume_set` with `volume_level` from 0 to 1

There is no card-mod dependency. Colors and the diameter come from CSS variables on the element (they inherit into the shadow root):

| Variable | Falls back to |
| --- | --- |
| `--rmc-size` | `480px` |
| `--rmc-background` | `--ha-card-background`, then `--card-background-color` |
| `--rmc-text-color` | `--primary-text-color` |
| `--rmc-muted-color` | `--secondary-text-color` |
| `--rmc-accent` | `--primary-color` |
| `--rmc-slice-a` … `--rmc-slice-d` | translucent pie slices |
| `--rmc-slice-active` | bottom slice while playing |
| `--rmc-art-background`, `--rmc-art-ring` | center circle |
| `--rmc-control-background`, `--rmc-control-active` | round buttons |
| `--rmc-slider-track`, `--rmc-ring-track` | volume slider and ring |
| `--rmc-placeholder-color` | music icon |

Example, in a theme or a parent card style:

```css
round-media-card {
  --rmc-accent: #ff9f0a;
  --rmc-size: 480px;
}
```

## Development

Requires Node.js 22+ (developed on Node 22).

```bash
npm install
npm run build   # eslint, then dist/round-media-card.js
npm start       # rollup watch, serves the repo on port 5000
```

Open `http://localhost:5000/preview/` after a build to see a 480×480 playing state (with album art) and an idle state (music placeholder) without Home Assistant.

## License

MIT, carried from [custom-cards/boilerplate-card](https://github.com/custom-cards/boilerplate-card). See [LICENSE](LICENSE).
