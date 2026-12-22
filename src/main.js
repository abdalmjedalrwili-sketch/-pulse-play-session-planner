import './style.css';
import { getCompanionReply, createSessionPlan, importSessionPlan } from './companion.js';

const form = document.querySelector('#chat-form');
const input = document.querySelector('#chat-input');
const conversation = document.querySelector('#conversation');
const plannerForm = document.querySelector('#planner-form');
const plannerOutput = document.querySelector('#planner-output');
const savedPlans = document.querySelector('#saved-plans');
const saveButton = document.querySelector('#save-plan');
const exportButton = document.querySelector('#export-plan');
const importInput = document.querySelector('#import-plan');
let currentPlan = null;

function addMessage(text, className) {
  const message = document.createElement('p');
  message.className = className;
  message.textContent = text;
  conversation.append(message);
  conversation.scrollTop = conversation.scrollHeight;
}

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message) return;
  addMessage(message, 'player');
  input.value = '';
  addMessage(getCompanionReply(message), 'bot');
});

function clearPlan(message) {
  currentPlan = null;
  saveButton.disabled = true;
  exportButton.disabled = true;
  plannerOutput.textContent = message;
}

function announce(message) {
  const status = document.querySelector('#app-status');
  if (status) status.textContent = message;
}

function showPlan(plan) {
  currentPlan = plan;
  plannerOutput.replaceChildren();
  const heading = document.createElement('h3');
  heading.textContent = plan.totalMinutes + '-minute session plan';
  plannerOutput.append(heading);
  const list = document.createElement('ol');
  for (const step of plan.steps) {
    const item = document.createElement('li');
    item.textContent = step.minutes + ' min — ' + step.label + ': ' + step.description;
    list.append(item);
  }
  plannerOutput.append(list);
  saveButton.disabled = false;
  exportButton.disabled = false;
}

function readSavedPlans() {
  try {
    const value = JSON.parse(localStorage.getItem('pulse.savedPlans') || '[]');
    if (!Array.isArray(value)) return [];
    return value.slice(0, 20).flatMap((item) => {
      if (!item || typeof item.id !== 'string' || typeof item.savedAt !== 'string' ||
          !Number.isFinite(Date.parse(item.savedAt))) return [];
      try {
        return [{ id: item.id, savedAt: item.savedAt, plan: importSessionPlan(item.plan) }];
      } catch {
        return [];
      }
    });
  } catch {
    return [];
  }
}

function renderSavedPlans() {
  if (!savedPlans) return;
  savedPlans.replaceChildren();
  const plans = readSavedPlans();
  if (!plans.length) {
    const empty = document.createElement('p');
    empty.className = 'saved-empty';
    empty.textContent = 'No saved plans yet. Save a plan to keep it on this device.';
    savedPlans.append(empty);
    return;
  }
  for (const entry of plans) {
    const card = document.createElement('article');
    card.className = 'saved-plan';
    const title = document.createElement('h4');
    title.textContent = entry.plan.totalMinutes + ' min · ' + entry.plan.goal;
    const date = document.createElement('span');
    date.textContent = new Date(entry.savedAt).toLocaleString();
    const actions = document.createElement('div');
    const load = document.createElement('button');
    load.type = 'button';
    load.textContent = 'LOAD';
    load.setAttribute('aria-label', 'Load ' + entry.plan.totalMinutes + ' minute ' + entry.plan.goal + ' plan');
    load.addEventListener('click', () => {
      showPlan(entry.plan);
      announce('Saved session plan loaded.');
    });
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'DELETE';
    remove.setAttribute('aria-label', 'Delete ' + entry.plan.totalMinutes + ' minute ' + entry.plan.goal + ' plan');
    remove.addEventListener('click', () => {
      try {
        localStorage.setItem('pulse.savedPlans', JSON.stringify(readSavedPlans().filter((item) => item.id !== entry.id)));
        renderSavedPlans();
        announce('Saved plan deleted.');
      } catch {
        announce('Could not update saved plans in this browser.');
      }
    });
    actions.append(load, remove);
    card.append(title, date, actions);
    savedPlans.append(card);
  }
}

if (plannerForm && plannerOutput && saveButton && exportButton) {
  plannerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(plannerForm);
    try {
      showPlan(createSessionPlan(Number(data.get('minutes')), String(data.get('goal') || 'balanced')));
    } catch (error) {
      clearPlan(error.message);
    }
  });
  saveButton.disabled = true;
  exportButton.disabled = true;
  saveButton.addEventListener('click', () => {
    if (!currentPlan) return;
    try {
      const plans = readSavedPlans();
      plans.unshift({ id: Date.now() + '-' + Math.random().toString(36).slice(2, 8), savedAt: new Date().toISOString(), plan: currentPlan });
      localStorage.setItem('pulse.savedPlans', JSON.stringify(plans.slice(0, 20)));
      renderSavedPlans();
      announce('Session plan saved on this device.');
      saveButton.textContent = 'SAVED ✓';
      setTimeout(() => { saveButton.textContent = 'SAVE ON THIS DEVICE'; }, 1600);
    } catch {
      announce('Your browser could not save this plan. Check available site storage.');
    }
  });
  exportButton.addEventListener('click', () => {
    if (!currentPlan) return;
    const file = new Blob([JSON.stringify(currentPlan, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pulse-session-plan.json';
    link.click();
    URL.revokeObjectURL(url);
    announce('Session plan exported as JSON.');
  });
  importInput?.addEventListener('change', async () => {
    const file = importInput.files?.[0];
    if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw new Error('Choose a JSON file smaller than 1 MB.');
      const plan = importSessionPlan(await file.text());
      showPlan(plan);
      plannerOutput.setAttribute('data-import-status', 'success');
      announce('Session plan imported successfully.');
    } catch (error) {
      clearPlan('Import failed: ' + error.message);
      announce('Import failed: ' + error.message);
    } finally {
      importInput.value = '';
    }
  });
  renderSavedPlans();
}
