import test from 'node:test';
import assert from 'node:assert/strict';
import {
  profile,
  education,
  experience,
  skills,
  credentials,
} from '../src/data/portfolio.js';
import {
  commands,
  executeCommand,
  findCommand,
  parseCommand,
  renderBanner,
  renderHelp,
} from '../src/terminal/commands.js';
import { fileSystem } from '../src/terminal/filesystem.js';
import { createHistory, completeInput, resolveTabCompletion } from '../src/terminal/input.js';
import { escapeHtml } from '../src/escape.js';

function mockContext() {
  const calls = [];
  return {
    calls,
    markup: html => calls.push(['markup', html]),
    text: text => calls.push(['text', text]),
    clear: () => calls.push(['clear']),
    openUrl: url => calls.push(['open', url]),
    returnToGui: () => calls.push(['gui']),
    effects: {
      hack: () => {
        calls.push(['hack']);
        return 'stop-hack';
      },
      matrix: () => {
        calls.push(['matrix']);
        return 'stop-matrix';
      },
    },
  };
}

test('help and banner are generated from the shared command registry', () => {
  const help = renderHelp();
  const banner = renderBanner();
  assert.match(banner, /Type "help"/);
  for (const command of commands) {
    assert.ok(help.includes(`>${command.name}<`), command.name);
    assert.ok(help.includes(command.description), command.name);
    if (command.banner) assert.ok(banner.includes(`>${command.name}<`), command.name);
  }
  assert.ok(!banner.includes('>matrix<'));
});

test('roadmap content commands and aliases resolve to registry entries', () => {
  const required = [
    'help', 'sys_info', 'about', 'whoami', 'skills', 'experience',
    'education', 'certs', 'projects', 'contact', 'resume', 'blog',
    'gui', 'clear', 'hack', 'matrix',
  ];
  for (const name of required) assert.ok(findCommand(name), name);

  const aliases = {
    '?': 'help',
    sysinfo: 'sys_info',
    info: 'sys_info',
    bio: 'about',
    exp: 'experience',
    edu: 'education',
    certifications: 'certs',
    credentials: 'certs',
    work: 'projects',
    cv: 'resume',
    exit: 'gui',
    cls: 'clear',
  };
  for (const [alias, canonical] of Object.entries(aliases)) {
    assert.equal(findCommand(alias)?.name, canonical, alias);
  }
  assert.deepEqual(parseCommand('  PROJECTS extra  '), { name: 'projects', args: ['extra'] });
  assert.equal(parseCommand('   '), null);
});

test('content commands render shared portfolio data', () => {
  const sections = [
    ['about', [profile.summary, profile.availability]],
    ['whoami', [profile.name, profile.headline]],
    ['skills', Object.entries(skills).flatMap(([group, items]) => [group, items[0]])],
    ['experience', [experience[0].company, experience[0].role, experience[0].highlights[0]]],
    ['education', [education.degree, education.college, education.graduation, education.cgpa]],
    ['certs', credentials.flatMap(cert => [cert.name, cert.issuer, cert.date])],
  ];
  for (const [name, facts] of sections) {
    assert.ok(fileSystem[name], name);
    for (const fact of facts) {
      assert.ok(fileSystem[name].includes(escapeHtml(fact)), `${name}: ${fact}`);
    }
  }
  for (const cert of credentials) {
    if (cert.url) assert.ok(fileSystem.certs.includes(`href="${cert.url}"`), cert.url);
  }
  assert.ok(fileSystem.resume.includes(`href="${profile.resume}"`));
  assert.ok(fileSystem.blog.includes(`href="${profile.blog}"`));
});

test('unknown commands are passed as literal text and never markup', () => {
  const ctx = mockContext();
  executeCommand('<script>alert(1)</script>', ctx);
  assert.deepEqual(ctx.calls, [['text', 'zsh: command not found: <script>alert(1)</script>']]);
});

test('actions and effects delegate through the command context', () => {
  const resume = mockContext();
  executeCommand('resume', resume);
  assert.deepEqual(resume.calls, [
    ['markup', fileSystem.resume],
    ['open', profile.resume],
  ]);

  const alias = mockContext();
  executeCommand('cv', alias);
  assert.deepEqual(alias.calls[1], ['open', profile.resume]);

  const blog = mockContext();
  executeCommand('blog', blog);
  assert.deepEqual(blog.calls, [
    ['markup', fileSystem.blog],
    ['open', profile.blog],
  ]);

  const gui = mockContext();
  executeCommand('exit', gui);
  assert.deepEqual(gui.calls, [['gui']]);

  const clear = mockContext();
  executeCommand('cls', clear);
  assert.deepEqual(clear.calls, [['clear']]);

  const hack = mockContext();
  assert.equal(executeCommand('hack', hack), 'stop-hack');
  const matrix = mockContext();
  assert.equal(executeCommand('matrix', matrix), 'stop-matrix');

  const help = mockContext();
  executeCommand('help', help);
  assert.deepEqual(help.calls, [['markup', renderHelp()]]);
});

test('history navigates entries and restores the in-progress draft', () => {
  const history = createHistory();
  assert.equal(history.previous('draft'), null);
  assert.equal(history.next(), null);

  history.add('help');
  history.add('projects');
  assert.equal(history.size, 2);
  history.add('   ');
  assert.equal(history.size, 2);

  assert.equal(history.previous('draft text'), 'projects');
  assert.equal(history.previous('ignored'), 'help');
  assert.equal(history.previous('ignored'), 'help');
  assert.equal(history.next(), 'projects');
  assert.equal(history.next(), 'draft text');
  assert.equal(history.next(), null);

  assert.equal(history.previous('second draft'), 'projects');
  history.reset();
  assert.equal(history.next(), null);

  history.add('contact');
  assert.equal(history.previous(''), 'contact');
  assert.equal(history.next(), '');
});

test('tab completion resolves canonical commands and aliases', () => {
  assert.deepEqual(completeInput('sys_', commands), {
    input: 'sys_info ',
    matches: ['sys_info'],
  });
  assert.deepEqual(completeInput('certif', commands), {
    input: 'certs ',
    matches: ['certs'],
  });
  assert.deepEqual(completeInput('cv', commands), {
    input: 'resume ',
    matches: ['resume'],
  });
  const blank = completeInput('', commands);
  assert.ok(blank.matches.length > 1);

  const ambiguous = completeInput('c', commands);
  assert.ok(ambiguous.matches.length > 1);
  assert.equal(ambiguous.input, 'c');

  const extended = completeInput('st', [
    { name: 'status' },
    { name: 'stats' },
  ]);
  assert.deepEqual(extended, { input: 'stat', matches: ['stats', 'status'] });

  assert.deepEqual(completeInput('zzz', commands), { input: 'zzz', matches: [] });
  assert.deepEqual(completeInput('help x', commands), { input: 'help x', matches: [] });
});

test('seeded history entries are trimmed and blanks dropped', () => {
  const history = createHistory(['  help  ', '', '   ', 42, null, 'projects']);
  assert.equal(history.size, 2);
  assert.equal(history.previous(), 'projects');
  assert.equal(history.previous(), 'help');
  assert.equal(history.next(), 'projects');
  assert.equal(history.next(), '');
  assert.equal(createHistory().size, 0);
});

test('tab completion lets native Tab proceed when nothing changes or options were shown', () => {
  const unknown = resolveTabCompletion('zzz', commands, undefined);
  assert.equal(unknown.allowNative, true);
  assert.equal(unknown.showMatches, false);
  assert.equal(unknown.changed, false);

  const single = resolveTabCompletion('sys_', commands, undefined);
  assert.equal(single.allowNative, false);
  assert.equal(single.changed, true);
  assert.equal(single.showMatches, false);
  assert.equal(single.input, 'sys_info ');

  const ambiguous = resolveTabCompletion('c', commands, undefined);
  assert.equal(ambiguous.allowNative, false);
  assert.equal(ambiguous.showMatches, true);
  assert.equal(ambiguous.changed, false);
  assert.ok(ambiguous.matches.length > 1);

  const repeat = resolveTabCompletion('c', commands, 'c');
  assert.equal(repeat.allowNative, true);
  assert.equal(repeat.showMatches, false);
  assert.equal(repeat.changed, false);

  const extendedCommands = [{ name: 'status' }, { name: 'stats' }];
  const extended = resolveTabCompletion('st', extendedCommands, undefined);
  assert.equal(extended.input, 'stat');
  assert.equal(extended.changed, true);
  assert.equal(extended.showMatches, true);
  assert.equal(extended.allowNative, false);

  const extendedRepeat = resolveTabCompletion('stat', extendedCommands, 'stat');
  assert.equal(extendedRepeat.allowNative, true);
  assert.equal(extendedRepeat.showMatches, false);

  const editedCommands = [{ name: 'contact' }, { name: 'config' }];
  const edited = resolveTabCompletion('co', editedCommands, 'c');
  assert.equal(edited.showMatches, true);
  assert.equal(edited.allowNative, false);
  assert.ok(edited.matches.length > 1);
});
