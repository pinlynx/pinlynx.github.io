# PinLynx

USB bridge for mikroBUS™ add-ons. The Rev C development preview documents the
Python SDK for I²C, SPI, UART, analog input, PWM and explicit socket power.

**Website and documentation:** https://pinlynx.github.io/

PinLynx is in development and not yet available for sale.

## What's in this repository

The PinLynx website: plain HTML, CSS and JavaScript with no build step.
GitHub Pages serves the `main` branch as-is.

| Path | Contents |
|---|---|
| `index.html`, `styles.css`, `script.js` | Landing page and interactive pinout |
| `docs/` | Documentation: getting started, Python API, troubleshooting |
| `assets/` | Logo and shared images |
| `.nojekyll` | Tells GitHub Pages to serve the files without processing |

## Preview locally

```bash
python -m http.server 8000
```

Then open http://localhost:8000/.

## Publishing

Push to `main`. In **Settings → Pages**, set **Source: Deploy from a branch**,
**Branch: `main`**, **Folder: `/ (root)`**.

## License

Documentation and website content are licensed under [CC-BY-4.0](LICENSE).
mikroBUS™ is a trademark of MikroElektronika d.o.o.; PinLynx is independent and
not affiliated with it.