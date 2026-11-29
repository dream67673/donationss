
const params = new URLSearchParams(location.search);

const chat = document.getElementById("chatMessages");
const alertBox = document.getElementById("donationAlert");
const viewerCount = document.getElementById("viewerCount");

let speechEnabled = false;
let alertTimer;

function addMessage(name, message, type = "viewer") {
  const item = document.createElement("div");
  item.className = "chat-message";

  const author = document.createElement("b");
  author.textContent = name;

  if (type === "donation") {
    author.style.color = "#80ffc5";
  }

  const content = document.createElement("span");
  content.textContent = message;

  item.append(author, content);
  chat.appendChild(item);
  chat.scrollTop = chat.scrollHeight;
}

function speak(text) {
  if (!speechEnabled || !("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = "ru-RU";
  window.speechSynthesis.speak(voice);
}

function showDonation(name, amount, message) {
  document.getElementById("alertName").textContent = name;
  document.getElementById("alertAmount").textContent =
    `Отправил ${amount} ₽`;
  document.getElementById("alertMessage").textContent = message;

  alertBox.classList.remove("hidden");

  addMessage(name, `◆ ${amount} ₽ — ${message}`, "donation");

  clearTimeout(alertTimer);
  alertTimer = setTimeout(() => {
    alertBox.classList.add("hidden");
  }, 7000);

  speak(`${name} отправил ${amount} рублей. ${message}`);
}

// Озвучка
document.getElementById("soundButton").addEventListener("click", () => {
  speechEnabled = true;

  document.getElementById("soundButton").textContent =
    "🔊 Озвучка включена";

  speak("Озвучка донатов включена");
});

// Получение тестового доната
const amount = Number(params.get("amount"));
const nickname = params.get("nickname") || "Аноним";
const message = params.get("message") || "Привет!";

if (params.has("amount") && Number.isFinite(amount) && amount > 0) {
  showDonation(nickname, amount, message);
}

// Сообщения демонстрационных зрителей
const viewers = [
  ["CubeMaster", "Всем привет!"],
  ["GD_Player", "Какой следующий уровень?"],
  ["NeonFox", "УДАЧИ 🔥"],
  ["Shadow", "Ждём прохождение!"],
  ["DashPro", "Крутой стрим"],
  ["Pixel", "Кто здесь давно?"],
  ["BlueCube", "Попробуй ещё раз!"]
];

let viewerIndex = 0;

setInterval(() => {
  const [name, message] =
    viewers[viewerIndex % viewers.length];

  addMessage(name, message);
  viewerIndex++;
}, 5000);

// Счётчик зрителей
setInterval(() => {
  const current = Number(viewerCount.textContent);

  viewerCount.textContent = Math.max(
    1,
    current + Math.floor(Math.random() * 7) - 3
  );
}, 5000);

// Отправка сообщения в локальный чат
document.getElementById("chatForm").addEventListener("submit", event => {
  event.preventDefault();

  const input = document.getElementById("chatInput");
  const message = input.value.trim();

  if (!message) return;

  addMessage("Ты", message);
  input.value = "";
  input.focus();
});
