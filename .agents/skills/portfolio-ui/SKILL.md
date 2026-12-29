---
name: portfolio-ui
description: Design or review this portfolio's GUI, responsive navigation, section layout and motion. Use for visual changes or layout regressions.
---

Start with src/gui/gui-app.js and the affected component. Keep shared layout primitives in src/style.css and GUI rules in src/gui.css. Preserve section anchors and keyboard access. Avoid padding shorthands that erase section spacing.

Check narrow portrait (320×568), landscape (667×375), tablet (820×1180), the 960/961px menu transition and desktop (1280×800). Verify the last menu item is reachable, Escape restores focus, Contact becomes current at the bottom and fixed elements clear the footer. Check long typewriter strings and reduced motion. Report measured failures separately from design preferences.
