const timeline = document.querySelector("#timeline");
const stopForm = document.querySelector("#stop-form");
const addStopButton = document.querySelector("#add-stop");
const budgetForm = document.querySelector("#budget-form");
const budgetList = document.querySelector("#budget-list");
const budgetTotal = document.querySelector("#budget-total");

const stops = [
  {
    day: "Day 1",
    time: "09:00",
    place: "Old Town walk",
    notes: "Coffee, photos, and a relaxed first stop",
  },
  {
    day: "Day 1",
    time: "13:30",
    place: "Local market lunch",
    notes: "Try two signature dishes and buy snacks for the train",
  },
  {
    day: "Day 2",
    time: "10:00",
    place: "Museum morning",
    notes: "Book tickets before arrival",
  },
];

const budgetItems = [
  { name: "Hotel", amount: 320 },
  { name: "Food", amount: 180 },
  { name: "Transit", amount: 95 },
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
    day: document.querySelector("#stop-day").value.trim() || "Day",
    time: document.querySelector("#stop-time").value || "09:00",
    place: document.querySelector("#stop-place").value.trim() || "New stop",
    notes: document.querySelector("#stop-notes").value.trim() || "No notes yet",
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
