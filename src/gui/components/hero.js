import { achievement, education, profile, projects } from '../../data/portfolio.js';
import { escapeHtml } from '../../escape.js';

function renderProjectPanel(project) {
  const title = escapeHtml(project.title);

  const demoLink = project.demo
    ? `<a href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer" class="explorer-link explorer-link-demo" aria-label="Live demo for ${title}${project.loginRequired ? ' (login required)' : ''}">Demo${project.loginRequired ? ' (login required)' : ''} <span aria-hidden="true">↗</span></a>`
    : '';

  const tagsHtml = (project.tags || [])
    .map(tag => `<li class="explorer-tag">${escapeHtml(tag)}</li>`)
    .join('');

  return `
    <div class="explorer-panel-inner">
      <div class="explorer-project-head">
        <div>
          <h2 class="explorer-project-title">${title}</h2>
        </div>
      </div>
      <p class="explorer-project-desc">${escapeHtml(project.description)}</p>
      <ul class="explorer-tags" aria-label="Technologies used in ${title}">
        ${tagsHtml}
      </ul>
      <div class="explorer-panel-actions">
        <a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="explorer-link" aria-label="Source code for ${title}">
          Source <span aria-hidden="true">↗</span>
        </a>
        ${demoLink}
        <a href="#project-${escapeHtml(project.repo.toLowerCase())}" class="explorer-jump-link" aria-label="View project details for ${title}">View project <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  `;
}

export function renderHero(element) {
  const gradYear = education.graduation.match(/\d{4}/)?.[0] || education.graduation;
  const featured = projects.filter(project => project.featured);

  const tabsHtml = featured.map((project, index) => {
    const selected = index === 0;
    const focusTag = project.tags?.[1] || project.tags?.[0] || 'Featured';
    return `
      <button
        type="button"
        role="tab"
        class="explorer-tab${selected ? ' is-active' : ''}"
        id="explorer-tab-${index}"
        aria-selected="${selected ? 'true' : 'false'}"
        aria-controls="explorer-panel"
        tabindex="${selected ? '0' : '-1'}"
        data-project-index="${index}"
      >
        <span class="explorer-tab-text">
          <span class="explorer-tab-title">${escapeHtml(project.title)}</span>
          <span class="explorer-tab-stack">${escapeHtml(focusTag)}</span>
        </span>
      </button>
    `;
  }).join('');

  const explorerHtml = featured.length > 0
    ? `
      <aside class="glass-panel hero-explorer" aria-label="Featured project explorer">
        <div class="explorer-chrome">
          <div class="explorer-chrome-left">
            <span class="chrome-dots" aria-hidden="true">
              <span class="chrome-dot"></span>
              <span class="chrome-dot"></span>
              <span class="chrome-dot"></span>
            </span>
            <span class="explorer-path">Project explorer</span>
          </div>
        </div>
        <div class="explorer-body">
          <div class="explorer-tabs" role="tablist" aria-label="Featured projects">
            ${tabsHtml}
          </div>
          <div
            class="explorer-panel"
            role="tabpanel"
            id="explorer-panel"
            aria-labelledby="explorer-tab-0"
            tabindex="0"
          >
            ${renderProjectPanel(featured[0])}
          </div>
        </div>
      </aside>
    `
    : '';

  element.innerHTML = `
    <div class="container hero-container">
      <div class="hero-grid${featured.length === 0 ? ' hero-grid-single' : ''}">
        <div class="hero-content">
          <div class="hero-status-pill">
            <span class="status-dot" aria-hidden="true"></span>
            <span class="mono-subtitle">&gt; ${escapeHtml(profile.availability)} · ${escapeHtml(profile.location)}</span>
          </div>
          <h1 class="hero-title">
            ${escapeHtml(profile.name)}
          </h1>
          <p class="hero-headline">${escapeHtml(profile.headline)}</p>
          <p class="hero-subtitle">${escapeHtml(profile.summary)}</p>
          <div class="hero-meta">
            <div class="hero-meta-item">
              <span class="hero-meta-label">EDU</span>
              <span>${escapeHtml(education.degree)}, Class of ${escapeHtml(gradYear)} · ${escapeHtml(education.cgpa)} CGPA</span>
            </div>
            <div class="hero-meta-item">
              <span class="hero-meta-label">SIH</span>
              <span>${escapeHtml(achievement)}</span>
            </div>
          </div>
          <div class="hero-actions">
            <a href="#projects" class="btn btn-primary">View Projects</a>
            <a href="${escapeHtml(profile.resume)}" target="_blank" rel="noopener noreferrer" class="btn btn-resume">View résumé</a>
            <a href="?mode=shell" class="btn btn-shell" aria-label="Open interactive terminal mode">
              <span class="shell-prompt-glyph" aria-hidden="true">&gt;_</span>
              <span>Terminal</span>
            </a>
          </div>
        </div>
        ${explorerHtml}
      </div>
    </div>
  `;

  if (featured.length === 0) return;

  const tablist = element.querySelector('.explorer-tabs');
  const tabs = [...element.querySelectorAll('.explorer-tab')];
  const panel = element.querySelector('#explorer-panel');
  let activeIndex = 0;

  function selectProject(nextIndex, moveFocus = false) {
    if (nextIndex < 0 || nextIndex >= featured.length) return;
    if (nextIndex === activeIndex) {
      if (moveFocus) tabs[nextIndex].focus();
      return;
    }

    activeIndex = nextIndex;
    tabs.forEach((tab, index) => {
      const isSelected = index === activeIndex;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    panel.setAttribute('aria-labelledby', `explorer-tab-${activeIndex}`);
    panel.innerHTML = renderProjectPanel(featured[activeIndex]);

    if (moveFocus) {
      tabs[activeIndex].focus();
    }
  }

  tablist.addEventListener('click', event => {
    const tab = event.target.closest('.explorer-tab');
    if (!tab) return;
    const index = Number(tab.dataset.projectIndex);
    if (!Number.isNaN(index)) selectProject(index, false);
  });

  tablist.addEventListener('keydown', event => {
    const key = event.key;
    let targetIndex;

    if (key === 'ArrowRight' || key === 'ArrowDown') {
      targetIndex = (activeIndex + 1) % featured.length;
    } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
      targetIndex = (activeIndex - 1 + featured.length) % featured.length;
    } else if (key === 'Home') {
      targetIndex = 0;
    } else if (key === 'End') {
      targetIndex = featured.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    selectProject(targetIndex, true);
  });

  function syncFromHash() {
    const hash = location.hash.toLowerCase();
    const index = featured.findIndex(project => `#project-${project.repo.toLowerCase()}` === hash);
    if (index !== -1) selectProject(index, false);
  }

  syncFromHash();
  window.addEventListener('hashchange', syncFromHash);
}
