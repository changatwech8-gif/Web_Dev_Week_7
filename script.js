
// 1. Store budget and expenses
let budget = 0;

let expenses = [];

// 2. Select HTML elements
const budgetInput = document.getElementById("budget");
const setBudgetButton = document.getElementById("setBudget");

const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");

const showBudget = document.getElementById("showBudget");
const totalExpenses = document.getElementById("totalExpenses");
const balance = document.getElementById("balance");

const expenseList = document.getElementById("expenseList");
const message = document.getElementById("message");

// 3. Set budget using a button
setBudgetButton.addEventListener("click", function() {

    let enteredBudget = Number(budgetInput.value);

    if (enteredBudget <= 0 || budgetInput.value === "") {
        alert("Please enter a valid budget.");
        return;
    }

    budget = enteredBudget;

    updateDashboard();
});

// 4. Add expenses using a form
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = expenseName.value.trim();
    let amount = Number(expenseAmount.value);

    if (name === "" || amount <= 0 || expenseAmount.value === "") {
        alert("Please enter a valid expense.");
        return;
    }

    // Store expense in an array
    expenses.push({
        name: name,
        amount: amount
    });

    expenseForm.reset();

    updateDashboard();
});

// 5. Calculate total expenses using a loop
function calculateTotal() {

    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    return total;
}

// 6. Update the dashboard
function updateDashboard() {

    let total = calculateTotal();

    let remaining = budget - total;

    showBudget.textContent = budget;
    totalExpenses.textContent = total.toFixed(2);
    balance.textContent = remaining.toFixed(2);

    // Display expenses using a loop
    expenseList.innerHTML = "";

    for (let i = 0; i < expenses.length; i++) {

        let item = document.createElement("li");

        item.textContent =
            expenses[i].name + " - KSh " +
            expenses[i].amount.toFixed(2);

        expenseList.appendChild(item);
    }

    // 7. Make decisions using if statements
    if (budget === 0) {
        message.textContent = "Please set your budget.";

    } else if (remaining < 0) {
        message.textContent = "Warning! You have exceeded your budget.";

    } else if (remaining === 0) {
        message.textContent = "You have used your entire budget.";

    } else {
        message.textContent = "Good job! You are within your budget.";
    }
}
