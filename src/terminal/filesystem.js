import {
  profile,
  education,
  experience,
  achievement,
  credentials,
  skills,
  projects,
} from '../data/portfolio.js';

const HTML_ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => HTML_ESCAPES[char]);
}

function safeUrl(value, allowRelative = false) {
  const url = typeof value === 'string' ? value.trim() : '';
  if (!url) return null;
  if (allowRelative && /^\.\/[^"'<>\s]+$/.test(url)) return url;
  try {
    const { protocol } = new URL(url);
    return ['https:', 'http:', 'mailto:'].includes(protocol) ? url : null;
  } catch {
    return null;
  }
}

function displayUrl(url) {
  return String(url ?? '').replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, '');
}

function link(url, label, { allowRelative = false } = {}) {
  const text = escapeHtml(label ?? displayUrl(url));
  const href = safeUrl(url, allowRelative);
  if (!href) return text;
  const target = /^mailto:/i.test(href) ? '' : ' target="_blank" rel="noopener noreferrer"';
  return `<a href="${escapeHtml(href)}"${target}>${text}</a>`;
}

function heading(title) {
  return `<span class="highlight">${escapeHtml(title)}:</span>`;
}

function renderSysInfo() {
  const sections = [];

  sections.push([
    `${heading('USER')} ${escapeHtml(profile.name)} [${escapeHtml(profile.location)}]`,
    `${heading('HEADLINE')} ${escapeHtml(profile.headline)}`,
    `${heading('SUMMARY')} ${escapeHtml(profile.summary)}`,
    `${heading('AVAILABILITY')} ${escapeHtml(profile.availability)}`,
  ].join('<br>'));

  if (education) {
    const lines = [];
    const school = [education.degree, education.college].filter(Boolean).map(escapeHtml).join(' — ');
    if (school) lines.push(school);
    const meta = [];
    if (education.graduation) meta.push(`Graduation: ${escapeHtml(education.graduation)}`);
    if (education.cgpa) meta.push(`CGPA: ${escapeHtml(education.cgpa)}`);
    if (meta.length) lines.push(meta.join(' | '));
    if (lines.length) sections.push([heading('EDUCATION'), ...lines].join('<br>'));
  }

  const jobs = (experience ?? []).filter(Boolean);
  if (jobs.length) {
    const lines = jobs.map(job => {
      const meta = [job.dates, job.location].filter(Boolean).map(escapeHtml);
      const header = `&gt; ${escapeHtml(job.role)} @ ${escapeHtml(job.company)}${meta.length ? ` (${meta.join(', ')})` : ''}`;
      const highlights = (job.highlights ?? []).filter(Boolean).map(item => `&nbsp;&nbsp;- ${escapeHtml(item)}`);
      return [header, ...highlights].join('<br>');
    });
    sections.push([heading('EXPERIENCE'), ...lines].join('<br>'));
  }

  if (achievement) {
    sections.push(`${heading('ACHIEVEMENT')} ${escapeHtml(achievement)}`);
  }

  const certs = (credentials ?? []).filter(Boolean);
  if (certs.length) {
    const lines = certs.map(cert => {
      const meta = [cert.issuer, cert.date].filter(Boolean).map(escapeHtml);
      const verify = safeUrl(cert.url) ? ` [${link(cert.url, 'verify')}]` : '';
      return `&gt; ${escapeHtml(cert.name)}${meta.length ? ` — ${meta.join(', ')}` : ''}${verify}`;
    });
    sections.push([heading('CREDENTIALS'), ...lines].join('<br>'));
  }

  const skillLines = Object.entries(skills ?? {}).map(([group, items]) =>
    `[${escapeHtml(group)}]: ${(items ?? []).filter(Boolean).map(escapeHtml).join(', ')}`
  );
  if (skillLines.length) {
    sections.push([heading('SKILLS'), ...skillLines].join('<br>'));
  }

  if (profile.resume) {
    sections.push(`${heading('RESUME')} ${link(profile.resume, 'resume.pdf', { allowRelative: true })}`);
  }

  return sections.join('<br><br>');
}

function renderProjects() {
  const ordered = [...(projects ?? [])].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
  );

  const items = ordered.map(project => {
    const lines = [
      `<span class="highlight">${escapeHtml(project.title)}</span>${project.featured ? ' <span class="highlight">[FEATURED]</span>' : ''}`,
    ];
    if (project.description) lines.push(`&nbsp;&nbsp;${escapeHtml(project.description)}`);
    const tags = (project.tags ?? []).filter(Boolean).map(tag => `[${escapeHtml(tag)}]`).join(' ');
    if (tags) lines.push(`&nbsp;&nbsp;Stack: ${tags}`);

    const links = [];
    if (project.github) links.push(`Source: ${link(project.github, displayUrl(project.github))}`);
    if (project.demo) {
      const warning = project.loginRequired ? ' <span class="highlight">(login required)</span>' : '';
      links.push(`Demo: ${link(project.demo, displayUrl(project.demo))}${warning}`);
    }
    if (links.length) lines.push(`&nbsp;&nbsp;${links.join(' | ')}`);

    return lines.join('<br>');
  });

  return `<div class="json-output">${items.join('<br><br>')}</div>`;
}

function renderContact() {
  const lines = ['<span class="success">Initializing secure connection...</span>'];
  const rows = [
    ['EMAIL', profile.email ? link(`mailto:${profile.email}`, profile.email) : ''],
    ['LINKEDIN', profile.linkedin ? link(profile.linkedin, displayUrl(profile.linkedin)) : ''],
    ['GITHUB', profile.github ? link(profile.github, displayUrl(profile.github)) : ''],
    ['BLOG', profile.blog ? link(profile.blog, displayUrl(profile.blog)) : ''],
    ['RESUME', profile.resume ? link(profile.resume, 'resume.pdf', { allowRelative: true }) : ''],
  ];
  for (const [label, value] of rows) {
    if (value) lines.push(`${label}: ${value}`);
  }
  return lines.join('<br>');
}

export const fileSystem = {
  sys_info: renderSysInfo(),
  projects: renderProjects(),
  contact: renderContact(),
};
