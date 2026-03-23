/*
=========================================
КЛАСС КАЛЬКУЛЯТОРА БЮДЖЕТА
=========================================
*/
class FamilyBudget {
  constructor() {
    /* ХРАНИЛИЩЕ ОПЕРАЦИЙ В ТЕКУЩЕЙ СЕССИИ */
    this.transactions = [];

    /* DOM ЭЛЕМЕНТЫ */
    this.titleInput = document.getElementById("titleInput");
    this.amountInput = document.getElementById("amountInput");
    this.typeSelect = document.getElementById("typeSelect");
    this.addBtn = document.getElementById("addBtn");
    this.list = document.getElementById("transactionList");
    this.incomeTotal = document.getElementById("incomeTotal");
    this.expenseTotal = document.getElementById("expenseTotal");
    this.balanceTotal = document.getElementById("balanceTotal");

    this.addBtn.addEventListener("click", () => this.addTransaction());
  }

  addTransaction() {
    const title = this.titleInput.value.trim();
    const amount = Number(this.amountInput.value);
    const type = this.typeSelect.value;

    if (!title || !amount || amount <= 0) {
      alert("Введите корректные данные");
      return;
    }

    const transaction = {
      id: Date.now(),
      title,
      amount,
      type
    };

    this.transactions.push(transaction);
    this.clearInputs();
    this.render();
  }

  deleteTransaction(id) {
    this.transactions = this.transactions.filter((t) => t.id !== id);
    this.render();
  }

  clearInputs() {
    this.titleInput.value = "";
    this.amountInput.value = "";
  }

  getIncome() {
    return this.transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
  }

  getExpenses() {
    return this.transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
  }

  getBalance() {
    return this.getIncome() - this.getExpenses();
  }

  renderList() {
    this.list.innerHTML = "";

    this.transactions.forEach((t) => {
      const li = document.createElement("li");
      li.className = t.type;

      const text = document.createElement("span");
      text.textContent = `${t.title} — ${t.amount} ₽`;

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.textContent = "Удалить";
      deleteBtn.addEventListener("click", () => this.deleteTransaction(t.id));

      li.appendChild(text);
      li.appendChild(deleteBtn);
      this.list.appendChild(li);
    });
  }

  renderStats() {
    const income = this.getIncome();
    const expenses = this.getExpenses();
    const balance = this.getBalance();

    this.incomeTotal.textContent = income;
    this.expenseTotal.textContent = expenses;
    this.balanceTotal.textContent = balance;
  }

  render() {
    this.renderList();
    this.renderStats();
  }
}

/*
=========================================
ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (сохранение в localStorage)
=========================================
*/
const THEME_STORAGE_KEY = "family_budget_theme";
const themeToggleBtn = document.getElementById("themeToggleBtn");

function getPreferredTheme() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;

  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);

  if (next === "dark") {
    themeToggleBtn.textContent = "🌙";
    themeToggleBtn.setAttribute("aria-label", "Включить светлую тему");
    themeToggleBtn.title = "Включить светлую тему";
  } else {
    themeToggleBtn.textContent = "☀️";
    themeToggleBtn.setAttribute("aria-label", "Включить темную тему");
    themeToggleBtn.title = "Включить темную тему";
  }
}

/* Запуск приложения после загрузки всех элементов страницы. */
const app = new FamilyBudget();
applyTheme(getPreferredTheme());

themeToggleBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";

  localStorage.setItem(THEME_STORAGE_KEY, next);
  applyTheme(next);
});
