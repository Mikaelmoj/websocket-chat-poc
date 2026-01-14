const chat = document.getElementById("chat");
const messageInput = document.getElementById("message");
const usernameInput = document.getElementById("username");
const sendBtn = document.getElementById("send");

const ws = new WebSocket("ws://localhost:8080");

ws.addEventListener("open", () => addMessage("✅ Connected to server"));
ws.addEventListener("message", (event) => addMessage(event.data));
ws.addEventListener("close", () => addMessage("❌ Disconnected from server"));
ws.addEventListener("error", () => addMessage("⚠️ Connection error"));

function nowTime() {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function addMessage(text) {
  const div = document.createElement("div");
  div.className = "msg";
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function sendMessage() {
  const msg = messageInput.value.trim();
  if (!msg) return;

  const name = usernameInput.value.trim() || "Anonymous";
  const payload = `[${nowTime()}] ${name}: ${msg}`;

  ws.send(payload);

  messageInput.value = "";
  messageInput.focus();
}

sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});
