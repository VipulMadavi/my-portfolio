import { escapeHtml } from '../escape.js';
import { profile } from '../data/portfolio.js';
import { fileSystem } from './filesystem.js';

function commandList(commands) {
  const width = Math.max(...commands.map(command => command.name.length));
  return commands.map(command => {
    const gap = '&nbsp;'.repeat(width - command.name.length + 2);
    return `&nbsp;&nbsp;<span class="cmd-name">${escapeHtml(command.name)}</span>${gap}- ${escapeHtml(command.description)}`;
  }).join('<br>');
}

export const commands = [
  {
    name: 'help',
    aliases: ['?'],
    description: 'List available commands',
    banner: true,
    run: ({ markup }) => markup(renderHelp()),
  },
  {
    name: 'sys_info',
    aliases: ['sysinfo', 'info'],
    description: 'Display system/user information',
    banner: true,
    run: ({ markup }) => markup(fileSystem.sys_info),
  },
  {
    name: 'about',
    aliases: ['bio'],
    description: 'Short bio and focus',
    run: ({ markup }) => markup(fileSystem.about),
  },
  {
    name: 'whoami',
    description: 'One-line identity',
    run: ({ markup }) => markup(fileSystem.whoami),
  },
  {
    name: 'skills',
    description: 'Skills by category',
    run: ({ markup }) => markup(fileSystem.skills),
  },
  {
    name: 'experience',
    aliases: ['exp'],
    description: 'Internship and training',
    run: ({ markup }) => markup(fileSystem.experience),
  },
  {
    name: 'education',
    aliases: ['edu'],
    description: 'Degree and college',
    run: ({ markup }) => markup(fileSystem.education),
  },
  {
    name: 'certs',
    aliases: ['certifications', 'credentials'],
    description: 'Certifications and credentials',
    run: ({ markup }) => markup(fileSystem.certs),
  },
  {
    name: 'projects',
    aliases: ['work'],
    description: 'List active projects',
    banner: true,
    run: ({ markup }) => markup(fileSystem.projects),
  },
  {
    name: 'contact',
    description: 'Show contact details',
    banner: true,
    run: ({ markup }) => markup(fileSystem.contact),
  },
  {
    name: 'resume',
    aliases: ['cv'],
    description: 'Open résumé',
    action: 'resume',
    banner: true,
    run: ({ markup, openUrl }) => {
      markup(fileSystem.resume);
      if (profile.resume) openUrl(profile.resume);
    },
  },
  {
    name: 'blog',
    description: 'Open blog in a new tab',
    action: 'blog',
    run: ({ markup, openUrl }) => {
      markup(fileSystem.blog);
      if (profile.blog) openUrl(profile.blog);
    },
  },
  {
    name: 'gui',
    aliases: ['exit'],
    description: 'Return to graphical interface',
    action: 'gui',
    banner: true,
    run: ({ returnToGui }) => returnToGui(),
  },
  {
    name: 'clear',
    aliases: ['cls'],
    description: 'Clear terminal screen',
    action: 'clear',
    run: ({ clear }) => clear(),
  },
  {
    name: 'hack',
    description: 'Initiate security protocol',
    effect: 'hack',
    run: ({ effects }) => effects.hack(),
  },
  {
    name: 'matrix',
    description: 'Enter the matrix',
    effect: 'matrix',
    run: ({ effects }) => effects.matrix(),
  },
];

export function renderBanner() {
  return `
    <span class="system-msg">
      <span class="highlight">${escapeHtml(profile.name)}</span> · ${escapeHtml(profile.location)}<br>
      ${escapeHtml(profile.headline)}<br>
      ${escapeHtml(profile.availability)}<br>
      <br>
      Type "help" for a list of available commands.<br>
      <br>
      <span class="cmd-echo">Available Commands:</span><br>
      ${commandList(commands.filter(command => command.banner))}
    </span>
  `;
}

export function renderHelp() {
  return `<span class="help-text">Available Commands:</span><br>${commandList(commands)}`;
}

export function commandNames() {
  return commands.map(command => command.name);
}

export function findCommand(name) {
  const needle = String(name ?? '').toLowerCase();
  return commands.find(command =>
    command.name === needle || (command.aliases ?? []).includes(needle)
  );
}

export function parseCommand(input) {
  const text = typeof input === 'string' ? input.trim() : '';
  if (!text) return null;
  const [rawName, ...args] = text.split(/\s+/);
  return { name: rawName.toLowerCase(), args };
}

export function executeCommand(input, context) {
  const parsed = parseCommand(input);
  if (!parsed) return undefined;
  const command = findCommand(parsed.name);
  if (!command) {
    context.text('zsh: command not found: ' + parsed.name);
    return undefined;
  }
  return command.run(context, parsed.args);
}
