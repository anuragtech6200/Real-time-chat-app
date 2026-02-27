## Task-04: Real-time Chat App

Simple real-time chatroom using **Express** and **Socket.IO**. Open the app in two browser tabs to verify instant bi-directional communication.

### Tech Stack

- **Backend**: Node.js, Express, Socket.IO
- **Frontend**: HTML, CSS, vanilla JavaScript (Socket.IO client)

### Setup

1. **Install Node.js** (if you don’t have it)
   - Download from `https://nodejs.org` (LTS version is fine).

2. **Install dependencies**

   ```bash
   cd "c:\Users\HP\Desktop\realtime chht"
   npm install
   ```

### Run the app

You can use either mode:

- **Normal**

  ```bash
  npm start
  ```

- **Development (auto-restart on changes, requires `nodemon`)**

  ```bash
  npm run dev
  ```

The server will start on `http://localhost:3000`.

### Verify real-time communication

1. Start the server (`npm start` or `npm run dev`).
2. Open `http://localhost:3000` in **two** browser tabs or windows.
3. In each tab:
   - Enter a **Display name** (e.g. “Tab A” and “Tab B”).
   - Click **Join Chat**.
4. Type a message in one tab and hit **Send**.
5. You should see the message appear **immediately in both tabs**, with:
   - Sender name
   - Timestamp
   - Visual distinction between your own messages and others.

This behavior demonstrates a real-time WebSocket-based chat using Socket.IO over an event-driven architecture.

