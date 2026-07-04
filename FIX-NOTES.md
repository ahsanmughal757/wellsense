# What went wrong, and what this package actually is now

## What broke
The previous zip was a handful of custom files (2 sections, 2 templates, a
Liquid perf snippet, a Vite/Tailwind config) meant to demonstrate patterns —
it was never a complete theme. Shopify themes require dozens of files
(`config/settings_schema.json`, `layout/password.liquid`,
`templates/gift_card.liquid`, full locale files, base `header`/`footer`
sections, etc.) that I never included. When you ran `shopify theme dev`
against it, the CLI treated your local folder as the full source of truth
and tried to delete every "missing" file from the remote theme
(`141361938495`) to match — including protected core files it can't
actually delete, which is the error you saw. That remote theme is now
partially synced; **don't keep developing against it** — either delete it
in Admin → Themes and let `shopify theme dev` create a fresh one from this
package, or push this package to a new theme.

## What I did to fix it
1. Cloned the real Shopify **Dawn** base theme (the actual official
   starting point — this is what `shopify theme init` gives you).
2. Verified our custom sections/templates against Dawn's *real* schemas —
   my original `header-group.json`/`footer-group.json` had invented
   settings (`message`, `logo_width`) that don't exist in Dawn's actual
   `announcement-bar`/`header` sections. Dawn already ships correct,
   working versions of both files, so I deleted my invented ones and kept
   Dawn's originals untouched.
3. Wired `{% render 'vite-tag' %}` into Dawn's *real* `layout/theme.liquid`
   (Dawn's stock layout has no build-tool awareness by default).
4. Actually ran `npx vite build` against this project — and caught a real
   bug doing it: I'd never written a `postcss.config.js`, so Tailwind's
   `@tailwind` directives were passing through as literal, uncompiled text
   (0.44KB output). Added `postcss.config.js`, rebuilt, confirmed real
   compiled CSS (6.68KB, actual utility classes generated).
5. Kept our four original additions layered on top, untouched:
   `sections/designer-profile.liquid`, `sections/store-locator.liquid`,
   `templates/product.designer-collab.json`, `templates/page.store-locator.json`,
   `snippets/perf-patterns.liquid`, plus the Vite/TS/Tailwind source.

## How to deploy this one

```bash
cd merged-theme
npm install
npx vite build          # generates assets/ + snippets/vite-tag.liquid — do this BEFORE first push
shopify theme dev --store your-store.myshopify.com
```

If `shopify theme dev` complains about deleting files again, it means it's
still pointed at the old broken theme ID. Either pass `--theme <new-id>`
after creating a fresh theme, or delete the broken one in
Admin → Online Store → Themes first.

For ongoing dev, run the watcher in a second terminal so CSS/TS changes
hot-reload:
```bash
npx vite build --watch
```

Everything else — the metaobject definitions, the perf patterns, the
`product.designer-collab` / `page.store-locator` templates — works exactly
as described before. Only the underlying scaffolding was the problem, and
that's now Dawn's real, complete file set.
