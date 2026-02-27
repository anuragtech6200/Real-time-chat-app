// Connect to Socket.IO server
const socket = io();

const joinForm = document.getElementById('join-form');
const usernameInput = document.getElementById('username');
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const messagesList = document.getElementById('messages');

let currentUsername = null;

function formatTime(timestamp) {
  const d = new Date(timestamp);
  return d.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit'
  });
}

function scrollToBottom() {
  if (!messagesList) return;
  messagesList.scrollTop = messagesList.scrollHeight;
}

function addSystemMessage(text) {
  const li = document.createElement('li');
  li.className = 'system-message';
  li.textContent = text;
  messagesList.appendChild(li);
  scrollToBottom();
}

function addChatMessage({ username, message, timestamp }) {
  const isSelf = username === currentUsername;

  const li = document.createElement('li');
  li.className = 'message' + (isSelf ? ' message-self' : '');

  const meta = document.createElement('div');
  meta.className = 'message-meta';

  const nameSpan = document.createElement('span');
  nameSpan.className = 'message-username';
  nameSpan.textContent = username;

  const timeSpan = document.createElement('span');
  timeSpan.className = 'message-timestamp';
  timeSpan.textContent = formatTime(timestamp);

  meta.appendChild(nameSpan);
  meta.appendChild(timeSpan);

  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.textContent = message;

  li.appendChild(meta);
  li.appendChild(bubble);

  messagesList.appendChild(li);
  scrollToBottom();
}

// Handle join form submit
joinForm.addEventListener('submit', event => {
  event.preventDefault();
  const username = usernameInput.value.trim();
  if (!username) return;

  currentUsername = username;
  socket.emit('join', currentUsername);

  // Lock join form
  usernameInput.disabled = true;
  joinForm.querySelector('button').disabled = true;

  // Enable chat input
  messageInput.disabled = false;
  messageForm.querySelector('button').disabled = false;
  messageInput.focus();
});

// Handle message form submit
messageForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!currentUsername) {
    addSystemMessage('Join the chat first on the left.');
    return;
  }

  const text = messageInput.value.trim();
  if (!text) return;

  socket.emit('chat-message', text);
  messageInput.value = '';
});

// Socket.IO event listeners
socket.on('system-message', text => {
  addSystemMessage(text);
});

socket.on('chat-message', payload => {
  addChatMessage(payload);
});

