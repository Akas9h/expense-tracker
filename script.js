const form = document.getElementById("form");
const list = document.getElementById("list");

// Load saved data from the browser
let items = JSON.parse(localStorage.getItem("transactions")) || [];

const money = (n) => "₹" + n.toLocaleString("en-IN");

const total = (type) =>
  items.filter((i) => i.type === type).reduce((sum, i) => sum + i.amount, 0);

function render() {
  list.innerHTML = "";

  items.forEach((item) => {
    const li = document.createElement("li");
    const name = document.createElement("span");
    const value = document.createElement("span");
    const del = document.createElement("button");

    name.textContent = item.title;
    value.textContent = (item.type === "income" ? "+" : "-") + money(item.amount);
    value.className = item.type === "income" ? "plus" : "minus";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      items = items.filter((i) => i.id !== item.id);
      save();
    });

    li.append(name, value, del);
    list.appendChild(li);
  });

  const income = total("income");
  const expense = total("expense");
  document.getElementById("income").textContent = money(income);
  document.getElementById("expense").textContent = money(expense);
  document.getElementById("balance").textContent = money(income - expense);
  document.getElementById("empty").hidden = items.length > 0;
}

function save() {
  localStorage.setItem("transactions", JSON.stringify(items));
  render();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.getElementById("title").value.trim();
  const amount = Number(document.getElementById("amount").value);
  if (!title || amount <= 0) return;

  items.push({ id: Date.now(), title, amount, type: document.getElementById("type").value });
  form.reset();
  save();
});

render();
