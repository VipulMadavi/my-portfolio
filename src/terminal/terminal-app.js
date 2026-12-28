import { fileSystem } from './filesystem.js';
import './terminal.css';

export function mount(container) {
  container.innerHTML = `
    <div class="terminal-layout">
      <div class="terminal-window">
        <div class="terminal-header">
          <span class="term-title">cloud-shell ~ vipul -- -zsh</span>
          <div class="window-controls">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
          </div>
        </div>
        <div class="output-log" id="output-log" role="log">
          <div class="line">
            <span class="system-msg">
              Amazon CloudShell (Amazon Linux 2023) [CloudShell-2.0.1]<br>
              <br>
              <span class="highlight">       __|  __|_  )</span><br>
              <span class="highlight">       _|  (     /   </span> Amazon Linux 2023 AMI<br>
              <span class="highlight">      ___|\\___|___|</span><br>
              <br>
              Type "help" for a list of available commands.<br>
              <br>
              <span class="cmd-echo">Available Commands:</span><br>
              &nbsp;&nbsp;<span class="cmd-name">sys_info</span>   - Display system/user information<br>
              &nbsp;&nbsp;<span class="cmd-name">projects</span>   - List active projects<br>
              &nbsp;&nbsp;<span class="cmd-name">contact</span>    - Show contact details<br>
              &nbsp;&nbsp;<span class="cmd-name">gui</span>        - Return to graphical interface<br>
            </span>
          </div>
        </div>
        <div class="input-line">
          <span class="prompt">➜  ~</span>
          <input type="text" id="term-input" autocomplete="off" autofocus aria-label="Terminal input" />
        </div>
      </div>
    </div>
  `;

  const input = container.querySelector('#term-input');
  const log = container.querySelector('#output-log');
  let stopEffect;

  function stop() {
    stopEffect?.();
    stopEffect = undefined;
  }

  container.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      stop();
      input.focus();
    }
  });
  container.addEventListener('click', event => {
    if (!event.target.closest('a, button') && !window.getSelection().toString()) input.focus();
  });
  input.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.isComposing) return;
    stop();
    const cmd = input.value.trim();
    input.value = '';
    appendLine(log, '➜  ~ ' + cmd, 'cmd-echo');
    stopEffect = processCommand(cmd, log);
  });
  input.focus();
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

function processCommand(cmd, container) {
  const args = cmd.split(' ');
  const command = args[0].toLowerCase();

  switch (command) {
    case 'help':
      appendMarkup(container, `
        <span class="help-text">Available Commands:</span><br>
        <span class="cmd-name">sys_info</span>   - Display system/user information<br>
        <span class="cmd-name">projects</span>   - List active projects<br>
        <span class="cmd-name">contact</span>    - Show contact details<br>
        <span class="cmd-name">clear</span>      - Clear terminal screen<br>
        <span class="cmd-name">gui</span>        - Return to graphical interface<br>
        <span class="cmd-name">hack</span>       - Initiate security protocol<br>
        <span class="cmd-name">matrix</span>     - Enter the matrix<br>
      `);
      break;

    case 'hack':
      return runHackSequence(container);

    case 'matrix':
      return runMatrixEffect(container);

    case 'sys_info':
      appendMarkup(container, fileSystem.sys_info);
      break;

    case 'projects':
      appendMarkup(container, fileSystem.projects);
      break;

    case 'contact':
      appendMarkup(container, fileSystem.contact);
      break;

    case 'clear':
      container.replaceChildren();
      break;

    case 'gui':
      window.location.href = './';
      break;

    case '':
      break;

    default:
      appendLine(container, 'zsh: command not found: ' + command, 'error');
  }
}

function runHackSequence(container) {
  const lines = [
    "Initializing brute force attack...",
    "Targeting mainframe...",
    "Accessing secure vault...",
    "Decrypting passwords...",
    "ACCESS GRANTED.",
    "<span style='color: #0f0'>System Control: ADMIN ACCESS ACQUIRED</span>"
  ];

  let delay = 0;
  const timers = lines.map(line => {
    delay += Math.random() * 800 + 400;
    return setTimeout(() => appendMarkup(container, '<span class="highlight">[+] ' + line + '</span>'), delay);
  });
  return () => timers.forEach(clearTimeout);
}

function runMatrixEffect(log) {
  const panel = document.createElement('div');
  panel.className = 'matrix';
  panel.innerHTML = '<canvas aria-hidden="true"></canvas><button>Exit Matrix (Esc)</button>';
  log.hidden = true;
  log.after(panel);
  const canvas = panel.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  let frame;
  let drops;
  const observer = new ResizeObserver(() => {
    canvas.width = panel.clientWidth;
    canvas.height = panel.clientHeight;
    drops = Array(Math.ceil(canvas.width / 14)).fill(1);
    cancelAnimationFrame(frame);
    draw();
  });
  observer.observe(panel);

  function draw() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0f0';
    ctx.font = '14px monospace';
    drops.forEach((row, i) => {
      ctx.fillText(Math.random() < .5 ? '0' : '1', i * 14, row * 14);
      drops[i] = row * 14 > canvas.height && Math.random() > .975 ? 0 : row + 1;
    });
    frame = requestAnimationFrame(draw);
  }

  function exit() {
    observer.disconnect();
    cancelAnimationFrame(frame);
    panel.remove();
    log.hidden = false;
    log.scrollTop = log.scrollHeight;
  }
  panel.querySelector('button').onclick = () => {
    exit();
    log.parentElement.querySelector('input').focus();
  };
  return exit;
}
