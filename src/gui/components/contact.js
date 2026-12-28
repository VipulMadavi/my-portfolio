import { profile } from '../../data/portfolio.js';
import { escapeHtml } from '../../escape.js';

export function renderContact(element) {
  element.innerHTML = `
    <div class="glass-panel contact-box">
      <h2>Contact</h2>
      <p>${escapeHtml(profile.availability)} · ${escapeHtml(profile.location)}</p>
      <p class="contact-headline">${escapeHtml(profile.headline)}</p>
      <a href="mailto:${escapeHtml(profile.email)}" class="btn btn-primary">${escapeHtml(profile.email)}</a>
      <div class="social-links-row">
        <a href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="${escapeHtml(profile.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${escapeHtml(profile.blog)}" target="_blank" rel="noopener noreferrer">Blog</a>
        <a href="${escapeHtml(profile.resume)}" target="_blank" rel="noopener noreferrer">View résumé</a>
      </div>
    </div>
  `;
}
