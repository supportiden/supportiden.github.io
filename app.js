const amountInput = document.querySelector("#amount");
const amountStep = document.querySelector("#amount-step");
const paymentStep = document.querySelector("#payment-step");
const statusStep = document.querySelector("#status-step");
const quickButtons = document.querySelectorAll("[data-amount]");

let currentAmount = 50;
let currentOrder = "";

function money(value) {
  return `S/ ${Number(value).toFixed(2)}`;
}

function makeOrderCode() {
  const now = new Date();
  const date = [
    String(now.getFullYear()).slice(-2),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("");
  const random = Math.floor(100 + Math.random() * 900);
  return `IDEN-${date}-${random}`;
}

quickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    amountInput.value = button.dataset.amount;
    quickButtons.forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
  });
});

amountInput.addEventListener("input", () => {
  quickButtons.forEach((item) => {
    item.classList.toggle("selected", item.dataset.amount === amountInput.value);
  });
});

document.querySelector("#continue-button").addEventListener("click", () => {
  currentAmount = Number(amountInput.value);

  if (!currentAmount || currentAmount < 1 || currentAmount > 500) {
    amountInput.focus();
    amountInput.setCustomValidity("Ingresa un monto entre S/ 1 y S/ 500.");
    amountInput.reportValidity();
    return;
  }

  amountInput.setCustomValidity("");
  currentOrder = makeOrderCode();
  document.querySelector("#payment-total").textContent = money(currentAmount);
  document.querySelector("#order-code").textContent = currentOrder;
  amountStep.classList.add("hidden");
  paymentStep.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelector("#edit-button").addEventListener("click", () => {
  paymentStep.classList.add("hidden");
  amountStep.classList.remove("hidden");
});

document.querySelector("#copy-phone").addEventListener("click", async (event) => {
  await navigator.clipboard.writeText(event.currentTarget.dataset.phone);
  const label = event.currentTarget.querySelector("span");
  label.textContent = "Copiado";
  setTimeout(() => { label.textContent = "Copiar"; }, 1800);
});

document.querySelector("#paid-button").addEventListener("click", () => {
  document.querySelector("#status-total").textContent = money(currentAmount);
  document.querySelector("#status-code").textContent = currentOrder;
  paymentStep.classList.add("hidden");
  statusStep.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelector("#restart-button").addEventListener("click", () => {
  statusStep.classList.add("hidden");
  amountStep.classList.remove("hidden");
});
