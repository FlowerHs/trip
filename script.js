const timeline = document.querySelector("#timeline");
const stopForm = document.querySelector("#stop-form");
const addStopButton = document.querySelector("#add-stop");
const budgetForm = document.querySelector("#budget-form");
const budgetList = document.querySelector("#budget-list");
const budgetTotal = document.querySelector("#budget-total");

const stops = [
  {
    day: "第 1 天",
    time: "09:00",
    place: "老城漫步",
    notes: "喝咖啡、拍照，轻松开启第一站",
  },
  {
    day: "第 1 天",
    time: "13:30",
    place: "本地市场午餐",
    notes: "尝两道招牌菜，再买些火车上的零食",
  },
  {
    day: "第 2 天",
    time: "10:00",
    place: "博物馆上午场",
    notes: "到达前提前订票",
  },
];

const budgetItems = [
  { name: "酒店", amount: 320 },
  { name: "餐饮", amount: 180 },
  { name: "交通", amount: 95 },
];

function renderStops() {
  timeline.innerHTML = stops
    .map(
      (stop) => `
        <li>
          <div>
            <strong>${stop.place}</strong>
            <span>${stop.day} - ${stop.time} - ${stop.notes}</span>
          </div>
        </li>
      `,
    )
    .join("");
}

function renderBudget() {
  const total = budgetItems.reduce((sum, item) => sum + item.amount, 0);
  budgetTotal.textContent = `$${total.toLocaleString()}`;
  budgetList.innerHTML = budgetItems
    .map(
      (item) => `
        <li>
          <strong>${item.name}</strong>
          <span>$${item.amount.toLocaleString()}</span>
        </li>
      `,
    )
    .join("");
}

function addStop() {
  stops.push({
    day: document.querySelector("#stop-day").value.trim() || "某一天",
    time: document.querySelector("#stop-time").value || "09:00",
    place: document.querySelector("#stop-place").value.trim() || "新地点",
    notes: document.querySelector("#stop-notes").value.trim() || "暂无备注",
  });
  renderStops();
}

addStopButton.addEventListener("click", addStop);

budgetForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameInput = document.querySelector("#budget-name");
  const amountInput = document.querySelector("#budget-amount");
  const amount = Number(amountInput.value);

  if (!nameInput.value.trim() || Number.isNaN(amount) || amount < 0) {
    return;
  }

  budgetItems.push({
    name: nameInput.value.trim(),
    amount,
  });
  renderBudget();
  nameInput.value = "";
  amountInput.value = "";
});

renderStops();
renderBudget();
