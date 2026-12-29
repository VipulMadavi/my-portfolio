import { projects } from '../../data/portfolio.js';
import './projects.css';
import { escapeHtml } from '../../escape.js';

const GITHUB_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>';

function renderProjectLinks(project) {
  const title = escapeHtml(project.title);
  const links = [];

  if (project.github) {
    links.push(`
      <a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="Source code for ${title}">
        ${GITHUB_ICON}
        <span>Source</span>
      </a>
    `);
  }

  if (project.demo) {
    const demoLabel = project.loginRequired ? `Live demo for ${title} (login required)` : `Live demo for ${title}`;
    links.push(`
      <a href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer" class="project-link project-link-demo" aria-label="${demoLabel}">
        <span>Live Demo <span aria-hidden="true">↗</span></span>
      </a>
    `);
  }

  if (project.loginRequired) {
    links.push('<span class="project-login-note">Login required</span>');
  }

  return `<div class="project-links">${links.join('')}</div>`;
}

function renderTags(tags = []) {
  return `
    <div class="tags">
      ${tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}
    </div>
  `;
}

function projectPreview(preview) {
  if (preview.image) return `<a class="preview-link" href="${escapeHtml(preview.image)}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size screenshot: ${escapeHtml(preview.label)}">
    <img class="project-screenshot" src="${escapeHtml(preview.image)}" alt="${escapeHtml(preview.label)}" width="1100" height="650" loading="lazy" decoding="async">
  </a>`;
  if (preview.finding) return `<figure class="project-workflow finding-preview">
    <figcaption>${escapeHtml(preview.label)}</figcaption>
    <div><code>${escapeHtml(preview.resource)}</code><strong>${escapeHtml(preview.finding)}</strong>
    <p>${escapeHtml(preview.remediation)}</p></div></figure>`;
  return `<figure class="project-workflow"><figcaption>${escapeHtml(preview.label)}</figcaption>
        <ol>${preview.stages.map(stage => `<li>${escapeHtml(stage)}</li>`).join('')}</ol></figure>`;
}

function renderFeaturedCard(project) {
  const { preview, study } = project;
  return `
    <article id="project-${escapeHtml(project.repo.toLowerCase())}" class="glass-panel project-card showcase-card" tabindex="-1">
      ${projectPreview(preview)}
      <div class="card-content">
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.description)}</p>
        ${renderTags(project.tags)}
        ${renderProjectLinks(project)}
        <details class="project-study">
          <summary>Case study<span class="sr-project-title"> for ${escapeHtml(project.title)}</span></summary>
          <dl>${[['Problem', study.problem], ['Design decision', study.decision], ['Result', study.result]].map(([label, value]) =>
            `<dt>${label}</dt><dd>${escapeHtml(value)}</dd>`).join('')}</dl>
          ${study.example ? `<p class="sample-note"><strong>Illustrative finding</strong> ${escapeHtml(study.example)}</p>` : ''}
          <a href="${escapeHtml(project.github + '/' + study.evidence)}" target="_blank" rel="noopener noreferrer">Project documentation<span class="sr-project-title"> for ${escapeHtml(project.title)}</span> <span aria-hidden="true">↗</span></a>
        </details>
      </div>
    </article>
  `;
}

function renderAdditionalCard(project) {
  return `
    <article id="project-${escapeHtml(project.repo.toLowerCase())}" class="glass-panel compact-project-card" tabindex="-1">
      <div class="card-content">
        <h4>${escapeHtml(project.title)}</h4>
        <p>${escapeHtml(project.description)}</p>
        ${renderTags(project.tags)}
        ${renderProjectLinks(project)}
      </div>
    </article>
  `;
}

export function renderProjects(element) {
  const featured = projects.filter(project => project.featured);
  const additional = projects.filter(project => !project.featured);

  element.innerHTML = `
    <div class="section-header">
      <h2>Featured Projects</h2>
    </div>
    <div class="projects-grid">
      ${featured.map(renderFeaturedCard).join('')}
    </div>
    <div class="additional-projects">
      <h3 class="subsection-title">Additional Projects</h3>
      <div class="additional-projects-grid">
        ${additional.map(renderAdditionalCard).join('')}
      </div>
    </div>
  `;
}
