const tabs = [...document.querySelectorAll('[data-tab]')];
const panels = [...document.querySelectorAll('[data-panel]')];
const announce = (message) => { document.querySelector('#live-message').textContent = message; };

function selectTab(name, focus = false) {
  for (const tab of tabs) {
    const active = tab.dataset.tab === name;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    if (active && focus) tab.focus();
  }
  for (const panel of panels) panel.hidden = panel.dataset.panel !== name;
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab.dataset.tab));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    selectTab(tabs[next].dataset.tab, true);
  });
});

const list = document.querySelector('#task-list');
const taskCount = document.querySelector('#task-count');
function updateTasks() {
  const tasks = [...list.querySelectorAll('input[type="checkbox"]')];
  taskCount.textContent = `${tasks.filter(task => task.checked).length} / ${tasks.length}`;
}
list.addEventListener('change', updateTasks);

const dialog = document.querySelector('#task-dialog');
const taskInput = document.querySelector('#task-input');
document.querySelector('#open-task').addEventListener('click', () => {
  dialog.showModal();
  taskInput.focus();
});
document.querySelector('#task-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (event.submitter?.value === 'cancel') {
    dialog.close('cancel');
    return;
  }
  const task = taskInput.value.trim();
  if (!task) return;
  const row = document.createElement('li');
  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  const indicator = document.createElement('span');
  indicator.className = 'task-check';
  indicator.setAttribute('aria-hidden', 'true');
  const text = document.createElement('span');
  text.className = 'task-text';
  text.textContent = task;
  const time = document.createElement('span');
  time.className = 'task-time';
  time.textContent = 'Anytime';
  label.append(checkbox, indicator, text);
  row.append(label, time);
  list.append(row);
  taskInput.value = '';
  dialog.close();
  updateTasks();
  announce(`Added ${task} to today's list.`);
  document.querySelector('#open-task').focus();
});
dialog.addEventListener('close', () => {
  if (dialog.returnValue === 'cancel') document.querySelector('#open-task').focus();
});

const duration = 25 * 60;
let remaining = duration;
let interval;
const readout = document.querySelector('#timer-readout');
const state = document.querySelector('#timer-state');
const toggle = document.querySelector('#timer-toggle');
const progress = document.querySelector('#timer-progress');
function renderTimer() {
  readout.textContent = `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`;
  progress.style.strokeDashoffset = String(320.4 * (1 - remaining / duration));
}
toggle.addEventListener('click', () => {
  if (interval) {
    clearInterval(interval);
    interval = undefined;
    toggle.textContent = 'Continue focus';
    state.textContent = 'Paused for now';
    announce('Focus timer paused.');
    return;
  }
  if (remaining === 0) remaining = duration;
  toggle.textContent = 'Pause focus';
  state.textContent = 'Here with you';
  announce('Focus timer started.');
  interval = setInterval(() => {
    remaining -= 1;
    renderTimer();
    if (remaining <= 0) {
      clearInterval(interval);
      interval = undefined;
      toggle.textContent = 'Begin again';
      state.textContent = 'That was enough';
      announce('Focus session complete. Take a breath.');
    }
  }, 1000);
});
document.querySelector('#timer-reset').addEventListener('click', () => {
  clearInterval(interval);
  interval = undefined;
  remaining = duration;
  toggle.textContent = 'Begin focus';
  state.textContent = 'A little quiet';
  renderTimer();
  announce('Focus timer reset.');
});
