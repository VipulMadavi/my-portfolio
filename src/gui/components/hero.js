import { achievement, education, profile } from '../../data/portfolio.js';
import { escapeHtml } from '../../escape.js';

export function renderHero(element) {
  const gradYear = education.graduation.match(/\d{4}/)?.[0] || education.graduation;

  element.innerHTML = `
    <div class="container hero-container">
      <div class="hero-content">
        <span class="mono-subtitle">&gt; ${escapeHtml(profile.availability)} · ${escapeHtml(profile.location)}</span>
        <h1 class="hero-title glitch" data-text="${escapeHtml(profile.name)}">
          ${escapeHtml(profile.name)}
        </h1>
        <p class="hero-headline">${escapeHtml(profile.headline)}</p>
        <p class="hero-subtitle">${escapeHtml(profile.summary)}</p>
        <div class="hero-meta">
          <span>${escapeHtml(education.degree)}, Class of ${escapeHtml(gradYear)} · ${escapeHtml(education.cgpa)} CGPA</span>
          <span>${escapeHtml(achievement)}</span>
        </div>
        <div class="hero-actions">
          <a href="#projects" class="btn btn-primary">View Projects</a>
          <a href="${escapeHtml(profile.resume)}" target="_blank" rel="noopener noreferrer" class="btn btn-resume">View résumé</a>
        </div>
      </div>
    </div>
  `;
}
