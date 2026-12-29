# Portfolio collaboration

Read the current task before editing. Consult the local roadmap in docs/ if available and relevant. Newer user decisions take precedence. Keep the two views in vanilla JS, native CSS and Vite. Serve assets relative to the GitHub Pages subdirectory. Preserve the navy and cyan theme, Space Grotesk, IBM Plex Sans and JetBrains Mono.

## Portable skills

If your client does not list a relevant skill, open its file directly.

- GUI, responsive design and accessibility — [.agents/skills/portfolio-ui/SKILL.md](.agents/skills/portfolio-ui/SKILL.md)
- Profile and project consistency — [.agents/skills/portfolio-content/SKILL.md](.agents/skills/portfolio-content/SKILL.md)
- Shell, regression and release checks — [.agents/skills/portfolio-checks/SKILL.md](.agents/skills/portfolio-checks/SKILL.md)

## Parallel work

Codex coordinates assignments and merges. Start independent edits in separate T3 worktrees from the same local checkpoint. Each task should specify owned paths, shared interfaces and acceptance checks. A review is read-only. Report overlaps to the coordinator before editing another owner's file. Return findings with paths, checks, limitations and any local commit ID. Never push, deploy or contact third parties without explicit user approval.

| Default owner | Scope |
| --- | --- |
| Codex | Shared data contracts, entry point, global styles, dependency files, roadmap and integration |
| Antigravity | GUI components, GUI-specific CSS and visual review |
| Kiro Auto | Requirements, consistency review and assigned documentation |
| OpenCode | Terminal and separately assigned automated tests |

Feature owners consume the coordinator's agreed data schema. Flag missing fields instead of creating parallel datasets. Keep personal journals, credentials and machine-specific settings out of Git. The coordinator updates the local diary and session log after integration. Treat optional tools such as Memorix as supplementary. Worktrees may lack ignored files, installed dependencies or provider plugins.

On Windows, use `memorix.cmd status` if PowerShell blocks the script wrapper. Check that the project ID matches the parent checkout before relying on project memory. Use the coordinator for handoffs across providers. Do not assume shared chat history or a shared MCP connection.
