import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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
