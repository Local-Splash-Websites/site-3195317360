<!-- vibesite:standard begin (maintained by Deploy; edit below the end marker) -->
# Agent guide: this repository is a VibeSite

This site follows the shared VibeSite standard. **Before changing anything, read the VibeSite agent guide:**
https://github.com/Local-Splash-Websites/.github/blob/main/AGENTS.md
(plain text: https://raw.githubusercontent.com/Local-Splash-Websites/.github/main/AGENTS.md)

It is the one guide for every site in the organization: the layout, the deploy contract, lead forms, the shared
runtime, `data/site.json`, `config/cta.json` and how to verify a change. Its specs:
[`data/site.json`](https://github.com/Local-Splash-Websites/.github/blob/main/docs/site-json.md),
[`config/cta.json`](https://github.com/Local-Splash-Websites/.github/blob/main/docs/cta.md).

If you can't open it, at least: don't edit `data/site.json`, `build/`, `Dockerfile` or `apache/` (Deploy owns them);
never type a business fact into a page; put popups and bars only in `config/cta.json`; check with
`python build/render.py`; work on a branch and open a pull request.

Deploy keeps this block up to date. Put notes about this particular site below the end marker.
<!-- vibesite:standard end -->

## This site was migrated from Duda by Dudaport
- `src/` still carries Duda's markup and CSS. Scope new CSS tightly, because Duda's rules (`#dm ...`) are very specific.
- `report/` lists what the migration found (gaps, phone replacements, forms). It isn't deployed.
