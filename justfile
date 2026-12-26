check:
    bun run .github/check.ts

setup:
    bun run films/studio.ts setup

look film:
    bun run films/studio.ts look {{film}}

render film:
    bun run films/studio.ts render {{film}}
