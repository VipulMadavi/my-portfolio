---
name: portfolio-checks
description: Verify local portfolio builds, terminal behavior and release readiness after implementation or during regression review.
---

For implementation checks use npm.cmd on Windows or npm elsewhere. In a fresh worktree install from the lockfile with npm ci when needed. Run npm run build and git diff --check. For browser testing use a separate loopback port and the production preview under /my-portfolio/. Do not disturb the user's running dev server.

Check both ?mode=shell and ?dev=true. On narrow and desktop screens verify the title bar sits above the log, the prompt fits and long output scrolls to the latest line. Enter a literal markup string and verify it remains text. Test matrix followed by Escape, the exit button and clear separately. Check that hack followed by clear leaves no delayed output. Verify gui returns to the portfolio and the résumé opens.

Report what actually ran, including viewport and failures. In a read-only review inspect code and report untested scenarios without installing, building or modifying files. Publishing is a separate user decision.
