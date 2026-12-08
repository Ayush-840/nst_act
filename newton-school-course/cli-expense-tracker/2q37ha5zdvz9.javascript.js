const fs = require('fs');
const path = require('path');
const process = require('process');
// Data file path
const file = path.join(__dirname, 'expenses.json');
// Read expenses from file
function readExpenses() {
    if (fs.existsSync(file)) {
        const data = fs.readFileSync(file, 'utf8');
        return JSON.parse(data);
    }
    return [];
}
// Save expenses to file
function saveExpenses(expenses) {
    fs.writeFileSync(file, JSON.stringify(expenses, null, 2));
}
// Get command-line arguments
const command = process.argv[2];
const expenses = readExpenses();
// ADD COMMAND
if (command === 'add') {
    const description = process.argv[3];
    const amount = Number(process.argv[4]);
    const category = process.argv[5];
    const newExpense = {
        description: description,
        amount: amount,
        category: category
    };