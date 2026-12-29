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
            <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Open navigation menu">
              <span aria-hidden="true">[ MENU ]</span>
            </button>
          </div>
          <div class="nav-links" id="nav-links">
            <a href="#hero">Home</a>
            <a href="#projects">Projects</a>
            <a href="#qualifications">Profile</a>
            <a href="#skills">Skills</a>
            <a href="${escapeHtml(profile.blog)}" target="_blank" rel="noopener noreferrer">Blog <span aria-hidden="true">↗</span></a>
            <a href="#contact">Contact</a>
            <a href="?mode=shell" class="nav-shell-link" aria-label="Shell — open interactive terminal mode"><span class="shell-prompt-glyph" aria-hidden="true">&gt;_</span> Shell</a>
          </div>
        </div>
      </nav>

      <main id="main-content" tabindex="-1">
        <section id="hero" tabindex="-1"></section>
        <section id="projects" class="container section-pad" tabindex="-1"></section>
        <section id="qualifications" class="container section-pad" tabindex="-1"></section>
        <section id="skills" class="container section-pad" tabindex="-1"></section>
        <section id="contact" class="container section-pad" tabindex="-1"></section>
      </main>

      <footer class="container footer-text">
        <div class="footer-inner">
          <p>© ${new Date().getFullYear()} ${escapeHtml(profile.name)} · ${escapeHtml(profile.location)}</p>
          <div class="footer-links">
            <a href="?mode=shell" class="footer-shell-link"><span aria-hidden="true">&gt;_</span> Terminal mode</a>
            <a href="#hero" class="footer-top-link">Back to top <span aria-hidden="true">↑</span></a>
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

  const nav = container.querySelector('nav');
  const toggle = container.querySelector('.menu-toggle');
  const toggleLabel = toggle.querySelector('span');
  const links = container.querySelector('.nav-links');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (toggleLabel) toggleLabel.textContent = open ? '[ CLOSE ]' : '[ MENU ]';
    links.classList.toggle('active', open);
    links.scrollTop = 0;
  }

  toggle.addEventListener('click', () => setMenu(!links.classList.contains('active')));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  nav.addEventListener('focusout', event => {
    if (links.classList.contains('active') && !nav.contains(event.relatedTarget)) {
      setMenu(false);
    }
  });
  document.addEventListener('click', event => {
    if (links.classList.contains('active') && !nav.contains(event.target)) {
      setMenu(false);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && links.classList.contains('active')) {
      setMenu(false);
      toggle.focus();
    }
  });
  matchMedia('(max-width: 960px)').addEventListener('change', () => setMenu(false));

  function resolveHashTarget(hash = location.hash) {
    if (!hash || hash.length < 2) return null;
    try {
      return document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
      return null;
    }
  }

  container.addEventListener('click', event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const target = resolveHashTarget(anchor.getAttribute('href'));
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    requestAnimationFrame(() => target.focus({ preventScroll: true }));
  });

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
  window.addEventListener('hashchange', () => {
    setMenu(false);
    updateCurrent();
  });
  new ResizeObserver(updateCurrent).observe(container);
  document.fonts?.ready?.then(updateCurrent);
  const target = resolveHashTarget();
  target?.scrollIntoView({ behavior: 'instant' });
  updateCurrent();
}
