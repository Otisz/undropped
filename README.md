# Undropped

A calculator for World of Warcraft players that answers "how unlikely is it that this item still hasn't dropped for me?"

Enter the item's drop chance and your dry streak, and Undropped shows the bad luck chance: the probability of going at least that many attempts without a drop. See [GLOSSARY.md](GLOSSARY.md) for the domain terms.

Live at <https://undropped.leventeotta.com/>.

## Development

```sh
bun install    # also enables the pre-commit hook
bun run dev    # start the dev server
bun run check  # typecheck, lint and test
bun run build
bun run deploy # build and deploy to Cloudflare Workers (CI does this on every push to main)
```

To run inside Docker instead: `docker compose run --rm bun bun run <script>`, or `docker compose up bun` for the dev server.

## SEO

The search and social metadata lives in [index.html](index.html): the title, description, canonical URL, Open Graph tags and JSON-LD structured data. [public/](public/) contains `robots.txt`, `sitemap.xml`, the social preview image (`og-image.png`, 1200×630) and `apple-touch-icon.png` (180×180).

The production domain is hardcoded in `index.html`, `robots.txt` and `sitemap.xml`. Update all three if it changes.
