checker := env("ARCHEE_CHECK", "../.github/.github/scripts/check.ts")

check:
    bun run {{checker}}

setup:
    bun run films/studio.ts setup

look film:
    bun run films/studio.ts look {{film}}

render film:
    bun run films/studio.ts render {{film}}
