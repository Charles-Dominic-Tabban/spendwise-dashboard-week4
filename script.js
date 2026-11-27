
// ============================================
// SpendWise Budget Tracker
// Week 6: Interactive JavaScript Application
// ============================================

// 1. VARIABLES AND DATA
const appName = "SpendWise";

let monthlyBudget = 0;
let expenses = [];

// 2. SELECT HTML ELEMENTS
const budgetForm = document.getElementById("budgetForm");
const expenseForm = document.getElementById("expenseForm");

const budgetInput = document.getElementById("monthlyBudget");
const expenseNameInput = document.getElementById("expenseName");
const expenseAmountInput = document.getElementById("expenseAmount");

const budgetDisplay = document.getElementById("budgetDisplay");
const expensesDisplay = document.getElementById("expensesDisplay");
const balanceDisplay = document.getElementById("balanceDisplay");
const budgetStatus = document.getElementById("budgetStatus");
const expenseList = document.getElementById("expenseList");

// 3. CALCULATE TOTAL EXPENSES USING A LOOP
function calculateTotalExpenses() {
    let total = 0;

    for (let expense of expenses) {
        total += expense.amount;
    }

    return total;
}

// 4. CALCULATE REMAINING BALANCE
function calculateBalance() {
    return monthlyBudget - calculateTotalExpenses();
}

// 5. UPDATE THE DASHBOARD
function updateDashboard() {
    const totalExpenses = calculateTotalExpenses();
    const remainingBalance = calculateBalance();

    budgetDisplay.textContent =
        "KSh " + monthlyBudget.toLocaleString();

    expensesDisplay.textContent =
        "KSh " + totalExpenses.toLocaleString();

    balanceDisplay.textContent =
        "KSh " + remainingBalance.toLocaleString();

    // Decision making using conditionals
    if (totalExpenses > monthlyBudget) {
        budgetStatus.textContent =
            "Warning! You have exceeded your budget.";
    } else if (totalExpenses === monthlyBudget) {
        budgetStatus.textContent =
            "You have used your entire budget.";
    } else {
        budgetStatus.textContent =
            "Great! You are within your budget.";
    }

    // Display all expenses using a loop
    expenseList.textContent = "";

    if (expenses.length === 0) {
        const item = document.createElement("li");
        item.textContent = "No expenses added yet.";
        expenseList.appendChild(item);
    } else {
        for (let expense of expenses) {
            const item = document.createElement("li");

            item.textContent =
                expense.name + ": KSh " +
                expense.amount.toLocaleString();

            expenseList.appendChild(item);
        }
    }
}

// 6. HANDLE BUDGET FORM SUBMISSION
budgetForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const enteredBudget = Number(budgetInput.value);

    if (!Number.isFinite(enteredBudget) || enteredBudget <= 0) {
        alert("Please enter a valid budget greater than zero.");
        return;
    }

    monthlyBudget = enteredBudget;

    updateDashboard();

    alert("Your monthly budget has been saved!");
});

// 7. HANDLE EXPENSE FORM SUBMISSION
expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const expenseName = expenseNameInput.value.trim();
    const expenseAmount = Number(expenseAmountInput.value);

    if (monthlyBudget <= 0) {
        alert("Please set your monthly budget first.");
        return;
    }

    if (expenseName === "") {
        alert("Please enter an expense name.");
        return;
    }

    if (!Number.isFinite(expenseAmount) || expenseAmount <= 0) {
        alert("Please enter a valid expense amount.");
        return;
    }

    // Store expense in the array
    expenses.push({
        name: expenseName,
        amount: expenseAmount
    });

    // Update webpage
    updateDashboard();

    // Clear form fields
    expenseNameInput.value = "";
    expenseAmountInput.value = "";

    alert("Expense added successfully!");
});

// 8. WELCOME MESSAGE
console.log("Welcome to " + appName + "!");
console.log("Your interactive budget tracker is ready.");
