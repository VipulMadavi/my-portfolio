import { commands, executeCommand, renderBanner } from './commands.js';
import { createHistory, resolveTabCompletion } from './input.js';
import './terminal.css';

export function mount(container) {
  container.innerHTML = `
    <div class="terminal-layout">
      <div class="terminal-window">
        <div class="terminal-header">
          <span class="term-title">cloud-shell ~ vipul -- -zsh</span>
          <div class="header-actions">
            <a class="gui-return" href="./" aria-label="Return to graphical portfolio">GUI</a>
            <div class="window-controls" aria-hidden="true">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
            </div>
          </div>
        </div>
        <div class="output-log" id="output-log" role="log" aria-label="Terminal output" tabindex="0">
          <div class="line">${renderBanner()}</div>
        </div>
        <div class="input-line">
          <span class="prompt">➜  ~</span>
          <input type="text" id="term-input" autocomplete="off" autofocus spellcheck="false" aria-label="Terminal input" />
        </div>
      </div>
    </div>
  `;

  const input = container.querySelector('#term-input');
  const log = container.querySelector('#output-log');
  const history = createHistory();
  let stopEffect;
  let exited = false;
  let completionShownFor;

  function stop() {
    stopEffect?.();
    stopEffect = undefined;
  }

  function focusInput() {
    if (!exited) input.focus();
  }

  function reducedMotion() {
    return typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function openUrl(url) {
    if (!url) return;
    try {
      const target = new URL(url, window.location.href).href;
      window.open(target, '_blank', 'noopener,noreferrer');
    } catch {
      // The output already contains a regular link fallback.
    }
  }

  function returnToGui() {
    exited = true;
    stop();
    window.location.href = new URL('./', window.location.href).href;
  }

  const context = {
    markup: html => appendMarkup(log, html),
    text: text => appendLine(log, text),
    clear: () => {
      stop();
      log.replaceChildren();
    },
    openUrl,
    returnToGui,
    effects: {
      hack: () => runHackSequence(log, reducedMotion()),
      matrix: () => runMatrixEffect(log, reducedMotion(), focusInput),
    },
  };

  container.addEventListener('click', event => {
    if (!event.target.closest('a, button') && !window.getSelection().toString()) focusInput();
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || exited) return;
    stop();
    const active = document.activeElement;
    if (!active || active === document.body || active === document.documentElement || active === input) {
      focusInput();
    }
  });

  input.addEventListener('input', () => {
    completionShownFor = undefined;
  });

  input.addEventListener('keydown', event => {
    if (event.isComposing) return;

    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const value = event.key === 'ArrowUp' ? history.previous(input.value) : history.next();
      if (value === null) return;
      event.preventDefault();
      input.value = value;
      completionShownFor = undefined;
      moveCaretToEnd(input);
      return;
    }

    if (event.key === 'Tab') {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const result = resolveTabCompletion(input.value, commands, completionShownFor);
      if (result.allowNative) return;
      event.preventDefault();
      if (result.changed) {
        input.value = result.input;
        moveCaretToEnd(input);
      }
      if (result.showMatches) {
        appendLine(log, result.matches.join('   '), 'completion');
        completionShownFor = input.value;
      } else {
        completionShownFor = undefined;
      }
      return;
    }

    if (event.key !== 'Enter') return;
    stop();
    const cmd = input.value.trim();
    input.value = '';
    history.add(cmd);
    history.reset();
    completionShownFor = undefined;
    appendLine(log, '➜  ~ ' + cmd, 'cmd-echo');
    stopEffect = executeCommand(cmd, context);
  });

  input.focus();
  log.scrollTop = log.scrollHeight;
}

function moveCaretToEnd(input) {
  const end = input.value.length;
  input.setSelectionRange?.(end, end);
}

function appendLine(log, text, className = '', trusted = false) {
  const line = document.createElement('div');
  line.className = 'line ' + className;
  if (trusted) line.innerHTML = text;
  else line.textContent = text;
  log.append(line);
  log.scrollTop = log.scrollHeight;
}

// Only static, locally authored markup belongs here.
function appendMarkup(log, html) {
  appendLine(log, html, '', true);
}

function runHackSequence(log, reducedMotion) {
  const lines = [
    'Initializing brute force attack...',
    'Targeting mainframe...',
    'Accessing secure vault...',
    'Decrypting passwords...',
    'ACCESS GRANTED.',
    "<span style='color: #0f0'>System Control: ADMIN ACCESS ACQUIRED</span>",
  ];

  if (reducedMotion) {
    lines.forEach(line => appendMarkup(log, '<span class="highlight">[+] ' + line + '</span>'));
    return undefined;
  }

  let delay = 0;
  const timers = lines.map(line => {
    delay += Math.random() * 800 + 400;
    return setTimeout(() => appendMarkup(log, '<span class="highlight">[+] ' + line + '</span>'), delay);
  });
  return () => timers.forEach(clearTimeout);
}

function runMatrixEffect(log, reducedMotion, focusInput) {
  const panel = document.createElement('div');
  panel.className = 'matrix';
  panel.innerHTML = '<canvas aria-hidden="true"></canvas><button type="button">Exit Matrix (Esc)</button>';
  log.hidden = true;
  log.after(panel);
  const canvas = panel.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  let frame;
  let drops = [];
  let exited = false;

  function drawFrame() {
    if (!ctx) return;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0f0';
    ctx.font = '14px monospace';
    drops.forEach((row, i) => {
      ctx.fillText(Math.random() < .5 ? '0' : '1', i * 14, row * 14);
      drops[i] = row * 14 > canvas.height && Math.random() > .975 ? 0 : row + 1;
    });
  }

  function loop() {
    drawFrame();
    frame = requestAnimationFrame(loop);
  }

  function resize() {
    canvas.width = panel.clientWidth;
    canvas.height = panel.clientHeight;
    const columns = Math.max(1, Math.ceil(canvas.width / 14));
    drops = Array.from({ length: columns }, () =>
      reducedMotion ? Math.random() * Math.max(1, canvas.height / 14) : 1
    );
    if (reducedMotion) drawFrame();
  }

  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  if (observer) observer.observe(panel);
  else window.addEventListener('resize', resize);
  resize();
  if (!reducedMotion) frame = requestAnimationFrame(loop);

  function exit() {
    if (exited) return;
    exited = true;
    observer?.disconnect();
    if (!observer) window.removeEventListener('resize', resize);
    if (frame) cancelAnimationFrame(frame);
    panel.remove();
    log.hidden = false;
    log.scrollTop = log.scrollHeight;
  }

  panel.querySelector('button').addEventListener('click', () => {
    exit();
    focusInput();
  });
  return exit;
}
