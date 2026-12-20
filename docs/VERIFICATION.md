# Local verification · Course studio

Windows, Node.js 26.15.1, npm 11.21.3, React 19.3.1, PGlite 0.6.3 and installed Google Chrome. Commands ran from this repository with synthetic local data. No managed or standalone PostgreSQL server was used. These are captured summaries of successful runs, with trace IDs and incidental output omitted.

A duplicate binding in the initial protected test fixture was fixed before the successful rerun.

## npm.cmd run build

Exit 0 · 2026-12-20T08:41:34.947Z

    Done in 191ms

## npm.cmd test

Exit 0 · 2026-12-20T08:46:11.862Z

    ✔ pinned quiz across revisions (7.9889ms)
    ✔ one certificate and locked submission (3.3924ms)
    ✔ multi-question pass threshold and revision opt-in (2.9873ms)
    ✔ workers require IPC and relay routes are private (308.4876ms)
    ✔ external database settings cannot start a demo (1.3554ms)
    ✔ service connection scopes reject shared databases (8.1135ms)
    ✔ command limits reset and isolate principals (0.6551ms)
    ✔ course-studio contract maps public commands to actual handlers (26.5673ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (7642.6898ms)
    ✔ malformed event and changed rows roll back together (6700.3309ms)
    ✔ token expiry, audience, revocation and private child environment (12.476ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (7032.4068ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (6514.4011ms)
    ✔ React dashboard course-studio (410.3183ms)
    ℹ tests 14
    ℹ suites 0
    ℹ pass 14
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 34899.9097

## npm.cmd run test:protected

Exit 0 · 2026-12-20T08:46:26.029Z

    PASS course_studio 8 concurrent requests, scope, role, conflict, ownership and private operation

## npm.cmd run smoke

Exit 0 · 2026-12-20T08:50:39.911Z

    PASS Course studio verify

## npm.cmd run test:browser

Exit 0 · 2026-12-20T08:42:01.710Z

    UI publish Saved
    UI enroll Saved
    UI save Saved
    UI submit Saved
    UI complete Saved
    PASS browser Course studio desktop + mobile

## Captured screenshots

- dashboard.png · 61650 bytes · SHA-256 bc07c1f58aa0ca600834ce73da4eca7112905b6595d9483507c3ff14d130fa59
- mobile.png · 47457 bytes · SHA-256 c69e3dc3f0c578fe6b5c09c3d64b379adac58a0561bdafe52e2da57634861bd2

The browser test used a fresh profile at two viewport sizes, submitted sample commands, checked API state and reloaded the page before capture. It does not cover all paths, assistive devices or physical mobile browsers. External database permissions, backups, TLS, crash recovery and public hosting remain unverified.
