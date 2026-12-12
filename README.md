# PinLynx

USB to mikroBUS bridge with a Python SDK. Talk to I2C, SPI, UART, GPIO, PWM
and ADC from your PC.

**Website and documentation:** https://pinlynx.github.io/

PinLynx is in development and not yet available for sale.

## What's in this repository

This repository holds the source of the PinLynx website, built with
[MkDocs Material](https://squidfunk.github.io/mkdocs-material/).

| Path | Contents |
|---|---|
| `docs/` | Documentation pages (Quickstart, Python API) and site assets |
| `overrides/` | Landing page template |
| `mkdocs.yml` | Site configuration and navigation |
| `.github/workflows/docs.yml` | Builds the site and publishes it to the `gh-pages` branch |

## Build and preview locally

Requires Python 3.10 or newer.

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate    Linux/macOS: source .venv/bin/activate
pip install -r requirements.txt
mkdocs serve          # live preview at http://127.0.0.1:8000/
mkdocs build --strict # production build into site/
```

## Publishing

Every push to `main` builds the site and publishes it to the `gh-pages` branch.
GitHub Pages serves that branch (Settings → Pages → Deploy from a branch →
`gh-pages`, `/ (root)`).

## License

Documentation is licensed under [CC-BY-4.0](LICENSE).
