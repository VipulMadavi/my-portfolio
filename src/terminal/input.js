export function createHistory(initial = []) {
  const entries = (Array.isArray(initial) ? initial : [])
    .map(value => typeof value === 'string' ? value.trim() : '')
    .filter(Boolean);
  let index = entries.length;
  let draft = '';

  return {
    add(value) {
      const entry = typeof value === 'string' ? value.trim() : '';
      if (entry) entries.push(entry);
      index = entries.length;
      draft = '';
    },
    previous(current = '') {
      if (!entries.length) return null;
      if (index === entries.length) draft = current;
      if (index > 0) index -= 1;
      return entries[index];
    },
    next() {
      if (index >= entries.length) return null;
      index += 1;
      return index === entries.length ? draft : entries[index];
    },
    reset() {
      index = entries.length;
      draft = '';
    },
    get size() {
      return entries.length;
    },
  };
}

function longestCommonPrefix(values) {
  if (!values.length) return '';
  let prefix = values[0];
  for (const value of values.slice(1)) {
    let i = 0;
    while (i < prefix.length && prefix[i] === value[i]) i += 1;
    prefix = prefix.slice(0, i);
    if (!prefix) break;
  }
  return prefix;
}

export function completeInput(value, commands) {
  const input = typeof value === 'string' ? value : '';
  const match = input.match(/^(\s*)(\S*)(\s.*)?$/);
  if (!match) return { input, matches: [] };
  const [, leading, rawToken, rest = ''] = match;
  if (rest) return { input, matches: [] };

  const token = rawToken.toLowerCase();
  const byCanonical = new Map();
  for (const command of commands) {
    const names = [command.name, ...(command.aliases ?? [])];
    if (!token || names.some(name => name.toLowerCase().startsWith(token))) {
      byCanonical.set(command.name, command.name);
    }
  }
  const matches = [...byCanonical.values()].sort();

  if (!matches.length) return { input, matches: [] };
  if (matches.length === 1) {
    return { input: leading + matches[0] + ' ', matches };
  }

  const prefix = longestCommonPrefix(matches);
  return {
    input: prefix.length > rawToken.length ? leading + prefix : input,
    matches,
  };
}

export function resolveTabCompletion(value, commands, shownFor) {
  const result = completeInput(value, commands);
  if (!result.matches.length) {
    return { ...result, changed: false, showMatches: false, allowNative: true };
  }
  if (result.matches.length === 1) {
    const changed = result.input !== value;
    return { ...result, changed, showMatches: false, allowNative: !changed };
  }
  if (shownFor === value) {
    return { ...result, changed: false, showMatches: false, allowNative: true };
  }
  return {
    ...result,
    changed: result.input !== value,
    showMatches: true,
    allowNative: false,
  };
}
