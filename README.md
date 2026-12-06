# Undropped

A calculator for World of Warcraft players that answers "how unlikely is it that this item still hasn't dropped for me?"

Enter the item's drop chance and your dry streak, and Undropped shows the bad luck chance: the probability of going at least that many attempts without a drop. See [GLOSSARY.md](GLOSSARY.md) for the domain terms.

## Development

```sh
bun install    # also enables the pre-commit hook
bun run dev    # start the dev server
bun run check  # typecheck, lint and test
bun run build
```

To run inside Docker instead: `docker compose run --rm bun bun run <script>`, or `docker compose up bun` for the dev server.
