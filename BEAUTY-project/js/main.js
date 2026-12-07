const toast = document.querySelector("#toast");
let toastTimer;

function showMessage(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2800);
}

document.querySelectorAll("[data-buy]").forEach((button) => {
  button.addEventListener("click", () => {
    showMessage("Это демонстрационный макет: оформление заказа не подключено.");
  });
});

document.querySelectorAll("[data-callback]").forEach((button) => {
  button.addEventListener("click", () => {
    showMessage("Форма обратного звонка пока не подключена.");
  });
});

document.querySelector("#subscribe-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.querySelector("#email");
  if (email.checkValidity()) {
    showMessage("Спасибо! Это демонстрационная подписка.");
    email.value = "";
  } else {
    email.reportValidity();
  }
});
