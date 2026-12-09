category: category
    };
        description: description,
        amount: amount,
    const newExpense = {
    const category = process.argv[5];
    const description = process.argv[3];
    const amount = Number(process.argv[4]);
if (command === 'add') {
const expenses = readExpenses();
// ADD COMMAND
const command = process.argv[2];
// Get command-line arguments
}
    fs.writeFileSync(file, JSON.stringify(expenses, null, 2));
function saveExpenses(expenses) {
// Save expenses to file
}
    return [];
    }
        return JSON.parse(data);
        const data = fs.readFileSync(file, 'utf8');
    if (fs.existsSync(file)) {
function readExpenses() {
// Read expenses from file
const file = path.join(__dirname, 'expenses.json');
// Data file path
const process = require('process');
const path = require('path');
const fs = require('fs');