# Local verification · Course studio

## Latest local verification

The application code at `c722b5822bbe` passed 17 tests with synthetic data and PGlite. The following commands ran from this checkout using installed dependencies. No remote CI or staging system was used.

| Command | Exit | Finished UTC |
|---|---:|---|
| `npm.cmd run build` | 0 | 2026-12-20T09:20:53.873Z |
| `npm.cmd test` | 0 | 2026-12-20T09:21:18.264Z |
| `npm.cmd run smoke` | 0 | 2026-12-20T09:21:52.822Z |

## Earlier run and screenshot provenance

The following results are retained from the previous local run. The browser workflow was not repeated for this documentation update.

Windows with Node.js v26.15.1, existing dependencies, installed Chrome and synthetic fixtures. The tests use embedded PGlite. These runs do not verify standalone PostgreSQL or deployment. Times are UTC completion times. Selected result lines follow each command.

## npm.cmd run build

Exit 0 · 2026-12-20T09:10:50.524Z

    Done in 345ms

## npm.cmd test

Exit 0 · 2026-12-20T09:12:03.544Z

    ✔ pinned quiz across revisions (5.9501ms)
    ✔ one certificate and locked submission (3.0512ms)
    ✔ multi-question pass threshold and revision opt-in (2.2474ms)
    ✔ workers require IPC and relay routes are private (234.3572ms)
    ✔ external database settings cannot start a demo (1.7387ms)
    ✔ service connection scopes reject shared databases (5.6565ms)
    ✔ command limits reset and isolate principals (0.4865ms)
    ✔ course-studio contract maps public commands to actual handlers (11.0045ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (13702.5802ms)
    ✔ malformed event and changed rows roll back together (11958.1345ms)
    ✔ stable key survives changed business state but not a different payload or caller (13561.0128ms)
    ✔ each protected retry authenticates again including revocation (8.4608ms)
    ✔ absent users, unknown routes, mismatched workspaces and fake relay sources fail closed (0.8089ms)
    ✔ token expiry, audience, revocation and private child environment (61.1048ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (9180.2895ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (12867.4074ms)
    ✔ React dashboard course-studio (2439.0686ms)
    ℹ tests 17
    ℹ suites 0
    ℹ pass 17
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 70313.3484

## npm.cmd run smoke

Exit 0 · 2026-12-20T09:12:30.554Z

    PASS Course studio verify

## npm.cmd run test:browser

Exit 0 · 2026-12-20T09:13:02.711Z

    UI publish Saved
    UI enroll Saved
    UI save Saved
    UI submit Saved
    UI complete Saved
    PASS browser Course studio desktop + mobile

## Captured screenshots

- dashboard.png · 61650 bytes · SHA-256 bc07c1f58aa0ca600834ce73da4eca7112905b6595d9483507c3ff14d130fa59
- mobile.png · 47457 bytes · SHA-256 c69e3dc3f0c578fe6b5c09c3d64b379adac58a0561bdafe52e2da57634861bd2

The browser workflow checked saved state after reloading and horizontal overflow at 1440 × 1120 and 412 × 915. It covers selected actions in desktop Chrome with two viewport sizes.
