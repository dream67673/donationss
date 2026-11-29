
const form = document.getElementById("donateForm");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const nickname = document.getElementById("nickname").value.trim();
  const amount = Number(document.getElementById("amount").value);
  const message = document.getElementById("message").value.trim();

  if (!Number.isFinite(amount) || amount < 1 || amount > 100000) {
    alert("Введи сумму от 1 до 100 000!");
    return;
  }

  if (!message) {
    alert("Напиши сообщение для стримера!");
    return;
  }

  const params = new URLSearchParams({
    nickname: nickname || "Аноним",
    amount: String(amount),
    message: message
  });

  window.location.href = "stream.html?" + params.toString();
});
