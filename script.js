 
// ============================================
// SpendWise Budget Tracker
// Week 6: JavaScript Foundation
// ============================================


// 1. VARIABLES AND DATA TYPES

const appName = "SpendWise";

let monthlyBudget = 0;
let expenseName = "";
let expenseAmount = 0;
let totalExpenses = 0;
let remainingBalance = 0;

let budgetExceeded = false;


// 2. WELCOME MESSAGE

console.log("================================");
console.log("Welcome to " + appName);
console.log("Your Personal Budget Tracker");
console.log("================================");


// 3. COLLECT USER INPUT

monthlyBudget = Number(prompt("Enter your monthly budget (KSh):"));

expenseName = prompt("Enter your expense name:");

expenseAmount = Number(prompt("Enter the expense amount (KSh):"));


// 4. FUNCTION TO CALCULATE TOTAL EXPENSES

function calculateTotalExpenses(amount) {
    return amount;
}


// 5. FUNCTION TO CALCULATE REMAINING BALANCE

function calculateBalance(budget, expenses) {
    return budget - expenses;
}


// 6. PERFORM BUDGET CALCULATIONS

totalExpenses = calculateTotalExpenses(expenseAmount);

remainingBalance = calculateBalance(
    monthlyBudget,
    totalExpenses
);


// 7. CHECK BUDGET STATUS

budgetExceeded = totalExpenses > monthlyBudget;


// 8. DISPLAY RESULTS IN THE CONSOLE

console.log(" ");
console.log("========== SPENDWISE BUDGET REPORT ==========");

console.log("Application Name:", appName);

console.log("Monthly Budget: KSh", monthlyBudget);

console.log("Expense Name:", expenseName);

console.log("Expense Amount: KSh", expenseAmount);

console.log("Total Expenses: KSh", totalExpenses);

console.log("Remaining Balance: KSh", remainingBalance);


// 9. DISPLAY BUDGET STATUS

if (budgetExceeded) {
    console.log("Budget Status: You have exceeded your budget!");
} else {
    console.log("Budget Status: You are within your budget.");
}

console.log("=============================================");
console.log("Thank you for using SpendWise!");


// END OF SPENDWISE JAVASCRIPT FOUNDATION
