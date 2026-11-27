 # SpendWise Budget Tracker

## Project Description

SpendWise is a simple budget tracking application built using HTML, CSS, and JavaScript. It helps users manage their monthly budget, record expenses, calculate total spending, and monitor their remaining balance.

## Week 6 Improvements

This week, I improved SpendWise by adding JavaScript functionality to make the application interactive.

The improvements include:
- Setting a monthly budget.
- Adding multiple expenses.
- Calculating total expenses automatically.
- Displaying the remaining balance.
- Showing a warning when expenses exceed the budget.
- Updating dashboard information directly on the webpage.

## JavaScript Concepts Used

### 1. Conditional Statements

I used `if`, `else if`, and `else` statements to check whether the user's expenses are within the monthly budget or have exceeded it.

### 2. Arrays

I used an array called `expenses` to store multiple expense records. Each record contains an expense name and amount.

### 3. Loops

I used `for...of` loops to calculate total expenses and display all recorded expenses.

### 4. DOM Manipulation

I used `document.getElementById()` to select HTML elements and `textContent` to update dashboard information dynamically.

### 5. Event Handling

I used `addEventListener()` to respond to budget and expense form submissions. I also used `preventDefault()` to prevent the page from refreshing when forms are submitted.

## Challenges and Solutions

One challenge was that the initial application displayed information mainly through browser prompts and the console.

I improved this by adding HTML forms and connecting them to JavaScript. This allowed users to enter information directly on the webpage and see updated results on the dashboard.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## Project Files

- `index.html` – Provides the webpage structure.
- `style.css` – Provides the application styling.
- `script.js` – Handles calculations, expense records, and user interactions.
- `README.md` – Provides project information and documentation.

## Conclusion

Through this project, I practised JavaScript conditionals, arrays, loops, functions, DOM manipulation, and event handling. SpendWise is now more interactive and helps users monitor their spending and manage their monthly budgets.
