
# SpendWise Budget Tracker

## Project Description

SpendWise is a simple Budget Tracker application developed using HTML, CSS, and JavaScript.

The application helps users manage their monthly budgets, record expenses, calculate total spending, and determine their remaining balance.

The main goal of this project is to use JavaScript to make the SpendWise application process budgeting information.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## JavaScript Concepts Implemented

### 1. Variables

Variables are used to store important information such as:

- Application name
- Monthly budget
- Expense name
- Expense amount
- Total expenses
- Remaining balance

Example:

```javascript
const appName = "SpendWise";
let monthlyBudget = 50000;
let expenseAmount = 15000;
```

### 2. Data Types

The project uses different JavaScript data types:

- Strings: Store text such as expense names.
- Numbers: Store budget and expense amounts.
- Booleans: Check whether the budget has been exceeded.

### 3. User Input

The application uses the JavaScript `prompt()` function to collect information from users.

Users are asked to enter:

- Their monthly budget.
- Their expense name.
- Their expense amount.

The `Number()` function converts numerical input into numbers for calculations.

### 4. Budget Calculations

JavaScript performs calculations to determine the remaining balance.

Formula:

Remaining Balance = Monthly Budget - Total Expenses

Example:

50,000 - 15,000 = 35,000

### 5. Functions

Functions help organize the JavaScript code and make calculations reusable.

The project includes:

- `calculateTotalExpenses()` – Calculates the total expense amount.
- `calculateBalance()` – Calculates the remaining budget after expenses.

### 6. Displaying Results

The application uses `console.log()` to display budgeting information in the browser console.

The results include:

- Monthly budget
- Expense name
- Expense amount
- Total expenses
- Remaining balance
- Budget status

## How to Run the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a web browser.
4. Enter your monthly budget when prompted.
5. Enter your expense name.
6. Enter your expense amount.
7. Open the browser console using F12 to view the results.

## Project Structure

```text
spendwise-dashboard-week4/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Conclusion

This project demonstrates how JavaScript can be used to process budgeting information.

Through variables, data types, user input, calculations, and reusable functions, SpendWise provides a foundation for building a more interactive Budget Tracker application.
