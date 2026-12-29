import { skills } from '../../data/portfolio.js';
import { escapeHtml } from '../../escape.js';

export function renderSkills(element) {
  const categoriesHtml = Object.entries(skills).map(([category, items]) => `
    <article class="glass-panel skill-category">
      <h3>${escapeHtml(category)}</h3>
      <ul class="skill-tags">
        ${items.map(tool => `<li class="skill-tag">${escapeHtml(tool)}</li>`).join('')}
      </ul>
    </article>
  `).join('');

  element.innerHTML = `
    <div class="section-header">
      <h2>Skills</h2>
    </div>
    <div class="skills-container">
      ${categoriesHtml}
    </div>
  `;
}
