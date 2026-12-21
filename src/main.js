import './style.css';
import { getCompanionReply, createSessionPlan } from './companion.js';

const form = document.querySelector('#chat-form');
const input = document.querySelector('#chat-input');
const conversation = document.querySelector('#conversation');
const plannerForm = document.querySelector('#planner-form');
const plannerOutput = document.querySelector('#planner-output');

function addMessage(text, className) {
  const message = document.createElement('p');
  message.className = className;
  message.textContent = text;
  conversation.append(message);
  conversation.scrollTop = conversation.scrollHeight;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message) return;
  addMessage(message, 'player');
  input.value = '';
  addMessage(getCompanionReply(message), 'bot');
});

if (plannerForm && plannerOutput) {
  plannerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const minutes = Number(new FormData(plannerForm).get('minutes'));
    const goal = String(new FormData(plannerForm).get('goal') || 'balanced');
    const plan = createSessionPlan(minutes, goal);
    plannerOutput.replaceChildren();

    const heading = document.createElement('h3');
    heading.textContent = `${plan.totalMinutes}-minute session plan`;
    plannerOutput.append(heading);

    const list = document.createElement('ol');
    for (const step of plan.steps) {
      const item = document.createElement('li');
      item.textContent = `${step.minutes} min — ${step.label}: ${step.description}`;
      list.append(item);
    }
    plannerOutput.append(list);
  });
}
