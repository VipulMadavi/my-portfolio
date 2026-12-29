# 🌐 Vipul Madavi — Cyber-Cloud Portfolio


<div align="center">

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Cloud Security](https://img.shields.io/badge/Focus-Cloud%20Security-blueviolet?style=for-the-badge)](https://github.com/VipulMadavi)
[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-blue?style=for-the-badge)](LICENSE)

**"Where Cloud Infrastructure meets Terminal Precision."**

[Live Website](https://vipulmadavi.github.io/my-portfolio/) • [Report Bug](https://github.com/VipulMadavi/my-portfolio/issues)

### 📲 Connect With Me

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/vipul-madavi1509)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/VipulMadavi)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:vipulmadavi1509@gmail.com)

</div>

---

## ✨ Unique Features

- **🎭 Dual-Mode Interface**: Switch between a sleek "Cloud Horizon" GUI and a "Cloud Shell" Developer Terminal.
- **🛰️ Interactive Network Background**: Powered by Canvas API for a dynamic, neural-link aesthetic.
- **⚡ Ultra-Lightweight**: Built with Vanilla JS & Vite with no runtime dependencies.
- **Project case studies** explain design decisions with architecture diagrams, sample findings, demo screenshots and links to the project documentation.

---

## Accessing Terminal Mode

Open Terminal from the homepage or append `?mode=shell` or `?dev=true` to the website URL.

### ⌨️ Terminal Commands
Once inside the shell, try these commands:
- `sys_info` — View education, experience, credentials and skills.
- `projects` — Browse featured and additional projects, source code and demos.
- `contact` — Find social links, email and résumé.
- `resume` and `blog` — Open the résumé or technical blog.
- `gui` — Switch back to Graphical Mode.
- `clear` — Wipe the terminal screen.
- `help` — Show all available commands.

Use the Up and Down arrows to browse command history. Tab completes commands and also lets you move through the page.

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3 (Custom "Cyber-Cloud" Theme), Vanilla JavaScript
- **Tooling**: Vite, GitHub Pages
- **Visuals**: Canvas network and interactive project explorer

## 🚀 Getting Started

To run this project locally:

1. **Clone the repository**
   ```bash
   git clone https://github.com/VipulMadavi/my-portfolio.git
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Start the dev server**
   ```bash
   npm run dev
   ```

## Updating the profile

Edit [the shared portfolio data](src/data/portfolio.js) for both views. Vite uses the same data for the page title, social descriptions and HTML fallback. Keep résumé links relative to the project and replace [the PDF](public/resume.pdf) when the résumé changes.

Run `node --test` and `npm run build`. Check the homepage, `?mode=shell` and the résumé link in the production preview. Confirm the same graduation date, availability, project links and credentials appear in both views.

## Release checks

GitHub Actions runs the tests and build on Node 24. For a local release check, run `npm ci`, `node --test`, and `npm run build`. Serve the production build under the `/my-portfolio/` path to check both views and project deep links. Verify the social image and sitemap URLs after publishing to GitHub Pages.

After PR checks pass and the PR is merged, run `npm run deploy` from a clean checkout of the merged `main` commit. GitHub Pages serves the build from `gh-pages`. Record the pre-release `gh-pages` commit before deploying. For V2 that rollback point is `ccf068b02a52d2b283ff7e8e04739c35128d22c4`. To roll back, republish that commit's built files as a new `gh-pages` commit, then recheck the live site.

## 📂 Project Structure

```
📁 root
    ├── index.html          # Entry point
    ├── src/
    │   ├── data/           # Shared profile and project data
    │   ├── effects/        # Canvas network-graph animation
    │   ├── gui/            # Graphical Interface Components
    │   ├── terminal/       # Developer Shell Logic
    │   ├── main.js         # Mode Selection Manager
    │   ├── style.css       # Base styles
    │   └── gui.css         # "Cloud Horizon" Theme Styles
    ├── ROADMAP.md          # Release plans and progress
    ├── tests/              # Node regression tests
    └── README.md           # Core Documentation
```

## 🗺️ V2 Roadmap
- [ ] **BIOS Boot Screen**: Interactive "Select OS" startup sequence.
- [ ] **Blog Integration**: Dynamic fetching of security writeups.
- [ ] **Mobile CLI**: Optimized touch-terminal experience.

## 💡 A Note on Build Process

While I used AI to speed up some of the repetitive coding and UI polishing, the core architecture, the dual-mode logic, and the overall design were entirely planned and built by me. I see AI as a great tool to boost productivity, but the creative direction and code auditing are all human-led.

---

<div align="center">
  Designed & Developed with 💙 by <b>Vipul Madavi</b>
</div>
