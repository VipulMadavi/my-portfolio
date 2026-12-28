import '../gui.css';
import { profile } from '../data/portfolio.js';
import { escapeHtml } from '../escape.js';
import { renderHero } from './components/hero.js';
import { renderProjects } from './components/projects.js';
import { renderQualifications } from './components/qualifications.js';
import { renderSkills } from './components/skills.js';
import { renderContact } from './components/contact.js';

export function mount(container) {
  container.innerHTML = `
    <div class="gui-layout">
      <a href="#hero" class="skip-to-content">Skip to content</a>
      <nav class="glass-panel nav-bar" aria-label="Main navigation">
        <div class="container nav-content">
          <div class="nav-header">
            <a class="logo" href="#hero">VM.cloud</a>
            <button class="menu-toggle" aria-expanded="false" aria-controls="nav-links">
              <span>[ MENU ]</span>
            </button>
          </div>
          <div class="nav-links" id="nav-links">
            <a href="#hero">Home</a>
            <a href="#projects">Projects</a>
            <a href="#qualifications">Profile</a>
            <a href="#skills">Skills</a>
            <a href="${escapeHtml(profile.blog)}" target="_blank" rel="noopener noreferrer">Blog ↗</a>
            <a href="#contact">Contact</a>
            <a href="?mode=shell" class="nav-shell-link" aria-label="Open interactive terminal mode"><span class="shell-prompt-glyph" aria-hidden="true">&gt;_</span> Shell</a>
          </div>
        </div>
      </nav>

      <main>
        <section id="hero"></section>
        <section id="projects" class="container section-pad"></section>
        <section id="qualifications" class="container section-pad"></section>
        <section id="skills" class="container section-pad"></section>
        <section id="contact" class="container section-pad"></section>
      </main>

      <footer class="container footer-text">
        <div class="footer-inner">
          <p>© ${new Date().getFullYear()} ${escapeHtml(profile.name)} · ${escapeHtml(profile.location)}</p>
          <div class="footer-links">
            <a href="?mode=shell" class="footer-shell-link">&gt;_ Terminal mode</a>
            <a href="#hero" class="footer-top-link">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  `;

  renderHero(container.querySelector('#hero'));
  renderProjects(container.querySelector('#projects'));
  renderQualifications(container.querySelector('#qualifications'));
  renderSkills(container.querySelector('#skills'));
  renderContact(container.querySelector('#contact'));

  const toggle = container.querySelector('.menu-toggle');
  const links = container.querySelector('.nav-links');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '[ CLOSE ]' : '[ MENU ]';
    links.classList.toggle('active', open);
    links.scrollTop = 0;
  }

  toggle.addEventListener('click', () => setMenu(!links.classList.contains('active')));
  container.querySelector('nav').addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && links.classList.contains('active')) {
      setMenu(false);
      toggle.focus();
    }
  });
  matchMedia('(max-width: 960px)').addEventListener('change', () => setMenu(false));

  const sections = [...container.querySelectorAll('main section')];
  const anchors = links.querySelectorAll('a[href^="#"]');
  let active;
  function updateCurrent() {
    const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 48;
    const current = bottom ? sections.at(-1) :
      sections.findLast(section => section.getBoundingClientRect().top <= 90) || sections[0];
    if (active === current) return;
    active = current;
    for (const anchor of anchors) {
      if (anchor.hash === '#' + current.id) anchor.setAttribute('aria-current', 'location');
      else anchor.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', updateCurrent, { passive: true });
  window.addEventListener('resize', updateCurrent);
  new ResizeObserver(updateCurrent).observe(container);
  const target = sections.find(section => '#' + section.id === location.hash);
  target?.scrollIntoView({ behavior: 'instant' });
  updateCurrent();
}
