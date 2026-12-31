import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { profile, projects, credentials, education, experience } from '../src/data/portfolio.js';
import { fileSystem } from '../src/terminal/filesystem.js';

test('the résumé resolves inside the GitHub Pages project', () => {
  const base = new URL('https://example.org/my-portfolio/');
  const url = new URL(profile.resume, base);
  assert.ok(url.href.startsWith(base.href));
  const pdf = readFileSync(new URL('../public/' + profile.resume, import.meta.url));
  assert.equal(pdf.toString('ascii', 0, 5), '%PDF-');
  assert.ok(fileSystem.contact.includes(`href="${profile.resume}"`));
});

test('the shell includes all projects, credentials and available links', () => {
  assert.equal(new Set(projects.map(item => item.github)).size, projects.length);
  for (const item of projects) {
    assert.ok(fileSystem.projects.includes(item.title), item.title);
    for (const url of [item.github, item.demo].filter(Boolean)) {
      assert.ok(fileSystem.projects.includes(`href="${url}"`), url);
    }
  }
  for (const item of credentials) {
    assert.ok(fileSystem.sys_info.includes(item.name), item.name);
    if (item.url) assert.ok(fileSystem.sys_info.includes(`href="${item.url}"`), item.url);
  }
});

test('the shell reflects current experience, availability and education', () => {
  for (const fact of [profile.availability, education.cgpa, education.graduation,
    ...experience.map(job => job.company)]) {
    assert.ok(fileSystem.sys_info.includes(fact), fact);
  }
});

test('featured projects are IAM-Hunter, S3 Sentinel, MarkRender and MineControl in order', () => {
  const featured = projects.filter(item => item.featured);
  assert.deepEqual(featured.map(item => item.title), ['IAM-Hunter', 'S3 Sentinel', 'MarkRender', 'MineControl']);
});

test('SignalPath is an additional, non-featured project described as a demo workspace', () => {
  const signalPath = projects.find(item => item.title === 'SignalPath');
  assert.ok(signalPath);
  assert.ok(!signalPath.featured);
  assert.ok(!/unfinished|prototype/i.test(signalPath.description), signalPath.description);
});

test('every featured project has a labelled preview and a complete study', () => {
  for (const item of projects.filter(p => p.featured)) {
    const { preview, study } = item;
    assert.ok(preview, item.title);
    assert.ok(preview.label && preview.label.trim(), `${item.title} preview label`);
    assert.ok(preview.image || preview.finding || (preview.stages && preview.stages.length), `${item.title} preview content`);
    assert.ok(study, item.title);
    for (const field of ['problem', 'decision', 'result', 'evidence']) {
      assert.ok(typeof study[field] === 'string' && study[field].trim(), `${item.title} study ${field}`);
    }
  }
});

test('every featured project preview image resolves to an existing file under public (pending parallel asset markrender.webp)', () => {
  for (const item of projects.filter(p => p.featured && p.preview?.image)) {
    const relative = item.preview.image.replace(/^\.\//, '');
    assert.ok(existsSync(new URL('../public/' + relative, import.meta.url)), item.preview.image);
  }
});

test('every project has a GitHub URL under the profile and any demo URL uses https', () => {
  for (const item of projects) {
    assert.ok(item.github.startsWith('https://github.com/VipulMadavi/'), item.github);
    if (item.demo) assert.ok(item.demo.startsWith('https://'), item.demo);
  }
});

test('the terminal projects output lists MarkRender and SignalPath', () => {
  assert.ok(fileSystem.projects.includes('MarkRender'));
  assert.ok(fileSystem.projects.includes('SignalPath'));
});
