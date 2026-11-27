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

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Git and GitHub
- Netlify

## Project Files

- `index.html` – Provides the webpage structure.
- `style.css` – Provides the application styling.
- `script.js` – Handles calculations, expense records, and user interactions.
- `README.md` – Provides project information and documentation.

## GitHub Repository Information

**Repository Name:** spendwise-dashboard-week4

**GitHub Repository:** https://github.com/Charles-Dominic-Tabban/spendwise-dashboard-week4

## Live Netlify Website URL

https://spendwise-dashboard-week4-4shq.netlify.app/

## Deployment Process Summary

I deployed my SpendWise project using Netlify.

The deployment process involved:

1. Preparing the project files in VS Code.
2. Pushing the project files to GitHub.
3. Connecting my GitHub repository to Netlify.
4. Selecting the `main` branch.
5. Leaving the build command blank because the project uses HTML, CSS, and JavaScript.
6. Setting the publish directory to the project root.
7. Deploying the website through Netlify.

## Challenges Encountered During Deployment

One challenge was that Node.js and the `npx` command were not available on my computer. I solved this by using the Netlify website to connect my GitHub repository and deploy the project without using the command line.

## Lessons Learned

Through this project, I learned how to:

- Build a simple interactive website using HTML, CSS, and JavaScript.
- Use JavaScript arrays, loops, functions, and conditional statements.
- Manipulate HTML elements using the DOM.
- Use Git and GitHub to manage and store project files.
- Deploy a website using Netlify.
- Understand how GitHub and Netlify can work together to publish websites.

## Conclusion

Through this project, I practised JavaScript conditionals, arrays, loops, functions, DOM manipulation, and event handling. I also gained experience publishing a website online using GitHub and Netlify. SpendWise is now more interactive and helps users monitor their spending and manage their monthly budgets.