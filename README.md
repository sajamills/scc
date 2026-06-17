# Starkville UDC Scraper

Scrapes the City of Starkville Unified Development Code from the rendered
Municipal Code Online browser interface and exports both JSON and Markdown.

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

On macOS, the scraper will automatically use an installed Google Chrome. If
Chrome is not installed, run `python -m playwright install chromium` once.

## Scrape the live site

```bash
python scrape_starkville_udc.py
```

Default output files:

- `out/starkville_udc.json`
- `out/starkville_udc.md`

Useful options:

```bash
python scrape_starkville_udc.py --scope top-level
python scrape_starkville_udc.py --scope leaves
python scrape_starkville_udc.py --scope all
python scrape_starkville_udc.py --out-dir out/latest --slow-ms 350
```

`top-level` is the default because each top-level section page commonly
contains its child sections, which avoids most duplicate text. Use `leaves` or
`all` if you need section-by-section raw captures.

## Parse a saved rendered HTML file

This is useful for the HTML file already saved from the browser. It only parses
whatever content was rendered in that file.

```bash
python scrape_starkville_udc.py \
  --source-html "/Users/sammiller/Downloads/City of Starkville _ Unified Development Code.html"
```
