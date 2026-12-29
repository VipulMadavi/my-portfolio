import { achievement, credentials, education, experience } from '../../data/portfolio.js';
import { escapeHtml } from '../../escape.js';

const BADGE_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>';
const DOC_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>';
const TROPHY_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>';

function renderExperienceItem(item) {
  const details = item.highlights.map(line => `<li>${escapeHtml(line)}</li>`).join('');
  return `
    <div class="timeline-item">
      <div class="timeline-marker"></div>
      <div class="timeline-content glass-panel">
        <span class="date">${escapeHtml(item.dates)}</span>
        <h3>${escapeHtml(item.role)}</h3>
        <span class="institution">${escapeHtml(item.company)} (${escapeHtml(item.location)})</span>
        <ul class="job-details">${details}</ul>
      </div>
    </div>
  `;
}

function renderCredentialCard(cred) {
  const icon = cred.url ? BADGE_ICON : DOC_ICON;
  const linkHtml = cred.url
    ? `<a href="${escapeHtml(cred.url)}" target="_blank" rel="noopener noreferrer" class="cert-link">View credential<span class="sr-project-title"> for ${escapeHtml(cred.name)}</span> <span aria-hidden="true">↗</span></a>`
    : '';

  return `
    <article class="glass-panel cert-card">
      <div class="cert-icon">${icon}</div>
      <div class="cert-info">
        <h3>${escapeHtml(cred.name)}</h3>
        <span class="issuer">${escapeHtml(cred.issuer)}</span>
        <span class="cert-date">Issued: ${escapeHtml(cred.date)}</span>
        ${linkHtml}
      </div>
    </article>
  `;
}

export function renderQualifications(element) {
  element.innerHTML = `
    <div class="section-container">
      <div id="experience" class="section-header" tabindex="-1">
        <h2>Experience</h2>
      </div>
      <div class="timeline-container">
        ${experience.map(renderExperienceItem).join('')}
      </div>

      <div id="achievements" class="section-header mt-large" tabindex="-1">
        <h2>Achievements</h2>
      </div>
      <div class="glass-panel achievement-card">
        <div class="cert-icon">${TROPHY_ICON}</div>
        <p class="achievement-text">${escapeHtml(achievement)}</p>
      </div>

      <div id="education" class="section-header mt-large" tabindex="-1">
        <h2>Education</h2>
      </div>
      <div class="education-grid">
        <div class="glass-panel education-card">
          <div class="edu-header">
            <h3>${escapeHtml(education.degree)}</h3>
            <span class="edu-grade">CGPA: ${escapeHtml(education.cgpa)}</span>
          </div>
          <span class="institution">${escapeHtml(education.college)}</span>
          <span class="date">Expected ${escapeHtml(education.graduation)}</span>
        </div>
      </div>

      <div id="credentials" class="section-header mt-large" tabindex="-1">
        <h2>Credentials</h2>
      </div>
      <div class="cert-grid">
        ${credentials.map(renderCredentialCard).join('')}
      </div>
    </div>
  `;
}
