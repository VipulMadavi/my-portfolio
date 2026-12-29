# 🌐 Vipul Madavi — Cyber-Cloud Portfolio


<div align="center">

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Cloud Security](https://img.shields.io/badge/Focus-Cloud%20Security-blueviolet?style=for-the-badge)](https://github.com/VipulMadavi)
[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-blue?style=for-the-badge)](LICENSE)

A portfolio of my work in Python, backend engineering, and AWS cloud security.

[Live Website](https://vipulmadavi.github.io/my-portfolio/) • [Terminal](https://vipulmadavi.github.io/my-portfolio/?mode=shell) • [Résumé](https://vipulmadavi.github.io/my-portfolio/resume.pdf)

### 📲 Connect With Me

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/vipul-madavi1509)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/VipulMadavi)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:vipulmadavi1509@gmail.com)

</div>

![Portfolio homepage with the featured project explorer](media/portfolio.jpg)

---

## ✨ Unique Features

- **🎭 Dual-Mode Interface**: Switch between a sleek "Cloud Horizon" GUI and a "Cloud Shell" Developer Terminal.
- **🛰️ Project Explorer**: Browse featured work from the homepage and jump to its case study.
- **⚡ Ultra-Lightweight**: Built with Vanilla JS & Vite with no runtime dependencies.
- **Project case studies** explain design decisions with architecture diagrams, sample findings, demo screenshots and links to the project documentation.

---

## Featured Projects

- **IAM-Hunter** audits AWS IAM permissions and ranks findings by severity.
- **S3 Sentinel** checks S3 bucket policies, encryption, and versioning, then explains how to address findings.
- **MineControl** manages a Minecraft server on EC2 from a private web dashboard. The demo requires sign-in.
- **SignalPath** is an unfinished venture research prototype. It ranks fictional startups with fixed scoring weights and offers separate AI website enrichment.

[Explore the case studies](https://vipulmadavi.github.io/my-portfolio/#projects)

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

Use Node.js 24 to match CI.

1. **Clone the repository**
   ```bash
   git clone https://github.com/VipulMadavi/my-portfolio.git
   cd my-portfolio
   ```
2. **Install dependencies**
   ```bash
   npm ci
   ```
3. **Start the dev server**
   ```bash
   npm run dev
   ```

## Updating the profile

Edit [the shared portfolio data](src/data/portfolio.js) for both views. Vite uses the same data for the page title, social descriptions and HTML fallback. Keep résumé links relative to the project and replace [the PDF](public/resume.pdf) when the résumé changes.

Run `node --test` and `npm run build`. Check the homepage, `?mode=shell` and the résumé link in the production preview. Confirm the same graduation date, availability, project links and credentials appear in both views.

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
    ├── tests/              # Node regression tests
    └── README.md           # Core Documentation
```

## 💡 A Note on Build Process

I used AI tools to help build, review, and test parts of this portfolio.

---

<div align="center">
  Designed & Developed with 💙 by <b>Vipul Madavi</b>
</div>
